#!/usr/bin/env bash
# Versi ini TANPA master outro 16,20 dtk (fitur di master belum terverifikasi untuk rilis): akhir = kartu identitas MEDCOEL.
set -euo pipefail
cd "$(dirname "$0")"
ffmpeg -y -hide_banner -loglevel error -framerate 30 -i out/fr/f%05d.jpg -i audio/mix.wav -map 0:v -map 1:a \
  -c:v libx264 -crf 17 -preset medium -pix_fmt yuv420p -r 30 -c:a aac -b:a 192k -ar 48000 -t 46.0 -movflags +faststart out/sambal-dingin-trpv1.mp4
