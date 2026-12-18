#!/usr/bin/env bash
#
# make-icons.bash: regenerate the MacroZone app icons from the SVG master.
#
# Usage: bash assets/icon-src/make-icons.bash   (from anywhere)
#
# Outputs (in assets/images, referenced from app.json):
#   macrozone-icon.png                 1024x1024  app icon (iOS + Android legacy)
#   macrozone-android-foreground.png   512x512    adaptive icon foreground (art within safe zone)
#   macrozone-android-background.png   512x512    adaptive icon background (navy gradient)
#   macrozone-android-monochrome.png   432x432    themed (Material You) icon: white silhouette
#   macrozone-favicon.png              48x48      web favicon
#   macrozone-splash.png               600x600    splash screen image (transparent art on navy splash background)
#
# Requires: rsvg-convert (librsvg) and ImageMagick 7 (magick).
#
# Notes:
# - Android adaptive icons are 108dp with only the central ~66dp guaranteed visible,
#   so the foreground art is scaled to ~80% of the canvas and centered.
# - The transparent "art" variant is derived from the master by dropping the background rect.
#
# ## NOTE: created via Claude Code (Opus 5.5)
#

set -euo pipefail

# note: cd output suppressed in case CDPATH makes it echo the directory
src_dir="$(cd "$(dirname "${BASH_SOURCE[0]}")" > /dev/null && pwd)"
out_dir="$src_dir/../images"
master="$src_dir/macrozone-icon.svg"
tmp_dir="$(mktemp -d)"

# Sanity checks
for tool in rsvg-convert magick; do
    command -v "$tool" > /dev/null || { echo "Error: $tool not found" >&2; exit 1; }
done
[ -r "$master" ] || { echo "Error: cannot read $master" >&2; exit 1; }

# Full icon and favicon straight from the master
rsvg-convert -w 1024 -h 1024 "$master" -o "$out_dir/macrozone-icon.png"
rsvg-convert -w 48 -h 48 "$master" -o "$out_dir/macrozone-favicon.png"

# Transparent art (no background) for the adaptive foreground and monochrome layers
grep -v 'fill="url(#bg)"' "$master" > "$tmp_dir/art.svg"
rsvg-convert -w 410 -h 410 "$tmp_dir/art.svg" -o "$tmp_dir/art-410.png"
# Splash: same transparent art; app.json sets the navy background color and display width
rsvg-convert -w 600 -h 600 "$tmp_dir/art.svg" -o "$out_dir/macrozone-splash.png"
magick -size 512x512 xc:none "$tmp_dir/art-410.png" -gravity center -composite \
       "$out_dir/macrozone-android-foreground.png"

# Monochrome: opaque parts of the art (rings, glyphs) as a white silhouette;
# the faint circle fills drop out via the alpha threshold
rsvg-convert -w 346 -h 346 "$tmp_dir/art.svg" -o "$tmp_dir/art-346.png"
## OLD: magick "$tmp_dir/art-346.png" -alpha extract -threshold 50% "$tmp_dir/mask.png"
## magick -size 346x346 xc:white "$tmp_dir/mask.png" -alpha off -compose CopyOpacity -composite \
##        -background none -gravity center -extent 432x432 \
##        "$out_dir/macrozone-android-monochrome.png"
# note: -alpha shape turns the grayscale mask into alpha, filled with the background color
magick "$tmp_dir/art-346.png" -alpha extract -threshold 50% -background white -alpha shape \
       -background none -gravity center -extent 432x432 \
       "$out_dir/macrozone-android-monochrome.png"

# Background: same navy gradient as the master
magick -size 512x512 gradient:'#2a2a4a'-'#1a1a2e' "$out_dir/macrozone-android-background.png"

## TODO: optionally build an iOS 26 Icon Composer bundle (*.icon) with separate layers
echo "Icons written to $out_dir"
