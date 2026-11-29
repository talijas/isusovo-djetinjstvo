#!/bin/zsh
# Pretvara PNG originale u manje WebP slike (1600x900) za web.
# Upotreba: alati/pretvori-slike.sh 03
cd "$(dirname "$0")/.."
for f in slike/$1/*.png; do
  out="${f%.png}.webp"
  [ "$out" -nt "$f" ] && continue
  cwebp -quiet -q 82 -resize 1600 900 "$f" -o "$out" && echo "OK $out"
done
