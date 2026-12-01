#!/usr/bin/env bash
# =====================================================================================================================
# MEDCOEL: rilis PR #334 (a0af276b) menggantikan PR #222 (2bfe54c5). Jalankan di VPS sebagai root:
#
#   sudo bash release-pr334.sh <tahap>
#
# Tahap (berurutan; tiap tahap menolak lanjut bila tahap sebelumnya belum lulus):
#   discover   baca-saja: temukan jalur/layanan dari systemd, cek prasyarat, diagnosa lab-worker
#   backup     backup konsisten (SQLite .backup), checksum, integrity_check, UJI PULIH di namespace jaringan terisolasi
#   stage      ambil commit target ke folder terpisah, npm ci, lint, tes, build, audit; web aktif TIDAK disentuh
#   rehearse   migrasi pada SALINAN database produksi (terisolasi), bandingkan jumlah baris semua tabel
#   caddy      periksa Caddy aktif vs rilis; hanya menambah blokir yang belum ada, tervalidasi, tanpa menimpa
#   deploy     cutover (butuh ketik konfirmasi): checkout detached, restart PocketBase, tukar dist, verifikasi, auto-rollback
#   verify     uji produksi (publik + login opsional) dan bukti bundle PR #334 aktif
#   rollback   kembalikan KODE + WEB ke PR #222 (database TIDAK dipulihkan)
#   all        discover -> backup -> stage -> rehearse -> caddy -> deploy -> verify
#
# Prinsip: tidak ada git pull; tidak menimpa konfigurasi; tidak menghapus backup; tidak menyentuh data pengguna;
# tidak mengaktifkan layanan yang sedang mati; tidak memasang aset anatomi/4D (viewer dan 4D Lab tidak dipasang ulang).
# =====================================================================================================================
set -Eeuo pipefail

TARGET_SHA=a0af276b39e0a789a7dc4d8cee71dbe062a2486d
PREV_SHA=2bfe54c5e4a50f211ba9de04752c00f6f5f8c834
BRANCH=claude/focused-wozniak-1ayrxa
# Hash bundle yang terbukti: build PR #222 = produksi sekarang; build PR #334 = nilai di bawah.
OLD_JS=index-BFkGGf6x.js;  OLD_CSS=index-CbOC45JR.css
NEW_JS=index-m7qvkNLj.js;  NEW_CSS=index-BFD6R4jl.css

REPO=${REPO:-/opt/medcoel}
STATE=${STATE:-/var/backups/medcoel-pr334}
STAGE_ROOT=${STAGE_ROOT:-/opt/medcoel-staging}
PUBLIC_URL=${PUBLIC_URL:-https://medcoel.com}
PB_UNIT=${PB_UNIT:-pocketbase.service}
CADDY_UNIT=${CADDY_UNIT:-caddy.service}
LAB_UNIT=${LAB_UNIT:-medcoel-lab-worker.service}
CADDY_FILE=${CADDY_FILE:-/etc/caddy/Caddyfile}
SYSTEMCTL=${SYSTEMCTL:-systemctl}
JOURNALCTL=${JOURNALCTL:-journalctl}
SHORT=${TARGET_SHA:0:8}
SELF=$(readlink -f "$0")
export GIT_CONFIG_COUNT=1 GIT_CONFIG_KEY_0=safe.directory GIT_CONFIG_VALUE_0="$REPO"

C0=$'\033[0m'; CR=$'\033[31m'; CG=$'\033[32m'; CY=$'\033[33m'; CB=$'\033[1m'
say()  { echo "${CB}==> $*${C0}"; }
ok()   { echo "  ${CG}OK${C0}    $*"; }
warn() { echo "  ${CY}PERHATIAN${C0} $*"; }
bad()  { echo "  ${CR}GAGAL${C0}  $*"; }
die()  { echo; echo "${CR}BERHENTI: $*${C0}" >&2; exit 1; }
need() { command -v "$1" >/dev/null 2>&1 || die "perintah '$1' tidak ditemukan: $2"; }
trap 'echo "${CR}Galat tak terduga di baris $LINENO (perintah: $BASH_COMMAND). Tidak ada perubahan lanjutan dibuat.${C0}" >&2' ERR

[ "$(id -u)" -eq 0 ] || [ "${ALLOW_NON_ROOT:-0}" = 1 ] || die "jalankan sebagai root (sudo bash $0 ...)"
mkdir -p -m 700 "$STATE"
STAMP_NOW=$(date +%Y%m%d-%H%M%S)

# ---------------------------------------------------------------------------------------------------------------------
# Utilitas
# ---------------------------------------------------------------------------------------------------------------------
OWNER=""
as_owner() { # jalankan sebagai pemilik repo (supaya berkas git/npm tidak menjadi milik root)
  if [ -z "$OWNER" ] || [ "$(id -u "$OWNER")" -eq 0 ]; then "$@"; else
    local h; h=$(getent passwd "$OWNER" | cut -d: -f6); [ -d "$h" ] || h="$STAGE_ROOT/.home"
    runuser -u "$OWNER" -- env HOME="$h" npm_config_cache="$STAGE_ROOT/.npm-cache" "$@"; fi
}
confirm() { # confirm "kata persis"
  local want="$1" got
  echo; echo "${CB}Ketik persis:  $want${C0}   (apa pun selain itu = batal)"
  read -r -p "> " got
  [ "$got" = "$want" ] || die "dibatalkan (konfirmasi tidak cocok)."
}
table_counts() { # table_counts file.db  -> "tabel|jumlah" terurut
  local db="$1" t
  sqlite3 -readonly "$db" "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;" |
  while read -r t; do printf '%s|%s\n' "$t" "$(sqlite3 -readonly "$db" "SELECT count(*) FROM \"$t\";")"; done
}
wait_health() { # wait_health port detik
  local i; for i in $(seq 1 "$2"); do
    [ "$(curl -s -o /dev/null -m 3 -w '%{http_code}' "http://127.0.0.1:$1/api/health" || true)" = 200 ] && return 0; sleep 1; done; return 1
}
code_of() { curl -s -o /dev/null -m 20 -w '%{http_code}' "$@" || echo 000; }

load_state() { [ -f "$STATE/discover.env" ] || die "jalankan 'discover' dulu"; set -a; . "$STATE/discover.env"; set +a; OWNER=${OWNER:-$(stat -c %U "$REPO")}; }
stamp_ok() { [ -f "$STATE/$1.ok" ] && grep -q "^$TARGET_SHA " "$STATE/$1.ok" || die "tahap '$1' belum lulus untuk $SHORT. Jalankan: sudo bash $0 $1"; }
stage_dir() { echo "$STAGE_ROOT/$TARGET_SHA"; }

# ---------------------------------------------------------------------------------------------------------------------
# 1. DISCOVER (baca-saja)
# ---------------------------------------------------------------------------------------------------------------------
cmd_discover() {
  say "[discover] Prasyarat dan penemuan jalur (tidak mengubah apa pun)"
  for c in git sqlite3 curl tar sha256sum python3 node npm unshare ip; do need "$c" "pasang via apt (mis. sudo apt-get install -y sqlite3 python3 iproute2 util-linux)"; done
  OWNER=${OWNER:-$(stat -c %U "$REPO")}
  local nodev; nodev=$(node -p 'process.versions.node.split(".")[0]')
  [ "$nodev" -ge 22 ] && ok "node $(node -v)" || die "node >= 22 diperlukan untuk build (sekarang $(node -v))"

  [ -z "${PB_BIN:-}" ] && {
    $SYSTEMCTL cat "$PB_UNIT" >/dev/null 2>&1 || die "unit $PB_UNIT tidak ditemukan. Layanan PocketBase di server ini bernama apa? (systemctl list-units | grep -i -E 'medcoel|pocketbase')"
    local show argv; show=$($SYSTEMCTL show "$PB_UNIT" -p ExecStart -p WorkingDirectory -p EnvironmentFiles --no-pager)
    argv=$(printf '%s\n' "$show" | sed -n 's/^ExecStart=.*argv\[\]=\([^;]*\) ;.*/\1/p' | head -1)
    [ -n "$argv" ] || die "tidak bisa membaca ExecStart dari $PB_UNIT"
    PB_BIN=${argv%% *}
    PB_DIR=$(printf '%s\n' "$argv" | grep -o -- '--dir=[^ ]*' | head -1 | cut -d= -f2 || true)
    PB_MIGR=$(printf '%s\n' "$argv" | grep -o -- '--migrationsDir=[^ ]*' | head -1 | cut -d= -f2 || true)
    PB_HOOKS=$(printf '%s\n' "$argv" | grep -o -- '--hooksDir=[^ ]*' | head -1 | cut -d= -f2 || true)
    PB_HTTP=$(printf '%s\n' "$argv" | grep -o -- '--http=[^ ]*' | head -1 | cut -d= -f2 || true)
    PB_ENVFILE=$(printf '%s\n' "$show" | sed -n 's/^EnvironmentFiles=\([^ ]*\).*/\1/p' | head -1)
    [ -n "$PB_DIR" ] || PB_DIR="$(dirname "$PB_BIN")/pb_data"
    [ -n "$PB_MIGR" ] || PB_MIGR="$(dirname "$PB_DIR")/pb_migrations"
    [ -n "$PB_HOOKS" ] || PB_HOOKS="$(dirname "$PB_DIR")/pb_hooks"
    [ -n "$PB_HTTP" ] || PB_HTTP=127.0.0.1:8090
  }
  PB_PORT=${PB_HTTP##*:}
  say "Jalur yang ditemukan"
  printf '  %-16s %s\n' REPO "$REPO" OWNER "$OWNER" PB_BIN "$PB_BIN" PB_DIR "$PB_DIR" PB_MIGR "$PB_MIGR" PB_HOOKS "$PB_HOOKS" PB_HTTP "$PB_HTTP" PB_ENVFILE "${PB_ENVFILE:-(tidak ada)}"
  [ -x "$PB_BIN" ] && [ -f "$PB_DIR/data.db" ] || die "binary PocketBase atau $PB_DIR/data.db tidak ada"
  [ "$(realpath "$PB_HOOKS")" = "$(realpath "$REPO/apps/pocketbase/pb_hooks")" ] || die "hooks PocketBase ($PB_HOOKS) BUKAN dari repo ($REPO/apps/pocketbase/pb_hooks). Rilis ini mengganti hook lewat checkout repo, jadi hentikan dan laporkan hasil discover."
  [ "$(realpath "$PB_MIGR")" = "$(realpath "$REPO/apps/pocketbase/pb_migrations")" ] || die "migrationsDir ($PB_MIGR) BUKAN dari repo; hentikan dan laporkan."

  say "Repo dan versi"
  local head; head=$(git -C "$REPO" rev-parse HEAD)
  [ "$head" = "$PREV_SHA" ] && ok "HEAD = $PREV_SHA (PR #222)" || { [ "$head" = "$TARGET_SHA" ] && die "HEAD sudah $TARGET_SHA (rilis sudah terpasang?). Jalankan 'verify'."; die "HEAD $head bukan PR #222 ($PREV_SHA). Jangan lanjut; laporkan."; }
  git -C "$REPO" symbolic-ref -q HEAD >/dev/null 2>&1 && warn "HEAD bukan detached (ada branch); skrip tetap memakai checkout detached." || ok "detached HEAD (seperti yang diperkirakan; TIDAK memakai git pull)"
  [ -z "$(git -C "$REPO" status --porcelain --untracked-files=no)" ] && ok "tidak ada perubahan tracked lokal" || { git -C "$REPO" status --short | head; die "ada perubahan tracked lokal; jangan timpa."; }
  [ -d "$REPO/apps/web/dist-before-pr222" ] && ok "backup apps/web/dist-before-pr222 ada (akan dipertahankan)" || warn "apps/web/dist-before-pr222 tidak ditemukan"
  local pbv want; pbv=$("$PB_BIN" --version | awk '{print $NF}'); want=$(tr -d '[:space:]' < "$REPO/apps/pocketbase/.pocketbase-version")
  [ "$pbv" = "$want" ] && ok "PocketBase $pbv sesuai .pocketbase-version" || die "PocketBase $pbv != $want"
  ok "caddy: $(command -v caddy >/dev/null && caddy version | head -1 || echo 'binary caddy tidak ada di PATH')"

  say "Layanan"
  for u in "$PB_UNIT" "$CADDY_UNIT"; do [ "$($SYSTEMCTL is-active "$u" || true)" = active ] && ok "$u active" || die "$u tidak active"; done
  [ "$(code_of "$PUBLIC_URL/")" = 200 ] && ok "$PUBLIC_URL -> 200" || die "$PUBLIC_URL tidak 200 sebelum rilis"
  [ "$(code_of "http://127.0.0.1:$PB_PORT/api/health")" = 200 ] && ok "PocketBase health 200" || die "PocketBase health tidak 200"
  local cur; cur=$({ curl -s -m 20 "$PUBLIC_URL/" | grep -o 'assets/index-[A-Za-z0-9_-]*\.js' || true; } | head -1 | sed 's#assets/##')
  [ "$cur" = "$OLD_JS" ] && ok "produksi menyajikan bundle PR #222 ($cur)" || warn "bundle produksi $cur != $OLD_JS (build lain?)"

  say "Sumber daya"
  local dbk stk need_k avail_k mem
  dbk=$(du -sk "$PB_DIR" | cut -f1); stk=$(du -sk "$REPO/apps/web/dist" 2>/dev/null | cut -f1 || echo 0)
  need_k=$(( dbk*3 + stk*2 + 6*1024*1024 ))  # backup + rehearsal + restore + fetch git (~1.1GB) + staging (~1.2GB + node_modules ~0.7GB) + checkout (+0.5GB)
  avail_k=$(df -Pk "$STATE" | awk 'NR==2{print $4}'); mem=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo)
  echo "  pb_data=$((dbk/1024))MB  dist=$((stk/1024))MB  butuh>=$((need_k/1024))MB  tersedia=$((avail_k/1024))MB  RAM tersedia=${mem}MB"
  [ "$avail_k" -ge "$need_k" ] && ok "disk cukup" || die "disk tidak cukup untuk backup + rehearsal + staging"
  [ "$mem" -ge 1200 ] && ok "RAM cukup untuk build" || warn "RAM tersedia < 1200MB; build bisa gagal (pertimbangkan swap)"
  [ "$(df -Pk "$STAGE_ROOT" 2>/dev/null | awk 'NR==2{print $4}' || echo 0)" != 0 ] || mkdir -p "$STAGE_ROOT"

  say "Clinical Studios (hanya nama variabel, tanpa nilai)"
  if [ -n "${PB_ENVFILE:-}" ] && [ -r "$PB_ENVFILE" ]; then
    local found; found=$({ grep -E '^MEDCOEL_STUDIO_[A-Z_]+=' "$PB_ENVFILE" || true; } | cut -d= -f1 | tr '\n' ' ')
    [ -n "$found" ] && echo "  terisi: $found" || echo "  tidak ada konfigurasi MEDCOEL_STUDIO_* -> Clinical Studios tetap tertutup (fail-closed). Rilis ini tidak mengaktifkannya."
  else echo "  (env file tidak terbaca)"; fi

  say "Diagnosa $LAB_UNIT (hanya membaca, TIDAK diaktifkan)"
  $SYSTEMCTL is-enabled "$LAB_UNIT" 2>&1 | sed 's/^/  is-enabled: /' || true
  $SYSTEMCTL show "$LAB_UNIT" -p ActiveState -p SubState -p Result -p ExecMainStatus -p User --no-pager 2>&1 | sed 's/^/  /' || true
  local lu lenv lpy lscript
  lu=$($SYSTEMCTL show "$LAB_UNIT" -p User --value 2>/dev/null || true)
  [ -n "$lu" ] && { id "$lu" >/dev/null 2>&1 && ok "user unit '$lu' ada" || warn "user unit '$lu' TIDAK ada di sistem (Linux membedakan huruf besar/kecil; unit di repo memakai 'MEDCOEL')"; }
  lenv=$($SYSTEMCTL show "$LAB_UNIT" -p EnvironmentFiles --value 2>/dev/null | awk '{print $1}')
  [ -n "$lenv" ] && { [ -r "$lenv" ] && ok "env file $lenv ada" || warn "env file $lenv tidak ada/terbaca"; }
  lpy=/opt/medcoel-ai/.venv/bin/python; [ -x "$lpy" ] && ok "$lpy ada" || warn "$lpy tidak ada (venv worker belum dibuat?)"
  lscript=$REPO/tools/lab-ingest/lab_worker.py; [ -f "$lscript" ] && ok "$lscript ada" || warn "$lscript tidak ada"
  $JOURNALCTL -u "$LAB_UNIT" -n 8 --no-pager 2>&1 | sed 's/^/  log: /' || true
  echo "  Catatan: unit/worker lab TIDAK berubah di rilis ini (tools/lab-ingest dan deploy/medcoel-lab-worker.service identik antara PR #222 dan #334);"
  echo "  jadi status 'inactive' sudah ada sebelum rilis dan tidak ditangani di sini."

  { for v in OWNER PB_BIN PB_DIR PB_MIGR PB_HOOKS PB_HTTP PB_PORT PB_ENVFILE; do printf '%s=%q\n' "$v" "${!v:-}"; done; } > "$STATE/discover.env"
  chmod 600 "$STATE/discover.env"
  ok "discover selesai -> $STATE/discover.env"
}

# ---------------------------------------------------------------------------------------------------------------------
# Runner terisolasi (tanpa jaringan keluar) untuk rehearsal: tidak ada email/webhook/Drive yang bisa terkirim.
# ---------------------------------------------------------------------------------------------------------------------
iso_run() { # iso_run <cek> <dir> <migrationsDir> <hooksDir> <port>
  if unshare -n true 2>/dev/null; then unshare -n -- bash "$SELF" _iso_inner "$@"
  elif [ "${ALLOW_NO_ISOLATION:-0}" = 1 ]; then warn "TANPA isolasi jaringan (hanya untuk pengujian skrip)"; bash "$SELF" _iso_inner "$@"
  else die "unshare -n tidak tersedia; rehearsal ditolak karena tidak bisa menjamin tidak ada efek keluar (email/webhook)."; fi
}
cmd__iso_inner() {
  local check="$1" dir="$2" migr="$3" hooks="$4" port="$5" pid rc=0
  load_state
  ip link set lo up 2>/dev/null || true
  # Env bersih: TANPA EnvironmentFile produksi (tidak ada kunci Drive/SMTP/webhook), TANPA DEV_MODE.
  env -i PATH="$PATH" HOME=/tmp "$PB_BIN" serve --http="127.0.0.1:$port" --dir="$dir" --migrationsDir="$migr" --hooksDir="$hooks" --hooksWatch=false >"$dir.pb.log" 2>&1 &
  pid=$!
  if wait_health "$port" 90; then "chk_$check" "$dir" "$port" || rc=$?; else bad "PocketBase tidak sehat di salinan ($check). Log: $dir.pb.log"; tail -15 "$dir.pb.log"; rc=1; fi
  kill "$pid" 2>/dev/null || true; wait "$pid" 2>/dev/null || true
  return "$rc"
}
chk_restore() { # PocketBase versi LAMA (kode sekarang) membaca hasil restore
  local dir="$1" port="$2" c
  c=$(code_of "http://127.0.0.1:$port/api/medcoel/me"); [ "$c" = 401 ] && ok "hook lama termuat di salinan restore (/me -> 401)" || { bad "/me -> $c (harusnya 401)"; return 1; }
}
chk_migrated() { # PocketBase versi BARU membaca salinan yang sudah dimigrasi
  local dir="$1" port="$2" c rc=0
  for p in me catatan-pa/akses catatan-pa/index campus-materials drilling; do
    c=$(code_of "http://127.0.0.1:$port/api/medcoel/$p"); [ "$c" = 401 ] && ok "hook baru termuat: /api/medcoel/$p -> 401 (butuh login)" || { bad "/api/medcoel/$p -> $c (harusnya 401)"; rc=1; }
  done
  if grep -i -E 'panic|fatal|hook.*(error|fail)|ReferenceError|TypeError' "$dir.pb.log" >/dev/null 2>&1; then bad "log PocketBase memuat galat hook:"; grep -i -E 'panic|fatal|hook.*(error|fail)|ReferenceError|TypeError' "$dir.pb.log" | head -5; rc=1; else ok "log PocketBase tanpa galat hook"; fi
  return "$rc"
}

# ---------------------------------------------------------------------------------------------------------------------
# 2. BACKUP + restore rehearsal
# ---------------------------------------------------------------------------------------------------------------------
cmd_backup() {
  load_state; write_runbook; say "[backup] Backup konsisten + uji pulih"
  local B="$STATE/backup-$STAMP_NOW"; mkdir -m 700 "$B"
  say "Database (sqlite3 .backup: konsisten terhadap WAL, PocketBase tetap berjalan)"
  sqlite3 "$PB_DIR/data.db" ".backup '$B/data.db'"
  [ -f "$PB_DIR/auxiliary.db" ] && sqlite3 "$PB_DIR/auxiliary.db" ".backup '$B/auxiliary.db'"
  for f in "$B"/*.db; do [ "$(sqlite3 "$f" 'PRAGMA integrity_check;')" = ok ] && ok "integrity_check $(basename "$f"): ok" || die "integrity_check GAGAL: $f"; done
  table_counts "$B/data.db" > "$B/table-counts.txt"; ok "jumlah baris $(wc -l < "$B/table-counts.txt") tabel dicatat"
  table_counts "$PB_DIR/data.db" > "$B/table-counts-live-at-backup.txt" || true
  diff -q "$B/table-counts.txt" "$B/table-counts-live-at-backup.txt" >/dev/null && ok "jumlah baris backup = live" || warn "selisih kecil backup vs live (aktivitas pengguna saat backup); wajar"
  say "Berkas (storage/file pengguna, frontend, hooks+migrations, Caddy, systemd, env)"
  tar -czf "$B/pb_data-files.tgz" --exclude='./data.db*' --exclude='./auxiliary.db*' --exclude='./backups' -C "$PB_DIR" . 2>/dev/null || [ $? -eq 1 ]; ok "pb_data (storage dll) -> pb_data-files.tgz ($(tar -tzf "$B/pb_data-files.tgz" | wc -l) entri)"
  tar -czf "$B/web-dist.tgz" -C "$REPO/apps/web" dist || [ $? -eq 1 ]; ok "frontend aktif -> web-dist.tgz"
  tar -czf "$B/pb-code.tgz" -C "$REPO/apps/pocketbase" pb_hooks pb_migrations .pocketbase-version; ok "hooks+migrations -> pb-code.tgz"
  tar -czf "$B/caddy.tgz" /etc/caddy 2>/dev/null || true; ok "/etc/caddy -> caddy.tgz"
  $SYSTEMCTL cat "$PB_UNIT" "$CADDY_UNIT" "$LAB_UNIT" > "$B/systemd-units.txt" 2>&1 || true
  tar -czf "$B/systemd-etc.tgz" /etc/systemd/system /etc/medcoel 2>/dev/null || true; ok "konfigurasi systemd/env -> systemd-etc.tgz"
  [ -n "${PB_ENVFILE:-}" ] && [ -r "$PB_ENVFILE" ] && { install -m 600 "$PB_ENVFILE" "$B/pocketbase.env"; ok "environment file disalin (mode 600; berisi rahasia, JANGAN diunggah)"; }
  { git -C "$REPO" rev-parse HEAD; git -C "$REPO" describe --always --tags 2>/dev/null || true; "$PB_BIN" --version; } > "$B/deployed-commit.txt"; ok "commit terpasang: $(head -1 "$B/deployed-commit.txt")"
  (cd "$B" && sha256sum * > SHA256SUMS.new && mv SHA256SUMS.new SHA256SUMS && sha256sum -c SHA256SUMS >/dev/null) && ok "checksum SHA-256 terverifikasi (SHA256SUMS)" || die "verifikasi checksum gagal"
  chmod -R go-rwx "$B"

  say "Uji pulih (restore rehearsal) di namespace tanpa jaringan"
  local T="$STATE/rehearsal-restore-$STAMP_NOW"; mkdir -m 700 "$T"
  cp "$B/data.db" "$T/data.db"; [ -f "$B/auxiliary.db" ] && cp "$B/auxiliary.db" "$T/auxiliary.db"
  tar -xzf "$B/pb_data-files.tgz" -C "$T"
  [ "$(sqlite3 "$T/data.db" 'PRAGMA integrity_check;')" = ok ] && ok "salinan pulih: integrity_check ok" || die "salinan pulih rusak"
  table_counts "$T/data.db" | diff -q - "$B/table-counts.txt" >/dev/null && ok "salinan pulih: jumlah baris SEMUA tabel identik dengan backup" || die "salinan pulih berbeda dari backup"
  [ "$(tar -tzf "$B/pb_data-files.tgz" | grep -vc '/$')" -eq "$(find "$T" -type f ! -name 'data.db*' ! -name 'auxiliary.db*' ! -name '*.pb.log' | wc -l)" ] && ok "file storage terekstrak lengkap (jumlah berkas sama dengan arsip)" || die "jumlah file storage hasil ekstrak berbeda dari arsip"
  iso_run restore "$T" "$REPO/apps/pocketbase/pb_migrations" "$REPO/apps/pocketbase/pb_hooks" 18091 && ok "PocketBase (kode sekarang) berjalan di salinan pulih" || die "uji pulih gagal"
  rm -rf "$T" "$T.pb.log"
  echo "$TARGET_SHA $B" > "$STATE/backup.ok"
  ok "BACKUP LULUS: $B"
}

# ---------------------------------------------------------------------------------------------------------------------
# 3. STAGE
# ---------------------------------------------------------------------------------------------------------------------
cmd_stage() {
  load_state; say "[stage] Siapkan $SHORT di folder terpisah (web aktif tidak disentuh)"
  mkdir -p "$STAGE_ROOT/.home" "$STAGE_ROOT/.npm-cache"; chown -R "$OWNER" "$STAGE_ROOT" 2>/dev/null || true
  as_owner git -C "$REPO" fetch origin "$BRANCH" || die "git fetch gagal. Periksa akses GitHub dari server (deploy key/token) untuk $REPO; JANGAN memakai git pull."
  git -C "$REPO" cat-file -e "${TARGET_SHA}^{commit}" 2>/dev/null || die "commit $TARGET_SHA tidak ada setelah fetch"
  [ "$(git -C "$REPO" rev-parse "$TARGET_SHA")" = "$TARGET_SHA" ] && ok "SHA lengkap terverifikasi: $TARGET_SHA"
  if git -C "$REPO" merge-base --is-ancestor "$PREV_SHA" "$TARGET_SHA"; then ok "PR #222 adalah leluhur PR #334 (fast-forward)"
  else
    warn "riwayat git PR #222 dan PR #334 TERPISAH (tidak ada leluhur bersama). Aman untuk checkout detached (bukan merge/pull), asalkan pohon berkas target memuat semua berkas produksi. Diperiksa di bawah."
  fi
  local gone chg; gone=$(git -C "$REPO" diff --diff-filter=D --name-only "$PREV_SHA" "$TARGET_SHA" | wc -l)
  [ "$gone" -eq 0 ] && ok "pohon berkas: 0 berkas produksi yang hilang di PR #334 (superset dari yang terpasang)" || { git -C "$REPO" diff --diff-filter=D --name-only "$PREV_SHA" "$TARGET_SHA" | head -20; die "$gone berkas yang ada di produksi akan HILANG di PR #334; tinjau dulu"; }
  chg=$(git -C "$REPO" diff --name-only --diff-filter=M "$PREV_SHA" "$TARGET_SHA" -- apps/web apps/pocketbase deploy | wc -l)
  ok "berkas diubah di area deploy (web/pocketbase/deploy): $chg; ditambah: $(git -C "$REPO" diff --name-only --diff-filter=A "$PREV_SHA" "$TARGET_SHA" | wc -l)"
  git -C "$REPO" branch -r --contains "$TARGET_SHA" | grep -q "origin/$BRANCH" && ok "commit berada di origin/$BRANCH" || die "commit tidak ada di origin/$BRANCH"
  git -C "$REPO" log -1 --format='  %h %s (%an, %ad)' --date=short "$TARGET_SHA"
  local D; D=$(stage_dir); rm -rf "$D"; mkdir -p "$D"
  git -C "$REPO" archive "$TARGET_SHA" | tar -x -C "$D"; chown -R "$OWNER" "$D" 2>/dev/null || true
  [ "$(tr -d '[:space:]' < "$D/apps/pocketbase/.pocketbase-version")" = "$("$PB_BIN" --version | awk '{print $NF}')" ] && ok "versi PocketBase kompatibel dengan rilis" || die "versi PocketBase beda dengan yang dibutuhkan rilis"
  ls "$D/apps/pocketbase/pb_migrations" | sort | tail -2 | sed 's/^/  migrasi terbaru di rilis: /'
  say "npm ci / lint / tes / build (di $D)"
  ( cd "$D"
    as_owner npm ci --no-audit --no-fund >"$STATE/stage-npm-ci.log" 2>&1 && ok "npm ci" || { tail -20 "$STATE/stage-npm-ci.log"; die "npm ci gagal"; }
    as_owner npm run lint >"$STATE/stage-lint.log" 2>&1 && ok "lint" || { tail -20 "$STATE/stage-lint.log"; die "lint gagal"; }
    as_owner npm test >"$STATE/stage-test.log" 2>&1 && ok "tes unit web + PocketBase ($(grep -h -E '^# pass' "$STATE/stage-test.log" | tr '\n' ' '))" || { tail -30 "$STATE/stage-test.log"; die "tes gagal"; }
    as_owner npm run build --prefix apps/web >"$STATE/stage-build.log" 2>&1 && ok "build web" || { tail -20 "$STATE/stage-build.log"; die "build gagal"; }
  )
  local html="$D/apps/web/dist/index.html"; [ -f "$html" ] || die "dist/index.html tidak ada"
  grep -q "assets/$NEW_JS" "$html" && grep -q "assets/$NEW_CSS" "$html" && ok "bundle hasil build = $NEW_JS + $NEW_CSS (sama dengan hash terverifikasi PR #334)" || die "bundle hasil build berbeda dari hash terverifikasi ($NEW_JS/$NEW_CSS). Jangan lanjut; laporkan."
  say "Audit dependensi produksi"
  ( cd "$D"; as_owner npm audit --omit=dev --json >"$STATE/audit.json" 2>/dev/null || true )
  python3 - "$STATE/audit.json" <<'PY'
import json,sys
d=json.load(open(sys.argv[1])); m=d.get('metadata',{}).get('vulnerabilities',{})
print('  hasil audit:', {k:v for k,v in m.items() if v} or 'bersih')
for n,v in d.get('vulnerabilities',{}).items():
    fa=v.get('fixAvailable'); fix='(tidak ada)' if not fa else (fa if isinstance(fa,bool) else f"{fa.get('name')}@{fa.get('version')}{' MAJOR' if fa.get('isSemVerMajor') else ''}")
    print(f"   - {n}: {v['severity']} fix={fix}")
sys.exit(1 if (m.get('critical',0) or m.get('high',0)) else 0)
PY
  [ $? -eq 0 ] && ok "tidak ada kerentanan critical/high" || { [ "${ALLOW_AUDIT:-0}" = 1 ] || die "ada kerentanan critical/high; tinjau. (npm audit fix --force TIDAK dijalankan otomatis)"; }
  echo "$TARGET_SHA $D" > "$STATE/stage.ok"; ok "STAGE LULUS: $D"
}

# ---------------------------------------------------------------------------------------------------------------------
# 4. REHEARSE (migrasi pada salinan database produksi)
# ---------------------------------------------------------------------------------------------------------------------
cmd_rehearse() {
  load_state; stamp_ok backup; stamp_ok stage; say "[rehearse] Migrasi pada SALINAN database (terisolasi dari jaringan)"
  local B D T; B=$(cut -d' ' -f2- "$STATE/backup.ok"); D=$(stage_dir); T="$STATE/rehearsal-migrate-$STAMP_NOW"; mkdir -m 700 "$T"
  cp "$B/data.db" "$T/data.db"; [ -f "$B/auxiliary.db" ] && cp "$B/auxiliary.db" "$T/auxiliary.db"; tar -xzf "$B/pb_data-files.tgz" -C "$T"
  table_counts "$T/data.db" > "$T/before.txt"
  local pend=0 mf; for mf in 1800003300_studio_progress.js 1800003400_catatan_pa_progress.js; do
    [ "$(sqlite3 -readonly "$T/data.db" "SELECT count(*) FROM _migrations WHERE file='$mf';")" = 0 ] && pend=$((pend+1)); done
  [ "$pend" -eq 2 ] && ok "kondisi awal salinan: 2 migrasi baru belum terterap (sesuai harapan produksi)" || warn "hanya $pend dari 2 migrasi yang belum terterap pada salinan (sebagian sudah pernah dijalankan?)"
  local t0=$SECONDS
  # migrate up memakai migrasi rilis; dijalankan terisolasi
  if unshare -n true 2>/dev/null || [ "${ALLOW_NO_ISOLATION:-0}" = 1 ]; then
    local runner=(); unshare -n true 2>/dev/null && runner=(unshare -n --)
    "${runner[@]}" env -i PATH="$PATH" HOME=/tmp "$PB_BIN" migrate up --dir="$T" --migrationsDir="$D/apps/pocketbase/pb_migrations" --hooksDir="$D/apps/pocketbase/pb_hooks" >"$T/migrate.log" 2>&1 \
      && ok "migrate up selesai dalam $((SECONDS-t0)) dtk" || { cat "$T/migrate.log"; die "migrate up GAGAL pada salinan"; }
  else die "unshare -n tidak tersedia"; fi
  { grep -E 'Applied' "$T/migrate.log" || true; } | sed 's/^/  /'
  for f in 1800003300_studio_progress.js 1800003400_catatan_pa_progress.js; do
    [ "$(sqlite3 -readonly "$T/data.db" "SELECT count(*) FROM _migrations WHERE file='$f';")" = 1 ] && ok "tercatat di _migrations: $f" || die "migrasi $f tidak tercatat"
  done
  for tbl in studio_progress catatan_pa_progress; do sqlite3 -readonly "$T/data.db" "SELECT 1 FROM $tbl LIMIT 1;" >/dev/null 2>&1 && ok "tabel baru ada: $tbl" || die "tabel $tbl tidak ada"; done
  [ "$(sqlite3 "$T/data.db" 'PRAGMA integrity_check;')" = ok ] && ok "integrity_check pasca-migrasi: ok" || die "integrity_check pasca-migrasi GAGAL"
  [ -z "$(sqlite3 -readonly "$T/data.db" 'PRAGMA foreign_key_check;')" ] && ok "foreign_key_check: bersih" || warn "foreign_key_check melaporkan baris (cek apakah juga ada sebelum migrasi)"
  table_counts "$T/data.db" > "$T/after.txt"
  say "Perbandingan jumlah baris SEMUA tabel (sebelum vs sesudah migrasi)"
  python3 - "$T/before.txt" "$T/after.txt" "$pend" <<'PY'
import sys
rd=lambda p:{l.split('|')[0]:int(l.split('|')[1]) for l in open(p).read().split('\n') if l}
b,a=rd(sys.argv[1]),rd(sys.argv[2]); pend=int(sys.argv[3]); bad=0
for t,n in sorted(b.items()):
    if a.get(t)!=n and t not in ('_migrations','_collections'): print(f'   BERUBAH {t}: {n} -> {a.get(t)}'); bad+=1
    elif t=='_collections' and a.get(t)!=n+pend: print(f'   _collections: {n} -> {a.get(t)} (diharapkan +{pend})'); bad+=1
    elif t=='_migrations' and a.get(t)!=n+pend: print(f'   _migrations: {n} -> {a.get(t)} (diharapkan +{pend})'); bad+=1
new=sorted(set(a)-set(b)); print('   tabel baru:', ', '.join(new) or '-')
keys=['users','questions','answers','attempts','chapters','subjects','chapter_notes','drilling_decks','submissions','campuses','sim_cases','app_settings']
print('   sampel: '+'  '.join(f"{k}={b[k]}" for k in keys if k in b))
print('   '+('SEMUA data lama utuh (tidak ada baris hilang/berubah)' if not bad else f'{bad} PERBEDAAN TAK TERDUGA'))
sys.exit(1 if bad else 0)
PY
  [ $? -eq 0 ] && ok "tidak ada kehilangan data pada migrasi" || die "jumlah baris berbeda: JANGAN deploy"
  say "Kode rilis (hooks baru) berjalan di atas salinan yang sudah dimigrasi"
  iso_run migrated "$T" "$D/apps/pocketbase/pb_migrations" "$D/apps/pocketbase/pb_hooks" 18092 && ok "hook baru berjalan" || die "hook baru bermasalah di salinan"
  rm -rf "$T" "$T.pb.log"
  echo "$TARGET_SHA rehearsal $STAMP_NOW" > "$STATE/rehearse.ok"; ok "REHEARSAL LULUS"
}

# ---------------------------------------------------------------------------------------------------------------------
# 5. CADDY (tidak pernah menimpa konfigurasi produksi)
# ---------------------------------------------------------------------------------------------------------------------
CONTAIN_PATHS=("/anatomy/viewer/models/skeletal.glb" "/anatomy/viewer/models/visceral.glb" "/anatomy/viewer/bp3d/*" "/anatomy/4d-lab/data/atlas/*")
CONTAIN_PROBES=("/anatomy/viewer/models/skeletal.glb" "/anatomy/viewer/models/visceral.glb" "/anatomy/viewer/bp3d/x.glb" "/anatomy/4d-lab/data/atlas/ct.nrrd")
cmd_caddy() {
  load_state; stamp_ok stage; say "[caddy] Bandingkan konfigurasi Caddy aktif dengan rilis (tidak menimpa apa pun)"
  [ -f "$CADDY_FILE" ] || die "$CADDY_FILE tidak ada; sebutkan lokasi Caddyfile (CADDY_FILE=...)"
  local D missing=() p i live404=1; D=$(stage_dir)
  need caddy "Caddy diperlukan untuk validasi"
  caddy validate --config "$CADDY_FILE" --adapter caddyfile >/dev/null 2>&1 && ok "Caddyfile aktif valid" || warn "Caddyfile aktif gagal divalidasi apa adanya (cek manual)"
  for i in "${!CONTAIN_PROBES[@]}"; do
    [ "$(code_of "$PUBLIC_URL${CONTAIN_PROBES[$i]}")" = 404 ] && ok "produksi sudah 404: ${CONTAIN_PROBES[$i]}" || { live404=0; bad "produksi TIDAK 404: ${CONTAIN_PROBES[$i]} -> $(code_of "$PUBLIC_URL${CONTAIN_PROBES[$i]}")"; }
  done
  for p in "${CONTAIN_PATHS[@]}"; do grep -F -q "$p" "$CADDY_FILE" || missing+=("$p"); done
  echo "  Selisih Caddyfile aktif vs rilis (informasi saja, TIDAK diterapkan): $({ diff "$CADDY_FILE" "$D/deploy/Caddyfile" || true; } | grep -c '^[<>]' || true) baris berbeda"
  if [ "${#missing[@]}" -eq 0 ] && [ "$live404" -eq 1 ]; then ok "4 pembatas aset anatomi sudah ada di Caddyfile aktif dan efektif. TIDAK ADA perubahan Caddy yang perlu diterapkan."
    echo "$TARGET_SHA unchanged $STAMP_NOW" > "$STATE/caddy.ok"; return 0; fi
  warn "pembatas belum ada di Caddyfile aktif: ${missing[*]:-(sudah ada tetapi tidak efektif)}"
  local cand="$STATE/Caddyfile.candidate-$STAMP_NOW"
  python3 - "$CADDY_FILE" "$cand" "${missing[@]}" <<'PY'
import re,sys
src=open(sys.argv[1]).read(); miss=sys.argv[3:]
blk=''.join(f'\n\t# SECURITY CONTAINMENT (PR #334): aset anatomi tanpa clearance tidak boleh publik\n\thandle {p} {{\n\t\theader Cache-Control "private, no-store, max-age=0"\n\t\trespond "Not Found" 404\n\t}}\n' for p in miss)
m=re.search(r'^[ \t]*handle(?:_path)?[ \t]+/anatomy/viewer',src,re.M) or re.search(r'^\thandle \{',src,re.M)
if not m: sys.exit('titik sisip tidak ditemukan; sisipkan manual')
open(sys.argv[2],'w').write(src[:m.start()]+blk.lstrip('\n')+'\n'+src[m.start():])
PY
  caddy validate --config "$cand" --adapter caddyfile >/dev/null 2>&1 && ok "kandidat tervalidasi: $cand" || die "kandidat Caddyfile tidak valid; tidak diterapkan"
  diff -u "$CADDY_FILE" "$cand" || true
  confirm "APPLY CADDY"
  cp -a "$CADDY_FILE" "$STATE/Caddyfile.before-$STAMP_NOW"; install -m 644 "$cand" "$CADDY_FILE"
  if $SYSTEMCTL reload "$CADDY_UNIT"; then ok "caddy reload"; else cp -a "$STATE/Caddyfile.before-$STAMP_NOW" "$CADDY_FILE"; $SYSTEMCTL reload "$CADDY_UNIT"; die "reload gagal; Caddyfile lama dipulihkan"; fi
  sleep 2; for i in "${!CONTAIN_PROBES[@]}"; do [ "$(code_of "$PUBLIC_URL${CONTAIN_PROBES[$i]}")" = 404 ] && ok "404: ${CONTAIN_PROBES[$i]}" || die "masih tidak 404: ${CONTAIN_PROBES[$i]}"; done
  [ "$(code_of "$PUBLIC_URL/")" = 200 ] && ok "homepage 200" || die "homepage tidak 200 setelah reload Caddy (pulihkan: cp $STATE/Caddyfile.before-$STAMP_NOW $CADDY_FILE && systemctl reload caddy)"
  echo "$TARGET_SHA applied $STAMP_NOW" > "$STATE/caddy.ok"
}

# ---------------------------------------------------------------------------------------------------------------------
# 6. DEPLOY / ROLLBACK
# ---------------------------------------------------------------------------------------------------------------------
swap_dist_to() { # swap_dist_to <sumber> <nama-arsip-dist-lama>
  local W="$REPO/apps/web"
  [ ! -e "$W/$2" ] || die "$W/$2 sudah ada; tidak menimpa backup"
  rm -rf "$W/dist.new"; cp -a "$1" "$W/dist.new"; chown -R --reference="$W/dist" "$W/dist.new" 2>/dev/null || true
  mv "$W/dist" "$W/$2" && mv "$W/dist.new" "$W/dist"
}
auto_rollback() {
  bad "KEGAGALAN KRITIS: $1"; say "Rollback otomatis KODE+WEB (database tidak disentuh)"
  cmd_rollback_core || echo "${CR}Rollback otomatis gagal. Lihat prosedur manual di bawah.${C0}"
  die "rilis dibatalkan: $1"
}
cmd_deploy() {
  load_state; stamp_ok backup; stamp_ok stage; stamp_ok rehearse; stamp_ok caddy
  local B D head; B=$(cut -d' ' -f2- "$STATE/backup.ok"); D=$(stage_dir)
  [ $(( $(date +%s) - $(stat -c %Y "$STATE/backup.ok") )) -lt 43200 ] || die "backup lebih tua dari 12 jam; ulangi 'backup' lalu 'rehearse'."
  head=$(git -C "$REPO" rev-parse HEAD); [ "$head" = "$PREV_SHA" ] || die "HEAD sekarang $head, bukan PR #222"
  [ -z "$(git -C "$REPO" status --porcelain --untracked-files=no)" ] || die "ada perubahan tracked lokal"
  say "[deploy] Ringkasan sebelum cutover"
  echo "  dari  : $PREV_SHA (PR #222)"; echo "  ke    : $TARGET_SHA (PR #334)"; echo "  backup: $B"
  echo "  urutan: checkout detached -> restart $PB_UNIT (migrasi otomatis) -> tukar dist -> verifikasi -> (rollback otomatis bila gagal)"
  echo "  downtime API: beberapa detik (restart PocketBase). Web statis: tukar nama folder, tanpa jeda."
  confirm "DEPLOY $SHORT"
  exec > >(tee -a "$STATE/deploy-$STAMP_NOW.log") 2>&1
  say "1/5 Checkout detached $SHORT (tanpa git pull)"
  as_owner git -C "$REPO" checkout --detach "$TARGET_SHA" >/dev/null 2>&1
  [ "$(git -C "$REPO" rev-parse HEAD)" = "$TARGET_SHA" ] || die "checkout gagal"
  [ -z "$(git -C "$REPO" status --porcelain --untracked-files=no)" ] && ok "HEAD=$SHORT, tree bersih"
  say "2/5 Restart $PB_UNIT (migrasi 1800003300 + 1800003400 berjalan otomatis)"
  $SYSTEMCTL restart "$PB_UNIT" || auto_rollback "systemctl restart gagal"
  wait_health "$PB_PORT" 90 && ok "PocketBase sehat" || { $JOURNALCTL -u "$PB_UNIT" -n 30 --no-pager 2>&1 | tail -30; auto_rollback "PocketBase tidak sehat setelah restart"; }
  for f in 1800003300_studio_progress.js 1800003400_catatan_pa_progress.js; do
    [ "$(sqlite3 -readonly "$PB_DIR/data.db" "SELECT count(*) FROM _migrations WHERE file='$f';")" = 1 ] && ok "migrasi terterap: $f" || auto_rollback "migrasi $f tidak terterap"
  done
  [ "$(code_of "http://127.0.0.1:$PB_PORT/api/medcoel/catatan-pa/akses")" = 401 ] && ok "hook baru aktif (catatan-pa/akses -> 401)" || auto_rollback "hook baru tidak termuat"
  say "3/5 Tukar frontend (dist lama disimpan sebagai dist-before-pr334; dist-before-pr222 tetap)"
  swap_dist_to "$D/apps/web/dist" dist-before-pr334
  [ -d "$REPO/apps/web/dist-before-pr222" ] && ok "dist-before-pr222 dipertahankan"
  say "4/5 Verifikasi cepat"
  local i seen=0; for i in $(seq 1 15); do curl -s -m 20 "$PUBLIC_URL/" | grep -q "assets/$NEW_JS" && { seen=1; break; }; sleep 1; done
  [ "$seen" = 1 ] && ok "produksi menyajikan $NEW_JS" || auto_rollback "produksi tidak menyajikan bundle PR #334"
  [ "$(code_of "$PUBLIC_URL/")" = 200 ] && [ "$(code_of "$PUBLIC_URL/api/health")" = 200 ] || auto_rollback "homepage/API tidak 200"
  echo "$TARGET_SHA deployed $STAMP_NOW" > "$STATE/deploy.ok"
  say "5/5 Uji lengkap"; cmd_verify || { warn "ada pemeriksaan gagal. Putuskan: perbaiki atau 'sudo bash $SELF rollback'."; return 1; }
}
cmd_rollback_core() {
  local W="$REPO/apps/web"
  as_owner git -C "$REPO" checkout --detach "$PREV_SHA" >/dev/null 2>&1 && ok "kode kembali ke $PREV_SHA" || return 1
  if [ -d "$W/dist-before-pr334" ]; then mv "$W/dist" "$W/dist-failed-pr334-$STAMP_NOW" && mv "$W/dist-before-pr334" "$W/dist" && ok "frontend lama dipulihkan (yang gagal disimpan: dist-failed-pr334-$STAMP_NOW)"; fi
  $SYSTEMCTL restart "$PB_UNIT"; wait_health "$PB_PORT" 90 && ok "PocketBase sehat dengan kode PR #222" || return 1
  curl -s -m 20 "$PUBLIC_URL/" | grep -q "assets/$OLD_JS" && ok "produksi kembali menyajikan $OLD_JS" || warn "bundle belum $OLD_JS (cek cache/Caddy)"
}
cmd_rollback() {
  load_state; say "[rollback] Kembalikan KODE + WEB ke PR #222. DATABASE TIDAK DIPULIHKAN (transaksi pengguna sejak cutover tetap aman)."
  echo "  Dua migrasi baru hanya MENAMBAH tabel (studio_progress, catatan_pa_progress); kode lama mengabaikannya."
  confirm "ROLLBACK $SHORT"
  cmd_rollback_core || die "rollback gagal; lihat 'journalctl -u $PB_UNIT -n 50'"
  echo
  echo "Bila PocketBase lama mengeluh 'migration file missing': jalankan SEKALI (hanya menghapus catatan riwayat, bukan tabel/data):"
  echo "  sudo -u $OWNER $PB_BIN migrate history-sync --dir=$PB_DIR --migrationsDir=$PB_MIGR --hooksDir=$PB_HOOKS"
  echo "Pemulihan database dari backup (HANYA bila database rusak; menghilangkan data sejak backup): lihat $STATE/RUNBOOK.txt"
}

# ---------------------------------------------------------------------------------------------------------------------
# 7. VERIFY
# ---------------------------------------------------------------------------------------------------------------------
PASS=0; FAIL=0
chk() { # chk "deskripsi" "kode-diharapkan" "kode-aktual"
  if [ "$2" = "$3" ]; then ok "$1 ($3)"; PASS=$((PASS+1)); else bad "$1: diharapkan $2, dapat $3"; FAIL=$((FAIL+1)); fi
}
acurl() { printf 'header = "Authorization: %s"\n' "$TOKEN" | curl -K - -s -m 30 "$@"; }
acode() { printf 'header = "Authorization: %s"\n' "$TOKEN" | curl -K - -s -o /dev/null -m 30 -w '%{http_code}' "$@" || echo 000; }
login() { # login <id> <pw> -> TOKEN
  local out; out=$(curl -s -m 30 -X POST "$PUBLIC_URL/api/collections/users/auth-with-password" -H 'Content-Type: application/json' --data "$(python3 -c 'import json,sys;print(json.dumps({"identity":sys.argv[1].strip().lower(),"password":sys.argv[2]}))' "$1" "$2")")
  TOKEN=$(printf '%s' "$out" | python3 -c 'import json,sys;print(json.load(sys.stdin).get("token",""))' 2>/dev/null || true)
  [ -n "$TOKEN" ]
}
jget() { python3 -c "import json,sys;d=json.load(sys.stdin);print($1)" 2>/dev/null || true; }
cmd_verify() {
  PASS=0; FAIL=0; say "[verify] Uji produksi $PUBLIC_URL"
  local html; html=$(curl -s -m 20 "$PUBLIC_URL/")
  say "Build yang aktif"
  chk "homepage" 200 "$(code_of "$PUBLIC_URL/")"
  echo "$html" | grep -q "assets/$NEW_JS" && chk "bundle JS = PR #334 ($NEW_JS)" 1 1 || chk "bundle JS = PR #334 ($NEW_JS)" 1 0
  echo "$html" | grep -q "assets/$NEW_CSS" && chk "bundle CSS = PR #334 ($NEW_CSS)" 1 1 || chk "bundle CSS = PR #334 ($NEW_CSS)" 1 0
  chk "file JS bundle dapat diunduh" 200 "$(code_of "$PUBLIC_URL/assets/$NEW_JS")"
  [ -f "$REPO/apps/web/dist/index.html" ] && grep -q "assets/$NEW_JS" "$REPO/apps/web/dist/index.html" && chk "dist di disk = PR #334" 1 1 || chk "dist di disk = PR #334" 1 0
  [ "$(git -C "$REPO" rev-parse HEAD 2>/dev/null)" = "$TARGET_SHA" ] && chk "git HEAD = $SHORT" 1 1 || chk "git HEAD = $SHORT" 1 0
  curl -sI -m 20 "$PUBLIC_URL/" | grep -qi '^strict-transport-security' && chk "header HSTS" 1 1 || chk "header HSTS" 1 0
  say "Routing Caddy + PocketBase API"
  chk "PocketBase /api/health" 200 "$(code_of "$PUBLIC_URL/api/health")"
  chk "SPA route /beranda (fallback index)" 200 "$(code_of "$PUBLIC_URL/beranda")"
  local d; d=$(code_of "$PUBLIC_URL/_/"); case "$d" in 200|301|302|307|308|401|403) chk "Dashboard PocketBase /_/ (routing ke PocketBase)" "$d" "$d";; *) chk "Dashboard PocketBase /_/ (routing ke PocketBase)" "200/30x/401/403" "$d";; esac
  chk "API butuh login: /api/medcoel/me" 401 "$(code_of "$PUBLIC_URL/api/medcoel/me")"
  chk "hook baru: /api/medcoel/catatan-pa/akses" 401 "$(code_of "$PUBLIC_URL/api/medcoel/catatan-pa/akses")"
  chk "gambar Catatan PA tidak publik" 401 "$(code_of "$PUBLIC_URL/api/medcoel/catatan-pa/aset/inflammation/s5.webp")"
  for path in /apps/pocketbase/content/catatan-pa/content/bab-03-inflammation/bab.json /catatan-pa/content/bab-03-inflammation/bab.json /content/catatan-pa/content/bab-03-inflammation/bab.json; do
    curl -s -m 20 "$PUBLIC_URL$path" | grep -q '"judulId"' && chk "data Catatan PA tidak bocor lewat $path" 0 1 || chk "data Catatan PA tidak bocor lewat $path" 0 0
  done
  say "Pembatasan aset anatomi (clearance/lisensi) tetap berlaku"
  local i; for i in "${!CONTAIN_PROBES[@]}"; do chk "404 ${CONTAIN_PROBES[$i]}" 404 "$(code_of "$PUBLIC_URL${CONTAIN_PROBES[$i]}")"; done
  say "Layanan"
  for u in "$PB_UNIT" "$CADDY_UNIT"; do chk "$u active" active "$($SYSTEMCTL is-active "$u" || true)"; done
  echo "  info $LAB_UNIT: $($SYSTEMCTL is-active "$LAB_UNIT" 2>&1 || true) (tidak diubah oleh rilis ini)"

  say "Uji dengan login (opsional; kata sandi tidak ditampilkan/disimpan)"
  echo "  Tekan Enter untuk melewati. Disarankan akun uji, BUKAN akun pribadi."
  local id pw isunair
  read -r -p "  ID/email akun mahasiswa FK UNAIR (kosong = lewati): " id || id=""
  if [ -n "$id" ]; then read -r -s -p "  Kata sandi: " pw || pw=""; echo
    if login "$id" "$pw"; then ok "login berhasil"; PASS=$((PASS+1)); verify_user yes; else bad "login gagal"; FAIL=$((FAIL+1)); fi; fi
  read -r -p "  ID/email akun NON-FK UNAIR (kampus lain) untuk uji pembatasan (kosong = lewati): " id || id=""
  if [ -n "$id" ]; then read -r -s -p "  Kata sandi: " pw || pw=""; echo
    if login "$id" "$pw"; then ok "login berhasil"; PASS=$((PASS+1)); verify_user no; else bad "login gagal"; FAIL=$((FAIL+1)); fi; fi
  read -r -p "  ID/email akun ADMIN (kosong = lewati): " id || id=""
  if [ -n "$id" ]; then read -r -s -p "  Kata sandi: " pw || pw=""; echo
    if login "$id" "$pw"; then ok "login admin berhasil"; PASS=$((PASS+1)); verify_admin; else bad "login admin gagal"; FAIL=$((FAIL+1)); fi; fi
  unset pw TOKEN
  echo; say "Ringkasan verify: ${CG}$PASS lulus${C0}, $([ "$FAIL" -gt 0 ] && echo "${CR}$FAIL GAGAL${C0}" || echo "0 gagal")"
  if [ "$FAIL" -eq 0 ]; then return 0; else return 1; fi
}
verify_user() { # verify_user yes|no  (akun FK UNAIR atau bukan)
  local isunair="$1" a="$PUBLIC_URL/api/medcoel"
  chk "dashboard/progres belajar: /progress" 200 "$(acode "$a/progress")"
  chk "bank soal: /subjects" 200 "$(acode "$a/subjects")"
  local n; n=$(acurl "$a/subjects" | jget 'len(d.get("items",[]))'); [ "${n:-0}" -gt 0 ] && chk "bank soal berisi mata kuliah ($n)" 1 1 || chk "bank soal berisi mata kuliah" 1 0
  local slug; slug=$(acurl "$a/subjects" | jget 'd["items"][0]["slug"]'); [ -n "$slug" ] && chk "detail mata kuliah /subjects/$slug" 200 "$(acode "$a/subjects/$slug")"
  [ "$(acurl "$a/me" | jget 'd.get("drillingAvailable")')" = True ] && chk "Kampusmu selalu tampil (drillingAvailable)" 1 1 || chk "Kampusmu selalu tampil (drillingAvailable)" 1 0
  chk "Drilling/Kampusmu: /drilling" 200 "$(acode "$a/drilling")"
  chk "Soal kampusmu: /campus-materials" 200 "$(acode "$a/campus-materials")"
  local cid; cid=$(acurl "$a/subjects/$slug" | jget 'next((c["id"] for c in d["chapters"] if c.get("hasNotes")),"")')
  if [ -n "$cid" ]; then chk "Catatan materi per BAB: /chapters/$cid/notes" 200 "$(acode "$a/chapters/$cid/notes")"; else warn "mata kuliah $slug tidak punya BAB bercatatan untuk diuji"; fi
  chk "Leaderboard: /leaderboard" 200 "$(acode "$a/leaderboard")"
  local f=$(acurl "$a/subjects" | jget 'next(("/api/files/%s/%s/%s"%(x["collectionId"],x["id"],x["illustration"]) for x in d["items"] if x.get("illustration")),"")')
  [ -n "$f" ] && chk "akses file pengguna/storage ($f)" 200 "$(acode "$PUBLIC_URL$f")" || warn "tidak ada mata kuliah dengan file ilustrasi untuk diuji"
  if [ "$isunair" = yes ]; then
    chk "Catatan PA: akses FK UNAIR" 200 "$(acode "$a/catatan-pa/akses")"
    [ "$(acurl "$a/catatan-pa/index" | jget 'len(d["bab"])')" = 24 ] && chk "Catatan PA: 24 bab" 1 1 || chk "Catatan PA: 24 bab" 1 0
    [ "$(acurl "$a/catatan-pa/bab/inflammation" | jget 'len(d["bagian"])')" = 11 ] && chk "Catatan PA: bab Inflammation 11 bagian" 1 1 || chk "Catatan PA: bab Inflammation 11 bagian" 1 0
    chk "Catatan PA: gambar (Authorization)" 200 "$(acode "$a/catatan-pa/aset/inflammation/s5.webp")"
    chk "Catatan PA: progres belajar" 200 "$(acode "$a/catatan-pa/progres")"
    chk "Catatan PA: soal Inflammation" 200 "$(acode "$a/catatan-pa/soal/inflammation")"
    chk "Clinical Studios: daftar (tanpa meluncurkan)" 200 "$(acode "$a/studios")"
  else
    for p in akses index bab/inflammation soal/inflammation progres aset/inflammation/s5.webp; do chk "Catatan PA ditolak untuk non-FK UNAIR: $p" 403 "$(acode "$a/catatan-pa/$p")"; done
  fi
}
verify_admin() {
  local a="$PUBLIC_URL/api/medcoel"
  chk "admin: /admin/drilling" 200 "$(acode "$a/admin/drilling")"
  [ "$(acurl "$a/admin/drilling" | jget 'd.get("enabled")')" = True ] && chk "admin: Kampusmu selalu aktif" 1 1 || chk "admin: Kampusmu selalu aktif" 1 0
  chk "admin: /admin/pengguna atau ringkasan" 200 "$(acode "$a/admin/summary")"
  chk "Catatan PA (admin diizinkan untuk QC)" 200 "$(acode "$a/catatan-pa/akses")"
  chk "Clinical Studios: daftar" 200 "$(acode "$a/studios")"
}

# ---------------------------------------------------------------------------------------------------------------------
cmd_all() { cmd_discover; cmd_backup; cmd_stage; cmd_rehearse; cmd_caddy; cmd_deploy; }
write_runbook() {
cat > "$STATE/RUNBOOK.txt" <<EOF
RUNBOOK ROLLBACK PR #334 -> PR #222   (dibuat $STAMP_NOW)
Kode dari  : $TARGET_SHA          kode kembali ke: $PREV_SHA
Backup     : $STATE/backup-*/     (data.db, auxiliary.db, pb_data-files.tgz, web-dist.tgz, pb-code.tgz, caddy.tgz, systemd-etc.tgz, SHA256SUMS)

A. Rollback KODE + WEB (default, aman; database tidak disentuh):
   sudo bash $SELF rollback
B. Caddy: cp $STATE/Caddyfile.before-* $CADDY_FILE && sudo systemctl reload caddy
C. Database (HANYA bila database rusak; MENGHILANGKAN data sejak backup, jadi lakukan dengan sadar):
   sudo systemctl stop $PB_UNIT
   sudo cp -a $PB_DIR $PB_DIR.rusak-\$(date +%s)
   sudo cp $STATE/backup-<stamp>/data.db $PB_DIR/data.db ; (juga auxiliary.db) ; sudo rm -f $PB_DIR/data.db-wal $PB_DIR/data.db-shm
   sudo chown <pemilik-pb_data> $PB_DIR/*.db ; sudo systemctl start $PB_UNIT
EOF
}

main() {
  local c="${1:-}"; shift || true
  [ "$c" = _iso_inner ] && { cmd__iso_inner "$@"; return; }
  case "$c" in
    discover) cmd_discover;; backup) cmd_backup;; stage) cmd_stage;; rehearse) cmd_rehearse;; caddy) cmd_caddy;;
    deploy) cmd_deploy || exit 1;; verify) load_state; cmd_verify || exit 1;; rollback) cmd_rollback;; all) cmd_all;;
    *) sed -n '2,26p' "$0"; exit 2;;
  esac
}
main "$@"
