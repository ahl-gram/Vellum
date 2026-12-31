#!/bin/sh
# Issue #1616: lays each tall still out in columns at half size, to be looked at. sh columns.sh <stills folder> <folder to write>
mkdir -p "$2"; rm -f "$2"/*.png; cd "$1" || exit 1
for f in *.png; do b="${f%.png}"; magick "$f" -resize 50% -crop 585x1300 +repage "$2/$b-%d.png"; magick "$2/$b"-?.png -background white +append "$2/V-$b.png"; rm "$2/$b"-?.png; done
