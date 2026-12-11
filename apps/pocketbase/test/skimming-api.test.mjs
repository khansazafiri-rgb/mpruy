// CATATAN EKSKLUSIF, PAKET SKIMMING (PA, PK, Farmakologi UTB dan UAB), diuji lewat HTTP ke PocketBase LOKAL (bukan produksi).
//   ./pocketbase migrate up --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks
//   ./pocketbase superuser upsert pa@medcoel.test pa-password-123 --dir=./pb_data_pa
//   MEDCOEL_DEV_MODE=1 ./pocketbase serve --http=127.0.0.1:8093 --dir=./pb_data_pa --migrationsDir=./pb_migrations --hooksDir=./pb_hooks --hooksWatch=false
//   PB_URL=http://127.0.0.1:8093 node test/skimming-api.test.mjs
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
const sk = (mk, paket) => `/api/medcoel/catatan/${mk}/skimming/${paket}`;
const PAKET = [['pa', 'semua', 460], ['pa', 'praktikum', 156], ['pk', 'semua', 529], ['fk', 'utb', 591], ['fk', 'uab', 595]];

await step('tanpa login 401; kampus lain, tanpa kampus, dan "tulis sendiri" 403 untuk SEMUA paket', async () => {
  for (const [mk, p] of PAKET) { await call('GET', sk(mk, p), undefined, undefined, 401); for (const who of [O, N, T]) await call('GET', sk(mk, p), undefined, who.token, 403); }
});
await step('FK UNAIR dan admin mendapat paket lengkap: jumlah soal, pembahasan, kunci valid, header privat', async () => {
  for (const [mk, p, n] of PAKET) {
    for (const who of [U, A]) {
      const r = await raw('GET', sk(mk, p), undefined, who.token); assert.equal(r.status, 200); checks++;
      assert.match(r.headers.get('cache-control') || '', /^private/); assert.match(r.headers.get('vary') || '', /Authorization/i); checks += 2;
      if (who === U) {
        const d = await r.json(); assert.equal(d.questions.length, n, `${mk}/${p}`);
        for (const q of d.questions) { assert.ok(q.explanation && q.explanation.length > 40, 'pembahasan ' + q.id); if (!['meragukan', 'belum-dipastikan'].includes(q.status) && q.options.length) assert.ok(q.options.some((o) => o.label === q.answer), 'kunci ' + q.id); }
      }
    }
  }
});
await step('Farmakologi UTB dan UAB terpisah (tanpa soal yang sama dalam satu paket ujian) dan bertanda ujian benar', async () => {
  const utb = (await call('GET', sk('fk', 'utb'), undefined, U.token)).questions; const uab = (await call('GET', sk('fk', 'uab'), undefined, U.token)).questions;
  assert.ok(utb.every((q) => q.exam === 'UTB') && uab.every((q) => q.exam === 'UAB'));
  assert.equal(new Set([...utb, ...uab].map((q) => q.id)).size, utb.length + uab.length); // tidak ada id ganda lintas paket
});
await step('paket di luar daftar dan jalur aneh ditolak (404), tidak bocor lintas mata kuliah', async () => {
  for (const [mk, p] of [['pa', 'utb'], ['pk', 'uab'], ['fk', 'semua'], ['pa', 'uab'], ['fk', '..%2Fcatatan-pa%2Fskimming%2Fsemua'], ['pa', '..%2F..%2Fsoal%2F01'], ['pa', 'semua.json'], ['zz', 'semua'], ['constructor', 'semua']])
    await call('GET', sk(mk, p), undefined, U.token, 404);
});
console.log(`\n${checks} pemeriksaan lolos.`);
