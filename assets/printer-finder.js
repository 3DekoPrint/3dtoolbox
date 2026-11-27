/* 3DToolBox Drucker-Finder: Fragebogen im Browser, keine Daten verlassen die Seite. */
(function () {
  'use strict';
  var DE = document.documentElement.lang !== 'en';
  // Preise: grobe Richtwerte in Euro (Straßenpreise schwanken stark). vol = Bauraum in mm.
  // multi: 0 kein Mehrfarbsystem, 1 Zusatz möglich, 2 Mehrfarbsystem vom Hersteller. hard: 0 nur PLA/PETG/TPU, 1 Gehäuse (ABS/ASA), 2 zusätzlich CF-tauglich.
  var PR = [
    { n: 'Bambu Lab A1 mini', v: [180, 180, 180], p: [190, 330], enc: 0, multi: 2, hard: 0, ease: 3, tink: 1, quiet: 2, speed: 2,
      pro: ['Sehr einfacher Einstieg, kompakt', 'Easiest entry, compact'], con: ['Kleiner Bauraum, offener Aufbau', 'Small build volume, open frame'] },
    { n: 'Bambu Lab A1', v: [256, 256, 256], p: [280, 500], enc: 0, multi: 2, hard: 0, ease: 3, tink: 1, quiet: 2, speed: 3,
      pro: ['Einfach, viel Bauraum fürs Geld, Mehrfarbe möglich', 'Easy, lots of volume for the money, multicolour possible'], con: ['Offen: ABS/ASA wegen Verzug und Dämpfen ungeeignet', 'Open: not suited to ABS/ASA (warping, fumes)'] },
    { n: 'Bambu Lab P1S', v: [256, 256, 256], p: [450, 750], enc: 1, multi: 2, hard: 1, ease: 3, tink: 1, quiet: 2, speed: 3,
      pro: ['Geschlossen, zuverlässig, Mehrfarbe mit AMS', 'Enclosed, reliable, multicolour with AMS'], con: ['Wenig offen für Eigenumbauten, geschlossenes Hersteller-System', 'Limited for modding, closed vendor ecosystem'] },
    { n: 'Elegoo Centauri Carbon', v: [256, 256, 256], p: [280, 450], enc: 1, multi: 1, hard: 2, ease: 3, tink: 1, quiet: 2, speed: 3,
      pro: ['Geschlossen mit gehärteter Düse zum kleinen Preis', 'Enclosed with hardened nozzle at a low price'], con: ['Neuere Plattform, kleinere Community', 'Newer platform, smaller community'] },
    { n: 'Prusa Core One', v: [250, 220, 270], p: [900, 1400], enc: 1, multi: 1, hard: 1, ease: 3, tink: 3, quiet: 3, speed: 3,
      pro: ['Geschlossen, offen dokumentiert, reparaturfreundlich', 'Enclosed, openly documented, easy to repair'], con: ['Höherer Preis, Mehrfarbe nur über Zusatz', 'Higher price, multicolour only via add-on'] },
    { n: 'Prusa MK4S', v: [250, 210, 220], p: [800, 1100], enc: 0, multi: 1, hard: 0, ease: 3, tink: 3, quiet: 2, speed: 2,
      pro: ['Bewährt, gut zu warten, viele Ersatzteile', 'Proven, easy to maintain, many spare parts'], con: ['Offen, langsamer als CoreXY, Mehrfarbe nur über Zusatz', 'Open frame, slower than CoreXY, multicolour only via add-on'] },
    { n: 'Prusa MINI+', v: [180, 180, 180], p: [400, 520], enc: 0, multi: 0, hard: 0, ease: 2, tink: 2, quiet: 3, speed: 1,
      pro: ['Kompakt, leise, solide', 'Compact, quiet, solid'], con: ['Kleiner Bauraum, wenig Leistung für den Preis', 'Small volume, modest performance for the price'] },
    { n: 'Creality Ender-3 V3 SE', v: [220, 220, 250], p: [150, 240], enc: 0, multi: 0, hard: 0, ease: 2, tink: 3, quiet: 2, speed: 2,
      pro: ['Sehr günstiger Einstieg, riesige Community', 'Very cheap entry, huge community'], con: ['Mehr Einstellarbeit, kein Gehäuse', 'More tweaking, no enclosure'] },
    { n: 'Creality K1C', v: [220, 220, 250], p: [300, 480], enc: 1, multi: 0, hard: 2, ease: 2, tink: 1, quiet: 1, speed: 3,
      pro: ['Schnell, geschlossen, CF-tauglich zum fairen Preis', 'Fast, enclosed, CF-capable at a fair price'], con: ['Eher laut, Bauraum mittel', 'Fairly loud, medium volume'] },
    { n: 'Creality K2 Plus', v: [350, 350, 350], p: [1000, 1500], enc: 1, multi: 2, hard: 2, ease: 2, tink: 1, quiet: 1, speed: 3,
      pro: ['Sehr großer Bauraum, geschlossen, Mehrfarbsystem', 'Very large volume, enclosed, multicolour system'], con: ['Hoher Preis, groß und schwer', 'High price, big and heavy'] },
    { n: 'Sovol SV08', v: [350, 350, 345], p: [450, 700], enc: 0, multi: 0, hard: 0, ease: 1, tink: 3, quiet: 1, speed: 3,
      pro: ['Großer Bauraum, bastelfreundliche Technik, günstig', 'Large volume, tinker-friendly, good value'], con: ['Nichts für Einsteiger, Aufbau und Einrichtung nötig', 'Not for beginners, assembly and setup needed'] },
    { n: 'Anycubic Kobra S1 Combo', v: [250, 250, 250], p: [400, 600], enc: 1, multi: 2, hard: 1, ease: 2, tink: 1, quiet: 2, speed: 3,
      pro: ['Geschlossen, Mehrfarbsystem im Set', 'Enclosed, multicolour system included'], con: ['Kleinere Community als Bambu oder Prusa', 'Smaller community than Bambu or Prusa'] }
  ];
  var Q = [
    { id: 'exp', t: ['Wie viel Erfahrung hast du?', 'How much experience do you have?'], o: [
      ['1', 'Einsteiger, es soll einfach laufen', 'Beginner, it should just work'], ['2', 'Etwas Erfahrung', 'Some experience'], ['3', 'Fortgeschritten, ich bastle gern', 'Advanced, I like to tinker']] },
    { id: 'bud', t: ['Was darf der Drucker ungefähr kosten?', 'Roughly what is your budget?'], o: [
      ['300', 'bis 300 €', 'up to 300 €'], ['650', 'bis 650 €', 'up to 650 €'], ['1200', 'bis 1.200 €', 'up to 1,200 €'], ['9999', 'egal, es soll passen', 'no limit, it should fit']] },
    { id: 'col', t: ['Brauchst du Mehrfarbdruck?', 'Do you need multicolour printing?'], o: [
      ['0', 'Nein, eine Farbe reicht', 'No, one colour is enough'], ['1', 'Wäre schön', 'Nice to have'], ['2', 'Ja, wichtig', 'Yes, important']] },
    { id: 'mat', t: ['Welche Materialien willst du drucken?', 'Which materials do you want to print?'], o: [
      ['0', 'PLA, PETG, TPU', 'PLA, PETG, TPU'], ['1', 'Auch ABS oder ASA (stabil, wetterfest)', 'Also ABS or ASA (tough, weatherproof)'], ['2', 'Auch Carbon-Filamente (CF)', 'Also carbon-fibre filaments (CF)']] },
    { id: 'size', t: ['Wie groß sollen die Teile werden?', 'How large will your parts be?'], o: [
      ['0', 'Klein bis mittel (bis etwa 18 cm)', 'Small to medium (up to about 18 cm)'], ['1', 'Mittel bis groß (bis etwa 25 cm)', 'Medium to large (up to about 25 cm)'], ['2', 'Sehr groß (30 cm und mehr)', 'Very large (30 cm and more)']] },
    { id: 'pri', t: ['Was ist dir am wichtigsten?', 'What matters most to you?'], o: [
      ['ease', 'Wenig Aufwand, es soll zuverlässig laufen', 'Low effort, it should run reliably'], ['quiet', 'Leise, steht im Wohnraum', 'Quiet, sits in a living space'], ['speed', 'Hohe Geschwindigkeit', 'High speed'], ['tink', 'Offene Technik zum Basteln und Reparieren', 'Open tech for tinkering and repair']] }
  ];
  var TXT = {
    go: ['Empfehlung anzeigen', 'Show recommendation'], again: ['Neu starten', 'Start over'], need: ['Bitte beantworte alle Fragen.', 'Please answer all questions.'],
    h: ['Deine Top 3', 'Your top 3'], why: ['Warum er passt', 'Why it fits'], pro: ['Stärke', 'Strength'], con: ['Beachte', 'Keep in mind'],
    vol: ['Bauraum', 'Build volume'], price: ['Richtwert', 'Guide price'], enc: ['Gehäuse', 'Enclosure'], yes: ['ja', 'yes'], no: ['nein', 'no'],
    none: ['Mit diesen Angaben passt kein Drucker aus meiner Liste. Erhöhe das Budget oder lockere eine Anforderung.', 'No printer on my list fits these answers. Raise the budget or relax a requirement.'],
    nxt: ['Passende Werkzeuge:', 'Useful tools:'], cost: ['Kostenrechner', 'Cost calculator'], mat: ['Materialien', 'Materials'], bed: ['Druckbett-Vorschau', 'Print bed preview']
  };
  var I = DE ? 0 : 1;
  var L = DE ? { cost: '/3d-druck-kostenrechner.html', mat: '/materialien/', bed: '/druckbett-vorschau.html' } : { cost: '/en/3d-print-cost-calculator.html', mat: '/en/materials/', bed: '/en/print-bed-preview.html' };
  function t(k) { return TXT[k][I]; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function eur(n) { return n.toLocaleString(DE ? 'de-DE' : 'en-US') + ' €'; }

  function score(p, a) {
    var s = 0, why = [], limit = +a.bud;
    if (p.p[0] > limit) return null;
    if (p.p[1] <= limit) s += 1;
    var big = +a.size, mx = Math.max(p.v[0], p.v[1]), mn = Math.min(p.v[0], p.v[1]);
    if (big === 2) { if (mx < 300) return null; s += 4; why.push(['Sehr großer Bauraum', 'Very large build volume']); }
    else if (big === 1) { if (mn < 240) { s -= 4; } else { s += 3; why.push(['Bauraum für größere Teile', 'Build volume for larger parts']); } }
    else if (mx >= 240) s += 1;
    var col = +a.col;
    if (col === 2) { if (p.multi === 0) return null; s += p.multi === 2 ? 6 : 1; if (p.multi === 2) why.push(['Mehrfarbsystem vom Hersteller', 'First-party multicolour system']); else why.push(['Mehrfarbdruck per Zusatz möglich', 'Multicolour possible via add-on']); }
    else if (col === 1) s += p.multi * 1.5;
    var m = +a.mat;
    if (m === 1) { if (!p.enc) return null; s += 4; why.push(['Gehäuse für ABS und ASA', 'Enclosure for ABS and ASA']); }
    if (m === 2) { if (p.hard < 2) { if (!p.enc) return null; s -= 3; } else { s += 5; why.push(['Für Carbon-Filamente ausgelegt', 'Designed for carbon-fibre filaments']); } }
    var e = +a.exp;
    if (e === 1) { s += p.ease * 2.5; if (p.ease === 3) why.push(['Besonders einfach zu bedienen', 'Particularly easy to use']); if (p.tink === 3) s -= 1; }
    else if (e === 3) s += p.tink * 1.5;
    else s += p.ease;
    var pri = a.pri;
    if (pri === 'ease') { s += p.ease * 2; if (p.ease === 3) why.push(['Läuft zuverlässig ohne viel Einstellarbeit', 'Runs reliably without much tweaking']); }
    if (pri === 'quiet') { s += p.quiet * 2.5; if (p.quiet >= 3) why.push(['Vergleichsweise leise', 'Comparatively quiet']); }
    if (pri === 'speed') { s += p.speed * 2.5; if (p.speed === 3) why.push(['Hohe Druckgeschwindigkeit', 'High print speed']); }
    if (pri === 'tink') { s += p.tink * 3; if (p.tink === 3) why.push(['Offene, gut dokumentierte Technik', 'Open, well-documented technology']); }
    return { s: s, why: why };
  }

  function render(root) {
    var form = '';
    Q.forEach(function (q) {
      form += '<fieldset class="pf-q"><legend>' + esc(q.t[I]) + '</legend><div class="pf-opts">';
      q.o.forEach(function (o, i) {
        form += '<label class="pf-o"><input type="radio" name="' + q.id + '" value="' + o[0] + '"><span>' + esc(o[I + 1]) + '</span></label>';
      });
      form += '</div></fieldset>';
    });
    root.innerHTML = '<form class="pf-form" novalidate>' + form + '<div class="pf-acts"><button type="submit" class="bv-btn bv-main">' + t('go') + '</button><button type="reset" class="bv-btn">' + t('again') + '</button></div><p class="pf-msg" role="status" aria-live="polite"></p></form><div class="pf-res" aria-live="polite"></div>';
    var f = root.querySelector('form'), msg = root.querySelector('.pf-msg'), res = root.querySelector('.pf-res');
    f.addEventListener('reset', function () { res.innerHTML = ''; msg.textContent = ''; });
    f.addEventListener('submit', function (ev) {
      ev.preventDefault();
      var a = {}, ok = true;
      Q.forEach(function (q) { var c = f.querySelector('input[name="' + q.id + '"]:checked'); if (c) a[q.id] = c.value; else ok = false; });
      if (!ok) { msg.textContent = t('need'); return; }
      msg.textContent = '';
      var list = [];
      PR.forEach(function (p) { var r = score(p, a); if (r) list.push({ p: p, s: r.s, why: r.why }); });
      list.sort(function (x, y) { return y.s - x.s; });
      if (!list.length) { res.innerHTML = '<p class="pf-none">' + t('none') + '</p>'; return; }
      var h = '<h2>' + t('h') + '</h2><ol class="pf-list">';
      list.slice(0, 3).forEach(function (r) {
        var p = r.p;
        h += '<li class="pf-card"><h3>' + esc(p.n) + '</h3><dl class="pf-facts"><div><dt>' + t('vol') + '</dt><dd>' + p.v.join(' × ') + ' mm</dd></div><div><dt>' + t('enc') + '</dt><dd>' + (p.enc ? t('yes') : t('no')) + '</dd></div><div><dt>' + t('price') + '</dt><dd>' + eur(p.p[0]) + ' bis ' + eur(p.p[1]) + '</dd></div></dl>';
        if (r.why.length) h += '<p class="pf-why"><b>' + t('why') + ':</b> ' + r.why.map(function (w) { return esc(w[I]); }).join(', ') + '.</p>';
        h += '<p><b>' + t('pro') + ':</b> ' + esc(p.pro[I]) + '</p><p><b>' + t('con') + ':</b> ' + esc(p.con[I]) + '</p></li>';
      });
      h += '</ol><p class="pf-next">' + t('nxt') + ' <a href="' + L.cost + '">' + t('cost') + '</a> · <a href="' + L.mat + '">' + t('mat') + '</a> · <a href="' + L.bed + '">' + t('bed') + '</a></p>';
      res.innerHTML = h;
      res.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }
  var root = document.getElementById('pfApp');
  if (root) render(root);
})();
