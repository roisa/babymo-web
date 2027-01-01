#!/usr/bin/env bash
# Baby Mo app trailer (9:16, 1080×1920, ~37 s, ID + EN) from real app recordings; ends with a BabyMo Craft slide.
# Needs: node + playwright (Chromium), ffmpeg, python3 + numpy, and a babymo-app checkout next to babymo-web.
#   bash tools/trailer/build.sh            # both languages
#   bash tools/trailer/build.sh en         # one language
# Writes public/marketing-kit/reels/trailer-<lang>-baby-mo.mp4 (that folder is kept out of the babymo.id build
# and is served from the repo's raw files, see KIT_OFFSITE in lib/i18n/config.ts).
set -euo pipefail
HERE="$(cd "$(dirname "$0")" && pwd)"; WEB="$(cd "$HERE/../.." && pwd)"
APP="${APP_WWW:-$WEB/../babymo-app/www}"; APP="$(cd "$APP" && pwd)"
ICON="${APP_ICON:-$WEB/public/app-store-kit/app-icon-1024.png}"
WORK="${WORK:-/tmp/babymo-trailer}"; mkdir -p "$WORK"; cd "$WORK"
LANGS="${1:-id en}"
# serve the app
python3 -m http.server 8815 --directory "$APP" >/dev/null 2>&1 & SRV=$!; trap 'kill $SRV 2>/dev/null' EXIT; sleep 1
python3 "$HERE/sfx.py" sfx
for L in $LANGS; do
  node "$HERE/rec.js" "$L" hub doa wudhu sholat dream
  K=18 node "$HERE/rec.js" "$L" book            # the book pages are heavier: slow down more for ~30 fps
  rm -rf "fr-$L"; node "$HERE/render.js" "$L" "$APP" clips "$ICON" "fr-$L" "" "$WEB/public/assets/craft"
  python3 "$HERE/audio.py" "$L" "$APP" sfx "$L.wav" clips
  ffmpeg -v error -y -framerate 30 -i "fr-$L/%05d.jpg" -i "$L.wav" -c:v libx264 -preset slow -crf 20 -pix_fmt yuv420p \
    -profile:v high -movflags +faststart -c:a aac -b:a 160k -shortest "$WEB/public/marketing-kit/reels/trailer-$L-baby-mo.mp4"
  ffmpeg -v error -y -ss 34.3 -i "$WEB/public/marketing-kit/reels/trailer-$L-baby-mo.mp4" -frames:v 1 -q:v 3 -vf scale=540:-1 \
    "$WEB/public/marketing-kit/reels/trailer-$L-baby-mo-cover.jpg"
  echo "done: trailer-$L-baby-mo.mp4"
done
