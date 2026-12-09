#!/usr/bin/env bash
# Renames + resizes raw photos from ./assets/<Segment>/ into public/images/<slug>/<slug>-NN.jpg (1200px)
# and <slug>-NN-sm.jpg (640px), then writes src/content/gallery.json with photo counts.
# Needs macOS `sips`. Re-run any time photos are added to ./assets.
set -euo pipefail
cd "$(dirname "$0")/.."

# "folder name in ./assets" -> slug
MAP=(
  "Trousseau Packing :trousseau-packing"
  "Ring Platter :ring-platter"
  "Plate decoration:plate-decoration"
  "Real flowers trousseau packing :real-flowers-trousseau-packing"
  "Event decoration:event-decoration"
  "Wedding umbrella:wedding-umbrella"
  "Wedding garland:wedding-garland"
  "Resin art:resin-art"
)

rm -rf public/images && mkdir -p public/images
json="{"
for entry in "${MAP[@]}"; do
  dir="${entry%%:*}"; slug="${entry##*:}"
  [ -d "assets/$dir" ] || { echo "missing assets/$dir" >&2; exit 1; }
  mkdir -p "public/images/$slug"
  n=0
  while IFS= read -r f; do
    n=$((n + 1)); id=$(printf '%02d' "$n")
    sips -s format jpeg -s formatOptions 72 -Z 1200 "$f" --out "public/images/$slug/$slug-$id.jpg" >/dev/null
    sips -s format jpeg -s formatOptions 70 -Z 640 "$f" --out "public/images/$slug/$slug-$id-sm.jpg" >/dev/null
  done < <(find "assets/$dir" -maxdepth 1 -type f -iname '*.jp*g' | sort)
  echo "$slug: $n"
  json="$json\"$slug\": $n,"
done
echo "${json%,}}" > src/content/gallery.json
# Social share image (1200x630) from the first ring platter photo
sips -s format jpeg -s formatOptions 75 --resampleWidth 1200 "public/images/ring-platter/ring-platter-01.jpg" --out public/og-image.jpg >/dev/null
sips -c 630 1200 public/og-image.jpg >/dev/null
du -sh public/images
