'use strict';
/* Erzeugt Was soll ich drucken?, Druckfehler-Check und Material-Assistent (DE/EN) samt Sitemap-Einträgen. Idempotent. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), NAV = require('./site_nav.js'), B = 'https://3dtoolbox.info';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const TOOL = { ideas: 'ideas', err: 'errors', matwiz: 'matwiz' };
const TRUST = { de: ['Kostenlos', 'Ohne Anmeldung', 'Keine Datenweitergabe: Eingaben bleiben im Browser', 'Keine Werbelinks'], en: ['Free', 'No sign-up', 'No data sent: inputs stay in your browser', 'No ad links'] };
const NOJS = { de: 'Aktiviere JavaScript, damit das Werkzeug funktioniert.', en: 'Please enable JavaScript to use this tool.' };
const C = {
  ideas: {
    de: { title: 'Was soll ich drucken? Ideen für den 3D-Drucker', desc: 'Kostenlose Ideenhilfe: Ort, Zeit, Erfahrung und Einsatzumgebung angeben und passende 3D-Druck-Projekte mit Generator und Materialempfehlung sehen.', h1: 'Was soll ich drucken?', sub: 'Vier kurze Fragen, dann bekommst du Ideen, die zu deinem Ort, deiner Zeit und deinem Material passen. Jede Idee führt direkt zum passenden Generator.', pill: 'Werkzeuge',
      faq: [['Woher kommen die Ideen?', 'Aus den Generatoren dieser Seite. Jede Idee verlinkt auf einen Generator, in dem du Maße einstellst und die Datei herunterlädst.'], ['Warum wird manchmal ASA oder PETG empfohlen?', 'Das hängt von deiner Angabe zum Einsatzort ab. PLA wird ab etwa 55 bis 60 °C weich und draußen auf Dauer spröde.'], ['Werden meine Antworten gespeichert?', 'Nein. Alles läuft in deinem Browser, es wird nichts gesendet.']],
      note: 'Die Ideen sind Anregungen. Gedruckte Teile sind nicht für sicherheitsrelevante Aufgaben oder dauerhaften Lebensmittelkontakt geeignet.' },
    en: { title: 'What to Print? Ideas for your 3D Printer', desc: 'Free idea helper: give place, time, experience and environment and see fitting 3D printing projects with generator and material recommendation.', h1: 'What to print?', sub: 'Four short questions, then get ideas that fit your place, your time and your material. Each idea links straight to the matching generator.', pill: 'Tools',
      faq: [['Where do the ideas come from?', 'From the generators on this site. Each idea links to a generator where you set the dimensions and download the file.'], ['Why is ASA or PETG sometimes recommended?', 'That depends on where you say the part is used. PLA softens from about 55 to 60 °C and turns brittle outdoors over time.'], ['Are my answers stored?', 'No. Everything runs in your browser and nothing is sent.']],
      note: 'The ideas are suggestions. Printed parts are not suitable for safety-critical tasks or lasting food contact.' } },
  err: {
    de: { title: 'Druckfehler-Check: Ursachen und Lösungen für 3D-Druckfehler', desc: 'Kostenloser Fehler-Check: Fehlerbild und Material wählen und die wahrscheinlichsten Ursachen in sinnvoller Reihenfolge mit Lösungen sehen.', h1: 'Druckfehler-Check', sub: 'Wähle, was du siehst, und welches Material du druckst. Du bekommst die Ursachen in der Reihenfolge, in der du sie am besten prüfst.', pill: 'Wissen',
      faq: [['Wie ist die Reihenfolge der Ursachen?', 'Von der häufigsten und am schnellsten zu prüfenden Ursache zur selteneren. Ändere immer nur eine Sache auf einmal.'], ['Warum fragt der Check nach dem Material?', 'Manche Fehler haben je nach Material andere Hauptursachen, zum Beispiel Warping bei ABS oder Fäden bei PETG.'], ['Was, wenn mein Fehler fehlt?', 'Schau ins Lexikon oder schreibe uns über das Feedback-Formular, welches Fehlerbild fehlt.']],
      note: 'Die Hinweise sind allgemeine Erfahrungswerte. Halte dich bei Temperaturen und Trocknung an die Angaben deines Filament-Herstellers.' },
    en: { title: 'Print Error Check: Causes and Fixes for 3D Printing Defects', desc: 'Free error check: pick the defect and the material and see the most likely causes in a sensible order with fixes.', h1: 'Print Error Check', sub: 'Pick what you see and which material you print. You get the causes in the order you should check them.', pill: 'Knowledge',
      faq: [['What is the order of causes?', 'From the most common and quickest to check to the rarer ones. Always change only one thing at a time.'], ['Why does the check ask for the material?', 'Some defects have different main causes by material, for example warping with ABS or strings with PETG.'], ['What if my defect is missing?', 'Look in the lexicon or tell us via the feedback form which defect is missing.']],
      note: 'The hints are general rules of thumb. For temperatures and drying follow your filament manufacturer.' } },
  matwiz: {
    de: { title: 'Material-Assistent: Das richtige Filament-Material mit Hitze-Skala', desc: 'Kostenloser Material-Assistent: Temperatur, Einsatzort, Flexibilität, Belastung und Drucker angeben und die drei passendsten Materialien mit Hitze-Skala sehen.', h1: 'Material-Assistent', sub: 'Sechs kurze Fragen, dann siehst du, ob PLA, PETG, ABS, ASA, TPU, PC oder Nylon passt, samt Hitze-Skala zum Vergleich.', pill: 'Wissen',
      faq: [['Was bedeutet HDT?', 'Die Wärmeformbeständigkeit gibt an, ab welcher Temperatur ein Material unter Last weich wird. Sie ist ein Richtwert, keine Dauergarantie.'], ['Warum steht ABS nicht bei 95 °C?', 'Die Spanne von ABS beginnt bei etwa 87 °C. Der Assistent bleibt vorsichtig und nennt dann ASA, PC oder PA mit mehr Reserve.'], ['Werden meine Antworten gespeichert?', 'Nein. Alles läuft in deinem Browser.']],
      note: 'Richtwerte aus Hersteller- und Datenblattangaben, ohne Gewähr. Für tragende oder sicherheitsrelevante Teile bitte selbst testen.' },
    en: { title: 'Material Advisor: The Right Filament Material with a Heat Scale', desc: 'Free material advisor: give temperature, use, flexibility, load and printer and see the three best-fitting materials with a heat scale.', h1: 'Material Advisor', sub: 'Six short questions, then see whether PLA, PETG, ABS, ASA, TPU, PC or nylon fits, with a heat scale for comparison.', pill: 'Knowledge',
      faq: [['What does HDT mean?', 'Heat deflection temperature tells you at which temperature a material softens under load. It is a guide value, not a lasting guarantee.'], ['Why is ABS not listed at 95 °C?', 'ABS ranges from about 87 °C. The advisor stays cautious and then lists ASA, PC or PA with more margin.'], ['Are my answers stored?', 'No. Everything runs in your browser.']],
      note: 'Guide values from manufacturer and data sheet figures, no guarantee. Test load-bearing or safety-relevant parts yourself.' } }
};
for (const k of Object.keys(C)) for (const lg of ['de', 'en']) { C[k][lg].trust = TRUST[lg]; C[k][lg].fb = NOJS[lg]; }
function page(key, lg) {
  const U = NAV.P[key], c = C[key][lg], i = lg === 'de' ? 0 : 1, url = U[i], other = U[1 - i], DEs = lg === 'de';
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
  <div id="gtApp" data-tool="${TOOL[key]}"><noscript><p>${c.fb}</p></noscript></div>
  <h2>${DEs ? 'Häufige Fragen' : 'Frequently asked questions'}</h2>${c.faq.map(q => `<details class="mp-faq"><summary>${esc(q[0])}</summary><p>${esc(q[1])}</p></details>`).join('')}
  <p class="md-note">${c.note}</p>
  </section>
  </main>
${NAV.footer(lg)}</div>
<script src="/assets/guide-tools.js" defer></script>
</body>
</html>
`;
}

const U0 = [];
for (const key of Object.keys(C)) { const U = NAV.P[key]; for (const lg of ['de', 'en']) fs.writeFileSync(path.join(ROOT, U[lg === 'de' ? 0 : 1].slice(1)), page(key, lg)); U0.push(U); }
let sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'), add = '';
const day = new Date().toISOString().slice(0, 10);
for (const U of U0) {
  if (sm.includes(U[0])) continue;
  const alt = `    <xhtml:link rel="alternate" hreflang="de" href="${B + U[0]}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${B + U[1]}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${B + U[0]}"/>\n`;
  for (const u of U) add += `  <url>\n    <loc>${B + u}</loc>\n${alt}    <lastmod>${day}</lastmod>\n    <changefreq>monthly</changefreq>\n    <priority>0.7</priority>\n  </url>\n`;
}
if (add) fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm.replace('</urlset>', add + '</urlset>'));
console.log('OK');
