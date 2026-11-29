'use strict';
/* Idempotent: Menüpunkte Was soll ich drucken? (nach Drucker-Finder) sowie Material-Assistent und Druckfehler-Check (nach Materialien) in alle Seiten einfügen. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..');
const walk = d => fs.readdirSync(d, { withFileTypes: true }).flatMap(e => e.isDirectory() ? (/^(node_modules|\.git|tools|assets)$/.test(e.name) ? [] : walk(path.join(d, e.name))) : e.name.endsWith('.html') ? [path.join(d, e.name)] : []);
const L = (u, b, s) => `<a href="${u}"><b>${b}</b><span>${s}</span></a>`;
const RULES = {
  de: [
    [/(<a href="\/drucker-finder\.html"[^>]*><b>Drucker-Finder<\/b><span>[^<]*<\/span><\/a>)/g, L('/was-soll-ich-drucken.html', 'Was soll ich drucken?', 'Ideen passend zu Ort, Zeit und Material'), '/was-soll-ich-drucken.html'],
    [/(<a href="\/materialien\/"[^>]*><b>Materialien<\/b><span>[^<]*<\/span><\/a>)/g, L('/material-assistent.html', 'Material-Assistent', 'Das richtige Material mit Hitze-Skala finden') + L('/druckfehler-check.html', 'Druckfehler-Check', 'Fehlerbild wählen, Ursachen der Reihe nach prüfen'), '/material-assistent.html']
  ],
  en: [
    [/(<a href="\/en\/printer-finder\.html"[^>]*><b>Printer Finder<\/b><span>[^<]*<\/span><\/a>)/g, L('/en/what-to-print.html', 'What to print?', 'Ideas matched to place, time and material'), '/en/what-to-print.html'],
    [/(<a href="\/en\/materials\/"[^>]*><b>Materials<\/b><span>[^<]*<\/span><\/a>)/g, L('/en/material-advisor.html', 'Material Advisor', 'Find the right material with a heat scale') + L('/en/print-error-check.html', 'Print Error Check', 'Pick the defect and check causes in order'), '/en/material-advisor.html']
  ]
};
let n = 0;
for (const f of walk(ROOT)) {
  let h = fs.readFileSync(f, 'utf8'); const o = h, lg = /<html lang="en"/.test(h) ? 'en' : 'de';
  for (const [re, link, key] of RULES[lg]) { if (h.includes('<a href="' + key + '"')) continue; h = h.replace(re, m => m + link); }
  if (h !== o) { fs.writeFileSync(f, h); n++; }
}
console.log('geaendert:', n);
