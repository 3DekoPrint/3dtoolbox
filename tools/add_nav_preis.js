'use strict';
/* Idempotent: Menüpunkte Preisvergleich und Shop-Übersicht vor "3DJake-Sortiment" in alle Seiten einfügen. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (/^(node_modules|\.git|tools|assets)$/.test(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const L = (u, b, s) => `<a href="${u}"><b>${b}</b><span>${s}</span></a>`;
const A = {
  de: [/(<a href="\/filament-3djake-sortiment\.html"[^>]*><b>3DJake-Sortiment<\/b>)/g, L('/filament-preisvergleich.html', 'Preisvergleich', 'Preis pro kg, Angebote und Materialübersicht (Werbung)') + L('/filament-shops.html', 'Shop-Übersicht', 'Versand und Lieferzeit der Filament-Shops'), '/filament-preisvergleich.html'],
  en: [/(<a href="\/en\/3djake-filament-range\.html"[^>]*><b>3DJake range<\/b>)/g, L('/en/filament-price-comparison.html', 'Price Comparison', 'Price per kg, deals and material overview (ad)') + L('/en/filament-shops.html', 'Shop Overview', 'Shipping and delivery of filament shops'), '/en/filament-price-comparison.html']
};
let n = 0;
for (const f of walk(ROOT)) {
  let h = fs.readFileSync(f, 'utf8'); const o = h, lg = /<html lang="en"/.test(h) ? 'en' : 'de', [re, link, key] = A[lg];
  if (h.includes('<a href="' + key + '"')) continue;
  h = h.replace(re, (m) => link + m);
  if (h !== o) { fs.writeFileSync(f, h); n++; }
}
console.log('geaendert:', n);
