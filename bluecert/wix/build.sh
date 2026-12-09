#!/usr/bin/env bash
# Builds a zip of Concept 7 for wix.com/headless/drop.
# Usage: BUILD=v7-short-note bluecert/wix/build.sh [https://www.hisdomain.com] [out.zip]
# BUILD becomes the zip name, a ?v= cache-buster on every asset, and a marker in the page.
set -euo pipefail
DOMAIN="${1:-https://blueoxthc.com}"; DOMAIN="${DOMAIN%/}"
BUILD="${BUILD:-dev}"; STAMP="$(date -u +%F)"
OUT="$(realpath -m "${2:-blueox-site-${BUILD}.zip}")"
SRC="$(cd "$(dirname "$0")/.." && pwd)"
TMP="$(mktemp -d)"; trap 'rm -rf "$TMP"' EXIT
mkdir -p "$TMP/img" "$TMP/art" "$TMP/assets/logos"
cp "$SRC"/img/{art-wide.webp,art-sq.webp,emblem.webp,og-share.jpg} "$TMP/img/"
cp "$SRC"/art/{frame.png,plaque-l.png,plaque-m.png,plaque-r2.png} "$TMP/art/"
cp "$SRC/../assets/logos/blueox-store-logo.png" "$TMP/assets/logos/"
sed -e 's#"\.\./assets/#"assets/#g' \
    -e 's#<meta name="robots" content="noindex">#<meta name="robots" content="index, follow, max-image-preview:large">#' \
    -e '/<div class="demo-bar">/d' \
    -e "s#https://blueoxthc.com#${DOMAIN}#g" \
    -e "s#\(src\|href\)=\"\(img\|art\|assets\)/\([^\"?]*\)\"#\1=\"\2/\3?v=${BUILD}\"#g" \
    -e "s#url(\"\(art\|img\)/\([^\"?]*\)\")#url(\"\1/\2?v=${BUILD}\")#g" \
    -e "s#<head>#<head>\n<!-- build ${BUILD} ${STAMP} -->\n<meta name=\"build\" content=\"${BUILD} ${STAMP}\">#" \
    -e "s#Demo concept\.#Build ${BUILD} · ${STAMP}.#" \
    "$SRC/index.html" > "$TMP/index.html"
sed "s#https://blueoxthc.com#${DOMAIN}#g" "$SRC/wix/robots.txt" > "$TMP/robots.txt"
sed -e "s#https://blueoxthc.com#${DOMAIN}#g" -e "s#LASTMOD#$(date -u +%F)#" "$SRC/wix/sitemap.xml" > "$TMP/sitemap.xml"
rm -f "$OUT"; (cd "$TMP" && zip -qrX "$OUT" .)
echo "Built $OUT ($BUILD) for $DOMAIN"
