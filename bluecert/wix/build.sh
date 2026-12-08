#!/usr/bin/env bash
# Builds a zip of Concept 7 for wix.com/headless/drop.
# Usage: bluecert/wix/build.sh [https://www.hisdomain.com] [out.zip]
set -euo pipefail
DOMAIN="${1:-https://YOURDOMAIN.com}"; DOMAIN="${DOMAIN%/}"
OUT="$(realpath -m "${2:-blueox-concept7-wix.zip}")"
SRC="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/img" "$TMP/art" "$TMP/assets/logos"
cp "$SRC"/img/{banner-blend.webp,emblem-blend.webp,emblem.webp,og-share.jpg} "$TMP/img/"
cp "$SRC"/art/{frame.png,plaque-l.png,plaque-m.png,plaque-r.png} "$TMP/art/"
cp "$SRC/../assets/logos/blueox-store-logo.png" "$TMP/assets/logos/"
sed -e 's#"\.\./assets/#"assets/#g' \
    -e 's#<meta name="robots" content="noindex">#<meta name="robots" content="index, follow, max-image-preview:large">#' \
    -e '/<div class="demo-bar">/d' \
    -e "s#https://YOURDOMAIN.com#${DOMAIN}#g" \
    "$SRC/index.html" > "$TMP/index.html"
sed "s#https://YOURDOMAIN.com#${DOMAIN}#g" "$SRC/wix/robots.txt" > "$TMP/robots.txt"
sed -e "s#https://YOURDOMAIN.com#${DOMAIN}#g" -e "s#LASTMOD#$(date -u +%F)#" "$SRC/wix/sitemap.xml" > "$TMP/sitemap.xml"
rm -f "$OUT"; (cd "$TMP" && zip -qrX "$OUT" .)
echo "Built $OUT for $DOMAIN"
