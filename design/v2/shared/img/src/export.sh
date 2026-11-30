#!/bin/bash
# Usage: export.sh <renderDir> <outDir>  (renders are <name>-{land,port,sq}.png at 2x supersample)
IN=$1; OUT=$2
for n in s1-forge s2-gpu s3-handheld s5-silicon s6-arena s7-lowland; do
  q=${Q:-80}
  convert $IN/$n-land.png -filter Lanczos -resize 1600x1067! -strip -sampling-factor 4:2:0 -quality 84 -interlace Plane $OUT/$n-1600.jpg
  convert $IN/$n-land.png -filter Lanczos -resize 1600x1067! -strip -quality $q -define webp:method=6 $OUT/$n-1600.webp
  convert $IN/$n-land.png -filter Lanczos -resize 800x533! -strip -sampling-factor 4:2:0 -quality 84 -interlace Plane $OUT/$n-800.jpg
  convert $IN/$n-land.png -filter Lanczos -resize 800x533! -strip -quality $q -define webp:method=6 $OUT/$n-800.webp
  convert $IN/$n-port.png -filter Lanczos -resize 800x1000! -strip -sampling-factor 4:2:0 -quality 84 -interlace Plane $OUT/$n-portrait-800.jpg
  convert $IN/$n-port.png -filter Lanczos -resize 800x1000! -strip -quality $q -define webp:method=6 $OUT/$n-portrait-800.webp
  convert $IN/$n-sq.png -filter Lanczos -resize 600x600! -strip -sampling-factor 4:2:0 -quality 84 -interlace Plane $OUT/$n-square-600.jpg
  convert $IN/$n-sq.png -filter Lanczos -resize 600x600! -strip -quality $q -define webp:method=6 $OUT/$n-square-600.webp
done
