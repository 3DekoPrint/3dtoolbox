/* Baustein-Generator: Steckbausteine im 8-mm-Raster (Noppen 4,8 mm, Stein 9,6 mm, Platte 3,2 mm). Noppen oben, offene Seite auf dem Druckbett. */
GenKit.define({
  id: 'brick', file: 'baustein',
  fname: function (p) { return (p.studs === 'no' ? 'fliese' : (p.hsel === '3.2' ? 'platte' : 'stein')) + '-' + p.nx + 'x' + p.ny; },
  meta: {
    cat: 'art', slug: { de: 'baustein-generator', en: 'brick-generator' },
    title: { de: 'Baustein-Generator: Steckbausteine, Platten & Fliesen als STL/3MF (kostenlos)', en: 'Brick Generator: stud bricks, plates & tiles as STL/3MF (free)' },
    h1: { de: 'Baustein-Generator', en: 'Brick generator' },
    sub: { de: 'Steckbausteine, Platten und Fliesen im 8-mm-Raster: Größe wählen, Stückzahl einstellen, STL oder 3MF herunterladen.', en: 'Stud bricks, plates and tiles on the 8 mm grid: pick the size, set the quantity, download STL or 3MF.' },
    desc: { de: 'Kostenloser Generator für druckbare Steckbausteine, Platten und Fliesen im 8-mm-Raster, kompatibel zu gängigen Noppenbausteinen. Größe, Höhe, Wandstärke und Spiel einstellbar. Export als STL und 3MF.', en: 'Free generator for printable stud bricks, plates and tiles on the 8 mm grid, compatible with common stud bricks. Adjustable size, height, wall thickness and clearance. Export as STL and 3MF.' },
    tag: { de: 'Kunst & Spielzeug', en: 'Art & toys' },
    intro: { de: ['Du wählst Breite und Länge in Noppen, die Höhe (Platte oder Stein) und ob oben Noppen sitzen. Mehrere Teile lassen sich in einem Rutsch auf einer Druckplatte anordnen.', 'Das Raster beträgt 8 mm, die Noppen haben 4,8 mm Durchmesser. Das Spiel stellst du so ein, dass die Steine klemmen, aber nicht reißen: Drucker und Filament verhalten sich unterschiedlich.', 'LEGO® ist eine Marke der LEGO Gruppe. Diese Seite ist unabhängig und steht in keiner Verbindung zu ihr.'], en: ['Choose width and length in studs, the height (plate or brick) and whether the top has studs. Several parts can be laid out on one build plate in one go.', 'The grid is 8 mm and studs are 4.8 mm in diameter. Set the clearance so the bricks grip but do not tear: printers and filaments behave differently.', 'LEGO® is a trademark of the LEGO Group. This site is independent and not affiliated with it.'] },
    notes: { de: ['Mit den Noppen nach oben drucken (wie in der Vorschau). Die offene Unterseite liegt auf dem Druckbett, es sind keine Stützen nötig.', '0,12 bis 0,2 mm Schichthöhe, 3 Wände, 15 bis 20 % Füllung. Für saubere Noppen die erste Schicht nicht quetschen (Elefantenfuß).', 'Zuerst einen 2 × 2-Teststein drucken und an echten Steinen prüfen. Sitzt er zu fest, erhöhe das Spiel um 0,05 mm; fällt er ab, verringere es.', 'PLA ist am maßhaltigsten, ABS und ASA sind elastischer. PETG kann stringen und Noppen verziehen.'], en: ['Print studs up (as in the preview). The open underside lies on the bed, no supports needed.', '0.12 to 0.2 mm layer height, 3 walls, 15 to 20 % infill. For clean studs avoid squashing the first layer (elephant foot).', 'Print a 2 × 2 test brick first and check it against real bricks. If it is too tight, raise the clearance by 0.05 mm; if it falls off, lower it.', 'PLA is the most accurate; ABS and ASA are more flexible. PETG can string and warp studs.'] },
    faq: { de: [['Passt das zu anderen Noppensteinen?', 'Die Maße folgen dem üblichen 8-mm-Raster. Ob es bei deinem Drucker klemmt, hängt vom Spiel ab. Drucke einen Teststein und passe es an.'], ['Warum gibt es Fliesen?', 'Fliesen sind Steine ohne Noppen oben. Sie eignen sich für glatte Flächen, z. B. als Abschluss.'], ['Wie viele Teile passen auf eine Druckplatte?', 'Du stellst die Stückzahl ein, die Teile werden in einem Raster mit Abstand angeordnet. Die Vorschau zeigt die Gesamtgröße.']], en: [['Does it fit other stud bricks?', 'The sizes follow the usual 8 mm grid. Whether it grips on your printer depends on the clearance. Print a test brick and adjust.'], ['Why are there tiles?', 'Tiles are bricks without studs on top. They suit smooth surfaces, for example as a finishing layer.'], ['How many parts fit on a plate?', 'You set the quantity and the parts are laid out in a grid with spacing. The preview shows the total size.']] }
  },
  groups: [
    { title: { de: 'Stein', en: 'Brick' }, items: [
      { k: 'nx', t: 'num', min: 1, max: 16, step: 1, def: 2, unit: '', label: { de: 'Breite (Noppen)', en: 'Width (studs)' } },
      { k: 'ny', t: 'num', min: 1, max: 16, step: 1, def: 4, unit: '', label: { de: 'Länge (Noppen)', en: 'Length (studs)' } },
      { k: 'hsel', t: 'sel', def: '9.6', str: true, label: { de: 'Höhe', en: 'Height' }, opts: [['3.2', { de: 'Platte (3,2 mm)', en: 'Plate (3.2 mm)' }], ['9.6', { de: 'Stein (9,6 mm)', en: 'Brick (9.6 mm)' }], ['19.2', { de: 'Doppelstein (19,2 mm)', en: 'Double brick (19.2 mm)' }], ['28.8', { de: 'Dreifachstein (28,8 mm)', en: 'Triple brick (28.8 mm)' }]] },
      { k: 'studs', t: 'sel', def: 'yes', str: true, label: { de: 'Oberseite', en: 'Top' }, opts: [['yes', { de: 'Mit Noppen', en: 'With studs' }], ['no', { de: 'Glatt (Fliese)', en: 'Smooth (tile)' }]] }
    ] },
    { title: { de: 'Druck', en: 'Printing' }, items: [
      { k: 'tol', t: 'num', min: 0.05, max: 0.3, step: 0.025, def: 0.1, unit: 'mm', label: { de: 'Spiel', en: 'Clearance' } },
      { k: 'wall', t: 'num', min: 1.2, max: 1.6, step: 0.1, def: 1.2, unit: 'mm', label: { de: 'Wandstärke', en: 'Wall thickness' } },
      { k: 'copies', t: 'num', min: 1, max: 40, step: 1, def: 1, unit: '', label: { de: 'Stückzahl', en: 'Quantity' } }
    ] }
  ],
  presets: [
    { label: { de: 'Teststein 2 × 2', en: 'Test brick 2 × 2' }, v: { nx: 2, ny: 2, hsel: '9.6', studs: 'yes', copies: 1 } },
    { label: { de: 'Stein 2 × 4', en: 'Brick 2 × 4' }, v: { nx: 2, ny: 4, hsel: '9.6', studs: 'yes', copies: 1 } },
    { label: { de: 'Platte 4 × 6', en: 'Plate 4 × 6' }, v: { nx: 4, ny: 6, hsel: '3.2', studs: 'yes', copies: 1 } },
    { label: { de: 'Fliese 2 × 2 (6 Stück)', en: 'Tile 2 × 2 (6 pcs)' }, v: { nx: 2, ny: 2, hsel: '3.2', studs: 'no', copies: 6 } }
  ],
  build: function (p, H) {
    var m = H.M, Mf = m.Manifold, P = 8, SR = 2.4, SHt = 1.7, tol = p.tol, nx = Math.round(p.nx), ny = Math.round(p.ny), hh = parseFloat(p.hsel), top = 1.2;
    var X = nx * P - 2 * tol, Y = ny * P - 2 * tol;
    var wall = Math.min(p.wall, (Math.min(X, Y) - 5.0) / 2);
    function one() {
      var b = Mf.cube([X, Y, hh], false).translate([-X / 2, -Y / 2, 0]);
      var cav = Mf.cube([X - 2 * wall, Y - 2 * wall, hh - top], false).translate([-(X - 2 * wall) / 2, -(Y - 2 * wall) / 2, -0.01]);
      b = b.subtract(cav);
      var i, j, ox = -nx * P / 2, oy = -ny * P / 2;
      if (nx > 1 && ny > 1) {
        for (i = 1; i < nx; i++) for (j = 1; j < ny; j++) {
          var t = Mf.cylinder(hh - top + 0.02, 3.255, 3.255, 40, false).subtract(Mf.cylinder(hh - top + 0.1, SR + tol / 4, SR + tol / 4, 40, false).translate([0, 0, -0.05])).translate([ox + i * P, oy + j * P, 0]);
          b = b.add(t);
        }
      } else if (nx > 1 || ny > 1) {
        var n = Math.max(nx, ny);
        for (i = 1; i < n; i++) b = b.add(Mf.cylinder(hh - top + 0.02, 1.6, 1.6, 28, false).translate(nx > 1 ? [ox + i * P, 0, 0] : [0, oy + i * P, 0]));
      }
      if (p.studs === 'yes') {
        for (i = 0; i < nx; i++) for (j = 0; j < ny; j++) b = b.add(Mf.cylinder(SHt + 0.02, SR - tol / 4, SR - tol / 4, 40, false).translate([ox + P / 2 + i * P, oy + P / 2 + j * P, hh - 0.02]));
      }
      return b;
    }
    var base = one(), n = Math.max(1, Math.round(p.copies)), cols = Math.ceil(Math.sqrt(n)), gap = 4, out = null, k;
    for (k = 0; k < n; k++) {
      var c = k % cols, r = Math.floor(k / cols), part = base.translate([c * (X + gap), r * (Y + gap), 0]);
      out = out ? out.add(part) : part;
    }
    return [{ name: H.lang === 'en' ? 'Brick' : 'Baustein', mesh: H.toMesh(out) }];
  }
});
