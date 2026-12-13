#!/usr/bin/env bash
# Tanpa outro promo kedua: akhir = kartu logo MEDCOEL + medcoel.com.
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -y -hide_banner -loglevel error -framerate 30 -i out/fr/f%05d.jpg -i audio/mix.wav -map 0:v -map 1:a \
  -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -t 40.0 -movflags +faststart out/promo-benar-tapi-nebak.mp4
