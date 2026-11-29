#!/usr/bin/env bash
# Täglicher Preis-Update des Preisvergleichs aus dem Awin-Produktfeed von 3DJake.
# Der Feed-Link enthält einen persönlichen Schlüssel und gehört NICHT ins Repo:
#   Datei /etc/3dtoolbox-feed.env (nur root lesbar, chmod 600) mit der Zeile
#   AWIN_FEED_URL="https://productdata.awin.com/datafeed/download/apikey/.../fid/.../format/csv/..."
# Aufruf per Cron (z. B. täglich 04:15):  15 4 * * * /var/www/3dtoolbox/tools/update_3djake_feed.sh >> /var/log/3dtoolbox-feed.log 2>&1
# Ohne AUTO_PUSH=1 wird nur lokal gebaut und committet, nichts veröffentlicht.
set -euo pipefail
cd "$(dirname "$0")/.."
[ -f /etc/3dtoolbox-feed.env ] && . /etc/3dtoolbox-feed.env
: "${AWIN_FEED_URL:?AWIN_FEED_URL fehlt}"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
curl -fsSL --max-time 120 "$AWIN_FEED_URL" -o "$TMP/feed.raw"
if gzip -t "$TMP/feed.raw" 2>/dev/null; then gunzip -c "$TMP/feed.raw" > "$TMP/feed.csv"; else mv "$TMP/feed.raw" "$TMP/feed.csv"; fi
LINES=$(wc -l < "$TMP/feed.csv")
[ "$LINES" -gt 500 ] || { echo "Feed zu klein ($LINES Zeilen), Abbruch"; exit 1; }
OLD=$(grep -o '\["' assets/preise.js | wc -l)
node tools/build_preisvergleich.js "$TMP/feed.csv" "$(date +%F)"
NEW=$(grep -o '\["' assets/preise.js | wc -l)
# Schutz: bricht der Bestand um mehr als 30 % ein, alte Daten behalten
if [ "$OLD" -gt 0 ] && [ $((NEW*10)) -lt $((OLD*7)) ]; then
  echo "Zeilenzahl von $OLD auf $NEW gefallen, Rollback"; git checkout -- assets/preise.js; exit 1; fi
git add assets/preise.js filament-preisvergleich.html en/filament-price-comparison.html filament-shops.html en/filament-shops.html sitemap.xml
git diff --cached --quiet && { echo "Keine Änderung"; exit 0; }
git commit -q -m "Preise aktualisiert ($(date +%F))"
[ "${AUTO_PUSH:-0}" = "1" ] && git push -q origin HEAD || echo "Lokal committet, nicht gepusht (AUTO_PUSH nicht gesetzt)"
