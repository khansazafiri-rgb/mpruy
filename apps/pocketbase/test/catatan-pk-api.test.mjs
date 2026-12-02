// CATATAN EKSKLUSIF, MATA KULIAH PATOLOGI KLINIK (pk) + pemisahan progres dengan PA, diuji lewat HTTP ke PocketBase LOKAL (bukan produksi).
//   ./pocketbase migrate up --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks
//   ./pocketbase superuser upsert pa@medcoel.test pa-password-123 --dir=./pb_data_pa
//   MEDCOEL_DEV_MODE=1 ./pocketbase serve --http=127.0.0.1:8093 --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks --hooksWatch=false
//   PB_URL=http://127.0.0.1:8093 node test/catatan-pk-api.test.mjs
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
const api = (p) => '/api/medcoel/catatan/pk/' + p;
const apiPa = (p) => '/api/medcoel/catatan/pa/' + p;
const legacy = (p) => '/api/medcoel/catatan-pa/' + p;
let img; let babs;

await step('tanpa login ditolak (401); mata kuliah asing = 404', async () => {
  await call('GET', api('akses'), undefined, undefined, 401); await call('GET', api('index'), undefined, undefined, 401);
  await call('GET', '/api/medcoel/catatan/xx/index', undefined, U.token, 404);
  await call('GET', '/api/medcoel/catatan/constructor/index', undefined, U.token, 404);
});
await step('FK UNAIR dan admin boleh; kampus lain, tanpa kampus, "tulis sendiri" ditolak (403) di SEMUA endpoint PK', async () => {
  assert.equal((await call('GET', api('akses'), undefined, U.token)).mk, 'pk'); await call('GET', api('akses'), undefined, A.token);
  const paths = ['akses', 'index', 'cari-indeks', 'bab/anemia', 'soal/anemia', 'progres', 'aset/anemia/s106c.webp'];
  for (const who of [O, N, T]) for (const p of paths) await call('GET', api(p), undefined, who.token, 403);
  await call('PUT', api('progres'), { kedalaman: 'ringkas' }, O.token, 403);
});
await step('index PK: 34 bab berurutan, 427 soal, tanpa farmakologi dan tanpa praktikum, ambang penekanan 3/2', async () => {
  const d = await call('GET', api('index'), undefined, U.token); babs = d.bab;
  assert.equal(d.mk, 'pk'); assert.equal(d.bab.length, 34);
  assert.deepEqual(d.bab.map((b) => b.no), Array.from({ length: 34 }, (_, i) => i + 1));
  assert.equal(d.bab.reduce((s, b) => s + b.jumlahSoal, 0), 427);
  assert.equal(d.bab.reduce((n, b) => n + b.soalIds.length, 0), 427);
  assert.equal(d.farmakologi, null); assert.equal(d.praktikum.length, 0);
  const anemia = d.bab.find((b) => b.id === 'anemia'); assert.equal(anemia.bagian.length, 7);
  for (const b of d.bab) for (const x of b.bagian) assert.equal(x.penekanan, x.soal >= 3 ? 'sering' : x.soal === 2 ? 'penting' : 'dasar');
});
await step('praktikum tidak ada di PK; PA tetap utuh (24 bab, 460 soal, 5 praktikum)', async () => {
  await call('GET', api('praktikum/p2'), undefined, U.token, 404);
  const pa = await call('GET', apiPa('index'), undefined, U.token);
  assert.equal(pa.bab.length, 24); assert.equal(pa.bab.reduce((s, b) => s + b.jumlahSoal, 0) + pa.farmakologi.jumlahSoal, 460); assert.equal(pa.praktikum.length, 5);
  const old = await call('GET', legacy('index'), undefined, U.token); assert.equal(old.bab.length, 24);
  await call('GET', apiPa('bab/anemia'), undefined, U.token, 404); // bab PK tidak bocor ke PA
  await call('GET', api('bab/inflammation'), undefined, U.token, 404); // dan sebaliknya
});
await step('indeks pencarian PK: 34 bab, glosarium, tanpa lesi', async () => {
  const d = await call('GET', api('cari-indeks'), undefined, U.token);
  assert.equal(d.bab.length, 34); assert.ok(d.glosarium.length > 200); assert.equal(d.lesi.length, 0);
  assert.ok(JSON.stringify(d).length < 600000, 'indeks tetap ringan');
});
await step('SEMUA 34 bab terbuka: bagian, gambar+ukuran, glosarium; soal tiap bab cocok dengan index', async () => {
  for (const b of babs) {
    const d = await call('GET', api('bab/' + b.id), undefined, U.token);
    assert.equal(d.bagian.length, b.bagian.length, b.id); assert.ok(d.glosarium.length >= 1, 'glosarium ' + b.id);
    const imgs = Object.keys(d.gambar);
    for (const k of imgs) assert.ok(d.ukuran[k] && d.ukuran[k].w > 0 && d.ukuran[k].h > 0, `ukuran gambar ${b.id}/${k}`);
    if (b.id === 'anemia') img = imgs[0];
    const s = await call('GET', api('soal/' + b.id), undefined, U.token);
    assert.equal(s.jumlah, b.jumlahSoal); assert.deepEqual(s.soal.map((q) => q.id), b.soalIds);
  }
  await call('GET', api('bab/tidak-ada'), undefined, U.token, 404);
  await call('GET', api('bab/..%2F..%2Fetc'), undefined, U.token, 404);
  await call('GET', api('soal/farmakologi'), undefined, U.token, 404);
});
await step('soal PK: tipe, status kunci, soal tanpa opsi tetap utuh', async () => {
  const all = []; for (const b of babs) all.push(...(await call('GET', api('soal/' + b.id), undefined, U.token)).soal);
  const by = (f) => all.reduce((m, q) => { m[f(q)] = (m[f(q)] || 0) + 1; return m; }, {});
  assert.deepEqual(by((q) => q.tipe), { mcq: 394, '1234': 22, sebab_akibat: 10, short: 1 });
  assert.deepEqual(by((q) => q.status_kunci), { 'dari-pengguna': 382, 'terverifikasi-sumber': 18, meragukan: 16, disimpulkan: 11 });
  assert.equal(all.filter((q) => !q.opsi || !Object.keys(q.opsi).length).map((q) => q.id).join(), 'enzim-hati-jantung-pankreas-220');
});
await step('gambar PK: hanya untuk akun berhak, path dibatasi, tanpa sub-folder praktikum', async () => {
  const r = await raw('GET', api(`aset/anemia/${img}.webp`), undefined, U.token);
  assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/webp'); assert.match(r.headers.get('cache-control'), /^private/);
  assert.ok((await r.arrayBuffer()).byteLength > 1000); checks += 2;
  await call('GET', api(`aset/anemia/${img}.webp`), undefined, undefined, 401);
  await call('GET', api(`aset/anemia/${img}.webp`), undefined, O.token, 403);
  for (const bad of ['anemia/_meta.json', '..%2Fcontent%2Fglosarium-anemia.json', 'anemia/%2e%2e/bab.json', 'anemia/tidak-ada.webp', 'praktikum/p2/x.webp', 'anemia/p2/x.webp', 'inflammation/s5.webp'])
    await call('GET', api('aset/' + bad), undefined, U.token, 404);
  await call('GET', apiPa(`aset/anemia/${img}.webp`), undefined, U.token, 404); // gambar PK tidak dilayani lewat PA
});
await step('progres PK terpisah dari PA (saling tidak menimpa), dibersihkan, terpisah antar akun', async () => {
  assert.equal((await call('GET', api('progres'), undefined, U.token)).kedalaman, 'standar');
  const pa0 = await call('PUT', apiPa('progres'), { kedalaman: 'ringkas', jawab: { 'inflammation-040': 'B' }, salah: { 'inflammation-040': 1 } }, U.token);
  assert.equal(pa0.kedalaman, 'ringkas');
  const pk = await call('PUT', api('progres'), { kedalaman: 'dari-nol', paham: { 'anemia#definisi-pendekatan-klasifikasi': true, '../x': true }, jawab: { 'anemia-001': 'C', bad: 'Z' }, ekstra: 'x' }, U.token);
  assert.equal(pk.kedalaman, 'dari-nol'); assert.deepEqual(pk.paham, { 'anemia#definisi-pendekatan-klasifikasi': 1 }); assert.deepEqual(pk.jawab, { 'anemia-001': 'C' }); assert.equal(pk.ekstra, undefined); assert.equal(pk.pk, undefined);
  assert.deepEqual(await call('GET', api('progres'), undefined, U.token), pk);
  const pa1 = await call('GET', apiPa('progres'), undefined, U.token);
  assert.equal(pa1.kedalaman, 'ringkas'); assert.deepEqual(pa1.jawab, { 'inflammation-040': 'B' }); assert.equal(pa1.pk, undefined);
  assert.deepEqual(await call('GET', legacy('progres'), undefined, U.token), pa1); // alamat lama = PA
  const pa2 = await call('PUT', legacy('progres'), { kedalaman: 'standar', jawab: { 'inflammation-041': 'A' } }, U.token); // PA menulis ulang: PK utuh
  assert.deepEqual(pa2.jawab, { 'inflammation-041': 'A' });
  assert.deepEqual(await call('GET', api('progres'), undefined, U.token), pk);
  assert.equal((await call('GET', api('progres'), undefined, A.token)).kedalaman, 'standar');
});
console.log(`\n${checks} pemeriksaan lolos.`);
