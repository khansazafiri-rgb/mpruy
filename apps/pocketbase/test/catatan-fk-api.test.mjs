// CATATAN EKSKLUSIF, MATA KULIAH FARMAKOLOGI (fk) + pemisahan progres dengan PA dan PK, diuji lewat HTTP ke PocketBase LOKAL (bukan produksi).
//   ./pocketbase migrate up --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks
//   ./pocketbase superuser upsert pa@medcoel.test pa-password-123 --dir=./pb_data_pa
//   MEDCOEL_DEV_MODE=1 ./pocketbase serve --http=127.0.0.1:8093 --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks --hooksWatch=false
//   PB_URL=http://127.0.0.1:8093 node test/catatan-fk-api.test.mjs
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
const api = (p) => '/api/medcoel/catatan/fk/' + p;
const apiPk = (p) => '/api/medcoel/catatan/pk/' + p;
const apiPa = (p) => '/api/medcoel/catatan/pa/' + p;
let babs;

await step('tanpa login 401; FK UNAIR dan admin boleh; kampus lain/tanpa kampus/"tulis sendiri" 403 di SEMUA endpoint FK', async () => {
  await call('GET', api('akses'), undefined, undefined, 401); await call('GET', api('index'), undefined, undefined, 401);
  assert.equal((await call('GET', api('akses'), undefined, U.token)).mk, 'fk'); await call('GET', api('akses'), undefined, A.token);
  const paths = ['akses', 'index', 'cari-indeks', 'bab/antibiotik', 'soal/antibiotik', 'progres', 'aset/soal/farmakologi-umum-011.png', 'aset/obat-cns/s3.webp'];
  for (const who of [O, N, T]) for (const p of paths) await call('GET', api(p), undefined, who.token, 403);
  await call('PUT', api('progres'), { kedalaman: 'ringkas' }, O.token, 403);
});
await step('index FK: 22 bab (UTB 1-12, UAB 13-22), 850 soal, tanpa farmakologi/praktikum, penekanan relatif', async () => {
  const d = await call('GET', api('index'), undefined, U.token); babs = d.bab;
  assert.equal(d.mk, 'fk'); assert.equal(d.bab.length, 22);
  assert.deepEqual(d.bab.map((b) => b.no), Array.from({ length: 22 }, (_, i) => i + 1));
  assert.deepEqual(d.bab.map((b) => b.ujian), [...Array(12).fill('UTB'), ...Array(10).fill('UAB')]);
  assert.equal(d.bab.reduce((s, b) => s + b.jumlahSoal, 0), 850); assert.equal(d.bab.reduce((n, b) => n + b.soalIds.length, 0), 850);
  assert.equal(d.farmakologi, null); assert.equal(d.praktikum.length, 0);
  for (const b of d.bab) {
    const urut = b.bagian; const avg = (urut.reduce((t, x) => t + x.frekuensi, 0) / Math.max(urut.length, 1)) || 1;
    for (const x of urut) assert.equal(x.penekanan, x.frekuensi >= 3 && x.frekuensi >= 1.5 * avg ? 'sering' : x.frekuensi >= 2 && x.frekuensi >= 0.75 * avg ? 'penting' : 'dasar', `${b.id}/${x.id}`);
  }
  assert.ok(d.bab.some((b) => b.bagian.some((x) => x.penekanan === 'sering')) && d.bab.some((b) => b.bagian.some((x) => x.penekanan === 'dasar')));
});
await step('tidak ada praktikum; bab/soal antar mata kuliah tidak bocor', async () => {
  await call('GET', api('praktikum/p2'), undefined, U.token, 404);
  await call('GET', api('bab/inflammation'), undefined, U.token, 404); await call('GET', api('bab/anemia'), undefined, U.token, 404);
  await call('GET', apiPa('bab/antibiotik'), undefined, U.token, 404); await call('GET', apiPk('bab/antibiotik'), undefined, U.token, 404);
  await call('GET', api('soal/farmakologi'), undefined, U.token, 404);
  assert.equal((await call('GET', apiPa('index'), undefined, U.token)).bab.length, 24); assert.equal((await call('GET', apiPk('index'), undefined, U.token)).bab.length, 34);
});
await step('indeks pencarian FK: 22 bab, glosarium, tanpa lesi', async () => {
  const d = await call('GET', api('cari-indeks'), undefined, U.token);
  assert.equal(d.bab.length, 22); assert.ok(d.glosarium.length > 100); assert.equal(d.lesi.length, 0); assert.ok(JSON.stringify(d).length < 600000);
});
await step('SEMUA 22 bab terbuka (bagian, gambar+ukuran, glosarium, visual) dan soalnya cocok dengan index', async () => {
  let vis = 0;
  for (const b of babs) {
    const d = await call('GET', api('bab/' + b.id), undefined, U.token);
    assert.equal(d.bagian.length, b.bagian.length, b.id);
    for (const k of Object.keys(d.gambar)) assert.ok(d.ukuran[k] && d.ukuran[k].w > 0, `ukuran ${b.id}/${k}`);
    vis += Object.keys(d.visual).length;
    const s = await call('GET', api('soal/' + b.id), undefined, U.token);
    assert.equal(s.jumlah, b.jumlahSoal); assert.deepEqual(s.soal.map((q) => q.id), b.soalIds); assert.equal(s.ujian, b.ujian);
  }
  assert.ok(vis >= 100, 'visual ' + vis);
  await call('GET', api('bab/..%2F..%2Fetc'), undefined, U.token, 404);
});
await step('soal FK: tipe, status kunci, 21 soal tanpa opsi, 3 soal bergambar', async () => {
  const all = []; for (const b of babs) all.push(...(await call('GET', api('soal/' + b.id), undefined, U.token)).soal);
  const by = (f) => all.reduce((m, q) => { m[f(q)] = (m[f(q)] || 0) + 1; return m; }, {});
  assert.deepEqual(by((q) => q.tipe), { mcq: 672, '1234': 157, short: 21 });
  assert.deepEqual(by((q) => q.status_kunci), { 'dari-pengguna': 775, 'terverifikasi-sumber': 37, meragukan: 35, disimpulkan: 3 });
  assert.equal(all.filter((q) => !q.opsi || !Object.keys(q.opsi).length).length, 21);
  const gambar = all.filter((q) => q.gambar); assert.equal(gambar.length, 3);
  for (const q of gambar) { const r = await raw('GET', api('aset/' + q.gambar.replace(/^assets\//, '')), undefined, U.token); assert.equal(r.status, 200, q.gambar); assert.equal(r.headers.get('content-type'), 'image/png'); assert.ok((await r.arrayBuffer()).byteLength > 1000); checks += 2; }
});
await step('gambar FK: hanya akun berhak; PNG hanya untuk soal/; path dibatasi', async () => {
  const d = await call('GET', api('bab/obat-cns'), undefined, U.token); const img = Object.keys(d.gambar)[0];
  const r = await raw('GET', api(`aset/obat-cns/${img}.webp`), undefined, U.token); assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/webp'); assert.match(r.headers.get('cache-control'), /^private/); checks += 2;
  await call('GET', api(`aset/obat-cns/${img}.webp`), undefined, undefined, 401); await call('GET', api(`aset/obat-cns/${img}.webp`), undefined, O.token, 403);
  for (const bad of ['obat-cns/_meta.json', 'obat-cns/s3.png', 'soal/tidak-ada.png', 'soal/..%2Fbab.png', '..%2Fcontent%2Fglosarium-dosis.json', 'praktikum/p2/x.webp', 'obat-cns/p2/x.webp'])
    await call('GET', api('aset/' + bad), undefined, U.token, 404);
  await call('GET', apiPk('aset/soal/farmakologi-umum-011.png'), undefined, U.token, 404); await call('GET', apiPa('aset/soal/farmakologi-umum-011.png'), undefined, U.token, 404);
});
await step('progres tiga mata kuliah saling terpisah; menulis satu tidak menimpa yang lain', async () => {
  const pa = await call('PUT', apiPa('progres'), { kedalaman: 'ringkas', jawab: { 'inflammation-040': 'B' } }, U.token);
  const pk = await call('PUT', apiPk('progres'), { jawab: { 'anemia-001': 'C' } }, U.token);
  const fk = await call('PUT', api('progres'), { kedalaman: 'dari-nol', paham: { 'dosis#x': true, '../x': true }, jawab: { 'dosis-001': 'D', bad: 'Z' }, ekstra: 1 }, U.token);
  assert.equal(fk.kedalaman, 'dari-nol'); assert.deepEqual(fk.jawab, { 'dosis-001': 'D' }); assert.deepEqual(fk.paham, { 'dosis#x': 1 }); assert.equal(fk.ekstra, undefined); assert.equal(fk.fk, undefined); assert.equal(fk.pk, undefined);
  assert.deepEqual(await call('GET', api('progres'), undefined, U.token), fk);
  assert.deepEqual((await call('GET', apiPa('progres'), undefined, U.token)).jawab, pa.jawab); assert.deepEqual((await call('GET', apiPk('progres'), undefined, U.token)).jawab, pk.jawab);
  await call('PUT', apiPa('progres'), { kedalaman: 'standar' }, U.token); await call('PUT', apiPk('progres'), {}, U.token);
  assert.deepEqual(await call('GET', api('progres'), undefined, U.token), fk);
  assert.equal((await call('GET', api('progres'), undefined, A.token)).kedalaman, 'standar');
});
await step('progres besar (hampir semua soal dijawab + kartu) tetap tersimpan setelah batas kolom dinaikkan', async () => {
  const jawab = {}; for (let i = 0; i < 850; i += 1) jawab[`dosis-${String(i).padStart(4, '0')}`] = 'A';
  const kartu = {}; for (let i = 0; i < 1500; i += 1) kartu[`antibiotik#bagian-${i % 40}#${i % 100}`] = 1;
  const salah = {}; for (let i = 0; i < 600; i += 1) salah[`dosis-${String(i).padStart(4, '0')}`] = 1;
  const r = await call('PUT', api('progres'), { jawab, kartu, salah }, U.token);
  assert.equal(Object.keys(r.jawab).length, 850);
  assert.equal(Object.keys((await call('GET', api('progres'), undefined, U.token)).jawab).length, 850);
  await call('PUT', api('progres'), {}, U.token);
});
console.log(`\n${checks} pemeriksaan lolos.`);
