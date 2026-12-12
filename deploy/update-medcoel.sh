#!/usr/bin/env bash
# =====================================================================================================================
# MEDCOEL: perintah update server yang aman dan bisa dipakai berulang. Jalankan di VPS sebagai root:
#
#   sudo bash /opt/medcoel/deploy/update-medcoel.sh                 # update ke ujung branch integrasi
#   sudo bash /opt/medcoel/deploy/update-medcoel.sh --dry-run       # semua pemeriksaan + build + rehearsal, TANPA mengubah produksi
#   sudo bash /opt/medcoel/deploy/update-medcoel.sh <sha|branch>    # target tertentu (mis. satu commit PR)
#   sudo bash /opt/medcoel/deploy/update-medcoel.sh status          # kondisi sekarang (HEAD, bundle, layanan)
#   sudo bash /opt/medcoel/deploy/update-medcoel.sh verify          # uji produksi (publik + login opsional)
#   sudo bash /opt/medcoel/deploy/update-medcoel.sh rollback        # kembalikan KODE + WEB ke versi sebelum update terakhir
#   sudo bash /opt/medcoel/deploy/update-medcoel.sh clean           # hapus folder staging lama (backup TIDAK pernah dihapus)
#
# Urutan update: temukan jalur dari systemd -> fetch -> analisis perubahan + migrasi -> backup konsisten + uji pulih ->
# staging di folder terpisah (npm ci, lint, tes, build, audit) -> rehearsal migrasi pada SALINAN database (tanpa jaringan)
# -> konfirmasi ketik -> checkout detached, restart PocketBase, tukar dist, verifikasi (rollback otomatis bila gagal).
#
# Prinsip: tanpa git pull; tidak menimpa Caddy; tidak menghapus backup; tidak menyentuh data pengguna; tidak
# mengaktifkan layanan yang mati; tidak memasang aset anatomi/4D (viewer dan 4D Lab tidak ikut diperbarui).
# Opsi lingkungan: BRANCH, REPO, STATE, STAGE_ROOT, PUBLIC_URL, PB_UNIT, CADDY_UNIT, ALLOW_AUDIT=1, ALLOW_MIG_DELETE=1.
# =====================================================================================================================
set -Eeuo pipefail

# Salin diri ke berkas sementara lalu jalankan dari sana: checkout kode baru bisa mengganti berkas ini di tengah jalan.
if [ -z "${MEDCOEL_UPDATE_REEXEC:-}" ]; then
  _tmp=$(mktemp /tmp/update-medcoel.XXXXXX.sh); cp "$0" "$_tmp"
  MEDCOEL_UPDATE_REEXEC=1 MEDCOEL_UPDATE_TMP="$_tmp" exec bash "$_tmp" "$@"
fi
SELF=$(readlink -f "$0")
[ "${1:-}" = _iso_inner ] || trap 'rm -f "${MEDCOEL_UPDATE_TMP:-/nonexistent}"' EXIT

REMOTE=${REMOTE:-origin}
BRANCH=${BRANCH:-claude/focused-wozniak-1ayrxa}
REPO=${REPO:-/opt/medcoel}
STATE=${STATE:-/var/backups/medcoel-update}
STAGE_ROOT=${STAGE_ROOT:-/opt/medcoel-staging}
PUBLIC_URL=${PUBLIC_URL:-https://medcoel.com}
PB_UNIT=${PB_UNIT:-pocketbase.service}
CADDY_UNIT=${CADDY_UNIT:-caddy.service}
LAB_UNIT=${LAB_UNIT:-medcoel-lab-worker.service}
SYSTEMCTL=${SYSTEMCTL:-systemctl}
JOURNALCTL=${JOURNALCTL:-journalctl}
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
OWNER=""; DRY=0; YES=0

as_owner() {
  if [ -z "$OWNER" ] || [ "$(id -u "$OWNER")" -eq 0 ]; then "$@"; else
    local h; h=$(getent passwd "$OWNER" | cut -d: -f6); [ -d "$h" ] || h="$STAGE_ROOT/.home"
    runuser -u "$OWNER" -- env HOME="$h" npm_config_cache="$STAGE_ROOT/.npm-cache" "$@"; fi
}
confirm() {
  [ "$YES" = 1 ] && { warn "--yes: konfirmasi dilewati"; return 0; }
  local want="$1" got; echo; echo "${CB}Ketik persis:  $want${C0}   (apa pun selain itu = batal)"; read -r -p "> " got || got=""
  [ "$got" = "$want" ] || die "dibatalkan (konfirmasi tidak cocok)."
}
table_counts() {
  local db="$1" t
  sqlite3 -readonly "$db" "SELECT name FROM sqlite_master WHERE type='table' AND name NOT LIKE 'sqlite_%' ORDER BY name;" |
  while read -r t; do printf '%s|%s\n' "$t" "$(sqlite3 -readonly "$db" "SELECT count(*) FROM \"$t\";")"; done
}
wait_health() { local i; for i in $(seq 1 "$2"); do [ "$(curl -s -o /dev/null -m 3 -w '%{http_code}' "http://127.0.0.1:$1/api/health" || true)" = 200 ] && return 0; sleep 1; done; return 1; }
code_of() { curl -s -o /dev/null -m 20 -w '%{http_code}' "$@" || echo 000; }
load_state() { [ -f "$STATE/discover.env" ] || die "jalankan 'update' atau 'status' dulu (discover belum ada)"; set -a; . "$STATE/discover.env"; set +a; OWNER=${OWNER:-$(stat -c %U "$REPO")}; }

# ---------------------------------------------------------------------------------------------------------------------
# DISCOVER: jalur dari systemd, prasyarat, kondisi layanan (baca-saja)
# ---------------------------------------------------------------------------------------------------------------------
discover() {
  say "Prasyarat dan penemuan jalur (tidak mengubah apa pun)"
  for c in git sqlite3 curl tar sha256sum python3 node npm unshare ip flock runuser; do need "$c" "pasang via apt (mis. sudo apt-get install -y sqlite3 python3 iproute2 util-linux)"; done
  OWNER=${OWNER:-$(stat -c %U "$REPO")}
  [ "$(node -p 'process.versions.node.split(".")[0]')" -ge 22 ] && ok "node $(node -v)" || die "node >= 22 diperlukan untuk build (sekarang $(node -v))"
  [ -d "$REPO/.git" ] || die "$REPO bukan repo git (set REPO=...)"
  if [ -z "${PB_BIN:-}" ]; then
    $SYSTEMCTL cat "$PB_UNIT" >/dev/null 2>&1 || die "unit $PB_UNIT tidak ditemukan (systemctl list-units | grep -i -E 'medcoel|pocketbase')"
    local show argv; show=$($SYSTEMCTL show "$PB_UNIT" -p ExecStart -p EnvironmentFiles --no-pager)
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
  fi
  PB_PORT=${PB_HTTP##*:}
  [ -x "$PB_BIN" ] && [ -f "$PB_DIR/data.db" ] || die "binary PocketBase atau $PB_DIR/data.db tidak ada"
  [ "$(realpath "$PB_HOOKS")" = "$(realpath "$REPO/apps/pocketbase/pb_hooks")" ] || die "hooks PocketBase ($PB_HOOKS) BUKAN dari repo; update lewat checkout tidak akan efektif. Hentikan dan periksa unit."
  [ "$(realpath "$PB_MIGR")" = "$(realpath "$REPO/apps/pocketbase/pb_migrations")" ] || die "migrationsDir ($PB_MIGR) BUKAN dari repo; hentikan dan periksa unit."
  printf '  %-12s %s\n' REPO "$REPO" OWNER "$OWNER" PocketBase "$PB_BIN" pb_data "$PB_DIR" HTTP "$PB_HTTP" env "${PB_ENVFILE:-(tidak ada)}"
  PREV_SHA=$(git -C "$REPO" rev-parse HEAD)
  [ -z "$(git -C "$REPO" status --porcelain --untracked-files=no)" ] && ok "tidak ada perubahan tracked lokal (HEAD ${PREV_SHA:0:8})" || { git -C "$REPO" status --short | sed -n 1,10p; die "ada perubahan tracked lokal di $REPO; jangan ditimpa. Selesaikan dulu."; }
  [ "$($SYSTEMCTL is-active "$PB_UNIT" || true)" = active ] && ok "$PB_UNIT active" || die "$PB_UNIT tidak active"
  [ "$($SYSTEMCTL is-active "$CADDY_UNIT" || true)" = active ] && ok "$CADDY_UNIT active" || die "$CADDY_UNIT tidak active"
  [ "$(code_of "http://127.0.0.1:$PB_PORT/api/health")" = 200 ] && ok "PocketBase health 200" || die "PocketBase health tidak 200"
  [ "$(code_of "$PUBLIC_URL/")" = 200 ] && ok "$PUBLIC_URL -> 200" || die "$PUBLIC_URL tidak 200 sebelum update; periksa dulu"
  { for v in OWNER PB_BIN PB_DIR PB_MIGR PB_HOOKS PB_HTTP PB_PORT PB_ENVFILE PREV_SHA; do printf '%s=%q\n' "$v" "${!v:-}"; done; } > "$STATE/discover.env"; chmod 600 "$STATE/discover.env"
}

# ---------------------------------------------------------------------------------------------------------------------
# Runner terisolasi (tanpa jaringan keluar): rehearsal tidak bisa mengirim email/webhook/Drive
# ---------------------------------------------------------------------------------------------------------------------
iso_run() { # iso_run <cek> <dir> <migrationsDir> <hooksDir> <port>
  if unshare -n true 2>/dev/null; then unshare -n -- bash "$SELF" _iso_inner "$@"
  elif [ "${ALLOW_NO_ISOLATION:-0}" = 1 ]; then warn "TANPA isolasi jaringan (hanya untuk pengujian skrip)"; bash "$SELF" _iso_inner "$@"
  else die "unshare -n tidak tersedia; rehearsal ditolak karena tidak bisa menjamin tidak ada efek keluar (email/webhook)."; fi
}
inner() {
  local check="$1" dir="$2" migr="$3" hooks="$4" port="$5" pid rc=0
  load_state; ip link set lo up 2>/dev/null || true
  env -i PATH="$PATH" HOME=/tmp "$PB_BIN" serve --http="127.0.0.1:$port" --dir="$dir" --migrationsDir="$migr" --hooksDir="$hooks" --hooksWatch=false >"$dir.pb.log" 2>&1 &
  pid=$!
  if wait_health "$port" 90; then "chk_$check" "$dir" "$port" || rc=$?; else bad "PocketBase tidak sehat di salinan ($check). Log: $dir.pb.log"; tail -15 "$dir.pb.log"; rc=1; fi
  kill "$pid" 2>/dev/null || true; wait "$pid" 2>/dev/null || true; return "$rc"
}
chk_restore() { local c; c=$(code_of "http://127.0.0.1:$2/api/medcoel/me"); [ "$c" = 401 ] && ok "kode sekarang berjalan di salinan pulih (/me -> 401)" || { bad "/me -> $c (harusnya 401)"; return 1; }; }
chk_migrated() {
  local dir="$1" port="$2" c rc=0
  c=$(code_of "http://127.0.0.1:$port/api/medcoel/me"); [ "$c" = 401 ] && ok "hook kode baru termuat (/api/medcoel/me -> 401)" || { bad "/api/medcoel/me -> $c (harusnya 401)"; rc=1; }
  if grep -i -E 'panic|fatal|hook.*(error|fail)|ReferenceError|TypeError' "$dir.pb.log" >/dev/null 2>&1; then bad "log PocketBase memuat galat hook:"; grep -i -E 'panic|fatal|hook.*(error|fail)|ReferenceError|TypeError' "$dir.pb.log" | sed -n 1,5p; rc=1; else ok "log PocketBase tanpa galat hook"; fi
  return "$rc"
}

# ---------------------------------------------------------------------------------------------------------------------
# UPDATE
# ---------------------------------------------------------------------------------------------------------------------
resolve_target() { # menghasilkan TARGET_SHA
  local want="${1:-}"
  as_owner git -C "$REPO" fetch "$REMOTE" "$BRANCH" || die "git fetch gagal. Periksa akses GitHub dari server (deploy key/token) untuk $REPO; JANGAN memakai git pull."
  if [ -z "$want" ]; then TARGET_SHA=$(git -C "$REPO" rev-parse "$REMOTE/$BRANCH^{commit}")
  else
    git -C "$REPO" cat-file -e "${want}^{commit}" 2>/dev/null || as_owner git -C "$REPO" fetch "$REMOTE" "$want" 2>/dev/null || true
    TARGET_SHA=$(git -C "$REPO" rev-parse --verify -q "${want}^{commit}" || git -C "$REPO" rev-parse --verify -q "$REMOTE/${want}^{commit}" || true)
    [ -n "$TARGET_SHA" ] || die "target '$want' tidak ditemukan setelah fetch"
  fi
  [ "${#TARGET_SHA}" -eq 40 ] || die "SHA target tidak valid: $TARGET_SHA"
  TARGET8=${TARGET_SHA:0:8}; PREV8=${PREV_SHA:0:8}
}
analyze() {
  say "Analisis perubahan $PREV8 -> $TARGET8"
  git -C "$REPO" log -1 --format='  target: %h %s (%an, %ad)' --date=short "$TARGET_SHA"
  git -C "$REPO" merge-base --is-ancestor "$PREV_SHA" "$TARGET_SHA" && ok "fast-forward ($(git -C "$REPO" rev-list --count "$PREV_SHA..$TARGET_SHA") commit baru)" \
    || warn "riwayat git TIDAK berurutan (bukan fast-forward). Aman untuk checkout detached; yang diperiksa adalah isi berkasnya di bawah."
  local gone mig_del mod_mig changed
  gone=$(git -C "$REPO" diff --diff-filter=D --name-only "$PREV_SHA" "$TARGET_SHA" | wc -l)
  mig_del=$(git -C "$REPO" diff --diff-filter=D --name-only "$PREV_SHA" "$TARGET_SHA" -- apps/pocketbase/pb_migrations | wc -l)
  [ "$gone" -eq 0 ] && ok "tidak ada berkas yang dihapus" || { warn "$gone berkas dihapus; contoh:"; git -C "$REPO" diff --diff-filter=D --name-only "$PREV_SHA" "$TARGET_SHA" | sed -n 1,8p | sed 's/^/      /'; }
  [ "$mig_del" -eq 0 ] || { [ "${ALLOW_MIG_DELETE:-0}" = 1 ] || die "$mig_del berkas MIGRASI dihapus di target. Migrasi yang sudah terterap tidak boleh dihapus; hentikan dan tinjau (ALLOW_MIG_DELETE=1 untuk memaksa)."; }
  mod_mig=$(git -C "$REPO" diff --diff-filter=M --name-only "$PREV_SHA" "$TARGET_SHA" -- apps/pocketbase/pb_migrations | wc -l)
  [ "$mod_mig" -eq 0 ] || { warn "$mod_mig migrasi LAMA diubah isinya (tidak akan dijalankan ulang di database yang sudah menerapkannya):"; git -C "$REPO" diff --diff-filter=M --name-only "$PREV_SHA" "$TARGET_SHA" -- apps/pocketbase/pb_migrations | sed 's/^/      /'; }
  changed=$(git -C "$REPO" diff --name-only "$PREV_SHA" "$TARGET_SHA" -- apps/web apps/pocketbase | wc -l)
  echo "  berkas berubah di web + pocketbase: $changed"
  # migrasi yang belum terterap menurut database
  PENDING=(); local f base
  while read -r f; do base=$(basename "$f"); [ "$(sqlite3 -readonly "$PB_DIR/data.db" "SELECT count(*) FROM _migrations WHERE file='$base';")" = 0 ] && PENDING+=("$base"); done < <(git -C "$REPO" ls-tree --name-only "$TARGET_SHA" apps/pocketbase/pb_migrations/ | grep '\.js$')
  if [ "${#PENDING[@]}" -eq 0 ]; then ok "tidak ada migrasi database baru"; else warn "${#PENDING[@]} migrasi baru akan dijalankan otomatis saat PocketBase restart:"; printf '      %s\n' "${PENDING[@]}"; fi
  if ! git -C "$REPO" diff --quiet "$PREV_SHA" "$TARGET_SHA" -- deploy/Caddyfile deploy/anatomy.caddy.snippet deploy/4d-lab.caddy.snippet; then
    warn "berkas Caddy di repo BERUBAH di target. Skrip ini TIDAK menerapkannya. Tinjau dan terapkan manual: git -C $REPO diff $PREV8 $TARGET8 -- deploy/Caddyfile"
  fi
  local pbv want; pbv=$("$PB_BIN" --version | awk '{print $NF}'); want=$(git -C "$REPO" show "$TARGET_SHA:apps/pocketbase/.pocketbase-version" | tr -d '[:space:]')
  [ "$pbv" = "$want" ] && ok "PocketBase $pbv sesuai kebutuhan target" || die "target membutuhkan PocketBase $want, server memakai $pbv. Perbarui binary PocketBase lebih dulu (apps/pocketbase/scripts/download-pocketbase.sh) lalu ulangi."
}
resources() {
  local dbk need_k avail_k mem; dbk=$(du -sk "$PB_DIR" | cut -f1)
  need_k=$(( dbk*3 + 5*1024*1024 )); avail_k=$(df -Pk "$STATE" | awk 'NR==2{print $4}'); mem=$(awk '/MemAvailable/{print int($2/1024)}' /proc/meminfo)
  echo "  pb_data=$((dbk/1024))MB  butuh>=$((need_k/1024))MB  tersedia=$((avail_k/1024))MB  RAM tersedia=${mem}MB"
  [ "$avail_k" -ge "$need_k" ] && ok "disk cukup" || die "disk tidak cukup (jalankan '... clean' untuk menghapus staging lama, atau kosongkan ruang)"
  [ "$mem" -ge 1200 ] && ok "RAM cukup untuk build" || warn "RAM tersedia < 1200MB; build bisa gagal (pertimbangkan swap)"
}
backup() {
  say "Backup konsisten (sqlite3 .backup, PocketBase tetap berjalan) + uji pulih"
  B="$STATE/backup-$STAMP_NOW-$PREV8"; mkdir -m 700 "$B"
  sqlite3 "$PB_DIR/data.db" ".backup '$B/data.db'"; [ -f "$PB_DIR/auxiliary.db" ] && sqlite3 "$PB_DIR/auxiliary.db" ".backup '$B/auxiliary.db'"
  local f; for f in "$B"/*.db; do [ "$(sqlite3 "$f" 'PRAGMA integrity_check;')" = ok ] && ok "integrity_check $(basename "$f"): ok" || die "integrity_check GAGAL: $f"; done
  table_counts "$B/data.db" > "$B/table-counts.txt"
  tar -czf "$B/pb_data-files.tgz" --exclude='./data.db*' --exclude='./auxiliary.db*' --exclude='./backups' -C "$PB_DIR" . 2>/dev/null || [ $? -eq 1 ]
  tar -czf "$B/web-dist.tgz" -C "$REPO/apps/web" dist || [ $? -eq 1 ]
  tar -czf "$B/pb-code.tgz" -C "$REPO/apps/pocketbase" pb_hooks pb_migrations .pocketbase-version
  tar -czf "$B/caddy.tgz" /etc/caddy 2>/dev/null || true
  $SYSTEMCTL cat "$PB_UNIT" "$CADDY_UNIT" "$LAB_UNIT" > "$B/systemd-units.txt" 2>&1 || true
  tar -czf "$B/systemd-etc.tgz" /etc/systemd/system /etc/medcoel 2>/dev/null || true
  [ -n "${PB_ENVFILE:-}" ] && [ -r "$PB_ENVFILE" ] && install -m 600 "$PB_ENVFILE" "$B/pocketbase.env"
  { echo "$PREV_SHA"; "$PB_BIN" --version; } > "$B/deployed-commit.txt"
  (cd "$B" && sha256sum * > SHA256SUMS.new && mv SHA256SUMS.new SHA256SUMS && sha256sum -c SHA256SUMS >/dev/null) && ok "checksum SHA-256 terverifikasi" || die "verifikasi checksum gagal"
  chmod -R go-rwx "$B"; ok "backup: $B ($(du -sh "$B" | cut -f1))"
  local T="$STATE/restore-test-$STAMP_NOW"; mkdir -m 700 "$T"
  cp "$B/data.db" "$T/data.db"; [ -f "$B/auxiliary.db" ] && cp "$B/auxiliary.db" "$T/auxiliary.db"; tar -xzf "$B/pb_data-files.tgz" -C "$T"
  [ "$(sqlite3 "$T/data.db" 'PRAGMA integrity_check;')" = ok ] && ok "uji pulih: integrity_check ok" || die "salinan pulih rusak"
  table_counts "$T/data.db" | diff -q - "$B/table-counts.txt" >/dev/null && ok "uji pulih: jumlah baris semua tabel identik dengan backup" || die "salinan pulih berbeda dari backup"
  iso_run restore "$T" "$REPO/apps/pocketbase/pb_migrations" "$REPO/apps/pocketbase/pb_hooks" 18091 && ok "PocketBase berjalan di salinan pulih (tanpa jaringan)" || die "uji pulih gagal"
  rm -rf "${T:?}" "${T:?}.pb.log"
}
stage() {
  say "Staging $TARGET8 di folder terpisah (web aktif tidak disentuh)"
  mkdir -p "$STAGE_ROOT/.home" "$STAGE_ROOT/.npm-cache"; chown -R "$OWNER" "$STAGE_ROOT" 2>/dev/null || true
  D="$STAGE_ROOT/$TARGET_SHA"; rm -rf "${D:?}"; mkdir -p "$D"
  git -C "$REPO" archive "$TARGET_SHA" | tar -x -C "$D"; chown -R "$OWNER" "$D" 2>/dev/null || true
  ( cd "$D"
    as_owner npm ci --no-audit --no-fund >"$STATE/stage-npm-ci.log" 2>&1 && ok "npm ci" || { tail -20 "$STATE/stage-npm-ci.log"; die "npm ci gagal"; }
    as_owner npm run lint >"$STATE/stage-lint.log" 2>&1 && ok "lint" || { tail -20 "$STATE/stage-lint.log"; die "lint gagal"; }
    as_owner npm test >"$STATE/stage-test.log" 2>&1 && ok "tes unit web + PocketBase ($(grep -h -E '^# pass' "$STATE/stage-test.log" | tr '\n' ' '))" || { tail -30 "$STATE/stage-test.log"; die "tes gagal"; }
    as_owner npm run build --prefix apps/web >"$STATE/stage-build.log" 2>&1 && ok "build web" || { tail -20 "$STATE/stage-build.log"; die "build gagal"; } )
  local html="$D/apps/web/dist/index.html"; [ -f "$html" ] || die "dist/index.html tidak ada"
  EXPECT_JS=$(grep -o 'assets/index-[A-Za-z0-9_-]*\.js' "$html" | head -1 | sed 's#assets/##'); EXPECT_CSS=$(grep -o 'assets/index-[A-Za-z0-9_-]*\.css' "$html" | head -1 | sed 's#assets/##')
  [ -n "$EXPECT_JS" ] && ok "bundle hasil build: $EXPECT_JS + ${EXPECT_CSS:-(tanpa css)}" || die "tidak menemukan bundle entry di dist/index.html"
  ( cd "$D"; as_owner npm audit --omit=dev --json >"$STATE/audit.json" 2>/dev/null || true )
  python3 - "$STATE/audit.json" <<'PY' && ok "audit dependensi: tidak ada critical/high" || { [ "${ALLOW_AUDIT:-0}" = 1 ] || die "ada kerentanan critical/high; tinjau (npm audit fix --force TIDAK dijalankan otomatis). ALLOW_AUDIT=1 untuk lanjut."; }
import json,sys
d=json.load(open(sys.argv[1])); m=d.get('metadata',{}).get('vulnerabilities',{})
print('  hasil audit:', {k:v for k,v in m.items() if v} or 'bersih')
for n,v in d.get('vulnerabilities',{}).items():
    fa=v.get('fixAvailable'); fix='(tidak ada)' if not fa else (fa if isinstance(fa,bool) else f"{fa.get('name')}@{fa.get('version')}{' MAJOR' if fa.get('isSemVerMajor') else ''}")
    print(f"   - {n}: {v['severity']} fix={fix}")
sys.exit(1 if (m.get('critical',0) or m.get('high',0)) else 0)
PY
}
rehearse() {
  say "Rehearsal migrasi pada SALINAN database (terisolasi dari jaringan)"
  local T="$STATE/rehearsal-$STAMP_NOW"; mkdir -m 700 "$T"
  cp "$B/data.db" "$T/data.db"; [ -f "$B/auxiliary.db" ] && cp "$B/auxiliary.db" "$T/auxiliary.db"; tar -xzf "$B/pb_data-files.tgz" -C "$T"
  table_counts "$T/data.db" > "$T/before.txt"
  local t0=$SECONDS runner=(); unshare -n true 2>/dev/null && runner=(unshare -n --)
  { unshare -n true 2>/dev/null || [ "${ALLOW_NO_ISOLATION:-0}" = 1 ]; } || die "unshare -n tidak tersedia"
  "${runner[@]}" env -i PATH="$PATH" HOME=/tmp "$PB_BIN" migrate up --dir="$T" --migrationsDir="$D/apps/pocketbase/pb_migrations" --hooksDir="$D/apps/pocketbase/pb_hooks" >"$T/migrate.log" 2>&1 \
    && ok "migrate up selesai dalam $((SECONDS-t0)) dtk" || { cat "$T/migrate.log"; die "migrate up GAGAL pada salinan"; }
  { grep -E 'Applied' "$T/migrate.log" || true; } | sed 's/^/  /'
  local m; for m in "${PENDING[@]}"; do [ "$(sqlite3 -readonly "$T/data.db" "SELECT count(*) FROM _migrations WHERE file='$m';")" = 1 ] && ok "terterap: $m" || die "migrasi $m tidak tercatat"; done
  [ "$(sqlite3 "$T/data.db" 'PRAGMA integrity_check;')" = ok ] && ok "integrity_check pasca-migrasi: ok" || die "integrity_check pasca-migrasi GAGAL"
  table_counts "$T/data.db" > "$T/after.txt"
  python3 - "$T/before.txt" "$T/after.txt" "${#PENDING[@]}" <<'PY' && ok "tidak ada kehilangan data pada migrasi" || die "jumlah baris tidak sesuai: JANGAN lanjut"
import sys
rd=lambda p:{l.split('|')[0]:int(l.split('|')[1]) for l in open(p).read().split('\n') if l}
b,a=rd(sys.argv[1]),rd(sys.argv[2]); pend=int(sys.argv[3]); bad=0
core={'users','questions','answers','attempts','submissions','drilling_decks','chapter_notes'}
for t,n in sorted(b.items()):
    x=a.get(t)
    if t=='_migrations':
        if x!=n+pend: print(f'   _migrations: {n} -> {x} (diharapkan +{pend})'); bad+=1
    elif x is None or x<n: print(f'   TABEL MENYUSUT/HILANG {t}: {n} -> {x}'); bad+=1
    elif t in core and x!=n: print(f'   data pengguna berubah {t}: {n} -> {x}'); bad+=1
    elif x!=n: print(f'   (info) {t}: {n} -> {x}')
new=sorted(set(a)-set(b)); print('   tabel baru:', ', '.join(new) or '-')
print('   sampel: '+'  '.join(f"{k}={b[k]}" for k in ['users','questions','answers','attempts','chapters','subjects','submissions'] if k in b))
sys.exit(1 if bad else 0)
PY
  iso_run migrated "$T" "$D/apps/pocketbase/pb_migrations" "$D/apps/pocketbase/pb_hooks" 18092 && ok "kode baru berjalan di atas salinan yang sudah dimigrasi" || die "kode baru bermasalah di salinan"
  rm -rf "${T:?}" "${T:?}.pb.log"
}
swap_dist_to() { # swap_dist_to <sumber> <nama-arsip>
  local W="$REPO/apps/web"; [ ! -e "$W/$2" ] || die "$W/$2 sudah ada; tidak menimpa backup"
  rm -rf "${W:?}/dist.new"; cp -a "$1" "$W/dist.new"; chown -R --reference="$W/dist" "$W/dist.new" 2>/dev/null || true
  mv "$W/dist" "$W/$2" && mv "$W/dist.new" "$W/dist"
}
save_release() { { printf 'PREV_SHA=%q\nTARGET_SHA=%q\nDIST_BACKUP=%q\nEXPECT_JS=%q\nEXPECT_CSS=%q\nBACKUP_DIR=%q\nSTAMP=%q\n' "$PREV_SHA" "$TARGET_SHA" "${DIST_BACKUP:-}" "$EXPECT_JS" "$EXPECT_CSS" "${B:-}" "$STAMP_NOW"; } > "$STATE/last-release.env"; }
auto_rollback() { bad "KEGAGALAN KRITIS: $1"; say "Rollback otomatis KODE+WEB (database tidak disentuh)"; rollback_core || echo "${CR}Rollback otomatis gagal; lihat prosedur manual di RUNBOOK dan jalankan 'rollback'.${C0}"; die "update dibatalkan: $1"; }
cutover() {
  say "Cutover $PREV8 -> $TARGET8"
  [ "$(git -C "$REPO" rev-parse HEAD)" = "$PREV_SHA" ] || die "HEAD berubah sejak analisis; ulangi"
  exec > >(tee -a "$STATE/update-$STAMP_NOW.log") 2>&1
  DIST_BACKUP="dist-before-$PREV8"; [ ! -e "$REPO/apps/web/$DIST_BACKUP" ] || DIST_BACKUP="$DIST_BACKUP-$STAMP_NOW"
  save_release
  say "1/4 Checkout detached $TARGET8 (tanpa git pull)"
  as_owner git -C "$REPO" checkout --detach "$TARGET_SHA" >/dev/null 2>&1
  [ "$(git -C "$REPO" rev-parse HEAD)" = "$TARGET_SHA" ] || auto_rollback "checkout gagal"
  say "2/4 Restart $PB_UNIT (migrasi baru, bila ada, berjalan otomatis)"
  $SYSTEMCTL restart "$PB_UNIT" || auto_rollback "systemctl restart gagal"
  wait_health "$PB_PORT" 90 && ok "PocketBase sehat" || { $JOURNALCTL -u "$PB_UNIT" -n 30 --no-pager 2>&1 | tail -30; auto_rollback "PocketBase tidak sehat setelah restart"; }
  local m; for m in "${PENDING[@]}"; do [ "$(sqlite3 -readonly "$PB_DIR/data.db" "SELECT count(*) FROM _migrations WHERE file='$m';")" = 1 ] && ok "migrasi terterap: $m" || auto_rollback "migrasi $m tidak terterap"; done
  [ "$(code_of "http://127.0.0.1:$PB_PORT/api/medcoel/me")" = 401 ] && ok "hook aktif (/api/medcoel/me -> 401)" || auto_rollback "hook tidak termuat"
  say "3/4 Tukar frontend (dist lama disimpan sebagai $DIST_BACKUP)"
  swap_dist_to "$D/apps/web/dist" "$DIST_BACKUP"
  say "4/4 Verifikasi cepat"
  local i seen=0; for i in $(seq 1 15); do curl -s -m 20 "$PUBLIC_URL/" | grep -q "assets/$EXPECT_JS" && { seen=1; break; }; sleep 1; done
  [ "$seen" = 1 ] && ok "produksi menyajikan $EXPECT_JS" || auto_rollback "produksi tidak menyajikan bundle baru"
  [ "$(code_of "$PUBLIC_URL/")" = 200 ] && [ "$(code_of "$PUBLIC_URL/api/health")" = 200 ] || auto_rollback "homepage/API tidak 200"
  ok "UPDATE AKTIF: $TARGET8"
  say "Uji lengkap"; cmd_verify || { warn "ada pemeriksaan gagal. Putuskan: perbaiki, atau jalankan 'rollback'."; return 1; }
}
rollback_core() {
  [ -f "$STATE/last-release.env" ] || return 1; . "$STATE/last-release.env"; local W="$REPO/apps/web"
  as_owner git -C "$REPO" checkout --detach "$PREV_SHA" >/dev/null 2>&1 && ok "kode kembali ke ${PREV_SHA:0:8}" || return 1
  if [ -n "$DIST_BACKUP" ] && [ -d "$W/$DIST_BACKUP" ]; then mv "$W/dist" "$W/dist-failed-$(date +%Y%m%d-%H%M%S)" && mv "$W/$DIST_BACKUP" "$W/dist" && ok "frontend lama dipulihkan"; fi
  $SYSTEMCTL restart "$PB_UNIT"; wait_health "$PB_PORT" 90 && ok "PocketBase sehat dengan kode lama" || return 1
  mv "$STATE/last-release.env" "$STATE/last-release.env.dibatalkan-$(date +%Y%m%d-%H%M%S)"   # verify tidak lagi menuntut rilis yang dibatalkan
}
cmd_rollback() {
  discover_quiet; [ -f "$STATE/last-release.env" ] || die "tidak ada catatan update terakhir di $STATE"; . "$STATE/last-release.env"
  say "Rollback KODE + WEB ke ${PREV_SHA:0:8}. DATABASE TIDAK DIPULIHKAN (transaksi pengguna aman)."
  echo "  Migrasi yang sudah terterap hanya menambah/mengubah skema; kode lama umumnya mengabaikannya."
  confirm "ROLLBACK ${PREV_SHA:0:8}"
  rollback_core || die "rollback gagal; lihat 'journalctl -u $PB_UNIT -n 50'"
  echo "Bila PocketBase lama mengeluh 'migration file missing': sudo -u $OWNER $PB_BIN migrate history-sync --dir=$PB_DIR --migrationsDir=$PB_MIGR --hooksDir=$PB_HOOKS (hanya menghapus catatan riwayat)."
  echo "Pemulihan database dari backup (HANYA bila database rusak; menghilangkan data sejak backup): hentikan $PB_UNIT, salin ${BACKUP_DIR:-$STATE/backup-*}/data.db ke $PB_DIR/data.db (+auxiliary.db), hapus data.db-wal/-shm, lalu start."
}
discover_quiet() { if [ -f "$STATE/discover.env" ]; then load_state; else discover; fi; }

# ---------------------------------------------------------------------------------------------------------------------
# VERIFY
# ---------------------------------------------------------------------------------------------------------------------
PASS=0; FAIL=0
chk() { if [ "$2" = "$3" ]; then ok "$1 ($3)"; PASS=$((PASS+1)); else bad "$1: diharapkan $2, dapat $3"; FAIL=$((FAIL+1)); fi; }
acurl() { printf 'header = "Authorization: %s"\n' "$TOKEN" | curl -K - -s -m 30 "$@"; }
acode() { printf 'header = "Authorization: %s"\n' "$TOKEN" | curl -K - -s -o /dev/null -m 30 -w '%{http_code}' "$@" || echo 000; }
login() { local out; out=$(curl -s -m 30 -X POST "$PUBLIC_URL/api/collections/users/auth-with-password" -H 'Content-Type: application/json' --data "$(python3 -c 'import json,sys;print(json.dumps({"identity":sys.argv[1].strip().lower(),"password":sys.argv[2]}))' "$1" "$2")")
  TOKEN=$(printf '%s' "$out" | python3 -c 'import json,sys;print(json.load(sys.stdin).get("token",""))' 2>/dev/null || true); [ -n "$TOKEN" ]; }
jget() { python3 -c "import json,sys;d=json.load(sys.stdin);print($1)" 2>/dev/null || true; }
CONTAIN_PROBES=("/anatomy/viewer/models/skeletal.glb" "/anatomy/viewer/models/visceral.glb" "/anatomy/viewer/bp3d/x.glb" "/anatomy/4d-lab/data/atlas/ct.nrrd")
cmd_verify() {
  PASS=0; FAIL=0; say "Uji produksi $PUBLIC_URL"
  [ -f "$STATE/last-release.env" ] && . "$STATE/last-release.env"
  local html; html=$(curl -s -m 20 "$PUBLIC_URL/")
  chk "homepage" 200 "$(code_of "$PUBLIC_URL/")"
  if [ -n "${EXPECT_JS:-}" ]; then
    echo "$html" | grep -q "assets/$EXPECT_JS" && chk "bundle JS = rilis terakhir ($EXPECT_JS)" 1 1 || chk "bundle JS = rilis terakhir ($EXPECT_JS)" 1 0
    [ -z "${EXPECT_CSS:-}" ] || { echo "$html" | grep -q "assets/$EXPECT_CSS" && chk "bundle CSS = rilis terakhir ($EXPECT_CSS)" 1 1 || chk "bundle CSS = rilis terakhir ($EXPECT_CSS)" 1 0; }
    chk "file JS bundle dapat diunduh" 200 "$(code_of "$PUBLIC_URL/assets/$EXPECT_JS")"
  fi
  [ "$(git -C "$REPO" rev-parse HEAD)" = "${TARGET_SHA:-$(git -C "$REPO" rev-parse HEAD)}" ] && chk "git HEAD = rilis terakhir" 1 1 || chk "git HEAD = rilis terakhir" 1 0
  chk "PocketBase /api/health" 200 "$(code_of "$PUBLIC_URL/api/health")"
  chk "SPA route /beranda" 200 "$(code_of "$PUBLIC_URL/beranda")"
  chk "API butuh login: /api/medcoel/me" 401 "$(code_of "$PUBLIC_URL/api/medcoel/me")"
  local d; d=$(code_of "$PUBLIC_URL/_/"); case "$d" in 200|301|302|307|308|401|403) chk "Dashboard PocketBase /_/ (routing)" "$d" "$d";; *) chk "Dashboard PocketBase /_/ (routing)" "200/30x/401/403" "$d";; esac
  say "Pembatasan aset anatomi (clearance/lisensi) tetap berlaku"
  local i; for i in "${!CONTAIN_PROBES[@]}"; do chk "404 ${CONTAIN_PROBES[$i]}" 404 "$(code_of "$PUBLIC_URL${CONTAIN_PROBES[$i]}")"; done
  curl -sI -m 20 "$PUBLIC_URL/" | grep -qi '^strict-transport-security' && ok "header HSTS ada" || echo "  info  header HSTS tidak ada di respons / (konfigurasi Caddy; bukan bagian update ini)"
  for u in "$PB_UNIT" "$CADDY_UNIT"; do chk "$u active" active "$($SYSTEMCTL is-active "$u" || true)"; done
  echo "  info $LAB_UNIT: $($SYSTEMCTL is-active "$LAB_UNIT" 2>&1 || true) (tidak diubah oleh update)"
  say "Uji dengan login (opsional; kata sandi tidak ditampilkan/disimpan). Enter = lewati"
  local id pw
  read -r -p "  ID/email akun mahasiswa FK UNAIR: " id || id=""
  if [ -n "$id" ]; then read -r -s -p "  Kata sandi: " pw || pw=""; echo; if login "$id" "$pw"; then ok "login berhasil"; PASS=$((PASS+1)); verify_user yes; else bad "login gagal"; FAIL=$((FAIL+1)); fi; fi
  read -r -p "  ID/email akun NON-FK UNAIR (uji pembatasan): " id || id=""
  if [ -n "$id" ]; then read -r -s -p "  Kata sandi: " pw || pw=""; echo; if login "$id" "$pw"; then ok "login berhasil"; PASS=$((PASS+1)); verify_user no; else bad "login gagal"; FAIL=$((FAIL+1)); fi; fi
  read -r -p "  ID/email akun ADMIN: " id || id=""
  if [ -n "$id" ]; then read -r -s -p "  Kata sandi: " pw || pw=""; echo; if login "$id" "$pw"; then ok "login admin berhasil"; PASS=$((PASS+1)); verify_admin; else bad "login admin gagal"; FAIL=$((FAIL+1)); fi; fi
  unset pw TOKEN
  echo; say "Ringkasan verify: ${CG}$PASS lulus${C0}, $([ "$FAIL" -gt 0 ] && echo "${CR}$FAIL GAGAL${C0}" || echo "0 gagal")"
  if [ "$FAIL" -eq 0 ]; then return 0; else return 1; fi
}
verify_user() {
  local fk="$1" a="$PUBLIC_URL/api/medcoel" slug cid
  chk "progres belajar: /progress" 200 "$(acode "$a/progress")"
  chk "bank soal: /subjects" 200 "$(acode "$a/subjects")"
  slug=$(acurl "$a/subjects" | jget 'd["items"][0]["slug"]'); [ -n "$slug" ] && chk "detail mata kuliah /subjects/$slug" 200 "$(acode "$a/subjects/$slug")"
  cid=$(acurl "$a/subjects/$slug" | jget 'next((c["id"] for c in d["chapters"] if c.get("hasNotes")),"")'); [ -n "$cid" ] && chk "catatan materi /chapters/$cid/notes" 200 "$(acode "$a/chapters/$cid/notes")"
  [ "$(acurl "$a/me" | jget 'd.get("drillingAvailable")')" = True ] && chk "Kampusmu selalu tampil" 1 1 || chk "Kampusmu selalu tampil" 1 0
  chk "Kampusmu: /drilling" 200 "$(acode "$a/drilling")"
  chk "Soal kampusmu: /campus-materials" 200 "$(acode "$a/campus-materials")"
  chk "leaderboard" 200 "$(acode "$a/leaderboard")"
  if [ "$(code_of "$a/catatan-pa/akses")" = 401 ]; then
    if [ "$fk" = yes ]; then
      chk "Catatan PA: akses FK UNAIR" 200 "$(acode "$a/catatan-pa/akses")"
      [ "$(acurl "$a/catatan-pa/index" | jget 'len(d["bab"])')" = 24 ] && chk "Catatan PA: 24 bab" 1 1 || chk "Catatan PA: 24 bab" 1 0
      chk "Catatan PA: gambar" 200 "$(acode "$a/catatan-pa/aset/inflammation/s5.webp")"
      chk "Catatan PA: soal Inflammation" 200 "$(acode "$a/catatan-pa/soal/inflammation")"
      chk "Catatan PA: praktikum P2" 200 "$(acode "$a/catatan-pa/praktikum/p2")"
      [ "$(code_of "$a/catatan/pa/aset/laporan-praktikum/atrophy-tuba-makro-1.webp")" = 404 ] && echo "  info  versi ini belum punya foto laporan praktikum" || chk "Catatan PA: foto laporan praktikum" 200 "$(acode "$a/catatan/pa/aset/laporan-praktikum/atrophy-tuba-makro-1.webp")"
      chk "Catatan PA: progres" 200 "$(acode "$a/catatan-pa/progres")"
      [ "$(code_of "$a/catatan-pa/cari-indeks")" = 404 ] && echo "  info  versi ini belum punya pencarian (cari-indeks)" || chk "Catatan PA: indeks pencarian" 200 "$(acode "$a/catatan-pa/cari-indeks")"
    else for p in akses index soal/inflammation progres; do chk "Catatan PA ditolak untuk non-FK UNAIR: $p" 403 "$(acode "$a/catatan-pa/$p")"; done; fi
  fi
  if [ "$(code_of "$a/catatan/pk/akses")" = 401 ]; then   # Patologi Klinik (ada sejak dua mata kuliah)
    if [ "$fk" = yes ]; then
      chk "Catatan PK: akses FK UNAIR" 200 "$(acode "$a/catatan/pk/akses")"
      [ "$(acurl "$a/catatan/pk/index" | jget 'len(d["bab"])')" = 34 ] && chk "Catatan PK: 34 bab" 1 1 || chk "Catatan PK: 34 bab" 1 0
      chk "Catatan PK: bab Anemia" 200 "$(acode "$a/catatan/pk/bab/anemia")"
      chk "Catatan PK: gambar" 200 "$(acode "$a/catatan/pk/aset/anemia/s106c.webp")"
      chk "Catatan PK: soal Anemia" 200 "$(acode "$a/catatan/pk/soal/anemia")"
      chk "Catatan PK: progres" 200 "$(acode "$a/catatan/pk/progres")"
      chk "Catatan PK: tidak ada praktikum" 404 "$(acode "$a/catatan/pk/praktikum/p2")"
      # Praktikum video (modul = folder di content/catatan-pk-praktikum/modul; boleh kosong). Video diputar lewat token ?t= tanpa header Authorization.
      if [ "$(acode "$a/catatan/pk/praktikum-video")" = 404 ]; then echo "  info  versi ini belum punya praktikum video PK"; else
        chk "Catatan PK: daftar praktikum video" 200 "$(acode "$a/catatan/pk/praktikum-video")"
        pvid=$(acurl "$a/catatan/pk/praktikum-video" | jget 'd["modul"][0]["id"] if d["modul"] else ""')
        if [ -n "$pvid" ]; then
          pvm=$(acurl "$a/catatan/pk/praktikum-video/$pvid" | jget 'd["media"]["video"]')
          chk "Catatan PK: modul praktikum $pvid" 200 "$(acode "$a/catatan/pk/praktikum-video/$pvid")"
          [ -n "$pvm" ] && chk "Catatan PK: video $pvid (token, Range 206)" 206 "$(code_of -H 'Range: bytes=0-9' "$a/catatan/pk/$pvm")"
          chk "Catatan PK: video tanpa token ditolak" 401 "$(code_of "$a/catatan/pk/media/$pvid/video.mp4")"
        else echo "  info  belum ada modul praktikum video PK"; fi
      fi
    else for p in akses index soal/anemia progres aset/anemia/s106c.webp praktikum-video; do chk "Catatan PK ditolak untuk non-FK UNAIR: $p" 403 "$(acode "$a/catatan/pk/$p")"; done; fi
  fi
  if [ "$(code_of "$a/catatan/fk/akses")" = 401 ]; then   # Farmakologi
    if [ "$fk" = yes ]; then
      chk "Catatan FK: akses FK UNAIR" 200 "$(acode "$a/catatan/fk/akses")"
      [ "$(acurl "$a/catatan/fk/index" | jget 'len(d["bab"])')" = 22 ] && chk "Catatan FK: 22 bab" 1 1 || chk "Catatan FK: 22 bab" 1 0
      chk "Catatan FK: bab Dosis" 200 "$(acode "$a/catatan/fk/bab/dosis")"
      chk "Catatan FK: soal Dosis" 200 "$(acode "$a/catatan/fk/soal/dosis")"
      chk "Catatan FK: gambar soal PNG" 200 "$(acode "$a/catatan/fk/aset/soal/farmakologi-umum-011.png")"
      chk "Catatan FK: progres" 200 "$(acode "$a/catatan/fk/progres")"
    else for p in akses index soal/dosis progres aset/soal/farmakologi-umum-011.png; do chk "Catatan FK ditolak untuk non-FK UNAIR: $p" 403 "$(acode "$a/catatan/fk/$p")"; done; fi
  fi
}
verify_admin() {
  local a="$PUBLIC_URL/api/medcoel"
  chk "admin: /admin/drilling" 200 "$(acode "$a/admin/drilling")"
  chk "admin: /admin/summary" 200 "$(acode "$a/admin/summary")"
}

# ---------------------------------------------------------------------------------------------------------------------
# status, clean, update
# ---------------------------------------------------------------------------------------------------------------------
cmd_status() {
  discover_quiet; say "Status"
  local cur js; cur=$(git -C "$REPO" rev-parse HEAD); js=$(curl -s -m 20 "$PUBLIC_URL/" | grep -o 'assets/index-[A-Za-z0-9_-]*\.js' | head -1 | sed 's#assets/##')
  git -C "$REPO" log -1 --format='  terpasang: %h %s (%ad)' --date=short "$cur"
  echo "  bundle disajikan: $js | di disk: $(grep -o 'assets/index-[A-Za-z0-9_-]*\.js' "$REPO/apps/web/dist/index.html" | head -1 | sed 's#assets/##')"
  as_owner git -C "$REPO" fetch "$REMOTE" "$BRANCH" >/dev/null 2>&1 && { local t; t=$(git -C "$REPO" rev-parse "$REMOTE/$BRANCH"); [ "$t" = "$cur" ] && ok "sudah terbaru ($REMOTE/$BRANCH)" || git -C "$REPO" log -1 --format='  tersedia: %h %s (%ad)  <- jalankan update untuk memasang' --date=short "$t"; } || warn "fetch gagal (cek akses GitHub)"
  echo "  layanan: pocketbase=$($SYSTEMCTL is-active "$PB_UNIT" || true) caddy=$($SYSTEMCTL is-active "$CADDY_UNIT" || true)  disk bebas: $(df -h "$STATE" | awk 'NR==2{print $4}')"
  echo "  backup: $(find "$STATE" -maxdepth 1 -name 'backup-*' -type d | wc -l) folder, $(du -sh "$STATE" 2>/dev/null | cut -f1) total di $STATE (tidak pernah dihapus otomatis)"
  echo "  staging: $(find "$STAGE_ROOT" -maxdepth 1 -mindepth 1 -type d -regextype posix-extended -regex '.*/[0-9a-f]{40}' 2>/dev/null | wc -l) folder di $STAGE_ROOT"
}
cmd_clean() { # hanya folder staging (nama 40 hex) di bawah STAGE_ROOT, menyisakan 2 terbaru; backup TIDAK disentuh
  [ -d "$STAGE_ROOT" ] || { echo "tidak ada $STAGE_ROOT"; return 0; }
  local list n=0 d; list=$(find "$STAGE_ROOT" -maxdepth 1 -mindepth 1 -type d -regextype posix-extended -regex '.*/[0-9a-f]{40}' -printf '%T@ %p\n' | sort -rn | awk 'NR>2{print $2}')
  [ -n "$list" ] || { ok "tidak ada staging lama untuk dihapus (2 terbaru dipertahankan)"; return 0; }
  echo "$list" | sed 's/^/  akan dihapus: /'; confirm "HAPUS STAGING"
  while read -r d; do case "$d" in "$STAGE_ROOT"/????????????????????????????????????????) rm -rf --one-file-system -- "$d"; n=$((n+1));; esac; done <<< "$list"
  ok "$n folder staging dihapus. Backup di $STATE tidak disentuh."
}
cmd_update() {
  local target="${1:-}"
  discover; resolve_target "$target"
  if [ "$TARGET_SHA" = "$PREV_SHA" ]; then ok "sudah di versi target ($TARGET8). Tidak ada yang diperbarui."; return 0; fi
  analyze; resources; backup; stage; rehearse
  say "Ringkasan"; echo "  dari  : $PREV_SHA"; echo "  ke    : $TARGET_SHA"; echo "  backup: $B"; echo "  bundle: $EXPECT_JS"
  if [ "$DRY" = 1 ]; then ok "DRY-RUN selesai: semua pemeriksaan lulus, produksi TIDAK diubah. Hapus --dry-run untuk memasang."; return 0; fi
  echo "  urutan: checkout detached -> restart $PB_UNIT (downtime API beberapa detik) -> tukar dist -> verifikasi -> rollback otomatis bila gagal"
  confirm "DEPLOY $TARGET8"
  cutover || exit 1
}

main() {
  local args=() a cmd=update
  for a in "$@"; do case "$a" in --dry-run) DRY=1;; --yes) YES=1;; *) args+=("$a");; esac; done
  set -- ${args[@]+"${args[@]}"}
  case "${1:-}" in
    _iso_inner) shift; inner "$@"; return;;
    status) cmd_status; return;;
    verify) discover_quiet; cmd_verify || exit 1; return;;
    rollback) cmd_rollback; return;;
    clean) cmd_clean; return;;
    help|-h|--help) sed -n '2,20p' "$SELF"; return;;
  esac
  exec 9>"$STATE/.lock"; flock -n 9 || die "update lain sedang berjalan (kunci $STATE/.lock)"
  cmd_update "${1:-}"
}
main "$@"
