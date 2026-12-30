// TES API BATAS JARINGAN KAMPUS: satu IP dipakai banyak orang, tetapi satu akun tetap terlindungi.
//   MEDCOEL_DEV_MODE=1 ./pocketbase serve --http=127.0.0.1:8090 --dir=/tmp/pb-test --migrationsDir=./pb_migrations --hooksDir=./pb_hooks
//   ./pocketbase superuser upsert dev@medcoel.local devpassword123 --dir=/tmp/pb-test
//   PB_URL=http://127.0.0.1:8090 node test/login-limit-api.test.mjs
// Tes ini MENGISI database dengan data uji; jangan dijalankan ke server produksi.
import assert from 'node:assert/strict';

const B = process.env.PB_URL || 'http://127.0.0.1:8090';
const SU = { identity: process.env.PB_SU_EMAIL || 'dev@medcoel.local', password: process.env.PB_SU_PASSWORD || 'devpassword123' };
const RUN = Date.now().toString(36);
const oct = () => 1 + Math.floor(Math.random() * 250);
const IP = `10.${oct()}.${oct()}.${oct()}`, LAIN = `10.${oct()}.${oct()}.${oct()}`;
const post = (path, body, { ip = IP, token } = {}) => fetch(B + path, { method: 'POST', headers: { 'Content-Type': 'application/json', 'X-Forwarded-For': ip, ...(token ? { Authorization: token } : {}) }, body: JSON.stringify(body) });
const masuk = (identity, password, ip) => post('/api/collections/users/auth-with-password', { identity, password }, { ip });
const langkah = async (nama, fn) => { try { await fn(); console.log('  ok', nama); } catch (e) { console.error('GAGAL:', nama, '\n', e.message); process.exitCode = 1; } };

const su = (await (await post('/api/collections/_superusers/auth-with-password', SU, { ip: LAIN })).json()).token;
const pw = 'rahasia-' + RUN;
const akun = async (n) => {
  const loginId = `kampus${n}${RUN}`;
  const r = await post('/api/collections/users/records', { loginId, name: 'Uji', email: `${loginId}@contoh.test`, password: pw, passwordConfirm: pw, role: 'user', verified: true }, { ip: LAIN, token: su });
  assert.equal(r.status, 200, await r.text());
  return loginId;
};
const daftar = (n, email) => post('/api/medcoel/signup/start', { loginId: `baru${n}${RUN}`, name: 'Uji Daftar', email: email || `baru${n}${RUN}@contoh.test`, password: pw, passwordConfirm: pw, whatsapp: '0812' + String(Date.now()).slice(-5) + String(n).padStart(3, '0'), semester: '3', campusOther: 'Tidak memiliki kampus' });

const a = await akun('a'), b = await akun('b');
await langkah('60 login dari satu IP dalam waktu singkat diterima', async () => {
  for (let i = 0; i < 60; i++) assert.equal((await masuk(i % 2 ? a : b, pw)).status, 200, 'login ke-' + (i + 1));
});
await langkah('password salah ke-11 untuk satu akun ditahan, juga lewat email', async () => {
  for (let i = 0; i < 10; i++) assert.equal((await masuk(i % 2 ? a : `${a}@contoh.test`, 'salah')).status, 400);
  const r = await masuk(a, pw);
  assert.equal(r.status, 429);
  assert.match((await r.json()).message, /15 menit/);
});
await langkah('akun lain di IP yang sama, dan akun itu dari IP lain, tetap bisa masuk', async () => {
  assert.equal((await masuk(b, pw)).status, 200);
  assert.equal((await masuk(a, pw, LAIN)).status, 200);
});
await langkah('30 pendaftaran dari satu IP diterima', async () => {
  for (let i = 0; i < 30; i++) { const r = await daftar(i); assert.equal(r.status, 200, `ke-${i + 1}: ${await r.text()}`); }
});
await langkah('satu email paling banyak 5 pendaftaran per jam', async () => {
  const email = `sama${RUN}@contoh.test`;
  for (let i = 100; i < 105; i++) assert.equal((await daftar(i, email)).status, 200);
  assert.equal((await daftar(105, email)).status, 400);
});
await langkah('login superuser tetap dibatasi 20 per 5 menit', async () => {
  const ip = `10.${oct()}.${oct()}.${oct()}`; let s = 0, n = 0;
  while (s !== 429 && n < 30) { s = (await post('/api/collections/_superusers/auth-with-password', { identity: 'x@contoh.test', password: 'salah' }, { ip })).status; n++; }
  assert.equal(n, 21);
});
