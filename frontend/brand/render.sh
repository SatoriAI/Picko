#!/usr/bin/env bash
# Renders the icons and link previews in static/ from their sources:
#   static/favicon.svg  -> static/favicon-96x96.png, static/apple-touch-icon.png, static/favicon.ico
#   brand/og.html       -> static/og-pl.png, static/og-en.png
#
# Needs rsvg-convert (brew install librsvg), Python with Pillow, Google Chrome, and node_modules installed
# (og.html loads its fonts from there). Run from anywhere: bash frontend/brand/render.sh
set -euo pipefail

frontend="$(cd "$(dirname "$0")/.." && pwd)"
static="$frontend/static"
chrome="${CHROME:-/Applications/Google Chrome.app/Contents/MacOS/Google Chrome}"
work="$(mktemp -d)"
trap 'rm -rf "$work"' EXIT

rsvg-convert -w 96 -h 96 "$static/favicon.svg" -o "$static/favicon-96x96.png"
# iOS fills a transparent icon with black, so the touch icon sits on paper with room around it.
rsvg-convert -w 140 -h 140 "$static/favicon.svg" -o "$work/touch.png"
rsvg-convert -w 256 -h 256 "$static/favicon.svg" -o "$work/ico.png"

python3 - "$work" "$static" <<'PY'
import sys
from PIL import Image

work, static = sys.argv[1], sys.argv[2]
touch = Image.new("RGBA", (180, 180), (246, 240, 228, 255))
box = Image.open(f"{work}/touch.png")
touch.alpha_composite(box, (20, 22))
touch.convert("RGB").save(f"{static}/apple-touch-icon.png", optimize=True)
Image.open(f"{work}/ico.png").save(f"{static}/favicon.ico", sizes=[(16, 16), (32, 32), (48, 48), (256, 256)])
PY

# Chrome won't load og.html's fonts from file://, so the page is served over http for the screenshots.
port=8765
python3 -m http.server "$port" --bind 127.0.0.1 --directory "$frontend" >/dev/null 2>&1 &
server=$!
trap 'kill "$server" 2>/dev/null; wait "$server" 2>/dev/null || true; rm -rf "$work"' EXIT
for _ in $(seq 50); do curl -sf "http://127.0.0.1:$port/brand/og.html" >/dev/null && break; sleep 0.1; done

for lang in pl en; do
	"$chrome" --headless=new --disable-gpu --hide-scrollbars --force-device-scale-factor=1 \
		--window-size=1200,630 --virtual-time-budget=5000 \
		--screenshot="$work/og-$lang.png" "http://127.0.0.1:$port/brand/og.html?lang=$lang" >/dev/null 2>&1
	python3 -c "from PIL import Image; import sys; Image.open(sys.argv[1]).convert('RGB').save(sys.argv[2], optimize=True)" \
		"$work/og-$lang.png" "$static/og-$lang.png"
done

echo "Rendered favicon-96x96.png, apple-touch-icon.png, favicon.ico, og-pl.png and og-en.png into $static"
