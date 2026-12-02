#!/usr/bin/env bash
# USANG: pakai deploy/update-medcoel.sh (aman, tanpa git pull, dengan backup, rehearsal migrasi, dan rollback; lihat docs/DEPLOY.md bagian 7).
# Skrip ini hanya untuk VPS hasil setup-vps.sh (repo di /opt/medcoel/app, layanan 'medcoel').
# Perbarui MEDCOEL ke kode terbaru:  sudo bash /opt/medcoel/app/deploy/update.sh
set -euo pipefail
cd /opt/medcoel/app
git config --global --add safe.directory /opt/medcoel/app 2>/dev/null || true
echo "==> [1/5] Ambil kode terbaru"; git pull --ff-only
echo "==> [2/5] Pasang library"; npm ci
echo "==> [3/5] Pastikan versi PocketBase"; bash apps/pocketbase/scripts/download-pocketbase.sh
echo "==> [4/5] Build web"; npm run build --prefix apps/web
chown -R medcoel:medcoel /opt/medcoel/app
echo "==> [5/5] Restart (migrasi baru jalan otomatis)"; systemctl restart medcoel
echo "Selesai. Buka web dengan hard refresh (Ctrl+Shift+R)."
