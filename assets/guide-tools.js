/* 3DToolBox Fragebogen-Werkzeuge (Ideen, Fehler-Check, Materialwahl). Läuft komplett im Browser, nichts wird gesendet. */
(function () {
  'use strict';
  var DE = document.documentElement.lang !== 'en', I = DE ? 0 : 1;
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function u(de, en) { return DE ? de : en; }
  var MATS = { pla: ['PLA', 'pla'], petg: ['PETG', 'petg'], abs: ['ABS', 'abs'], asa: ['ASA', 'asa'], tpu: ['TPU', 'tpu'], pc: ['PC (Polycarbonat)', 'pc'], pa: ['PA / Nylon', 'pa'] };
  MATS.pc[0] = DE ? 'PC (Polycarbonat)' : 'PC (polycarbonate)';
  function matLink(k) { return (DE ? '/materialien/' : '/en/materials/') + MATS[k][1] + '.html'; }
  var TXT = {
    go: ['Ergebnis anzeigen', 'Show result'], again: ['Neu starten', 'Start over'], need: ['Bitte beantworte alle Fragen.', 'Please answer all questions.'],
    none: ['Dazu habe ich keinen Treffer. Lockere eine Angabe.', 'No match for this. Relax one of the answers.']
  };

  // ---------- gemeinsame Hilfen ----------
  function form(root, Q, onSubmit, goLabel) {
    var h = '';
    Q.forEach(function (q) {
      h += '<fieldset class="pf-q"><legend>' + esc(q.t[I]) + '</legend><div class="pf-opts">';
      q.o.forEach(function (o) { h += '<label class="pf-o"><input type="radio" name="' + q.id + '" value="' + o[0] + '"><span>' + esc(o[I + 1]) + '</span></label>'; });
      h += '</div></fieldset>';
    });
    root.innerHTML = '<form class="pf-form" novalidate>' + h + '<div class="pf-acts"><button type="submit" class="bv-btn bv-main">' + esc(goLabel || TXT.go[I]) + '</button><button type="reset" class="bv-btn">' + TXT.again[I] + '</button></div><p class="pf-msg" role="status" aria-live="polite"></p></form><div class="pf-res" aria-live="polite"></div>';
    var f = root.querySelector('form'), msg = root.querySelector('.pf-msg'), res = root.querySelector('.pf-res');
    f.addEventListener('reset', function () { res.innerHTML = ''; msg.textContent = ''; });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var a = {}, ok = true;
      Q.forEach(function (q) { var c = f.querySelector('input[name="' + q.id + '"]:checked'); if (c) a[q.id] = c.value; else ok = false; });
      if (!ok) { msg.textContent = TXT.need[I]; return; }
      msg.textContent = '';
      res.innerHTML = onSubmit(a);
      res.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  // ---------- 1) Was soll ich drucken? ----------
  // w: Orte, t: Zeitklasse (1 bis 1 h, 2 bis 4 h, 3 länger), l: Niveau (1 leicht, 2 mit Einstellungen), m: Mindestmaterial (0 PLA, 1 PETG, 2 ASA)
  var IDEAS = [
    ['Kabelclips', 'Cable clips', 'Halten Ladekabel am Tischrand oder an der Wand.', 'Keep charging cables at the desk edge or the wall.', ['desk', 'home'], 1, 1, 0, 'kabelclip-generator', 'cable-clip-generator'],
    ['Handyständer', 'Phone stand', 'Maßgeschneidert für dein Handy und den Winkel, den du magst.', 'Tailored to your phone and the angle you like.', ['desk', 'gift'], 1, 1, 0, 'handystaender-generator', 'phone-stand-generator'],
    ['Becherhalter zum Anklemmen', 'Clamp-on cup holder', 'Klemmt an Tischkante oder Regal und hält Becher oder Flasche.', 'Clamps to a table edge or shelf and holds a cup or bottle.', ['desk', 'workshop'], 2, 2, 0, 'becherhalter-generator', 'cup-holder-clamp-generator'],
    ['Wandhaken', 'Wall hooks', 'Für Jacken, Taschen oder Werkzeug, in deiner Größe.', 'For jackets, bags or tools, in your size.', ['home', 'workshop'], 1, 1, 0, 'wandhaken-generator', 'wall-hook-generator'],
    ['Türkeil', 'Door wedge', 'Hält Türen offen, rutscht dank Struktur kaum weg.', 'Holds doors open and hardly slips.', ['home'], 1, 1, 0, 'tuerkeil-generator', 'door-wedge-generator'],
    ['Türhaken', 'Door hook', 'Hängt über die Tür, ganz ohne Bohren.', 'Hangs over the door, no drilling.', ['home'], 1, 1, 0, 'tuerhaken-generator', 'door-hook-generator'],
    ['Gridfinity-Boxen', 'Gridfinity bins', 'Modulares Ordnungssystem für Schrauben, Kleinteile und Werkzeug.', 'Modular organiser for screws, small parts and tools.', ['workshop', 'desk'], 3, 2, 0, 'gridfinity-generator', 'gridfinity-generator'],
    ['Lochwand-Halter', 'Pegboard holders', 'Halter für Zangen, Schraubendreher und mehr an Lochwand oder Wabenwand.', 'Holders for pliers, screwdrivers and more on a pegboard.', ['workshop'], 2, 2, 0, 'lochwand-halter-generator', 'pegboard-hook-generator'],
    ['French-Cleat-Leisten', 'French cleat rails', 'Leistensystem, an dem Halter beliebig verschoben werden.', 'Rail system where holders can be moved around freely.', ['workshop'], 3, 2, 0, 'french-cleat-generator', 'french-cleat-generator'],
    ['Schubladen-Organizer', 'Drawer organiser', 'Teilt Schubladen passgenau ein.', 'Divides drawers to fit exactly.', ['home', 'desk', 'workshop'], 3, 2, 0, 'schubladen-organizer-generator', 'drawer-organizer-generator'],
    ['Werkzeug-Einsätze', 'Tool inserts', 'Ordnung für Bits, Nüsse und Schlüssel in der Werkzeugkiste.', 'Order for bits, sockets and wrenches in the toolbox.', ['workshop'], 3, 2, 0, 'werkzeug-einsatz-generator', 'tool-insert-generator'],
    ['Untersetzer', 'Coasters', 'Schnell gedruckt und ein gutes kleines Geschenk.', 'Quick to print and a nice small gift.', ['home', 'gift'], 1, 1, 0, 'untersetzer-generator', 'coaster-generator'],
    ['Schlüsselanhänger', 'Keychains', 'Mit Namen oder Motiv, in mehreren Farben.', 'With a name or motif, in several colours.', ['gift'], 1, 1, 0, 'schluesselanhaenger-generator', 'keychain-generator'],
    ['Mehrfarbige Namens-Anhänger', 'Layered name tags', 'Namen in zwei bis vier Farben, ideal als Geschenk.', 'Names in two to four colours, ideal as a gift.', ['gift'], 1, 2, 0, '3d-druck-namens-anhaenger', '3d-print-layered-name-tag'],
    ['Vasen', 'Vases', 'Im Vasenmodus in kurzer Zeit gedruckt, dünnwandig und edel.', 'Printed in vase mode in no time, thin-walled and elegant.', ['home', 'gift'], 2, 1, 0, 'vasen-generator', 'vase-generator'],
    ['Blumentöpfe', 'Planters', 'Mit Untersetzer; für draußen besser PETG oder ASA statt PLA.', 'With saucer; for outdoors PETG or ASA instead of PLA.', ['home', 'outdoor', 'gift'], 2, 1, 0, 'blumentopf-generator', 'planter-generator'],
    ['Ausstecher (nur als Deko-Form)', 'Cookie cutters (decorative use)', 'Für Kekse oder Knete; gedruckte Teile sind porös, deshalb nur kurz und nicht für die Spülmaschine.', 'For cookies or dough; printed parts are porous, so short contact only and not dishwasher safe.', ['home', 'gift'], 1, 1, 0, 'ausstecher-generator', 'cookie-cutter-generator'],
    ['Zeltheringe', 'Tent pegs', 'Leicht und passend zu deinem Untergrund.', 'Light and matched to your ground.', ['outdoor'], 1, 1, 2, 'zelthering-generator', 'tent-peg-generator'],
    ['Leinenspanner', 'Guyline tensioners', 'Für Zelt oder Plane, wetterfest in ASA.', 'For tent or tarp, weatherproof in ASA.', ['outdoor'], 1, 1, 2, 'leinenspanner-generator', 'guyline-tensioner-generator'],
    ['Rohrkappen', 'Tube caps', 'Verschließen Rohre und Stangen sauber.', 'Close tubes and rods neatly.', ['workshop', 'outdoor'], 1, 1, 1, 'rohrkappe-generator', 'tube-cap-generator'],
    ['Fenster-Sperrstück', 'Window lock wedge', 'Hält ein Fenster auf Kipp oder fest, ohne zu schrauben.', 'Keeps a window tilted or locked without screws.', ['home'], 1, 1, 0, 'fenster-sperrstueck-generator', 'window-lock-wedge-generator'],
    ['Regalwinkel', 'Shelf brackets', 'Kleine Regale oder Ablagen; belastete Teile besser in PETG.', 'Small shelves or ledges; use PETG for loaded parts.', ['home', 'workshop'], 2, 2, 1, 'regalwinkel-generator', 'shelf-bracket-generator'],
    ['Spulenhalter', 'Spool holders', 'Für Filamentrollen am Regal oder im Drucker.', 'For filament spools on a shelf or in the printer.', ['workshop', 'desk'], 2, 2, 0, 'spulenhalter-generator', 'spool-holder-generator'],
    ['Trichter', 'Funnels', 'Für Pellets, Schrauben oder Flüssigkeiten im Hobby.', 'For pellets, screws or liquids in the hobby room.', ['workshop', 'home'], 1, 1, 0, 'trichter-generator', 'funnel-generator'],
    ['Schraubdeckel und Dosen', 'Screw caps and tins', 'Kleine Dosen für Perlen, Schrauben und Kleinteile.', 'Small tins for beads, screws and small parts.', ['hobby', 'workshop', 'desk'], 2, 2, 0, 'schraubdeckel-generator', 'screw-cap-generator'],
    ['Deckbox', 'Deck box', 'Für Kartenspiele, Maße einstellbar.', 'For card games, adjustable size.', ['hobby', 'gift'], 2, 2, 0, 'deckbox-generator', 'deck-box-generator'],
    ['Miniaturbasen', 'Miniature bases', 'Für Tabletop und Rollenspiel, in Serie schnell gedruckt.', 'For tabletop and role-play, quick to print in batches.', ['hobby'], 1, 1, 0, 'miniaturbasis-generator', 'miniature-base-generator'],
    ['Gehäuse für Raspberry Pi und ESP32', 'Enclosures for Raspberry Pi and ESP32', 'Passende Gehäuse mit Ausschnitten für Anschlüsse und Lüfter.', 'Fitting cases with cut-outs for ports and fans.', ['hobby', 'desk'], 3, 2, 0, 'gehaeuse-generator', 'enclosure-generator'],
    ['Zahnräder', 'Gears', 'Zum Lernen, für Spielzeug und Mechanik-Projekte.', 'To learn, for toys and mechanical projects.', ['hobby'], 2, 2, 0, 'zahnrad-generator', 'gear-generator'],
    ['Inbus-Griffe', 'Hex key handles', 'Macht Inbusschlüssel angenehm in der Hand.', 'Makes hex keys comfortable to hold.', ['workshop'], 1, 1, 0, 'inbus-griff-generator', 'hex-key-handle-generator']
  ];
  var Q1 = [
    { id: 'w', t: ['Wo soll das Teil hin oder wofür ist es?', 'Where will it go or what is it for?'], o: [
      ['home', 'Haushalt und Wohnung', 'Home and flat'], ['workshop', 'Werkstatt oder Garage', 'Workshop or garage'], ['desk', 'Schreibtisch und Büro', 'Desk and office'],
      ['outdoor', 'Draußen, Garten oder Camping', 'Outdoors, garden or camping'], ['gift', 'Als Geschenk', 'As a gift'], ['hobby', 'Hobby, Spiel und Elektronik', 'Hobby, games and electronics']] },
    { id: 'tm', t: ['Wie lange darf der Druck dauern?', 'How long may the print take?'], o: [
      ['1', 'Bis etwa eine Stunde', 'Up to about an hour'], ['2', 'Bis etwa vier Stunden', 'Up to about four hours'], ['3', 'Länger ist egal', 'Longer is fine']] },
    { id: 'lv', t: ['Wie viel Erfahrung hast du?', 'How much experience do you have?'], o: [
      ['1', 'Einsteiger', 'Beginner'], ['2', 'Ich stelle gern Dinge ein', 'I like adjusting settings']] },
    { id: 'en', t: ['Wo wird das Teil benutzt?', 'Where will the part be used?'], o: [
      ['0', 'Drinnen, normale Raumtemperatur', 'Indoors, normal room temperature'], ['1', 'Warm oder belastet (Sonne am Fenster, Auto, Werkstatt)', 'Warm or loaded (sunny window, car, workshop)'], ['2', 'Draußen in Regen und Sonne', 'Outdoors in rain and sun']] }
  ];
  function ideasResult(a) {
    var env = +a.en, list = [];
    IDEAS.forEach(function (d) {
      if (d[5] > +a.tm || d[6] > +a.lv) return;
      var s = d[4].indexOf(a.w) > -1 ? 10 : -1;
      if (s < 0) return;
      s += (d[4][0] === a.w ? 2 : 0) - Math.abs(d[5] - +a.tm) * 0.3;
      list.push({ d: d, s: s, m: Math.max(d[7], env) });
    });
    list.sort(function (x, y) { return y.s - x.s; });
    if (!list.length) return '<p class="pf-none">' + TXT.none[I] + '</p>';
    var mk = ['pla', 'petg', 'asa'], note = [['', ''], ['Empfohlen: PETG (hitzebeständiger als PLA).', 'Recommended: PETG (more heat-resistant than PLA).'], ['Empfohlen: ASA (UV- und witterungsbeständig). PLA wird draußen spröde und verformt sich bei Hitze.', 'Recommended: ASA (UV- and weather-resistant). PLA turns brittle outdoors and deforms in heat.']];
    var h = '<h2>' + u('Ideen für dich', 'Ideas for you') + '</h2><ul class="pf-list">';
    list.slice(0, 8).forEach(function (r) {
      var d = r.d, k = mk[r.m];
      h += '<li class="pf-card"><h3><a href="' + (DE ? '/' + d[8] : '/en/' + d[9]) + '.html">' + esc(d[I]) + '</a></h3><p>' + esc(d[2 + I]) + '</p><p class="pf-why"><b>' + u('Material', 'Material') + ':</b> <a href="' + matLink(k) + '">' + MATS[k][0] + '</a>' + (note[r.m][I] ? ' · ' + esc(note[r.m][I]) : '') + '</p>' +
        '<p><a class="bv-btn" href="' + (DE ? '/' + d[8] : '/en/' + d[9]) + '.html">' + u('Im Generator öffnen', 'Open in generator') + '</a></p></li>';
    });
    return h + '</ul><p class="pf-next">' + u('Passend dazu: ', 'Also useful: ') + '<a href="' + (DE ? '/3d-druck-kostenrechner.html' : '/en/3d-print-cost-calculator.html') + '">' + u('Kostenrechner', 'Cost calculator') + '</a> · <a href="' + (DE ? '/generatoren.html' : '/en/generators.html') + '">' + u('Alle Generatoren', 'All generators') + '</a></p>';
  }

  // ---------- 2) Fehler-Check ----------
  // Symptom -> Ursachen in sinnvoller Reihenfolge, je [Ursache, Lösung] DE/EN, plus Materialhinweis
  var ERR = {
    first: { t: ['Die erste Schicht haftet nicht oder löst sich', 'First layer does not stick or comes loose'], c: [
      ['Düse zu hoch über dem Bett (Z-Offset)', 'Nozzle too high above the bed (Z offset)', 'Z-Offset oder automatische Kalibrierung neu einstellen, bis die Linien leicht ineinander gedrückt sind.', 'Redo the Z offset or auto calibration until the lines are slightly squished together.'],
      ['Bett schmutzig oder fettig', 'Bed dirty or greasy', 'Platte mit Spülmittel und Wasser reinigen, danach nicht mit den Fingern anfassen.', 'Clean the plate with dish soap and water, then do not touch it with your fingers.'],
      ['Bett oder Düse zu kalt', 'Bed or nozzle too cold', 'Bett um 5 °C erhöhen; Herstellerangaben der Rolle prüfen.', 'Raise the bed by 5 °C; check the manufacturer values on the spool.'],
      ['Erste Schicht zu schnell', 'First layer too fast', 'Geschwindigkeit der ersten Schicht auf etwa 20 bis 30 mm/s senken.', 'Reduce first-layer speed to about 20 to 30 mm/s.'],
      ['Feuchtes oder altes Filament', 'Wet or old filament', 'Filament trocknen (siehe Materialseite).', 'Dry the filament (see material page).']],
      mat: { pla: ['PLA haftet meist bei 50 bis 60 °C Bett.', 'PLA usually sticks at 50 to 60 °C bed.'], petg: ['PETG haftet bei zu geringem Abstand fast zu gut; Düse nicht zu tief setzen und Trennmittel wie Klebestift nutzen.', 'PETG can stick too well if the nozzle is too close; use a release layer such as glue stick.'], abs: ['ABS und ASA brauchen ein heißes Bett (um 90 bis 110 °C) und ein geschlossenes Gehäuse.', 'ABS and ASA need a hot bed (about 90 to 110 °C) and an enclosure.'], tpu: ['TPU langsam drucken, die erste Schicht noch langsamer.', 'Print TPU slowly, the first layer even slower.'] } },
    warp: { t: ['Ecken heben sich ab (Warping)', 'Corners lift (warping)'], c: [
      ['Zugluft oder zu kalte Umgebung', 'Draught or cold room', 'Drucker vor Zugluft schützen, bei ABS und ASA ein Gehäuse nutzen.', 'Shield the printer from draughts; use an enclosure for ABS and ASA.'],
      ['Bett zu kalt', 'Bed too cold', 'Betttemperatur nach Herstellerangabe erhöhen.', 'Raise bed temperature to the manufacturer value.'],
      ['Zu wenig Haftung an den Ecken', 'Too little grip at the corners', 'Brim (Rand) aktivieren und Bett reinigen.', 'Enable a brim and clean the bed.'],
      ['Lüfter zu stark', 'Fan too strong', 'Bauteilkühlung bei ABS und ASA stark reduzieren oder ausschalten.', 'Reduce or switch off part cooling for ABS and ASA.'],
      ['Große, flache Teile', 'Large flat parts', 'Teil drehen, Ecken abrunden oder Mouse Ears (kleine Scheiben) in den Ecken setzen.', 'Rotate the part, round the corners or add mouse ears in the corners.']],
      mat: { abs: ['ABS und ASA verziehen sich besonders stark; geschlossenes Gehäuse ist fast Pflicht.', 'ABS and ASA warp the most; an enclosure is nearly a must.'], pla: ['PLA verzieht sich selten; meist hilft ein sauberes Bett und ein Brim.', 'PLA rarely warps; a clean bed and a brim usually help.'] } },
    string: { t: ['Dünne Fäden zwischen Teilen (Stringing)', 'Thin strands between parts (stringing)'], c: [
      ['Filament feucht', 'Wet filament', 'Rolle trocknen (PLA etwa 45 bis 55 °C, PETG etwa 65 °C, jeweils mehrere Stunden), siehe Materialseite.', 'Dry the spool (PLA about 45 to 55 °C, PETG about 65 °C, several hours each), see material page.'],
      ['Düse zu heiß', 'Nozzle too hot', 'Temperatur in 5-°C-Schritten senken, bis die Fäden verschwinden.', 'Lower the temperature in 5 °C steps until the strands disappear.'],
      ['Retraction zu gering', 'Retraction too low', 'Rückzug erhöhen (Direct-Drive etwa 0,5 bis 2 mm, Bowden mehr) und Verfahrgeschwindigkeit erhöhen.', 'Increase retraction (direct drive about 0.5 to 2 mm, Bowden more) and raise travel speed.'],
      ['Zu viele Leerfahrten über offene Flächen', 'Too many travel moves over open areas', 'Im Slicer Leerfahrten vermeiden oder "Wipe" einschalten.', 'Enable travel avoidance or wipe in the slicer.']],
      mat: { petg: ['PETG fadet naturgemäß stärker; etwas niedrigere Temperatur und trockenes Filament helfen am meisten.', 'PETG strings more by nature; a slightly lower temperature and dry filament help most.'], tpu: ['Bei TPU Rückzug klein halten oder ausschalten.', 'With TPU keep retraction small or switch it off.'] } },
    under: { t: ['Lücken in den Wänden oder dünne, lückenhafte Schichten (Unterextrusion)', 'Gaps in walls or thin patchy layers (under-extrusion)'], c: [
      ['Düse teilweise verstopft', 'Nozzle partly clogged', 'Kalt ziehen (Cold Pull) oder Düse tauschen.', 'Do a cold pull or replace the nozzle.'],
      ['Temperatur zu niedrig oder Fluss zu hoch gefordert', 'Temperature too low or flow demanded too high', 'Temperatur um 5 bis 10 °C erhöhen oder die maximale Fließrate im Slicer senken.', 'Raise temperature by 5 to 10 °C or lower the maximum flow rate in the slicer.'],
      ['Filament feucht oder Rolle verhakt', 'Wet filament or tangled spool', 'Rolle trocknen und Lauf der Spule prüfen.', 'Dry the spool and check that it unwinds freely.'],
      ['Extruder rutscht oder Zahnrad verschmutzt', 'Extruder slipping or gear dirty', 'Extruderzahnrad reinigen, Anpressdruck prüfen.', 'Clean the extruder gear and check the tension.']], mat: {} },
    over: { t: ['Blobs, Pickel oder zu dicke Linien', 'Blobs, zits or lines too thick'], c: [
      ['Fluss oder Durchmesser falsch', 'Flow or diameter wrong', 'Filamentdurchmesser prüfen und Flussrate kalibrieren (Slicer-Test).', 'Check filament diameter and calibrate flow rate (slicer test).'],
      ['Nahtposition ungünstig', 'Seam position poor', 'Naht an eine unauffällige Ecke legen (Seam).', 'Place the seam on an inconspicuous corner.'],
      ['Zu heiß', 'Too hot', 'Temperatur etwas senken.', 'Lower the temperature slightly.'],
      ['Filament feucht', 'Wet filament', 'Trocknen, bei PETG und TPU besonders wichtig.', 'Dry it; especially important for PETG and TPU.']], mat: {} },
    shift: { t: ['Schichtversatz (Teil ist seitlich verschoben)', 'Layer shift (part is shifted sideways)'], c: [
      ['Riemen locker oder Riemenscheibe lose', 'Belt loose or pulley loose', 'Riemenspannung prüfen, Madenschrauben der Riemenscheiben festziehen.', 'Check belt tension and tighten the pulley set screws.'],
      ['Düse stößt an das Teil', 'Nozzle hits the part', 'Verwölbte Ecken beheben und "Z-Hop" aktivieren.', 'Fix curled corners and enable z-hop.'],
      ['Zu hohe Beschleunigung oder Geschwindigkeit', 'Acceleration or speed too high', 'Beschleunigung und Geschwindigkeit senken.', 'Lower acceleration and speed.'],
      ['Treiberstrom oder Kabel', 'Driver current or cable', 'Stecker und Kabel prüfen, Motorstrom nicht ohne Anleitung ändern.', 'Check plugs and cables; do not change motor current without instructions.']], mat: {} },
    layer: { t: ['Schichten trennen sich oder Teil bricht leicht', 'Layers separate or the part breaks easily'], c: [
      ['Düse zu kalt', 'Nozzle too cold', 'Temperatur um 5 bis 10 °C erhöhen.', 'Raise temperature by 5 to 10 °C.'],
      ['Zu viel Kühlung', 'Too much cooling', 'Lüfter bei PETG, ABS und ASA reduzieren.', 'Reduce the fan for PETG, ABS and ASA.'],
      ['Zu wenig Wände oder Füllung', 'Too few walls or too little infill', 'Mehr Wände (3 bis 4) statt nur mehr Füllung.', 'Use more walls (3 to 4) instead of just more infill.'],
      ['Filament feucht', 'Wet filament', 'Trocknen.', 'Dry it.'],
      ['Belastung entlang der Schichten', 'Load along the layers', 'Teil so drehen, dass die Last quer zu den Schichten wirkt.', 'Rotate the part so the load acts across the layers, not between them.']],
      mat: { abs: ['ABS und ASA brauchen ein warmes, geschlossenes Umfeld für gute Schichthaftung.', 'ABS and ASA need a warm, enclosed environment for good layer bonding.'] } },
    over2: { t: ['Überhänge oder Brücken hängen durch', 'Overhangs or bridges sag'], c: [
      ['Zu wenig Kühlung', 'Too little cooling', 'Bauteillüfter erhöhen (bei PLA bis 100 %).', 'Raise the part fan (up to 100 % for PLA).'],
      ['Zu heiß oder zu langsam', 'Too hot or too slow', 'Temperatur etwas senken und Brückengeschwindigkeit prüfen.', 'Lower the temperature a bit and check bridge speed.'],
      ['Überhang über etwa 60 Grad', 'Overhang above about 60 degrees', 'Stützen aktivieren oder das Teil anders ausrichten.', 'Enable supports or orient the part differently.']], mat: { pla: ['PLA lässt sich mit viel Kühlung am besten über Brücken bringen.', 'PLA bridges best with plenty of cooling.'] } },
    foot: { t: ['Untere Schichten stehen über (Elefantenfuß)', 'Bottom layers bulge out (elephant foot)'], c: [
      ['Bett zu heiß oder Düse zu nah', 'Bed too hot or nozzle too close', 'Betttemperatur um 5 °C senken und Z-Offset leicht erhöhen.', 'Lower the bed by 5 °C and raise the Z offset slightly.'],
      ['Erste Schichten zu stark gequetscht', 'First layers squished too much', 'Im Slicer "Elephant Foot Compensation" einstellen (etwa 0,1 bis 0,2 mm).', 'Set elephant foot compensation in the slicer (about 0.1 to 0.2 mm).']], mat: {} },
    z: { t: ['Wellen oder Rillen an den Wänden', 'Ripples or grooves on the walls'], c: [
      ['Zu hohe Beschleunigung oder Resonanzen (Ghosting)', 'Acceleration too high or resonance (ghosting)', 'Beschleunigung senken, Input Shaping oder Resonanzkalibrierung nutzen, wenn vorhanden.', 'Lower acceleration; use input shaping or resonance calibration if available.'],
      ['Spiel in Führungen oder Riemen', 'Play in guides or belts', 'Rollen, Exzenter und Riemen auf Spiel prüfen.', 'Check wheels, eccentrics and belts for play.'],
      ['Schwankende Temperatur oder Fluss', 'Fluctuating temperature or flow', 'Filament trocknen, Temperatur stabil halten.', 'Dry filament and keep temperature stable.']], mat: {} }
  };
  var Q2 = [
    { id: 's', t: ['Was siehst du?', 'What do you see?'], o: Object.keys(ERR).map(function (k) { return [k, ERR[k].t[0], ERR[k].t[1]]; }) },
    { id: 'm', t: ['Welches Material druckst du?', 'Which material are you printing?'], o: [['pla', 'PLA', 'PLA'], ['petg', 'PETG', 'PETG'], ['abs', 'ABS oder ASA', 'ABS or ASA'], ['tpu', 'TPU', 'TPU'], ['x', 'Anderes', 'Other']] }
  ];
  function errResult(a) {
    var e = ERR[a.s], h = '<h2>' + u('Mögliche Ursachen, der Reihe nach prüfen', 'Possible causes, check in this order') + '</h2><ol class="pf-list">';
    e.c.forEach(function (c, i) { h += '<li class="pf-card"><h3>' + (i + 1) + '. ' + esc(c[I]) + '</h3><p>' + esc(c[2 + I]) + '</p></li>'; });
    h += '</ol>';
    var m = e.mat[a.m]; if (m) h += '<p class="pf-why"><b>' + u('Zu deinem Material', 'For your material') + ':</b> ' + esc(m[I]) + '</p>';
    h += '<p class="pf-next">' + u('Mehr dazu: ', 'More: ') + '<a href="' + (DE ? '/3d-druck-lexikon.html' : '/en/3d-print-lexicon.html') + '">' + u('Lexikon', 'Lexicon') + '</a> · <a href="' + (DE ? '/slicer-einstellungen-helfer.html' : '/en/slicer-settings-helper.html') + '">' + u('Slicer-Helfer', 'Slicer helper') + '</a> · <a href="' + (DE ? '/materialien/' : '/en/materials/') + '">' + u('Materialien', 'Materials') + '</a></p>';
    return h;
  }

  // ---------- 3) Materialwahl mit Hitze-Skala ----------
  // HDT-Werte wie auf den Materialseiten (Bereich in °C): Orientierung, keine Garantie.
  var MT = {
    pla: { hdt: [55, 60], tough: 1, flex: 0, uv: 0, ease: 3, enc: 0, note: ['Einfach, günstig, maßhaltig; wird ab etwa 55 bis 60 °C weich.', 'Easy, cheap, dimensionally accurate; softens from about 55 to 60 °C.'] },
    petg: { hdt: [69, 78], tough: 2, flex: 0, uv: 1, ease: 2, enc: 0, note: ['Zäher als PLA, etwas hitze- und wasserbeständiger, neigt zu Fäden.', 'Tougher than PLA, somewhat more heat- and water-resistant, tends to string.'] },
    abs: { hdt: [87, 106], tough: 2, flex: 0, uv: 0, ease: 1, enc: 1, note: ['Hitzebeständig und zäh, braucht Gehäuse und Belüftung, nicht UV-stabil.', 'Heat-resistant and tough, needs an enclosure and ventilation, not UV-stable.'] },
    asa: { hdt: [100, 103], tough: 2, flex: 0, uv: 3, ease: 1, enc: 1, note: ['Wie ABS, aber UV- und witterungsbeständig: erste Wahl für draußen.', 'Like ABS but UV- and weather-resistant: first choice for outdoors.'] },
    tpu: { hdt: [0, 0], tough: 2, flex: 3, uv: 1, ease: 1, enc: 0, note: ['Flexibel und abriebfest; langsam drucken, für Dichtungen, Puffer und Hüllen.', 'Flexible and abrasion-resistant; print slowly, for seals, bumpers and cases.'] },
    pc: { hdt: [111, 117], tough: 3, flex: 0, uv: 1, ease: 0, enc: 1, note: ['Sehr hitze- und schlagfest, aber anspruchsvoll (hohe Temperaturen, trocknen).', 'Very heat- and impact-resistant but demanding (high temperatures, drying).'] },
    pa: { hdt: [111, 111], tough: 3, flex: 1, uv: 1, ease: 0, enc: 1, note: ['Sehr zäh und verschleißfest, nimmt Wasser auf: trocknen und gut lagern (Wert für CoPA, getempert).', 'Very tough and wear-resistant, absorbs water: dry and store well (value for annealed CoPA).'] }
  };
  var Q3 = [
    { id: 'h', t: ['Welche Temperatur muss das Teil aushalten?', 'What temperature must the part withstand?'], o: [
      ['50', 'Nur Raumtemperatur (bis etwa 50 °C)', 'Room temperature only (up to about 50 °C)'], ['70', 'Sonne am Fenster oder warmes Auto (bis etwa 70 °C)', 'Sunny window or warm car (up to about 70 °C)'], ['95', 'Heiß, etwa nahe Motoren oder Heizung (bis etwa 95 °C)', 'Hot, e.g. near motors or heaters (up to about 95 °C)'], ['110', 'Sehr heiß (über 100 °C)', 'Very hot (above 100 °C)']] },
    { id: 'o', t: ['Kommt das Teil nach draußen?', 'Will the part be used outdoors?'], o: [['0', 'Nein, nur drinnen', 'No, indoors only'], ['1', 'Ja, Sonne und Regen', 'Yes, sun and rain']] },
    { id: 'f', t: ['Muss es biegsam sein?', 'Does it need to be flexible?'], o: [['0', 'Nein, steif', 'No, rigid'], ['1', 'Ja, gummiartig', 'Yes, rubbery']] },
    { id: 's', t: ['Wie stark wird es belastet?', 'How heavily is it loaded?'], o: [['1', 'Kaum, Deko oder Halter', 'Barely, decoration or holders'], ['2', 'Mittel, Alltagsteile', 'Medium, everyday parts'], ['3', 'Stark, schlag- oder verschleißfest', 'Heavy, impact- or wear-resistant']] },
    { id: 'p', t: ['Welcher Drucker steht bereit?', 'Which printer do you have?'], o: [['0', 'Offen, ohne Gehäuse', 'Open, no enclosure'], ['1', 'Geschlossen oder mit Gehäuse', 'Enclosed or with an enclosure']] },
    { id: 'e', t: ['Wie erfahren bist du?', 'How experienced are you?'], o: [['1', 'Einsteiger', 'Beginner'], ['2', 'Etwas Erfahrung', 'Some experience'], ['3', 'Fortgeschritten', 'Advanced']] }
  ];
  function scaleHtml() {
    var order = ['pla', 'petg', 'abs', 'asa', 'pc'], h = '<div class="mw-scale" role="img" aria-label="' + u('Hitzebeständigkeit (HDT) im Vergleich', 'Heat resistance (HDT) compared') + '">';
    order.forEach(function (k) { var m = MT[k], lo = m.hdt[0], hi = m.hdt[1]; h += '<div class="mw-row"><span class="mw-n">' + MATS[k][0] + '</span><span class="mw-bar"><i style="width:' + Math.round(hi / 120 * 100) + '%"></i></span><span class="mw-v">' + (lo === hi ? lo : lo + '–' + hi) + ' °C</span></div>'; });
    return h + '</div>';
  }
  function matResult(a) {
    var need = +a.h, out = +a.o, flex = +a.f, load = +a.s, enc = +a.p, ex = +a.e, list = [];
    Object.keys(MT).forEach(function (k) {
      var m = MT[k], s = 0, why = [];
      if (flex) { if (k !== 'tpu') return; s += 10; why.push(['Biegsam wie Gummi', 'Flexible like rubber']); }
      else if (k === 'tpu') return;
      if (m.hdt[1] && m.hdt[0] < need - 5 && k !== 'tpu') { if (m.hdt[0] + 6 < need) return; s -= 3; }
      if (m.enc > enc) { s -= 6; }
      if (out) { if (m.uv >= 3) { s += 8; why.push(['UV- und witterungsfest', 'UV- and weather-resistant']); } else if (m.uv === 1) s -= 2; else s -= 6; }
      if (!flex) { if (load === 3) { s += m.tough * 2; if (m.tough >= 3) why.push(['Sehr zäh', 'Very tough']); } else if (load === 2) s += m.tough; }
      s += (ex >= 3 ? 0 : (ex === 2 ? m.ease - 1 : m.ease * 1.5));
      if (need <= 50 && load === 1 && !out) s += 2 * (m.ease === 3 ? 1 : 0);
      if (m.hdt[1] >= need + 10) { s += 2; why.push(['Reichlich Hitzereserve', 'Plenty of heat margin']); }
      list.push({ k: k, s: s, why: why });
    });
    list.sort(function (x, y) { return y.s - x.s; });
    if (!list.length) return '<p class="pf-none">' + TXT.none[I] + '</p>';
    var h = '<h2>' + u('Deine Material-Empfehlung', 'Your material recommendation') + '</h2><ol class="pf-list">';
    list.slice(0, 3).forEach(function (r) {
      var m = MT[r.k];
      h += '<li class="pf-card"><h3><a href="' + matLink(r.k) + '">' + MATS[r.k][0] + '</a></h3><p>' + esc(m.note[I]) + '</p>' + (r.why.length ? '<p class="pf-why"><b>' + u('Warum', 'Why') + ':</b> ' + r.why.map(function (w) { return esc(w[I]); }).join(', ') + '.</p>' : '') + (m.enc > enc ? '<p><b>' + u('Beachte', 'Keep in mind') + ':</b> ' + u('Dafür ist ein Gehäuse empfehlenswert; ohne wird es schwierig.', 'An enclosure is recommended for this; it is hard without one.') + '</p>' : '') + '</li>';
    });
    h += '</ol><h3>' + u('Hitze-Skala', 'Heat scale') + '</h3>' + scaleHtml() + '<p class="md-note">' + u('Die Werte sind die Wärmeformbeständigkeit (HDT) laut Hersteller- und Datenblattangaben, also Richtwerte unter Last, keine Garantie. Dauerbelastung nahe dem Wert verformt Teile.', 'Values are the heat deflection temperature (HDT) from manufacturer data sheets, so guide values under load, not a guarantee. Continuous load near the value deforms parts.') + '</p><p class="pf-next">' + u('Weiter: ', 'Next: ') + '<a href="' + (DE ? '/materialien/' : '/en/materials/') + '">' + u('Alle Materialien', 'All materials') + '</a> · <a href="' + (DE ? '/filament-datenbank.html' : '/en/filament-database.html') + '">' + u('Filament-Datenbank', 'Filament database') + '</a></p>';
    return h;
  }

  var root = document.getElementById('gtApp');
  if (!root) return;
  var tool = root.getAttribute('data-tool');
  if (tool === 'ideas') form(root, Q1, ideasResult);
  else if (tool === 'errors') form(root, Q2, errResult, u('Ursachen anzeigen', 'Show causes'));
  else if (tool === 'matwiz') { form(root, Q3, matResult); }
})();
