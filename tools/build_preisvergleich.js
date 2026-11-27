'use strict';
/* Baut Filament-Preisvergleich (Preise aus dem Awin-Feed von 3DJake) und die Shop-Übersicht (DE/EN). Idempotent.
   Aufruf: node tools/build_preisvergleich.js /pfad/3DJake-feed.csv [YYYY-MM-DD Preisstand]
   Es werden KEINE Anfragen an Shops gestellt. Die Preise sind ein Stand des Feeds, kein Live-Preis. */
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..'), NAV = require('./site_nav.js'), B = 'https://3dtoolbox.info';
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const csvPath = process.argv[2], stand = process.argv[3] || new Date().toISOString().slice(0, 10);
function parseCSV(t) { const rows = []; let r = [], f = '', q = false;
  for (let i = 0; i < t.length; i++) { const c = t[i];
    if (q) { if (c === '"') { if (t[i + 1] === '"') { f += '"'; i++; } else q = false; } else f += c; }
    else if (c === '"') q = true; else if (c === ',') { r.push(f); f = ''; } else if (c === '\n') { r.push(f); rows.push(r); r = []; f = ''; } else if (c !== '\r') f += c; }
  if (f || r.length) { r.push(f); rows.push(r); } return rows; }
// ---- Preisdaten (nur Produkte, die schon im 3DJake-Sortiment stehen) ----
global.window = {}; require(path.join(ROOT, 'assets/jake-products.js')); const J = window.JAKE;
const t = parseCSV(fs.readFileSync(csvPath, 'utf8')), h = t[0], ix = n => h.indexOf(n);
const feed = new Map(t.slice(1).map(r => [r[ix('aw_product_id')], r]));
const FIN = [['Matt', /\b(matte?|matt)\b/i], ['Silk', /\bsilk\b/i], ['Transparent', /transparent|translucent|clear\b/i], ['Leuchtend (Glow)', /\bglow\b/i], ['Marmor', /marble|marmor/i], ['Holz', /\bwood\b|holz/i], ['Glitzer', /glitter|sparkle|galaxy/i], ['Metallic', /metal|metallic/i], ['Mehrfarbig', /multi|rainbow|dual|tri[- ]?color|gradient/i]];
const rows = [], dropped = [];
for (const r of J.rows) {
  const f = feed.get(r[3]); if (!f) { dropped.push(r[3]); continue; }
  const price = +f[ix('search_price')], kg = +f[ix('base_price')], rrp = +f[ix('rrp_price')] || 0;
  if (!(price > 0) || !(kg > 0) || f[ix('in_stock')] !== '1') { dropped.push(r[3]); continue; }
  let fin = FIN.findIndex(x => x[1].test(r[1])); if (fin < 0) fin = FIN.length;
  rows.push([r[0], r[1], r[2], r[3], Math.round(price * 100) / 100, Math.round(kg * 100) / 100, rrp > price ? Math.round(rrp * 100) / 100 : 0, fin]);
}
const finLabels = FIN.map(x => x[0]).concat(['Standard']);
fs.writeFileSync(path.join(ROOT, 'assets/preise.js'),
  '/* Filament-Preise (3DJake, Awin-Produktfeed). Stand ' + stand + '. Zeilen: [Marke, Name, Material, Awin-ID, Preis €, €/kg, UVP €, Oberfläche]. Erzeugt von tools/build_preisvergleich.js */\n' +
  'window.PREISE=' + JSON.stringify({ stand, brands: J.brands, mats: J.mats, fins: finLabels, rows }) + ';\n');
console.log('Preise:', rows.length, 'verworfen:', dropped.length);

// ---- Shops ----
const shops = JSON.parse(fs.readFileSync(path.join(__dirname, 'shops-data.json'), 'utf8'));
const CEN = { 'Deutschland': 'Germany', 'Österreich': 'Austria', 'Spanien': 'Spain', 'Frankreich': 'France', 'Tschechien': 'Czechia', 'Polen': 'Poland', 'Schweden': 'Sweden', 'Niederlande': 'Netherlands', 'Europäische Union': 'European Union', 'Vereinigtes Königreich': 'United Kingdom', 'Dänemark': 'Denmark', 'HK': 'Hong Kong', 'Slowenien': 'Slovenia', 'Belgien': 'Belgium', 'Lettland': 'Latvia', 'Litauen': 'Lithuania' };
const enT = s => s.replace('keine Lieferzeit angegeben', 'not stated').replace(/(\d)\s*Tage/, '$1 days').replace('je nach Warenkorb', 'depends on basket').replace('kostenlos ab', 'free from').replace(/^kostenlos$/, 'free').replace('kostenlos', 'free');
const AWIN3J = 'https://www.awin1.com/cread.php?awinmid=21761&awinaffid=3021867&ued=' + encodeURIComponent('https://www.3djake.de/') + '&clickref=3dtoolbox';

const URLS = { price: ['/filament-preisvergleich.html', '/en/filament-price-comparison.html'], shops: ['/filament-shops.html', '/en/filament-shops.html'] };
const C = {
  de: { lang: 'de', locale: 'de_DE', pill: 'Filamente',
    price: { title: 'Filament-Preisvergleich: Preis pro kg und Angebote', desc: 'Filament-Preise pro Kilogramm vergleichen: ' + rows.length + ' Spulen, Filter nach Material, Marke und Oberfläche, Angebote und Preisübersicht je Material. Preisstand ' + stand + '. Werbung.',
      h1: 'Filament-Preisvergleich', sub: 'Preis pro Kilogramm, Angebote und Materialübersicht. Aktuell mit allen lieferbaren Filamenten von 3DJake, weitere Shops folgen.',
      ad: 'Werbung', adTxt: 'Die Links zu 3DJake sind Partnerlinks (Werbung). Wenn du darüber bestellst, erhalten wir eine kleine Provision, für dich ändert sich der Preis nicht.',
      status: 'Preisstand: ' + stand.split('-').reverse().join('.') + '. Quelle: Produktfeed von 3DJake. Preise können sich seitdem geändert haben, maßgeblich ist der Preis im Shop. Weitere Shops findest du in der <a href="' + URLS.shops[0] + '">Shop-Übersicht</a>.' },
    shops: { title: 'Filament-Shops im Überblick: Versand, Lieferzeit, Gratisversand', desc: 'Alle ' + shops.length + ' Filament-Shops, die nach Deutschland liefern: Land, Lieferzeit, Versandkosten und Gratisversand-Grenze im Überblick.', h1: 'Filament-Shops im Überblick', sub: 'Shops, die Filament nach Deutschland liefern, mit Land, Lieferzeit und Versandkosten.',
      note: 'Angaben nach Shop-Auskunft, Stand ' + stand.split('-').reverse().join('.') + ', ohne Gewähr. Lieferzeit und Versand ändern sich, bitte vor der Bestellung im Shop prüfen. Preise in Fremdwährung (z. B. PLN, CZK) sind im Shop in der Landeswährung angegeben. Nur der Link zu 3DJake ist ein Partnerlink (Werbung), alle anderen Links sind normale Verweise ohne Provision.' } },
  en: { lang: 'en', locale: 'en_US', pill: 'Filaments',
    price: { title: 'Filament Price Comparison: Price per kg and Deals', desc: 'Compare filament prices per kilogram: ' + rows.length + ' spools, filter by material, brand and finish, deals and price overview per material. Prices as of ' + stand + '. Ad.',
      h1: 'Filament Price Comparison', sub: 'Price per kilogram, deals and a material overview. Currently with all in-stock 3DJake filaments, more shops to follow.',
      ad: 'Ad', adTxt: 'Links to 3DJake are affiliate links (ad). If you order through them we receive a small commission; the price stays the same for you.',
      status: 'Prices as of ' + stand + '. Source: 3DJake product feed. Prices may have changed since, the price in the shop applies. More shops are in the <a href="' + URLS.shops[1] + '">shop overview</a>.' },
    shops: { title: 'Filament Shops at a Glance: Shipping, Delivery, Free Shipping', desc: 'All ' + shops.length + ' filament shops that deliver to Germany: country, delivery time, shipping costs and free-shipping threshold at a glance.', h1: 'Filament Shops at a Glance', sub: 'Shops that deliver filament to Germany, with country, delivery time and shipping costs.',
      note: 'Details as stated by the shops, as of ' + stand + ', no guarantee. Delivery time and shipping change, please check in the shop before ordering. Prices in foreign currency (e.g. PLN, CZK) are shown in the local currency in the shop. Only the 3DJake link is an affiliate link (ad), all other links are plain references without commission.' } }
};
const head = (c, key, lg, title, desc) => {
  const U = URLS[key], url = U[lg === 'de' ? 0 : 1];
  return `<!DOCTYPE html>
<html lang="${lg}">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>${esc(title)} | 3DToolBox</title>
<meta name="description" content="${esc(desc)}">
<link rel="canonical" href="${B + url}">
<link rel="alternate" hreflang="de" href="${B + U[0]}">
<link rel="alternate" hreflang="en" href="${B + U[1]}">
<link rel="alternate" hreflang="x-default" href="${B + U[0]}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="3DToolBox">
<meta property="og:locale" content="${c.locale}">
<meta property="og:title" content="${esc(title)}">
<meta property="og:description" content="${esc(desc)}">
<meta property="og:image" content="https://3dtoolbox.info/assets/og-image.png">
<meta property="og:url" content="${B + url}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(title)}">
<meta name="twitter:description" content="${esc(desc)}">
<meta name="twitter:image" content="https://3dtoolbox.info/assets/og-image.png">
<meta name="impact-site-verification" value="d9f2e77f-7d09-4a51-8edd-e7dffea888c4">
<link rel="icon" href="/favicon.ico" sizes="any">
<link rel="icon" type="image/png" sizes="32x32" href="/favicon-32.png">
<link rel="icon" type="image/png" sizes="16x16" href="/favicon-16.png">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<link rel="icon" type="image/png" sizes="192x192" href="/android-chrome-192.png">
<link rel="stylesheet" href="/assets/site.css">
<link rel="stylesheet" href="/assets/material-page.css">
<link rel="stylesheet" href="/assets/jake-catalog.css">
<link rel="stylesheet" href="/assets/preise.css">
<script src="/assets/ref-config.js"></script>
<script src="/assets/ref.js" defer></script>
<link rel="stylesheet" href="/assets/theme.css">
<script src="/assets/theme-init.js"></script>
<script src="/assets/ui.js" defer></script>
</head>
<body>
<a class="tb-skip" href="#main">${lg === 'de' ? 'Zum Inhalt springen' : 'Skip to content'}</a>
<div class="fm-root bt-sub">
`; };
const tail = (lg, extra) => `${NAV.footer(lg)}</div>\n${extra}</body>\n</html>\n`;
function pricePage(lg) {
  const c = C[lg], p = c.price, DEs = lg === 'de', url = URLS.price[DEs ? 0 : 1], other = URLS.price[DEs ? 1 : 0];
  const T = DEs ? { mat: 'Material', brand: 'Marke', fin: 'Oberfläche', all: 'Alle', q: 'Suche', ph: 'z. B. Schwarz, Silk, CF', sort: 'Sortierung', s1: 'Preis pro kg, aufsteigend', s2: 'Preis pro Spule, aufsteigend', s3: 'Ersparnis zur UVP', s4: 'Günstiger als üblich für das Material', deals: 'Nur Angebote (ab 20 % unter UVP)', more: 'Mehr anzeigen', none: 'Nichts gefunden. Ändere die Filter.', sumH: 'Preise je Material', sumCols: ['Material', 'ab €/kg', 'typisch €/kg', 'Spulen'], fa: 'Gut zu wissen',
    info: ['Der Kilopreis rechnet den Preis auf 1 kg um, damit Spulen mit 500 g, 750 g und 1 kg vergleichbar sind. Versandkosten sind nicht enthalten.', '„Typisch“ ist der mittlere Preis (Median) aller Spulen des Materials. Ein Hinweis wie „12 % günstiger als üblich“ vergleicht mit diesem Wert.', 'Die UVP ist die unverbindliche Preisempfehlung laut Shop. Ersparnisse zur UVP sind Shop-Angaben und kein Beleg für einen besonders günstigen Preis, nutze dafür den Kilopreis.', 'Du suchst nach Farbe? Im <a href="/">Filament-Finder</a> und in der <a href="/filament-datenbank.html">Filament-Datenbank</a> findest du Filament nach Farbe.'] }
    : { mat: 'Material', brand: 'Brand', fin: 'Finish', all: 'All', q: 'Search', ph: 'e.g. black, silk, CF', sort: 'Sort by', s1: 'Price per kg, ascending', s2: 'Price per spool, ascending', s3: 'Saving vs RRP', s4: 'Cheaper than usual for the material', deals: 'Deals only (20 % or more below RRP)', more: 'Show more', none: 'Nothing found. Change the filters.', sumH: 'Prices by material', sumCols: ['Material', 'from €/kg', 'typical €/kg', 'Spools'], fa: 'Good to know',
    info: ['The kilo price converts the price to 1 kg so that 500 g, 750 g and 1 kg spools are comparable. Shipping is not included.', '“Typical” is the median price of all spools of that material. A note such as “12 % cheaper than usual” compares with this value.', 'RRP is the recommended retail price according to the shop. Savings against RRP are shop statements and no proof of a really low price: use the kilo price for that.', 'Looking for a colour? Use the <a href="/en/">Filament Finder</a> and the <a href="/en/filament-database.html">Filament Database</a>.'] };
  const ld = { '@context': 'https://schema.org', '@type': 'WebApplication', name: p.h1, description: p.desc, url: B + url, inLanguage: lg, applicationCategory: 'ShoppingApplication', operatingSystem: 'Any', offers: { '@type': 'Offer', price: '0', priceCurrency: 'EUR' } };
  const jk = { lg, stand, ad: p.ad, all: T.all, more: T.more, none: T.none, buy: DEs ? 'Bei 3DJake ansehen' : 'View at 3DJake', uvp: 'UVP', spools: DEs ? ' Spulen' : ' spools', cheaper: DEs ? n => n : n => n, mat0: DEs ? 'Sonstige' : 'Other', cols: T.sumCols, perkg: DEs ? '€/kg' : '€/kg', belowMed: DEs ? '% günstiger als üblich' : '% cheaper than usual', cur: DEs ? 'de-DE' : 'en-GB' };
  delete jk.cheaper;
  return head(c, 'price', lg, p.title, p.desc).replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`) +
`${NAV.header(lg, { path: url, other, crumbs: NAV.crumbsFor(lg, url, p.h1) })}  <main id="main" tabindex="-1">

  <header class="bt-subhero"><span class="bt-pill"><i></i>${c.pill}</span><h1 class="fm-title">${p.h1}</h1><p class="fm-sub">${p.sub}</p></header>
  <section class="bt-panel mp">
  <p class="jk-ad"><span class="tb-tip jk-tag">${p.ad}</span> ${p.adTxt}</p>
  <p class="pv-status">${p.status}</p>
  <h2>${T.sumH}</h2>
  <div class="md-tablewrap"><table class="md-table pv-sum"><thead><tr>${T.sumCols.map(x => '<th>' + x + '</th>').join('')}</tr></thead><tbody id="pvSum"></tbody></table></div>
  <div class="jk-filters pv-filters">
    <label>${T.mat}<select id="pvMat"></select></label>
    <label>${T.brand}<select id="pvBrand"></select></label>
    <label>${T.fin}<select id="pvFin"></select></label>
    <label>${T.q}<input id="pvQ" type="search" placeholder="${esc(T.ph)}" autocomplete="off"></label>
    <label>${T.sort}<select id="pvSort"><option value="kg">${T.s1}</option><option value="p">${T.s2}</option><option value="sav">${T.s3}</option><option value="med">${T.s4}</option></select></label>
    <label class="pv-chk"><input type="checkbox" id="pvDeals"> ${T.deals}</label>
  </div>
  <p id="pvCount" class="jk-count" aria-live="polite"></p>
  <ul id="pvList" class="pv-list"></ul>
  <p><button id="pvMore" class="jk-more" type="button" hidden>${T.more}</button></p>
  <noscript><p>${DEs ? 'Für den Preisvergleich wird JavaScript benötigt.' : 'JavaScript is required for the price comparison.'}</p></noscript>
  </section>
  <section class="bt-panel mp">
  <h2>${T.fa}</h2><ul class="mp-list">${T.info.map(s => '<li>' + s + '</li>').join('')}</ul>
  </section>
  </main>
` + tail(lg, `<script>window.PV=${JSON.stringify(jk)};</script>\n<script src="/assets/preise.js" defer></script>\n<script src="/assets/preise-ui.js" defer></script>\n`);
}
function shopsPage(lg) {
  const c = C[lg], s = c.shops, DEs = lg === 'de', url = URLS.shops[DEs ? 0 : 1], other = URLS.shops[DEs ? 1 : 0];
  const cty = x => DEs ? x : (CEN[x] || x), tr = x => DEs ? x : enT(x);
  const countries = [...new Set(shops.map(x => x.country))].sort((a, b) => cty(a).localeCompare(cty(b)));
  const hd = DEs ? ['Shop', 'Land', 'Lieferung', 'Versand', 'Währung'] : ['Shop', 'Country', 'Delivery', 'Shipping', 'Currency'];
  const rowsH = shops.map(x => {
    const j = /3djake/.test(x.url), href = j ? AWIN3J : 'https://' + x.url + (x.url.includes('/') ? '' : '/');
    const a = `<a href="${esc(href)}" target="_blank" rel="${j ? 'sponsored ' : ''}nofollow noopener noreferrer">${esc(x.name)} ↗</a>` + (j ? ` <span class="tb-tip jk-tag">${DEs ? 'Werbung' : 'Ad'}</span>` : '');
    return `<tr data-c="${esc(x.country)}"><td>${a}<br><small>${esc(x.url)}</small></td><td>${esc(cty(x.country))}</td><td>${esc(tr(x.delivery))}</td><td>${esc(tr(x.shipping))}</td><td>${x.cur}</td></tr>`;
  }).join('\n');
  const ld = { '@context': 'https://schema.org', '@type': 'ItemList', name: s.h1, numberOfItems: shops.length, itemListElement: shops.map((x, i) => ({ '@type': 'ListItem', position: i + 1, name: x.name })) };
  return head(c, 'shops', lg, s.title, s.desc).replace('</head>', `<script type="application/ld+json">${JSON.stringify(ld)}</script>\n</head>`) +
`${NAV.header(lg, { path: url, other, crumbs: NAV.crumbsFor(lg, url, s.h1) })}  <main id="main" tabindex="-1">

  <header class="bt-subhero"><span class="bt-pill"><i></i>${c.pill}</span><h1 class="fm-title">${s.h1}</h1><p class="fm-sub">${s.sub}</p></header>
  <section class="bt-panel mp">
  <p class="jk-ad"><span class="tb-tip jk-tag">${DEs ? 'Hinweis' : 'Note'}</span> ${s.note}</p>
  <div class="jk-filters"><label>${DEs ? 'Land' : 'Country'}<select id="shC"><option value="">${DEs ? 'Alle' : 'All'}</option>${countries.map(x => `<option value="${esc(x)}">${esc(cty(x))}</option>`).join('')}</select></label>
  <label>${DEs ? 'Suche' : 'Search'}<input id="shQ" type="search" autocomplete="off"></label></div>
  <p class="jk-count" id="shN">${shops.length} ${DEs ? 'Shops' : 'shops'}</p>
  <div class="md-tablewrap"><table class="md-table pv-shops"><thead><tr>${hd.map(x => '<th>' + x + '</th>').join('')}</tr></thead><tbody id="shB">
${rowsH}
</tbody></table></div>
  <p><a href="${URLS.price[DEs ? 0 : 1]}">${DEs ? 'Zum Preisvergleich' : 'To the price comparison'}</a></p>
  </section>
  </main>
` + tail(lg, `<script>(function(){var c=document.getElementById('shC'),q=document.getElementById('shQ'),n=document.getElementById('shN'),r=[].slice.call(document.querySelectorAll('#shB tr'));function f(){var s=q.value.trim().toLowerCase(),k=0;r.forEach(function(x){var ok=(!c.value||x.dataset.c===c.value)&&(!s||x.textContent.toLowerCase().indexOf(s)>=0);x.hidden=!ok;if(ok)k++;});n.textContent=k+' ${DEs ? 'Shops' : 'shops'}';}c.addEventListener('change',f);q.addEventListener('input',f);})();</script>\n`);
}
for (const lg of ['de', 'en']) {
  fs.writeFileSync(path.join(ROOT, URLS.price[lg === 'de' ? 0 : 1].slice(1)), pricePage(lg));
  fs.writeFileSync(path.join(ROOT, URLS.shops[lg === 'de' ? 0 : 1].slice(1)), shopsPage(lg));
}
let sm = fs.readFileSync(path.join(ROOT, 'sitemap.xml'), 'utf8'), add = '';
for (const U of [URLS.price, URLS.shops]) if (!sm.includes(U[0])) {
  const alt = `    <xhtml:link rel="alternate" hreflang="de" href="${B + U[0]}"/>\n    <xhtml:link rel="alternate" hreflang="en" href="${B + U[1]}"/>\n    <xhtml:link rel="alternate" hreflang="x-default" href="${B + U[0]}"/>\n`;
  for (const u of U) add += `  <url>\n    <loc>${B + u}</loc>\n${alt}    <lastmod>${stand}</lastmod>\n    <changefreq>daily</changefreq>\n    <priority>0.8</priority>\n  </url>\n`;
}
if (add) fs.writeFileSync(path.join(ROOT, 'sitemap.xml'), sm.replace('</urlset>', add + '</urlset>'));
console.log('OK');
