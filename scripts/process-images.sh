#!/usr/bin/env bash
# Renames + resizes raw photos from ./assets/<Folder>/ into public/images/<slug>/<slug>-NN.jpg (1200px)
# and <slug>-NN-sm.jpg (640px), then writes src/content/gallery.json with photo counts.
# Folder names are matched loosely (case, spaces and punctuation ignored). A segment with no folder gets count 0
# and is simply hidden on the site until photos are added. Needs macOS `sips`. Re-run whenever photos change.
set -euo pipefail
cd "$(dirname "$0")/.."

SLUGS=(
  trousseau-packing ring-platter plate-decoration real-flowers-trousseau-packing event-decoration
  wedding-umbrella wedding-garland resin-art
  fresh-flower-garland fresh-flower-bouquet decorative-coconut baarat-swagat-mala toran-bandanvaar aarti-thali
)
norm() { printf '%s' "$1" | tr '[:upper:]' '[:lower:]' | tr -cd 'a-z0-9'; }

rm -rf public/images && mkdir -p public/images
json="{"
for slug in "${SLUGS[@]}"; do
  key=$(norm "$slug"); dir=""
  while IFS= read -r d; do
    k=$(norm "$(basename "$d")")
    if [ "$k" = "$key" ] || { [ ${#k} -ge 5 ] && { [[ "$key" == "$k"* ]] || [[ "$k" == "$key"* ]]; }; }; then dir="$d"; break; fi
  done < <(find assets -mindepth 1 -maxdepth 1 -type d | sort)
  n=0
  if [ -n "$dir" ]; then
    mkdir -p "public/images/$slug"
    while IFS= read -r f; do
      n=$((n + 1)); id=$(printf '%02d' "$n")
      sips -s format jpeg -s formatOptions 72 -Z 1200 "$f" --out "public/images/$slug/$slug-$id.jpg" >/dev/null
      sips -s format jpeg -s formatOptions 70 -Z 640 "$f" --out "public/images/$slug/$slug-$id-sm.jpg" >/dev/null
    done < <(find "$dir" -maxdepth 1 -type f \( -iname '*.jpg' -o -iname '*.jpeg' -o -iname '*.png' -o -iname '*.webp' -o -iname '*.heic' \) | sort)
  fi
  echo "$slug: $n"
  json="$json\"$slug\": $n,"
done
echo "${json%,}}" > src/content/gallery.json
# Social share image (1200x630) from the first ring platter photo
sips -s format jpeg -s formatOptions 75 --resampleWidth 1200 "public/images/ring-platter/ring-platter-01.jpg" --out public/og-image.jpg >/dev/null
sips -c 630 1200 public/og-image.jpg >/dev/null
du -sh public/images
