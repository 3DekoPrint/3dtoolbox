'use strict';
/* Idempotent: Menüpunkt Drucker-Finder nach "Bild zu 3D" in alle Seiten einfügen. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (/^(node_modules|\.git|tools|assets)$/.test(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const L = (u, b, s) => `<a href="${u}"><b>${b}</b><span>${s}</span></a>`;
const A = {
  de: [/(<a href="\/bild-zu-3d\.html"[^>]*><b>Bild zu 3D<\/b><span>[^<]*<\/span><\/a>)/g, L('/drucker-finder.html', 'Drucker-Finder', 'In sechs Fragen zum passenden 3D-Drucker'), '/drucker-finder.html'],
  en: [/(<a href="\/en\/image-to-3d\.html"[^>]*><b>Image to 3D<\/b><span>[^<]*<\/span><\/a>)/g, L('/en/printer-finder.html', 'Printer Finder', 'Find the right 3D printer in six questions'), '/en/printer-finder.html']
};
let n = 0;
for (const f of walk(ROOT)) {
  let h = fs.readFileSync(f, 'utf8'); const o = h, lg = /<html lang="en"/.test(h) ? 'en' : 'de', [re, link, key] = A[lg];
  if (h.includes('<a href="' + key + '"')) continue;
  h = h.replace(re, m => m + link);
  if (h !== o) { fs.writeFileSync(f, h); n++; }
}
console.log('geaendert:', n);
