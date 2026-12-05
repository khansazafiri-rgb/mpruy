#!/usr/bin/env bash
# Menjalankan terjemahan per kelompok (hasil overlay tertulis setelah tiap kelompok selesai; cache dipakai ulang).
# Contoh: MODEL=/tmp/mt/nllb13-int8 TOK=<snapshot NLLB> bash run.sh
set -e
cd "$(dirname "$0")"
PY=${PY:-python3}
for g in catatan-fk/skimming catatan-pk/skimming catatan-pa/skimming catatan-pa/content catatan-pk/content catatan-fk/content; do
  echo "== $g ==" >&2
  $PY translate.py --model "$MODEL" --tok "$TOK" --beam "${BEAM:-2}" --only "$g" --cache "${CACHE:-/tmp/uner-translate-cache.json}"
done
echo ALL-DONE >&2
