#!/usr/bin/env bash
# Rebuilds the responsive copies of the hero photo in public/img from public/jonathan.jpg.
# Run it after replacing the photo:  ./scripts/photo.sh
# Needs ffmpeg, cwebp, avifenc and uv (brew install ffmpeg webp libavif uv).
#
# The site shows two crops (see app/components/HeroSection.vue):
#   wide  the whole 4:3 frame, on phones and tablets
#   tall  a 4:5 crop, on desktop. TALL_CROP is ffmpeg's crop=w:h:x:y; move x to re-centre it.
set -euo pipefail
cd "$(dirname "$0")/.."

SRC=public/jonathan.jpg
OUT=public/img
TALL_CROP="960:1200:160:0"
TMP=$(mktemp -d)
trap 'rm -rf "$TMP"' EXIT
mkdir -p "$OUT"

encode() { # <name>
  cwebp -quiet -q 80 -m 6 "$TMP/$1.png" -o "$OUT/jon-$1.webp"
  avifenc -q 64 -s 3 "$TMP/$1.png" "$OUT/jon-$1.avif" > /dev/null
}

for width in 640 960 1280 1600; do
  ffmpeg -loglevel error -y -i "$SRC" -vf "scale=$width:-2:flags=lanczos" "$TMP/wide-$width.png"
  encode "wide-$width"
done

for width in 480 720 960; do
  ffmpeg -loglevel error -y -i "$SRC" -vf "crop=$TALL_CROP,scale=$width:-2:flags=lanczos" "$TMP/tall-$width.png"
  encode "tall-$width"
done

# Depth maps, one per crop: they let the photo shift with the pointer as if it
# had depth (see app/components/DepthPhoto.vue). They are soft, so small is enough.
uv run --quiet scripts/depth.py "$SRC" "$TMP/depth.png"
ffmpeg -loglevel error -y -i "$TMP/depth.png" -vf "scale=640:-2" "$TMP/wide-depth.png"
ffmpeg -loglevel error -y -i "$TMP/depth.png" -vf "crop=$TALL_CROP,scale=480:-2" "$TMP/tall-depth.png"
for crop in wide tall; do
  cwebp -quiet -q 85 -m 6 "$TMP/$crop-depth.png" -o "$OUT/jon-$crop-depth.webp"
done

# The 20px preview that is inlined in HeroSection.vue as `preview`.
ffmpeg -loglevel error -y -i "$SRC" -vf "scale=20:-2" "$TMP/preview.png"
cwebp -quiet -q 40 "$TMP/preview.png" -o "$TMP/preview.webp"
echo "Preview data URI for HeroSection.vue:"
echo "url(data:image/webp;base64,$(base64 < "$TMP/preview.webp" | tr -d '\n'))"
