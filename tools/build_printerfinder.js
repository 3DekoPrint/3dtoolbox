'use strict';
/* Erzeugt Drucker-Finder (DE/EN) und trägt ihn in die Sitemap ein. Idempotent. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), NAV = require('./site_nav.js'), B = 'https://3dtoolbox.info';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const U = NAV.P.pfind;
const C = {
  de: { title: 'Drucker-Finder: Den passenden 3D-Drucker in 6 Fragen', desc: 'Kostenloser Drucker-Finder: Erfahrung, Budget, Mehrfarbe, Material, Größe und Priorität angeben und die drei passendsten 3D-Drucker sehen. Ohne Anmeldung, im Browser.',
    h1: 'Drucker-Finder', sub: 'Beantworte sechs kurze Fragen und sieh, welche drei 3D-Drucker zu dir passen. Alles läuft in deinem Browser, nichts wird gespeichert oder gesendet.', pill: 'Werkzeuge',
    trust: ['Kostenlos', 'Ohne Anmeldung', 'Keine Datenweitergabe: Eingaben bleiben im Browser', 'Keine Werbelinks in der Empfehlung'],
    note: 'Die Empfehlung ist eine Orientierung auf Basis grober Eckdaten (Stand November 2026, ohne Gewähr). Preise schwanken stark, Modelle werden ersetzt: Prüfe vor dem Kauf aktuelle Preise, Tests und Lieferumfang. Diese Liste enthält keine Werbelinks und keine bezahlten Platzierungen.',
    faq: [['Wie wählt der Drucker-Finder aus?', 'Er vergleicht deine Antworten mit Eckdaten von zwölf verbreiteten Druckern: Bauraum, Gehäuse, Mehrfarbsystem, Materialeignung, Bedienkomfort, Lautstärke, Geschwindigkeit und Preisrahmen.'], ['Warum braucht ABS ein Gehäuse?', 'ABS und ASA verziehen sich bei Zugluft und kühler Umgebung. Ein geschlossener Bauraum hält die Wärme und schützt vor Verzug. Mehr dazu in den Materialseiten.'], ['Werden meine Antworten gespeichert?', 'Nein. Die Auswertung läuft komplett in deinem Browser. Es werden keine Antworten gesendet oder gespeichert.'], ['Fehlt dein Wunschdrucker?', 'Die Liste ist bewusst kurz und enthält gängige Modelle. Schreibe uns über das Feedback-Formular, welcher Drucker fehlt.']],
    fb: 'Aktiviere JavaScript, damit der Drucker-Finder funktioniert.' },
  en: { title: 'Printer Finder: The Right 3D Printer in 6 Questions', desc: 'Free printer finder: give your experience, budget, multicolour needs, materials, size and priority and see the three best-fitting 3D printers. No sign-up, in your browser.',
    h1: 'Printer Finder', sub: 'Answer six short questions and see which three 3D printers fit you. Everything runs in your browser, nothing is stored or sent.', pill: 'Tools',
    trust: ['Free', 'No sign-up', 'No data sent: inputs stay in your browser', 'No ad links in the recommendation'],
    note: 'The recommendation is a guide based on rough key data (as of November 2026, no guarantee). Prices vary a lot and models get replaced: check current prices, reviews and what is in the box before buying. This list contains no ad links and no paid placements.',
    faq: [['How does the Printer Finder choose?', 'It compares your answers with key data of twelve common printers: build volume, enclosure, multicolour system, material suitability, ease of use, noise, speed and price range.'], ['Why does ABS need an enclosure?', 'ABS and ASA warp in drafts and cool rooms. An enclosed chamber keeps the heat in and prevents warping. See the material pages for more.'], ['Are my answers stored?', 'No. The evaluation runs entirely in your browser. No answers are sent or stored.'], ['Is your favourite printer missing?', 'The list is deliberately short and covers common models. Tell us via the feedback form which printer is missing.']],
    fb: 'Please enable JavaScript to use the Printer Finder.' }
};
function page(lg) {
  const c = C[lg], i = lg === 'de' ? 0 : 1, url = U[i], other = U[1 - i], DEs = lg === 'de';
  const crumbs = NAV.crumbsFor(lg, url, c.h1);
  const ld = { '@context': 'https://schema.org', '@graph': [
    { '@type': 'WebApplication', name: c.h1, description: c.desc, url: B + url, inLanguage: lg, applicationCategory: 'UtilitiesApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } },
    { '@type': 'FAQPage', mainEntity: c.faq.map(q => ({ '@type': 'Question', name: q[0], acceptedAnswer: { '@type': 'Answer', text: q[1] } })) }] };
  return `<!DOCTYPE html>
<html lang="${lg}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(c.title)} | 3DToolBox</title>
<meta name="description" content="${esc(c.desc)}">
<link rel="canonical" href="${B + url}">
<link rel="alternate" hreflang="de" href="${B + U[0]}">
<link rel="alternate" hreflang="en" href="${B + U[1]}">
<link rel="alternate" hreflang="x-default" href="${B + U[0]}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="3DToolBox">
<meta property="og:locale" content="${DEs ? 'de_DE' : 'en_US'}">
<meta property="og:title" content="${esc(c.title)}">
<meta property="og:description" content="${esc(c.desc)}">
<meta property="og:image" content="https://3dtoolbox.info/assets/og-image.png">
<meta property="og:url" content="${B + url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(c.title)}">
<meta name="twitter:description" content="${esc(c.desc)}">
<meta name="twitter:image" content="https://3dtoolbox.info/assets/og-image.png">
<meta name="impact-site-verification" value="d9f2e77f-7d09-4a51-8edd-e7dffea888c4">
<script type="application/ld+json">${JSON.stringify(ld)}</script>
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192.png">
<link rel="stylesheet" href="/assets/site.css">
<link rel="stylesheet" href="/assets/material-page.css">
<link rel="stylesheet" href="/assets/bedview.css">
<link rel="stylesheet" href="/assets/printer-finder.css">
<script src="/assets/ref-config.js"></script>
<script src="/assets/ref.js" defer></script>
<link rel="stylesheet" href="/assets/theme.css">
<script src="/assets/theme-init.js"></script>
<script src="/assets/ui.js" defer></script>
</head>
<body>
<a class="tb-skip" href="#main">${DEs ? 'Zum Inhalt springen' : 'Skip to content'}</a>
<div class="fm-root bt-sub">
${NAV.header(lg, { path: url, other, crumbs })}  <main id="main" tabindex="-1">

  <header class="bt-subhero"><span class="bt-pill"><i></i>${c.pill}</span><h1 class="fm-title">${esc(c.h1)}</h1><p class="fm-sub">${esc(c.sub)}</p></header>
  <ul class="bv-trust">${c.trust.map(t => '<li>' + t + '</li>').join('')}</ul>
  <section class="bt-panel mp">
  <div id="pfApp"><noscript><p>${c.fb}</p></noscript></div>
  <h2>${DEs ? 'Häufige Fragen' : 'Frequently asked questions'}</h2>${c.faq.map(q => `<details class="mp-faq"><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}
  <p class="md-note">${c.note}</p>
  </section>
  </main>
${NAV.footer(lg)}</div>
<script src="/assets/printer-finder.js" defer></script>
</body>
</html>
`;
}
for (const lg of ['de', 'en']) fs.writeFileSync(path.join(ROOT, U[lg === 'de' ? 0 : 1].slice(1)), page(lg));
let sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'), add = '';
const day = new Date().toISOString().slice(0, 10);
if (!sm.includes(U[0])) {
  const alt = `    <xhtml:link rel="alternate" hreflang="de" href="${B + U[0]}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${B + U[1]}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${B + U[0]}"/>\n`;
  for (const u of U) add += `  <url>\n    <loc>${B + u}</loc>\n${alt}    <lastmod>${day}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
  fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm.replace('</urlset>', add + '</urlset>'));
}
console.log('OK');
