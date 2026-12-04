// CATATAN PATOLOGI ANATOMI API: akses eksklusif FK Universitas Airlangga, diuji lewat HTTP ke PocketBase LOKAL (bukan produksi).
//   ./pocketbase migrate up --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks
//   ./pocketbase superuser upsert pa@medcoel.test pa-password-123 --dir=./pb_data_pa
//   MEDCOEL_DEV_MODE=1 ./pocketbase serve --http=127.0.0.1:8093 --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks --hooksWatch=false
//   PB_URL=http://127.0.0.1:8093 node test/catatan-pa-api.test.mjs
import assert from 'node:assert/strict';
const base = process.env.PB_URL || 'http://127.0.0.1:8093';
if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(base).hostname)) throw new Error('Tes ini hanya boleh ke localhost.');
let checks = 0;
async function raw(method, path, body, token) {
  return fetch(base + path, { method, headers: { ...(token ? { Authorization: token } : {}), ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}) }, body: body === undefined ? undefined : JSON.stringify(body) });
}
async function call(method, path, body, token, status = 200) {
  const r = await raw(method, path, body, token);
  const text = await r.text(); let data; try { data = JSON.parse(text); } catch { data = text; }
  assert.equal(r.status, status, `${method} ${path}: ${text.slice(0, 300)}`); checks++; return data;
}
const step = async (name, fn) => { await fn(); console.log('  ok', name); };
const su = (await call('POST', '/api/collections/_superusers/auth-with-password', { identity: process.env.PB_SU_EMAIL || 'pa@medcoel.test', password: process.env.PB_SU_PASSWORD || 'pa-password-123' })).token;
const run = Date.now().toString(36);
const PASSWORD = 'pa-fixture-password';
const campuses = (await call('GET', '/api/collections/campuses/records?perPage=500', undefined, su)).items;
const unair = campuses.find((c) => c.name === 'FK Universitas Airlangga');
const other = campuses.find((c) => c.name === 'FK Universitas Indonesia') || campuses.find((c) => c.name !== 'FK Universitas Airlangga');
const fikkia = campuses.find((c) => c.name === 'FIKKIA Universitas Airlangga');
assert.ok(unair && other, 'kampus seed tersedia');
async function account(tag, extra = {}) {
  const loginId = `pa${tag}${run}`;
  const rec = await call('POST', '/api/collections/users/records', { loginId, name: 'PA ' + tag, email: `${loginId}@example.test`, password: PASSWORD, passwordConfirm: PASSWORD, role: 'user', verified: true, ...extra }, su);
  const auth = await call('POST', '/api/collections/users/auth-with-password', { identity: loginId, password: PASSWORD });
  return { id: rec.id, token: auth.token };
}
const U = await account('unair', { campus: unair.id });
const O = await account('lain', { campus: other.id });
const N = await account('none');
const T = await account('tulis', { campusOther: 'FK Universitas Airlangga' });
const A = await account('admin', { role: 'admin' });
const api = (p) => '/api/medcoel/catatan-pa/' + p;
let img;

await step('tanpa login ditolak (401)', async () => { await call('GET', api('akses'), undefined, undefined, 401); await call('GET', api('index'), undefined, undefined, 401); });
await step('mahasiswa FK Universitas Airlangga boleh', async () => { assert.equal((await call('GET', api('akses'), undefined, U.token)).ok, true); });
await step('admin boleh (untuk QC)', async () => { await call('GET', api('akses'), undefined, A.token); });
await step('kampus lain, tanpa kampus, dan "tulis sendiri" ditolak (403) di SEMUA endpoint', async () => {
  const paths = ['akses', 'index', 'cari-indeks', 'bab/inflammation', 'soal/inflammation', 'soal/farmakologi', 'praktikum/p2', 'progres', 'aset/inflammation/s5.webp'];
  for (const who of [O, N, T]) for (const p of paths) await call('GET', api(p), undefined, who.token, 403);
  await call('PUT', api('progres'), { kedalaman: 'ringkas' }, O.token, 403);
  if (fikkia) {
    const F = await account('fikkia', { campus: fikkia.id });
    await call('GET', api('index'), undefined, F.token, 403);
  }
});
await step('index: 24 bab berurutan + farmakologi + 5 praktikum', async () => {
  const d = await call('GET', api('index'), undefined, U.token);
  assert.equal(d.bab.length, 24);
  assert.deepEqual(d.bab.map((b) => b.no), Array.from({ length: 24 }, (_, i) => i + 1));
  assert.equal(d.bab.reduce((s, b) => s + b.jumlahSoal, 0) + d.farmakologi.jumlahSoal, 460); // 436 soal bab + 24 farmakologi
  assert.equal(d.farmakologi.jumlahSoal, 24);
  assert.equal(d.bab.reduce((n, b) => n + b.soalIds.length, 0) + d.farmakologi.soalIds.length, 460); // pemetaan id -> bab untuk 'review yang salah'
  assert.equal(d.praktikum.length, 5);
  const inf = d.bab.find((b) => b.id === 'inflammation');
  assert.equal(inf.bagian.length, 11);
  for (const b of inf.bagian) assert.ok(['sering', 'penting', 'dasar'].includes(b.penekanan));
});
await step('indeks pencarian: 24 bab, glosarium, 32 lesi praktikum', async () => {
  const d = await call('GET', api('cari-indeks'), undefined, U.token);
  assert.equal(d.bab.length, 24); assert.ok(d.glosarium.length > 200); assert.equal(d.lesi.length, 32);
  assert.ok(d.bab.every((b) => b.bagian.length >= 3));
  assert.ok(JSON.stringify(d).length < 600000, 'indeks tetap ringan');
});
await step('bab: bagian, gambar+ukuran, glosarium, visual dimuat', async () => {
  const d = await call('GET', api('bab/inflammation'), undefined, U.token);
  assert.equal(d.bagian.length, 11);
  assert.ok(Object.keys(d.gambar).length > 5 && Object.keys(d.ukuran).length > 5);
  assert.ok(d.glosarium.length > 5);
  assert.ok(Object.keys(d.visual).length >= 1);
  img = Object.keys(d.gambar)[0];
  await call('GET', api('bab/tidak-ada'), undefined, U.token, 404);
  await call('GET', api('bab/..%2F..%2Fetc'), undefined, U.token, 404);
});
await step('soal dan praktikum', async () => {
  assert.equal((await call('GET', api('soal/inflammation'), undefined, U.token)).jumlah, 35);
  assert.equal((await call('GET', api('soal/farmakologi'), undefined, U.token)).jumlah, 24);
  assert.ok((await call('GET', api('praktikum/p2'), undefined, U.token)).lesi.length > 3);
  await call('GET', api('praktikum/p9'), undefined, U.token, 404);
  const lap = await call('GET', api('praktikum/p4'), undefined, U.token);
  assert.ok(lap.laporanSumber && lap.lesi.every((l) => l.laporan && l.laporan.klinis && l.laporan.gambar.length >= 1), 'tiap lesi P4 punya blok laporan');
  await call('GET', api('praktikum/p1'), undefined, U.token, 404); // tidak ada modul kunjungan RS
});
await step('gambar praktikum dan soal dilayani untuk akun berhak', async () => {
  const p = await call('GET', api('praktikum/p2'), undefined, U.token);
  const foto = p.lesi[0].spot.gambar.replace(/^assets\//, '');
  const r = await raw('GET', api('aset/' + foto), undefined, U.token); assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/webp'); checks++;
  const r2 = await raw('GET', api('aset/soal/q015.webp'), undefined, U.token); assert.equal(r2.status, 200); checks++;
  await call('GET', api('aset/' + foto), undefined, O.token, 403);
});
await step('foto laporan praktikum: hanya akun berhak, jalur dibatasi', async () => {
  const lap = await call('GET', api('praktikum/p2'), undefined, U.token);
  const foto = lap.lesi[0].laporan.gambar[0].file;
  const r = await raw('GET', api('aset/' + foto), undefined, U.token); assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/webp'); assert.ok((await r.arrayBuffer()).byteLength > 1000); checks += 2;
  await call('GET', api('aset/' + foto), undefined, undefined, 401); await call('GET', api('aset/' + foto), undefined, O.token, 403);
  for (const bad of ['laporan-praktikum/_meta.json', 'laporan-praktikum/tidak-ada.webp', 'laporan-praktikum/..%2Flaporan.json', 'laporan-praktikum/x/y.webp', 'laporan-praktikum/atrophy-tuba-makro-1.png'])
    await call('GET', api('aset/' + bad), undefined, U.token, 404);
  await call('GET', '/api/medcoel/catatan/pk/aset/' + foto, undefined, U.token, 404); // hanya PA
});
await step('gambar dilayani hanya dengan login berhak, path dibatasi', async () => {
  const r = await raw('GET', api(`aset/inflammation/${img}.webp`), undefined, U.token);
  assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/webp'); assert.match(r.headers.get('cache-control'), /^private/);
  assert.ok((await r.arrayBuffer()).byteLength > 1000); checks += 2;
  await call('GET', api(`aset/inflammation/${img}.webp`), undefined, undefined, 401);
  for (const bad of ['inflammation/_meta.json', '..%2Fcontent%2Fglosarium.json', 'inflammation/%2e%2e/bab.json', 'inflammation/tidak-ada.webp', 'praktikum/p9/x.webp'])
    await call('GET', api('aset/' + bad), undefined, U.token, 404);
});
await step('progres: simpan, baca, dibersihkan, terpisah antar akun', async () => {
  assert.equal((await call('GET', api('progres'), undefined, U.token)).kedalaman, 'standar');
  const put = await call('PUT', api('progres'), { kedalaman: 'ringkas', paham: { 'inflammation#definisi': true, '../x': true }, salah: { 'inflammation-040': true }, jawab: { 'inflammation-040': 'B', bad: 'Z' }, ekstra: 'dibuang' }, U.token);
  assert.equal(put.kedalaman, 'ringkas'); assert.deepEqual(put.paham, { 'inflammation#definisi': 1 }); assert.deepEqual(put.jawab, { 'inflammation-040': 'B' }); assert.equal(put.ekstra, undefined);
  assert.deepEqual(await call('GET', api('progres'), undefined, U.token), put);
  assert.equal((await call('GET', api('progres'), undefined, A.token)).kedalaman, 'standar');
  await call('PUT', api('progres'), { kedalaman: 'standar' }, U.token);
  assert.equal((await call('GET', api('progres'), undefined, U.token)).kedalaman, 'standar');
});
console.log(`\n${checks} pemeriksaan lolos.`);
