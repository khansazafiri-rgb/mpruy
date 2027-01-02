// VIDEO PEMBELAJARAN lewat HTTP. Menyalakan PocketBase sendiri di database sekali pakai (folder sementara, dihapus setelah selesai):
//   node test/video-api.test.mjs
// 1) migrasi lama + baris subject_videos lama, 2) migrasi baru di atasnya, 3) akses, impor, pemetaan, dan progres.
import assert from 'node:assert/strict';
import { execFileSync, spawn } from 'node:child_process';
import { cpSync, mkdtempSync, readdirSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';

const ROOT = new URL('..', import.meta.url).pathname;
const BIN = join(ROOT, 'pocketbase');
const TMP = mkdtempSync(join(tmpdir(), 'medcoel-video-'));
const PORT = process.env.PB_TEST_PORT || 8097;
const base = `http://127.0.0.1:${PORT}`;
const MIG = join(ROOT, 'pb_migrations');
const OLD = join(TMP, 'migrasi-lama');
const args = (mig) => [`--dir=${join(TMP, 'data')}`, `--migrationsDir=${mig}`, `--hooksDir=${join(ROOT, 'pb_hooks')}`];
let server;
async function start(mig) {
  server = spawn(BIN, ['serve', `--http=127.0.0.1:${PORT}`, ...args(mig), '--hooksWatch=false'], { env: { ...process.env, MEDCOEL_DEV_MODE: '1' }, stdio: process.env.VERBOSE ? 'inherit' : 'ignore' });
  for (let i = 0; i < 100; i++) { try { if ((await fetch(base + '/api/health')).ok) return; } catch { /* belum siap */ } await new Promise((r) => setTimeout(r, 100)); }
  throw new Error('PocketBase tidak menyala');
}
const stop = () => new Promise((r) => { server.once('exit', r); server.kill(); });
let checks = 0;
async function call(method, path, body, token, status = 200) {
  const r = await fetch(base + path, { method, headers: { ...(token ? { Authorization: token } : {}), 'Content-Type': 'application/json' }, body: body === undefined ? undefined : JSON.stringify(body) });
  const text = await r.text();
  assert.equal(r.status, status, `${method} ${path}: ${text.slice(0, 300)}`); checks++;
  return text ? JSON.parse(text) : null;
}
const step = async (name, fn) => { await fn(); console.log('  ok', name); };
const SU = { identity: 'video@medcoel.test', password: 'video-password-123' };
const rec = (c) => `/api/collections/${c}/records`;
const su = async () => (await call('POST', '/api/collections/_superusers/auth-with-password', SU)).token;

try {
  cpSync(MIG, OLD, { recursive: true, filter: (f) => !f.endsWith('1800003800_video_pembelajaran.js') });
  assert.equal(readdirSync(OLD).length, readdirSync(MIG).length - 1);
  execFileSync(BIN, ['migrate', 'up', ...args(OLD)], { stdio: 'ignore' });
  execFileSync(BIN, ['superuser', 'upsert', SU.identity, SU.password, `--dir=${join(TMP, 'data')}`], { stdio: 'ignore' });

  // ---- data sebelum pembaruan ----
  // Server lama tidak punya kolom media: hook baru dimatikan dengan menjalankan migrasi lama + tanpa pb_hooks.
  server = spawn(BIN, ['serve', `--http=127.0.0.1:${PORT}`, `--dir=${join(TMP, 'data')}`, `--migrationsDir=${OLD}`, `--hooksDir=${join(TMP, 'kosong')}`], { stdio: 'ignore' });
  for (let i = 0; i < 100; i++) { try { if ((await fetch(base + '/api/health')).ok) break; } catch { /* belum siap */ } await new Promise((r) => setTimeout(r, 100)); }
  let S = await su();
  const subjects = (await call('GET', rec('subjects') + '?perPage=200&sort=order', undefined, S)).items;
  const chapters = (await call('GET', rec('chapters') + '?perPage=500&filter=' + encodeURIComponent('drilling=false && hidden=false'), undefined, S)).items;
  const notes = (await call('GET', rec('chapter_notes') + '?perPage=500&fields=chapter', undefined, S)).items.map((n) => n.chapter);
  const c1 = chapters.find((c) => notes.includes(c.id)); // BAB bercatatan
  // Dibuat sendiri: semua BAB bawaan kini bercatatan.
  const c2 = await call('POST', rec('chapters'), { subject: c1.subject, title: 'BAB uji tanpa catatan', order: 999 }, S); // BAB tanpa catatan
  const s1 = subjects.find((s) => s.id === c1.subject);
  const lama = [];
  for (const b of [
    { subject: s1.id, chapter: c1.id, title: 'Lama BAB', url: 'https://youtu.be/abcdefghijk', order: 1 },
    { subject: s1.id, title: 'Lama umum', url: 'https://cdn.contoh.id/umum.mp4', order: 2 },
    { subject: s1.id, chapter: c1.id, title: 'Lama disembunyikan', url: 'https://cdn.contoh.id/rahasia.mp4', order: 3, hidden: true },
  ]) lama.push(await call('POST', rec('subject_videos'), b, S));
  await stop();

  // ---- pembaruan ----
  execFileSync(BIN, ['migrate', 'up', ...args(MIG)], { stdio: 'ignore' });
  await start(MIG);
  S = await su();
  await step('migrasi: baris subject_videos lama utuh, hanya ditambah kolom', async () => {
    const now = (await call('GET', rec('subject_videos') + '?sort=order', undefined, S)).items;
    assert.equal(now.length, 3);
    now.forEach((r, i) => { for (const k of ['id', 'subject', 'chapter', 'title', 'url', 'order', 'hidden', 'created', 'updated']) assert.deepEqual(r[k], lama[i][k], k); assert.match(r.media, /^[0-9a-f]{32}$/); });
  });

  const account = async (tag, extra = {}) => {
    const loginId = `vid${tag}`;
    const password = 'video-fixture-pass';
    const r = await call('POST', rec('users'), { loginId, name: 'Video ' + tag, email: `${loginId}@example.test`, password, passwordConfirm: password, role: 'user', verified: true, ...extra }, S);
    return { id: r.id, token: (await call('POST', '/api/collections/users/auth-with-password', { identity: loginId, password })).token };
  };
  const U = await account('satu');
  const V = await account('dua');
  const A = await account('admin', { role: 'admin' });
  const api = (p) => '/api/medcoel/' + p;
  const notesOf = (c, t, st) => call('GET', api(`chapters/${c.id}/notes`), undefined, t, st);

  await step('BAB: video ikut catatan; yang disembunyikan tidak; penanda ada di daftar BAB', async () => {
    await notesOf(c1, undefined, 401);
    const d = await notesOf(c1, U.token);
    assert.deepEqual(d.videos.map((v) => v.title), ['Lama BAB']);
    assert.ok(d.content.length > 10);
    const s = await call('GET', api('subjects/' + s1.slug), undefined, U.token);
    assert.equal(s.chapters.find((c) => c.id === c1.id).hasVideo, true);
    assert.equal(s.chapters.filter((c) => c.hasVideo).length, 1);
    assert.deepEqual(s.videos.map((v) => v.title), ['Lama umum']);
  });
  await step('BAB tanpa catatan: 404 tanpa video, terbuka bila ada video', async () => {
    await notesOf(c2, U.token, 404);
    const r = await call('POST', api('admin/video/import'), { kind: 'bab', rows: [{ ref: c2.id, url: 'https://cdn.contoh.id/c2.mp4', title: 'Video C2', duration: 100 }] }, A.token);
    assert.equal(r.added, 1);
    const d = await notesOf(c2, U.token);
    assert.equal(d.content, ''); assert.equal(d.videos.length, 1); assert.equal(d.videos[0].duration, 100);
  });
  await step('siswa tidak bisa menulis atau membaca daftar DM, pemetaan, dan progres lewat koleksi', async () => {
    await call('POST', api('admin/video/import'), { kind: 'dm', rows: [{}] }, U.token, 403);
    await call('POST', api('admin/video/import'), { kind: 'dm', rows: [{}] }, undefined, 401);
    await call('POST', api('admin/video/mappings'), { items: [{}] }, U.token, 403);
    await call('POST', rec('subject_videos'), { subject: s1.id, title: 'x', url: 'https://c.id/x.mp4' }, U.token, 400);
    for (const c of ['dm_videos', 'video_mappings']) assert.equal((await call('GET', rec(c), undefined, U.token)).items.length, 0);
    await call('GET', rec('video_progress'), undefined, U.token, 403);
    await call('GET', api('catatan-dm/video'), undefined, undefined, 401);
    await call('GET', api('catatan-dm/video/p26-kvs-t02'), undefined, undefined, 401);
  });
  await step('hook menolak tautan yang tidak bisa diputar dan membakukan yang bisa', async () => {
    await call('POST', rec('dm_videos'), { butir: 'p26-kvs-t02', title: 'x', url: 'https://contoh.id/halaman' }, A.token, 400);
    const r = await call('PATCH', rec('subject_videos') + '/' + lama[0].id, { title: 'Lama BAB baru' }, A.token);
    assert.equal(r.url, lama[0].url);
  });
  const SAMA = 'https://cdn.contoh.id/asma.mp4';
  await step('impor DM: satu URL untuk beberapa butir, aman diulang, baris rusak dilaporkan', async () => {
    const rows = [
      { ref: 'p26-res-t07', url: SAMA, title: 'Asma bronkial', duration: 600 }, { ref: 'p26-res-t16', url: SAMA, title: 'Asma bronkial', duration: 600 },
      { ref: 'p26-kvs-t02', url: 'https://cdn.contoh.id/ht.m3u8', title: 'Hipertensi' }, { ref: 'tidak-ada', url: SAMA, title: 'x' }, { ref: 'p26-kvs-t03', url: 'ftp://x', title: 'x' },
      { url: 'https://cdn.contoh.id/tanpa-kode.mp4', title: 'Video tanpa kode', suggestion: 'p26-kvs-t03' },
    ];
    const r = await call('POST', api('admin/video/import'), { kind: 'dm', rows }, A.token);
    assert.equal(r.added, 3); assert.equal(r.pending, 1); assert.deepEqual(r.failed.map((f) => f.i), [3, 4]);
    const again = await call('POST', api('admin/video/import'), { kind: 'dm', rows }, A.token);
    assert.equal(again.added, 0); assert.equal(again.same, 4); assert.equal(again.pending, 0);
    await call('POST', api('admin/video/import'), { kind: 'dm', rows: Array(501).fill(rows[0]) }, A.token, 400);
    await call('POST', api('admin/video/import'), { kind: 'lain', rows }, A.token, 400);
  });
  await step('video utama: lewati bila sudah ada, ganti bila diminta, atau tambahan', async () => {
    const row = { ref: 'p26-kvs-t02', url: 'https://cdn.contoh.id/ht2.mp4', title: 'Hipertensi 2' };
    const send = (extra, mode) => call('POST', api('admin/video/import'), { kind: 'dm', mode, rows: [{ ...row, ...extra }] }, A.token);
    const list = async () => (await call('GET', api('catatan-dm/video/p26-kvs-t02'), undefined, U.token)).videos.map((v) => v.title);
    assert.equal((await send()).kept, 1); assert.deepEqual(await list(), ['Hipertensi']);
    assert.equal((await send({}, 'ganti')).replaced, 1); assert.deepEqual(await list(), ['Hipertensi 2']);
    assert.equal((await send({ url: 'https://cdn.contoh.id/ht3.webm', title: 'Tambahan', extra: true })).added, 1); assert.deepEqual(await list(), ['Hipertensi 2', 'Tambahan']);
  });
  await step('pemetaan: baris baru terpasang setelah admin menghubungkannya', async () => {
    const [m] = (await call('GET', rec('video_mappings'), undefined, A.token)).items;
    assert.equal(m.suggestion, 'p26-kvs-t03');
    assert.deepEqual((await call('GET', api('catatan-dm/video/p26-kvs-t03'), undefined, U.token)).videos, []);
    const bad = await call('POST', api('admin/video/mappings'), { items: [{ id: m.id, ref: 'bukan-butir' }] }, A.token);
    assert.equal(bad.failed.length, 1); assert.equal((await call('GET', rec('video_mappings'), undefined, A.token)).items.length, 1);
    assert.equal((await call('POST', api('admin/video/mappings'), { items: [{ id: m.id, ref: 'p26-kvs-t03' }] }, A.token)).added, 1);
    assert.equal((await call('GET', rec('video_mappings'), undefined, A.token)).items.length, 0);
    assert.equal((await call('GET', api('catatan-dm/video/p26-kvs-t03'), undefined, U.token)).videos.length, 1);
  });
  await step('progres: milik sendiri, ikut di butir lain yang memakai video sama, masuk halaman Progres', async () => {
    const [v] = (await call('GET', api('catatan-dm/video/p26-res-t07'), undefined, U.token)).videos;
    await call('PUT', api('video/progress'), { kind: 'dm', id: v.id, position: 60, duration: 600, played: 60 }, undefined, 401);
    const p = await call('PUT', api('video/progress'), { kind: 'dm', id: v.id, position: 60, duration: 600, played: 60 }, U.token);
    assert.deepEqual(p, { position: 60, duration: 600, watched: 60, done: false });
    const twin = (await call('GET', api('catatan-dm/video/p26-res-t16'), undefined, U.token)).videos[0];
    assert.equal(twin.progress.position, 60); assert.ok(twin.progress.at > Date.now() - 60000);
    assert.equal((await call('GET', api('catatan-dm/video/p26-res-t07'), undefined, V.token)).videos[0].progress, null);
    const g = await call('GET', api('progress'), undefined, U.token);
    assert.deepEqual(g.videos.recent.map((x) => x.link), ['/catatan-dm/butir/p26-res-t07']);
    assert.deepEqual(g.videos.dm, { total: 4, done: 0 }); assert.deepEqual(g.videos.bab, { total: 2, done: 0 }); assert.equal(g.videos.seconds, 60);
    assert.equal(g.subjects.find((s) => s.id === s1.id).videos.total >= 1, true);
    // selesai: video 100 detik BAB c2
    const b = (await notesOf(c2, U.token)).videos[0];
    assert.equal((await call('PUT', api('video/progress'), { kind: 'bab', id: b.id, position: 99, duration: 100, played: 95 }, U.token)).done, true);
    assert.equal((await call('GET', api('progress'), undefined, U.token)).videos.bab.done, 1);
    for (const bad of [{ kind: 'x', id: v.id, duration: 9 }, { kind: 'dm', id: 'tidakada', duration: 9 }, { kind: 'bab', id: lama[2].id, duration: 9 }]) await call('PUT', api('video/progress'), bad, U.token, 404);
    await call('PUT', api('video/progress'), { kind: 'dm', id: v.id, position: 1 }, U.token, 400);
  });
  await step('penanda butir: hanya id, tanpa alamat; butir bervideo sama ikut selesai', async () => {
    const m = await call('GET', api('catatan-dm/video'), undefined, U.token);
    assert.deepEqual([...m.butir].sort(), ['p26-kvs-t02', 'p26-kvs-t03', 'p26-res-t07', 'p26-res-t16']); assert.deepEqual(m.selesai, []);
    assert.ok(!JSON.stringify(m).includes('http'));
  });
  await step('mata kuliah disembunyikan: video dan progresnya ikut tertutup', async () => {
    await call('PATCH', rec('subjects') + '/' + s1.id, { hidden: true }, S);
    await notesOf(c1, U.token, 404);
    await call('PUT', api('video/progress'), { kind: 'bab', id: lama[0].id, position: 1, duration: 9 }, U.token, 404);
    await call('PATCH', rec('subjects') + '/' + s1.id, { hidden: false }, S);
  });
  await step('akun nonaktif ditolak', async () => {
    await call('PATCH', rec('users') + '/' + V.id, { disabled: true }, S);
    await call('GET', api('catatan-dm/video/p26-res-t07'), undefined, V.token, 403);
  });
  await step('1.351 butir terpasang: impor dan penanda tetap cepat', async () => {
    const idx = await call('GET', api('catatan-dm/index'), undefined, U.token);
    const ids = idx.stase.flatMap((s) => s.bab.flatMap((b) => b.butir.map((x) => x.id)));
    const t0 = Date.now();
    for (let i = 0; i < ids.length; i += 500) { const r = await call('POST', api('admin/video/import'), { kind: 'dm', rows: ids.slice(i, i + 500).map((ref) => ({ ref, url: `https://cdn.contoh.id/dm/${ref}.mp4`, title: ref, duration: 300 })) }, A.token); assert.equal(r.failed.length, 0); }
    const t1 = Date.now();
    const m = await call('GET', api('catatan-dm/video'), undefined, U.token);
    const t2 = Date.now();
    await call('GET', api('progress'), undefined, U.token);
    console.log(`     ${ids.length} butir: impor ${t1 - t0} ms, penanda ${t2 - t1} ms (${JSON.stringify(m).length} byte), progres ${Date.now() - t2} ms`);
    assert.equal(m.butir.length, ids.length); assert.ok(t2 - t1 < 2000);
  });
  await stop();
  await step('migrasi bisa mundur tanpa kehilangan subject_videos', async () => {
    execFileSync(BIN, ['migrate', 'down', '1', ...args(MIG)], { input: 'y\n', stdio: ['pipe', 'ignore', 'ignore'] });
    server = spawn(BIN, ['serve', `--http=127.0.0.1:${PORT}`, `--dir=${join(TMP, 'data')}`, `--migrationsDir=${OLD}`, `--hooksDir=${join(TMP, 'kosong')}`], { stdio: 'ignore' });
    for (let i = 0; i < 100; i++) { try { if ((await fetch(base + '/api/health')).ok) break; } catch { /* belum siap */ } await new Promise((r) => setTimeout(r, 100)); }
    const T = await su();
    const rows = (await call('GET', rec('subject_videos'), undefined, T)).items;
    assert.equal(rows.length, 4); assert.equal('media' in rows[0], false);
    await call('GET', rec('dm_videos'), undefined, T, 404);
  });
  console.log(`video-api: ${checks} pemeriksaan lulus`);
} finally {
  server?.kill();
  rmSync(TMP, { recursive: true, force: true });
}
