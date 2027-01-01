// Uji coba pemutar Praktikum PK (HANYA modul pk1-hb-sahli) di komputer sendiri. Tidak menyentuh server produksi.
//
//   npm run uji:praktikum            → web: PocketBase lokal + build uji, buka di Safari/Chrome Mac (http://127.0.0.1:3000)
//   npm run uji:praktikum -- --ios   → iPhone (Capacitor): PocketBase di Wi-Fi + build uji disalin ke proyek iOS
//   Opsi: --ip 192.168.1.10 (pilih alamat Wi-Fi sendiri), --tanpa-sync (jangan jalankan `cap sync ios`)
//
// Yang dipakai: database uji terpisah apps/pocketbase/pb_data_uji (tidak ikut git), akun uji FK UNAIR yang dibuat di sini,
// dan build `--mode uji-praktikum` (lihat apps/web/src/lib/visibility.js). Panduan: docs/UJI_PEMUTAR_PRAKTIKUM.md
import { spawn, spawnSync } from 'node:child_process';
import { randomBytes, randomInt } from 'node:crypto';
import { existsSync } from 'node:fs';
import { createRequire } from 'node:module';
import { connect } from 'node:net';
import { networkInterfaces } from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const PB_DIR = path.join(ROOT, 'apps/pocketbase');
const WEB = path.join(ROOT, 'apps/web');
const PB_BIN = path.join(PB_DIR, 'pocketbase');
const PB_PORT = 8093;
const WEB_PORT = 3000;
const LOGIN = 'ujipemutar';
const MODUL = '/catatan-pa/patologi-klinik/praktikum/pk1-hb-sahli';

const args = process.argv.slice(2);
const ios = args.includes('--ios');
const sync = !args.includes('--tanpa-sync');
const ipArg = args.includes('--ip') ? args[args.indexOf('--ip') + 1] : '';

const gagal = (pesan) => { console.error(`\n✗ ${pesan}`); process.exit(1); };
const anak = [];
const berhenti = (kode = 0) => { for (const p of anak) p.kill('SIGTERM'); process.exit(kode); };

const lanIp = () => {
  const semua = Object.entries(networkInterfaces()).flatMap(([nama, list]) => (list || []).filter((a) => a.family === 'IPv4' && !a.internal).map((a) => ({ nama, ip: a.address })));
  const privat = semua.filter((a) => /^(192\.168\.|10\.|172\.(1[6-9]|2\d|3[01])\.)/.test(a.ip));
  return (privat.find((a) => a.nama === 'en0') || privat[0])?.ip || '';
};

const portDipakai = (port) => new Promise((resolve) => {
  const s = connect({ port, host: '127.0.0.1' });
  s.once('connect', () => { s.destroy(); resolve(true); });
  s.once('error', () => resolve(false));
});

const viteBin = () => path.join(path.dirname(createRequire(path.join(WEB, 'package.json')).resolve('vite/package.json')), 'bin/vite.js');

if (ios && sync && Number(process.versions.node.split('.')[0]) < 24) gagal(`Mode --ios butuh Node 24 atau lebih baru (Capacitor CLI); yang terpasang ${process.versions.node}.`);
if (!existsSync(PB_BIN)) gagal('Binary PocketBase belum ada. Jalankan dulu: bash apps/pocketbase/scripts/download-pocketbase.sh');
for (const port of ios ? [PB_PORT] : [PB_PORT, WEB_PORT]) if (await portDipakai(port)) gagal(`Port ${port} sedang dipakai. Hentikan proses itu dulu.`);
const ip = ios ? ipArg || lanIp() : '127.0.0.1';
if (!ip) gagal('Alamat Wi-Fi tidak ditemukan. Sambungkan Mac ke Wi-Fi yang sama dengan iPhone, atau pakai --ip <alamat>.');

// ---- 1. PocketBase dengan database uji ----
const dirs = [`--dir=${path.join(PB_DIR, 'pb_data_uji')}`, `--migrationsDir=${path.join(PB_DIR, 'pb_migrations')}`, `--hooksDir=${path.join(PB_DIR, 'pb_hooks')}`];
const admin = { email: 'uji-admin@medcoel.test', password: randomBytes(18).toString('base64url') };
const su = spawnSync(PB_BIN, ['superuser', 'upsert', admin.email, admin.password, ...dirs], { encoding: 'utf8' });
if (su.status !== 0) gagal(`Gagal menyiapkan database uji:\n${su.stdout}${su.stderr}`);

const pb = spawn(PB_BIN, ['serve', `--http=${ios ? '0.0.0.0' : '127.0.0.1'}:${PB_PORT}`, '--hooksWatch=false', ...dirs], { stdio: ['ignore', 'ignore', 'inherit'] });
anak.push(pb);
pb.on('exit', (kode) => { if (kode) gagal(`PocketBase berhenti (kode ${kode}).`); });
process.on('SIGINT', () => selesai());
process.on('SIGTERM', () => selesai());

const API = `http://127.0.0.1:${PB_PORT}`;
const api = async (method, url, body, token) => {
  const r = await fetch(API + url, { method, headers: { 'Content-Type': 'application/json', ...(token ? { Authorization: token } : {}) }, body: body ? JSON.stringify(body) : undefined });
  const j = await r.json().catch(() => ({}));
  if (!r.ok) throw new Error(`${method} ${url} -> ${r.status} ${JSON.stringify(j)}`);
  return j;
};
for (let i = 0; ; i += 1) {
  try { await api('GET', '/api/health'); break; } catch (e) { if (i > 100) gagal(`PocketBase tidak menjawab: ${e.message}`); await new Promise((r) => setTimeout(r, 200)); }
}

// ---- 2. akun uji FK UNAIR (kata sandi baru setiap kali) ----
const sandi = `uji-${randomInt(100000, 999999)}`;
try {
  const token = (await api('POST', '/api/collections/_superusers/auth-with-password', { identity: admin.email, password: admin.password })).token;
  const kampus = (await api('GET', '/api/collections/campuses/records?perPage=500', null, token)).items.find((c) => c.name === 'FK Universitas Airlangga');
  if (!kampus) gagal('Kampus "FK Universitas Airlangga" tidak ada di database uji.');
  const data = { loginId: LOGIN, name: 'Uji Pemutar', email: `${LOGIN}@medcoel.test`, password: sandi, passwordConfirm: sandi, role: 'user', verified: true, campus: kampus.id };
  const ada = (await api('GET', `/api/collections/users/records?filter=${encodeURIComponent(`loginId="${LOGIN}"`)}`, null, token)).items[0];
  await api(ada ? 'PATCH' : 'POST', `/api/collections/users/records${ada ? `/${ada.id}` : ''}`, data, token);
} catch (e) { gagal(`Gagal membuat akun uji: ${e.message}`); }

// ---- 3. build uji ----
// VITE_POCKETBASE_URL diisi di sini supaya berkas .env lokal tidak bisa mengarahkan build uji ke server produksi.
const apiUrl = ios ? `http://${ip}:${PB_PORT}` : '';
const outDir = ios ? 'dist' : 'dist-uji';
console.log('Membuat build uji…');
const build = spawnSync(process.execPath, [viteBin(), 'build', '--mode', 'uji-praktikum', '--outDir', outDir], { cwd: WEB, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, VITE_POCKETBASE_URL: apiUrl } });
if (build.status !== 0) { pb.kill(); gagal('Build web gagal.'); }

if (ios && sync) {
  const cap = spawnSync('npx', ['cap', 'sync', 'ios'], { cwd: WEB, stdio: 'inherit' });
  if (cap.status !== 0) { pb.kill(); gagal('`npx cap sync ios` gagal.'); }
}

// ---- 4. siap ----
const akun = `  Akun uji   : ${LOGIN}\n  Kata sandi : ${sandi}`;
if (ios) {
  console.log(`
✓ Siap untuk iPhone. Biarkan jendela ini terbuka.

${akun}
  Server     : ${apiUrl}   (iPhone harus di Wi-Fi yang sama; pakai Wi-Fi yang kamu percaya)

1. Buka proyek iOS:  cd apps/web && npx cap open ios
2. Pilih iPhone kamu di Xcode, tekan Run. Bila iPhone bertanya soal "jaringan lokal", pilih Izinkan.
3. Masuk dengan akun di atas, lalu buka Kampusmu → Patologi Klinik → Praktikum → PK1.
4. Ikuti daftar uji di docs/UJI_PEMUTAR_PRAKTIKUM.md. Selesai: tekan Ctrl+C di sini.
`);
} else {
  const web = spawn(process.execPath, [viteBin(), 'preview', '--mode', 'uji-praktikum', '--outDir', outDir, '--host', '127.0.0.1', '--port', String(WEB_PORT), '--strictPort'], { cwd: WEB, stdio: ['ignore', 'ignore', 'inherit'], env: { ...process.env, MEDCOEL_DEV_PB_URL: API } });
  anak.push(web);
  web.on('exit', (kode) => { if (kode) { pb.kill(); gagal(`Server web berhenti (kode ${kode}).`); } });
  console.log(`
✓ Siap. Biarkan jendela ini terbuka.

${akun}

1. Buka di Safari:  http://127.0.0.1:${WEB_PORT}
2. Masuk dengan akun di atas, lalu buka  http://127.0.0.1:${WEB_PORT}${MODUL}
3. Ikuti daftar uji di docs/UJI_PEMUTAR_PRAKTIKUM.md. Selesai: tekan Ctrl+C di sini.
`);
}

function selesai() {
  if (ios) console.log('\nPenting: proyek iOS masih berisi BUILD UJI. Sebelum rilis apa pun, bangun ulang seperti biasa (npm run build --prefix apps/web, lalu npx cap sync ios).');
  berhenti(0);
}
