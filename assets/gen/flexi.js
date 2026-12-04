/* Flexi-Schlange: Gliederkette mit Druck-in-Place-Gelenken (Zapfen in Zunge), Gelenke wechseln um 90 Grad. Liegend gedruckt. */
GenKit.define({
  id: 'flexi', file: 'flexi-schlange',
  fname: function (p) { return p.n + 'x' + p.S; },
  meta: {
    cat: 'art', slug: { de: 'flexi-schlange-generator', en: 'flexi-snake-generator' },
    title: { de: 'Flexi-Schlange-Generator: beweglicher Gliederkörper als STL/3MF (kostenlos)', en: 'Flexi Snake Generator: articulated print-in-place body as STL/3MF (free)' },
    h1: { de: 'Flexi-Schlange', en: 'Flexi snake' },
    sub: { de: 'Beweglicher Gliederkörper, der in einem Stück gedruckt wird: Gliederzahl, Dicke und Länge einstellen, STL oder 3MF herunterladen.', en: 'Articulated body printed in one piece: set the number of segments, thickness and length, download STL or 3MF.' },
    desc: { de: 'Kostenloser Generator für eine Flexi-Schlange: Glieder mit Druck-in-Place-Gelenken, ohne Montage. Gliederzahl, Dicke, Länge und Spiel einstellbar. Export als STL und 3MF.', en: 'Free generator for a flexi snake: segments with print-in-place hinges, no assembly. Adjustable segment count, thickness, length and clearance. Export as STL and 3MF.' },
    tag: { de: 'Kunst & Spielzeug', en: 'Art & toys' },
    intro: { de: ['Jedes Glied hat hinten eine Gabel mit zwei Zapfen und vorne eine Zunge mit Loch. Die Gelenke wechseln um 90 Grad, darum lässt sich die Schlange in alle Richtungen biegen.', 'Alles wird in einem Druck erzeugt und sofort beweglich: Zapfen und Zunge haben ein einstellbares Spiel, damit sie nicht verschmelzen.', 'Das Ergebnis ist ein eigener, einfacher Entwurf. Es werden keine fremden Modelle verwendet oder hochgeladen.'], en: ['Each segment has a fork with two pins at the back and a tongue with a hole at the front. The hinges alternate by 90 degrees, so the snake bends in every direction.', 'Everything prints in one go and is movable right away: pins and tongue have an adjustable clearance so they do not fuse.', 'The result is an original, simple design. No third-party models are used or uploaded.'] },
    notes: { de: ['Flach auf das Druckbett legen (wie in der Vorschau), ohne Stützen, 0,2 mm Schichthöhe.', 'PLA oder PETG, 3 Wände. Erste Schicht ohne Elefantenfuß, sonst klemmen die Gelenke.', 'Nach dem Druck jedes Gelenk einmal kräftig hin und her bewegen, dann laufen alle frei.', 'Klemmt es, erhöhe das Spiel um 0,05 mm; wackelt es stark, verringere es.'], en: ['Lay it flat on the bed (as in the preview), no supports, 0.2 mm layer height.', 'PLA or PETG, 3 walls. Avoid elephant foot on the first layer, or the hinges will bind.', 'After printing, flex every hinge firmly back and forth once, then they all run free.', 'If it binds, raise the clearance by 0.05 mm; if it is very loose, lower it.'] },
    faq: { de: [['Brauche ich Stützen?', 'Nein. Die Gelenke sind auf Druck ohne Stützen ausgelegt. Drucke die Schlange flach, wie in der Vorschau.'], ['Wie viel Spiel brauche ich?', 'Für 0,4-mm-Düse und 0,2 mm Schichthöhe sind 0,3 mm ein guter Start. Teste mit wenigen Gliedern, bevor du eine lange Schlange druckst.'], ['Passt die Schlange aufs Druckbett?', 'Die Vorschau zeigt den Platzbedarf. Ist sie zu lang, nimm weniger Glieder oder kürzere Glieder; sie darf auch diagonal liegen.']], en: [['Do I need supports?', 'No. The hinges are designed to print without supports. Print the snake flat, as in the preview.'], ['How much clearance do I need?', 'For a 0.4 mm nozzle and 0.2 mm layers, 0.3 mm is a good start. Test with a few segments before printing a long snake.'], ['Will it fit my bed?', 'The preview shows the footprint. If it is too long use fewer or shorter segments; it can also lie diagonally.']] }
  },
  groups: [
    { title: { de: 'Körper', en: 'Body' }, items: [
      { k: 'n', t: 'num', min: 3, max: 40, step: 1, def: 9, unit: '', label: { de: 'Anzahl Glieder', en: 'Number of segments' } },
      { k: 'S', t: 'num', min: 12, max: 40, step: 1, def: 18, unit: 'mm', label: { de: 'Dicke (Kopf)', en: 'Thickness (head)' } },
      { k: 'L', t: 'num', min: 8, max: 40, step: 1, def: 10, unit: 'mm', label: { de: 'Länge je Glied', en: 'Segment length' } },
      { k: 'taper', t: 'num', min: 0, max: 60, step: 5, def: 35, unit: '%', label: { de: 'Verjüngung zum Schwanz', en: 'Taper towards tail' } },
      { k: 'shape', t: 'sel', def: 'round', str: true, label: { de: 'Querschnitt', en: 'Cross-section' }, opts: [['round', { de: 'Rund', en: 'Round' }], ['square', { de: 'Eckig', en: 'Square' }]] }
    ] },
    { title: { de: 'Gelenk', en: 'Hinge' }, items: [
      { k: 'tol', t: 'num', min: 0.15, max: 0.6, step: 0.05, def: 0.3, unit: 'mm', label: { de: 'Spiel im Gelenk', en: 'Hinge clearance' } }
    ] }
  ],
  presets: [
    { label: { de: 'Standard (9 Glieder)', en: 'Standard (9 segments)' }, v: { n: 9, S: 18, L: 10, taper: 35 } },
    { label: { de: 'Kurz & dick (Testdruck)', en: 'Short & thick (test print)' }, v: { n: 4, S: 22, L: 12, taper: 0 } },
    { label: { de: 'Lange dünne Schlange', en: 'Long thin snake' }, v: { n: 20, S: 14, L: 8, taper: 45 } }
  ],
  build: function (p, H) {
    var m = H.M, CS = m.CrossSection, Mf = m.Manifold, c = p.tol, n = Math.round(p.n);
    var rr = Math.min(8, Math.max(3, 0.25 * p.S * (1 - p.taper / 200)));
    var tt = Math.max(2.4, rr * 0.55), et = Math.max(2.2, rr * 0.5), pr = Math.max(1.2, tt * 0.4), c2 = c + 0.2;
    var ty0 = tt / 2 + c, eo = ty0 + et, ce = rr + c2, L = p.L;
    var smin = 2 * Math.sqrt(eo * eo + rr * rr) + 1;
    function plane(cs, t, ax) { var e = Mf.extrude(cs, t).translate([0, 0, -t / 2]); return ax === 'y' ? e.rotate([90, 0, 0]) : e; }
    function stad(x0, x1, cx) { return CS.circle(rr, 40).translate([cx, 0]).add(CS.square([x1 - x0, 2 * rr], false).translate([x0, -rr])); }
    var out = null, x = 0, k;
    for (k = 0; k < n; k++) {
      var S = Math.max(p.S * (1 - (p.taper / 100) * (n > 1 ? k / (n - 1) : 0)), smin);
      var body = p.shape === 'square' ? Mf.cube([L, S, S], true).translate([L / 2, 0, 0]) : Mf.cylinder(L, S / 2, S / 2, 56, true).rotate([0, 90, 0]).translate([L / 2, 0, 0]);
      if (k > 0) {
        var ear = plane(stad(-ce, 0.5, -ce), et, 'y'), pinH = ty0 + 0.3;
        [1, -1].forEach(function (sg) {
          body = body.add(ear.translate([0, sg * (ty0 + et / 2), 0]));
          body = body.add(Mf.cylinder(pinH, pr, pr, 28, true).rotate([90, 0, 0]).translate([-ce, sg * (0.2 + pinH / 2), 0]));
        });
      }
      if (k < n - 1) {
        var xt = L + rr + c2;
        var tongue = plane(stad(L - 0.5, xt, xt), tt, 'z').subtract(Mf.cylinder(tt + 2, pr + c, pr + c, 32, true).translate([xt, 0, 0]));
        body = body.add(tongue);
      }
      if (k % 2 === 1) body = body.rotate([90, 0, 0]);
      body = body.translate([x, 0, 0]);
      out = out ? out.add(body) : body;
      x += L + 2 * rr + 2 * c2;
    }
    return [{ name: H.lang === 'en' ? 'Flexi snake' : 'Flexi-Schlange', mesh: H.toMesh(out) }];
  }
});
