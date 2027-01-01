// PRAKTIKUM VIDEO (Patologi Klinik): akses FK UNAIR, token media, streaming Range, gambar materi, progres. HTTP ke PocketBase LOKAL.
// Membuat modul sementara "uji-otomatis" (video kecil dari ffmpeg) di content/catatan-pk-praktikum/modul lalu menghapusnya (gitignored).
//   ./pocketbase migrate up --dir=./pb_data_pv --migrationsDir=./pb_migrations --hooksDir=./pb_hooks
//   ./pocketbase superuser upsert pa@medcoel.test pa-password-123 --dir=./pb_data_pv
//   MEDCOEL_DEV_MODE=1 ./pocketbase serve --http=127.0.0.1:8093 --dir=./pb_data_pv --migrationsDir=./pb_migrations --hooksDir=./pb_hooks --hooksWatch=false
//   PB_URL=http://127.0.0.1:8093 node test/praktikum-video-api.test.mjs      (butuh ffmpeg)
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
const base = process.env.PB_URL || 'http://127.0.0.1:8093';
if (!['127.0.0.1', 'localhost', '[::1]'].includes(new URL(base).hostname)) throw new Error('Tes ini hanya boleh ke localhost.');
const DIR = new URL('../content/catatan-pk-praktikum/modul/uji-otomatis/', import.meta.url).pathname;
const BROKEN = new URL('../content/catatan-pk-praktikum/modul/uji-otomatis-rusak/', import.meta.url).pathname;
const ID = 'uji-otomatis';
let checks = 0;
async function raw(method, path, body, token, headers = {}) {
  return fetch(base + path, { method, headers: { ...(token ? { Authorization: token } : {}), ...(body !== undefined ? { 'Content-Type': 'application/json' } : {}), ...headers }, body: body === undefined ? undefined : JSON.stringify(body) });
}
async function call(method, path, body, token, status = 200) {
  const r = await raw(method, path, body, token);
  const text = await r.text(); let data; try { data = JSON.parse(text); } catch { data = text; }
  assert.equal(r.status, status, `${method} ${path}: ${text.slice(0, 200)}`); checks++; return data;
}
const step = async (name, fn) => { await fn(); console.log('  ok', name); };

// ---- modul sementara ----
function ff(args) { const r = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', ...args]); assert.equal(r.status, 0, String(r.stderr)); }
const modul = {
  id: ID, no: 99, judul: 'Modul uji otomatis', ringkas: 'Hanya untuk tes, dihapus setelah selesai.',
  video: { file: 'video.mp4', durasiDetik: 3, poster: 'poster.webp', subtitle: 'subtitle.vtt' },
  bab: ['anemia'],
  materi: [{ id: 'satu', judul: 'Bagian satu', detik: 1, blok: [{ tipe: 'teks', isi: 'Isi **uji**.' }, { tipe: 'gambar', file: 'g1.webp', alt: 'gambar uji', caption: 'Gambar uji' }] }],
  posttest: { soal: [{ id: `${ID}-q1`, tipe: 'mcq', stem: 'Soal uji?', opsi: { A: 'a', B: 'b', C: 'c', D: 'd' }, kunci: 'B', pembahasan: { benar: 'Karena B.' } }] },
  flashcard: [{ depan: 'depan', belakang: 'belakang' }],
};
rmSync(DIR, { recursive: true, force: true }); rmSync(BROKEN, { recursive: true, force: true });
mkdirSync(DIR + 'gambar', { recursive: true });
try {
  ff(['-f', 'lavfi', '-i', 'testsrc=size=320x240:rate=15:duration=3', '-f', 'lavfi', '-i', 'sine=frequency=440:duration=3', '-c:v', 'libx264', '-pix_fmt', 'yuv420p', '-c:a', 'aac', '-shortest', '-movflags', '+faststart', DIR + 'video.mp4']);
  ff(['-f', 'lavfi', '-i', 'color=c=teal:size=64x48', '-frames:v', '1', '-c:v', 'libwebp', DIR + 'poster.webp']);
  ff(['-f', 'lavfi', '-i', 'color=c=orange:size=64x48', '-frames:v', '1', '-c:v', 'libwebp', DIR + 'gambar/g1.webp']);
  writeFileSync(DIR + 'subtitle.vtt', 'WEBVTT\n\n00:00.000 --> 00:02.000\nHalo uji\n');
  writeFileSync(DIR + 'modul.json', JSON.stringify(modul));
  // pratinjau garis waktu dibuat oleh alat yang sama dengan yang dipakai penulis modul (ffmpeg -> thumbs.jpg + thumbs.vtt)
  const th = spawnSync('node', [new URL('../scripts/praktikum-video.mjs', import.meta.url).pathname, 'thumbs', ID], { encoding: 'utf8' });
  assert.equal(th.status, 0, th.stdout + th.stderr);
  const SIZE = statSync(DIR + 'video.mp4').size;
  // modul rusak (tanpa materi) dengan video sungguhan: harus tersembunyi, bukan membuat halaman error
  mkdirSync(BROKEN, { recursive: true });
  writeFileSync(BROKEN + 'video.mp4', readFileSync(DIR + 'video.mp4'));
  writeFileSync(BROKEN + 'modul.json', JSON.stringify({ ...modul, id: 'uji-otomatis-rusak', no: 98, materi: [] }));

  const su = (await call('POST', '/api/collections/_superusers/auth-with-password', { identity: process.env.PB_SU_EMAIL || 'pa@medcoel.test', password: process.env.PB_SU_PASSWORD || 'pa-password-123' })).token;
  const run = Date.now().toString(36);
  const PASSWORD = 'pv-fixture-password';
  const campuses = (await call('GET', '/api/collections/campuses/records?perPage=500', undefined, su)).items;
  const unair = campuses.find((c) => c.name === 'FK Universitas Airlangga');
  const other = campuses.find((c) => c.name === 'FK Universitas Indonesia') || campuses.find((c) => c.name !== 'FK Universitas Airlangga');
  async function account(tag, extra = {}) {
    const loginId = `pv${tag}${run}`;
    const rec = await call('POST', '/api/collections/users/records', { loginId, name: 'PV ' + tag, email: `${loginId}@example.test`, password: PASSWORD, passwordConfirm: PASSWORD, role: 'user', verified: true, ...extra }, su);
    const auth = await call('POST', '/api/collections/users/auth-with-password', { identity: loginId, password: PASSWORD });
    return { id: rec.id, token: auth.token };
  }
  const U = await account('unair', { campus: unair.id });
  const U2 = await account('unair2', { campus: unair.id });
  const O = await account('lain', { campus: other.id });
  const N = await account('none');
  const A = await account('admin', { role: 'admin' });
  const api = (p) => '/api/medcoel/catatan/pk/' + p;
  let detail;

  await step('daftar: 401 tanpa login, 403 kampus lain/tanpa kampus, 200 FK UNAIR dan admin', async () => {
    await call('GET', api('praktikum-video'), undefined, undefined, 401);
    for (const who of [O, N]) { await call('GET', api('praktikum-video'), undefined, who.token, 403); await call('GET', api(`praktikum-video/${ID}`), undefined, who.token, 403); }
    const d = await call('GET', api('praktikum-video'), undefined, U.token);
    assert.equal(d.mk, 'pk');
    assert.equal(d.modul.some((x) => x.id === 'uji-otomatis-rusak'), false); // modul rusak disembunyikan
    await call('GET', api('praktikum-video/uji-otomatis-rusak'), undefined, U.token, 404);
    const m = d.modul.find((x) => x.id === ID);
    assert.deepEqual({ ...m }, { id: ID, no: 99, judul: modul.judul, ringkas: modul.ringkas, durasiDetik: 3, bagian: 1, jumlahSoal: 1, jumlahKartu: 1, poster: true });
    await call('GET', api('praktikum-video'), undefined, A.token);
  });
  await step('mata kuliah tanpa praktikum video = 404; index PK memuat daftar ringkas, PA/FK tidak berubah', async () => {
    await call('GET', '/api/medcoel/catatan/pa/praktikum-video', undefined, U.token, 404);
    await call('GET', '/api/medcoel/catatan/fk/praktikum-video', undefined, U.token, 404);
    const pk = await call('GET', api('index'), undefined, U.token);
    assert.ok(pk.praktikumVideo.some((x) => x.id === ID)); assert.equal(pk.praktikum.length, 0);
    const pa = await call('GET', '/api/medcoel/catatan/pa/index', undefined, U.token);
    assert.equal(pa.praktikumVideo, undefined); assert.equal(pa.praktikum.length, 5);
  });
  await step('detail modul: materi, post-test, flashcard, dan alamat media bertoken', async () => {
    await call('GET', api('praktikum-video/tidak-ada'), undefined, U.token, 404);
    await call('GET', api('praktikum-video/..%2f..%2fcatatan-pk'), undefined, U.token, 404);
    await call('GET', api('praktikum-video/_template'), undefined, U.token, 404);
    detail = await call('GET', api(`praktikum-video/${ID}`), undefined, U.token);
    assert.equal(detail.judul, modul.judul); assert.equal(detail.materi.length, 1); assert.equal(detail.posttest.soal[0].kunci, 'B'); assert.equal(detail.flashcard.length, 1);
    assert.match(detail.media.video, new RegExp(`^media/${ID}/video\\.mp4\\?t=[\\w.-]+$`));
    assert.match(detail.media.poster, /poster\.webp\?t=/); assert.match(detail.media.subtitle, /subtitle\.vtt\?t=/);
  });
  const mediaUrl = (m) => base + api(m);
  await step('media: tanpa/tidak sah token ditolak; berkas liar 404; modul lain 403', async () => {
    const v = detail.media.video;
    assert.equal((await fetch(mediaUrl(`media/${ID}/video.mp4`))).status, 401);
    assert.equal((await fetch(mediaUrl(`media/${ID}/video.mp4?t=abc.def.ghi`))).status, 401);
    assert.equal((await fetch(mediaUrl(v.replace(/.$/, (c) => (c === 'A' ? 'B' : 'A'))))).status, 401); // tanda tangan rusak
    assert.equal((await fetch(mediaUrl(v.replace('video.mp4', 'modul.json')))).status, 404);
    assert.equal((await fetch(mediaUrl(v.replace('video.mp4', '..%2Fmodul.json')))).status, 404);
    assert.equal((await fetch(mediaUrl(v.replace(`media/${ID}`, 'media/uji-lain')))).status, 403);
    assert.equal((await fetch(base + '/api/medcoel/catatan/pa/' + v)).status, 404); // PA tidak punya fitur ini
    checks += 7;
  });
  await step('media: video lengkap 200 (video/mp4) dan Range 206 (seek) tanpa header Authorization', async () => {
    const r = await fetch(mediaUrl(detail.media.video));
    assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'video/mp4'); assert.equal(r.headers.get('accept-ranges'), 'bytes');
    assert.match(r.headers.get('cache-control'), /private/); assert.equal(r.headers.get('x-content-type-options'), 'nosniff');
    assert.equal((await r.arrayBuffer()).byteLength, SIZE);
    const p = await fetch(mediaUrl(detail.media.video), { headers: { Range: 'bytes=100-299' } });
    assert.equal(p.status, 206); assert.equal(p.headers.get('content-range'), `bytes 100-299/${SIZE}`); assert.equal((await p.arrayBuffer()).byteLength, 200);
    const tail = await fetch(mediaUrl(detail.media.video), { headers: { Range: 'bytes=-50' } });
    assert.equal(tail.status, 206); assert.equal((await tail.arrayBuffer()).byteLength, 50);
    const po = await fetch(mediaUrl(detail.media.poster)); assert.equal(po.status, 200); assert.equal(po.headers.get('content-type'), 'image/webp'); await po.arrayBuffer();
    const st = await fetch(mediaUrl(detail.media.subtitle)); assert.equal(st.status, 200); assert.match(st.headers.get('content-type'), /text\/vtt/); assert.match(await st.text(), /WEBVTT/);
    checks += 8;
  });
  await step('media: pratinjau garis waktu (thumbs.jpg + thumbs.vtt) hanya bila lengkap, tetap lewat token', async () => {
    assert.match(detail.media.thumbs, new RegExp(`^media/${ID}/thumbs\\.jpg\\?t=`)); assert.match(detail.media.thumbsVtt, new RegExp(`^media/${ID}/thumbs\\.vtt\\?t=`));
    assert.equal((await fetch(mediaUrl(`media/${ID}/thumbs.jpg`))).status, 401); assert.equal((await fetch(mediaUrl(`media/${ID}/thumbs.vtt`))).status, 401);
    assert.equal((await fetch(mediaUrl(detail.media.thumbs.replace(`media/${ID}`, 'media/uji-lain')))).status, 403);
    const jpg = await fetch(mediaUrl(detail.media.thumbs)); assert.equal(jpg.status, 200); assert.equal(jpg.headers.get('content-type'), 'image/jpeg'); assert.equal(jpg.headers.get('x-content-type-options'), 'nosniff');
    assert.ok((await jpg.arrayBuffer()).byteLength > 200);
    const vtt = await fetch(mediaUrl(detail.media.thumbsVtt)); assert.equal(vtt.status, 200); assert.match(vtt.headers.get('content-type'), /text\/vtt/);
    const text = await vtt.text();
    assert.match(text, /^WEBVTT/); assert.match(text, /00:00:00\.000 --> 00:00:0[1-5]\.000\nthumbs\.jpg#xywh=0,0,\d+,\d+/); // video uji 3 detik = satu cue
    // berkas tidak lengkap: API tidak menawarkan pratinjau (pemutar hanya menampilkan cap waktu)
    writeFileSync(DIR + 'thumbs.vtt.bak', text); rmSync(DIR + 'thumbs.vtt');
    const d2 = await call('GET', api(`praktikum-video/${ID}`), undefined, U.token);
    assert.equal(d2.media.thumbs, undefined); assert.equal(d2.media.thumbsVtt, undefined); assert.ok(d2.media.video);
    assert.equal((await fetch(mediaUrl(detail.media.thumbsVtt))).status, 404);
    writeFileSync(DIR + 'thumbs.vtt', text); rmSync(DIR + 'thumbs.vtt.bak');
    checks += 13;
  });
  await step('media: akses diperiksa ulang tiap permintaan (pindah kampus / nonaktif = ditolak) dan ganti kata sandi mematikan token', async () => {
    const d2 = await call('GET', api(`praktikum-video/${ID}`), undefined, U2.token);
    assert.equal((await fetch(mediaUrl(d2.media.video))).status, 200);
    await call('PATCH', `/api/collections/users/records/${U2.id}`, { campus: other.id }, su);
    assert.equal((await fetch(mediaUrl(d2.media.video))).status, 403); // token masih sah, kampus tidak lagi
    await call('PATCH', `/api/collections/users/records/${U2.id}`, { campus: unair.id }, su);
    assert.equal((await fetch(mediaUrl(d2.media.video))).status, 200);
    await call('PATCH', `/api/collections/users/records/${U2.id}`, { password: 'password-baru-123', passwordConfirm: 'password-baru-123' }, su); // tokenKey berubah
    assert.equal((await fetch(mediaUrl(d2.media.video))).status, 401);
    await call('PATCH', `/api/collections/users/records/${U2.id}`, { disabled: true }, su);
    const dis = await raw('GET', api(`praktikum-video/${ID}`), undefined, U2.token); assert.ok([401, 403].includes(dis.status));
    checks += 5;
  });
  await step('admin boleh memutar', async () => {
    const d = await call('GET', api(`praktikum-video/${ID}`), undefined, A.token);
    assert.equal((await fetch(mediaUrl(d.media.video), { headers: { Range: 'bytes=0-9' } })).status, 206); checks++;
  });
  await step('gambar materi lewat /aset: 401/403/200 dan jalur liar 404', async () => {
    const p = `aset/praktikum-video/${ID}/g1.webp`;
    await call('GET', api(p), undefined, undefined, 401); await call('GET', api(p), undefined, O.token, 403);
    const r = await raw('GET', api(p), undefined, U.token); assert.equal(r.status, 200); assert.equal(r.headers.get('content-type'), 'image/webp'); await r.arrayBuffer(); checks++;
    for (const bad of [`aset/praktikum-video/${ID}/modul.json`, `aset/praktikum-video/${ID}/video.mp4`, `aset/praktikum-video/${ID}/nope.webp`, `aset/praktikum-video/${ID}/a/b.webp`, 'aset/praktikum-video/x/../anemia/s106c.webp'])
      await call('GET', api(bad), undefined, U.token, 404);
    await call('GET', '/api/medcoel/catatan/pa/' + p, undefined, U.token, 404);
  });
  await step('progres: jawaban post-test dan penanda selesai tersimpan di akun, tanpa mengubah PA', async () => {
    const before = await call('GET', '/api/medcoel/catatan/pa/progres', undefined, U.token);
    const out = await call('PUT', api('progres'), { jawab: { [`${ID}-q1`]: 'B' }, paham: { [`praktikum#${ID}`]: 1 }, salah: {} }, U.token);
    assert.equal(out.jawab[`${ID}-q1`], 'B'); assert.equal(out.paham[`praktikum#${ID}`], 1);
    assert.deepEqual(await call('GET', api('progres'), undefined, U.token), out);
    assert.deepEqual(await call('GET', '/api/medcoel/catatan/pa/progres', undefined, U.token), before);
  });
  console.log(`\nSemua lolos (${checks} pemeriksaan HTTP).`);
} finally {
  rmSync(DIR, { recursive: true, force: true }); rmSync(BROKEN, { recursive: true, force: true });
}
