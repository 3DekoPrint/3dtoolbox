/* Skadis-kompatible Halter: Haken, Ablage und Kabelführung mit Haltelaschen für Lochplatten mit 5 x 15 mm Schlitzen. Liegend gedruckt. */
GenKit.define({
  id: 'skadis', file: 'skadis-halter',
  fname: function (p) { return p.type + p.tabs; },
  meta: {
    cat: 'storage', slug: { de: 'skadis-halter-generator', en: 'skadis-holder-generator' },
    title: { de: 'Skadis-Halter-Generator: Haken, Ablagen & Kabelführung als STL/3MF (kostenlos)', en: 'Skadis Holder Generator: hooks, shelves & cable guides as STL/3MF (free)' },
    h1: { de: 'Halter für Lochplatten (Skadis-kompatibel)', en: 'Holders for pegboards (Skadis-compatible)' },
    sub: { de: 'Haken, Ablagen und Kabelführungen mit Haltelaschen für Lochplatten mit 5 × 15 mm Schlitzen im 40-mm-Raster: Maße einstellen, STL oder 3MF herunterladen.', en: 'Hooks, shelves and cable guides with mounting tabs for pegboards with 5 × 15 mm slots on a 40 mm grid: set the size, download STL or 3MF.' },
    desc: { de: 'Kostenloser Generator für Halter, die in Skadis-kompatible Lochplatten (5 x 15 mm Schlitze, 40-mm-Raster, 5 mm Platte) passen: Haken, Ablage, Kabelführung. Export als STL und 3MF.', en: 'Free generator for holders that fit Skadis-compatible pegboards (5 x 15 mm slots, 40 mm grid, 5 mm board): hook, shelf, cable guide. Export as STL and 3MF.' },
    tag: { de: 'Aufbewahren', en: 'Storage' },
    intro: { de: ['Die Haltelaschen werden für Lochplatten mit Schlitzen von 5 × 15 mm, 40 mm Raster und 5 mm Plattenstärke berechnet, wie sie bei IKEA SKÅDIS und kompatiblen Platten üblich sind. Messe vor dem Druck deine Platte nach: Maße können je Hersteller und Charge abweichen.', 'Du wählst Haken, Ablage oder eine senkrechte Kabelführung. Mit zwei Laschen im Abstand von 40 mm hält der Halter auch größere Lasten.', 'Dies ist ein unabhängiges Werkzeug von 3DToolBox und steht in keiner Verbindung zu IKEA.'], en: ['The mounting tabs are calculated for pegboards with 5 × 15 mm slots, a 40 mm grid and a 5 mm board, as common with IKEA SKÅDIS and compatible boards. Measure your board before printing: sizes can vary by maker and batch.', 'Choose a hook, a shelf or a vertical cable guide. With two tabs 40 mm apart the holder also carries heavier loads.', 'This is an independent tool by 3DToolBox and is not affiliated with IKEA.'] },
    notes: { de: ['Auf der Seite liegend drucken (wie in der Vorschau), ohne Stützen. Der Haltefuß hinter der Platte überbrückt nur wenige Millimeter.', 'PETG, 4 Wände, mindestens 40 % Füllung. PLA kriecht unter Dauerlast und im warmen Raum.', 'Sitzt die Lasche zu stramm im Schlitz, erhöhe das Spiel um 0,05 mm; wackelt sie, verringere es.', 'Zuerst ein kurzes Testteil drucken (nur Lasche) und an der echten Platte prüfen.'], en: ['Print lying on its side (as in the preview), without supports. The foot behind the board only bridges a few millimetres.', 'PETG, 4 walls, at least 40 % infill. PLA creeps under constant load and in warm rooms.', 'If the tab is too tight in the slot, raise the clearance by 0.05 mm; if it wobbles, lower it.', 'Print a short test piece first (tab only) and check it on your real board.'] },
    faq: { de: [['Passt der Halter auf meine Lochplatte?', 'Er passt auf Platten mit Schlitzen von 5 × 15 mm im 40-mm-Raster und 5 mm Stärke. Prüfe das an deiner Platte, bevor du viel druckst.'], ['Wie hängt der Halter ein?', 'Die Lasche schiebst du leicht schräg durch den Schlitz und lässt den Halter nach unten sinken. Der Fuß hinter der Platte hält ihn dann fest.'], ['Wann zwei Laschen?', 'Für schwere Dinge und Ablagen. Die Laschen sitzen im Abstand von 40 mm übereinander, so wie die Schlitze in einer Spalte.']], en: [['Does the holder fit my pegboard?', 'It fits boards with 5 × 15 mm slots on a 40 mm grid and a 5 mm thickness. Check this on your board before printing a lot.'], ['How does the holder hang in?', 'Tilt the tab slightly through the slot and let the holder drop down. The foot behind the board then holds it.'], ['When two tabs?', 'For heavy things and shelves. The tabs sit 40 mm apart one above the other, like the slots in one column.']] }
  },
  groups: [
    { title: { de: 'Befestigung', en: 'Mounting' }, items: [
      { k: 'tol', t: 'num', min: 0.1, max: 0.6, step: 0.05, def: 0.25, unit: 'mm', label: { de: 'Spiel an der Lasche', en: 'Tab clearance' } },
      { k: 'tabs', t: 'sel', def: '1', str: true, label: { de: 'Laschen', en: 'Tabs' }, opts: [['1', { de: 'Eine Lasche', en: 'One tab' }], ['2', { de: 'Zwei Laschen (40 mm Abstand)', en: 'Two tabs (40 mm apart)' }]] },
      { k: 'W', t: 'num', min: 8, max: 80, step: 0.5, def: 20, unit: 'mm', label: { de: 'Breite der Platte', en: 'Plate width' } }
    ] },
    { title: { de: 'Halter', en: 'Holder' }, items: [
      { k: 'type', t: 'sel', def: 'hook', str: true, label: { de: 'Typ', en: 'Type' }, opts: [['hook', { de: 'Haken', en: 'Hook' }], ['shelf', { de: 'Ablage', en: 'Shelf' }], ['cable', { de: 'Kabelführung (senkrecht)', en: 'Cable guide (vertical)' }]] },
      { k: 'reach', t: 'num', min: 15, max: 120, step: 1, def: 40, unit: 'mm', label: { de: 'Ausladung', en: 'Reach' }, show: function (p) { return p.type !== 'cable'; } },
      { k: 'lip', t: 'num', min: 4, max: 60, step: 1, def: 14, unit: 'mm', label: { de: 'Höhe der Spitze / des Randes', en: 'Tip / rim height' }, show: function (p) { return p.type !== 'cable'; } },
      { k: 'th', t: 'num', min: 3, max: 12, step: 0.5, def: 5, unit: 'mm', label: { de: 'Materialstärke', en: 'Material thickness' } },
      { k: 'cd', t: 'num', min: 3, max: 25, step: 0.5, def: 6, unit: 'mm', label: { de: 'Kabeldurchmesser', en: 'Cable diameter' }, show: function (p) { return p.type === 'cable'; } },
      { k: 'H', t: 'num', min: 20, max: 140, step: 1, def: 60, unit: 'mm', label: { de: 'Höhe der Platte / Länge der Führung', en: 'Plate height / guide length' } }
    ] }
  ],
  presets: [
    { label: { de: 'Haken (Jacke, Tasche)', en: 'Hook (jacket, bag)' }, v: { type: 'hook', tabs: '1', reach: 40, lip: 14, W: 14, H: 30 } },
    { label: { de: 'Kleine Ablage', en: 'Small shelf' }, v: { type: 'shelf', tabs: '2', reach: 40, lip: 12, W: 40, H: 60 } },
    { label: { de: 'Kabelführung für USB-Kabel', en: 'Cable guide for USB cable' }, v: { type: 'cable', tabs: '2', cd: 5, H: 60, W: 14 } },
    { label: { de: 'Kabelführung für Netzkabel', en: 'Cable guide for mains cable' }, v: { type: 'cable', tabs: '2', cd: 8, H: 80, W: 16 } }
  ],
  build: function (p, H) {
    var m = H.M, CS = m.CrossSection, Mf = m.Manifold, SL = 5, SH = 15, BT = 5, tol = p.tol;
    var tw = SL - 2 * tol, tabH = SH - 2 * tol, ft = 2.4, drop = 10, pt = Math.max(p.th, 4), two = p.tabs === '2';
    var Hh = Math.max(p.H, two ? 62 : 22, p.type === 'shelf' ? p.lip + p.th + 6 : 0), W = Math.max(p.W, tw + 6);
    // Profil in der XY-Ebene (x = Tiefe, y = Höhe), Extrusion entlang z (Breite). Platte vorn, Platte der Lochplatte bei x < 0.
    var plate = Mf.cube([pt, Hh, W], false);
    var parts = [plate];
    var ys = two ? [Hh / 2 - 20, Hh / 2 + 20] : [Hh / 2];
    ys.forEach(function (yc) {
      var y0 = yc - tabH / 2;
      var tab = Mf.cube([BT + 0.02, tabH, tw], false).translate([-BT, y0, W / 2 - tw / 2]);
      var foot = Mf.cube([ft, tabH + drop, tw], false).translate([-BT - ft, y0 - drop, W / 2 - tw / 2]);
      parts.push(tab, foot);
    });
    var body = parts[0], i;
    for (i = 1; i < parts.length; i++) body = body.add(parts[i]);
    var th = p.th;
    if (p.type === 'hook' || p.type === 'shelf') {
      var yb = p.type === 'hook' ? Hh / 2 - th / 2 : 0, x1 = pt + p.reach;
      var prof = CS.square([p.reach + 0.01, th], false).translate([pt - 0.01, yb]).add(CS.square([th, th + p.lip], false).translate([x1 - th, yb]));
      var g = Math.min(p.reach * 0.5, 20);
      prof = prof.add(CS.ofPolygons([[[pt - 0.01, yb + th], [pt + g, yb + th + 0.01], [pt - 0.01, yb + th + g]]]));
      body = body.add(Mf.extrude(prof, W));
    } else {
      var ri = p.cd / 2 + 0.2, ro = ri + th * 0.45, cx = pt + ro - 0.4, gap = Math.max(2, p.cd * 0.7);
      var ring = CS.circle(ro, 56).subtract(CS.circle(ri, 56)).subtract(CS.square([ro + 2, gap], false).translate([cx, -gap / 2]));
      // Ring in der XZ-Ebene extrudieren (Achse = y)
      var tube = Mf.extrude(ring.translate([-cx, 0]), Hh).rotate([-90, 0, 0]);
      tube = tube.translate([cx, 0, W / 2]);
      body = body.add(tube);
    }
    return [{ name: p.type === 'hook' ? (H.lang === 'en' ? 'Hook' : 'Haken') : p.type === 'shelf' ? (H.lang === 'en' ? 'Shelf' : 'Ablage') : (H.lang === 'en' ? 'Cable guide' : 'Kabelführung'), mesh: H.toMesh(body) }];
  }
});
