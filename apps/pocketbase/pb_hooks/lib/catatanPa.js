// Catatan Patologi Anatomi: baca data dari content/catatan-pa dan jaga akses (hanya FK Universitas Airlangga).
// Data TIDAK ada di folder publik web; semua lewat endpoint yang memeriksa kampus akun di setiap permintaan.
'use strict';
const root = typeof __hooks !== 'undefined' ? __hooks : __dirname + '/..';
const util = require(root + '/lib/util.js');
const core = require(root + '/lib/catatanPaCore.js');

const BASE = root + '/../content/catatan-pa';
const COLL = 'catatan_pa_progress';
const PRAKTIKUM = ['p2', 'p3', 'p4', 'p5', 'p6'];

const readJson = (path) => JSON.parse(toString($os.readFile(path)));
const tryJson = (path, fallback) => { try { return readJson(path); } catch (_) { return fallback; } };

/** Pengguna yang berhak, atau 401/403. */
function guard(e) {
  const user = util.requireUser(e);
  let campus = null;
  const id = user.getString('campus');
  if (id) {
    try {
      const c = e.app.findRecordById('campuses', id);
      campus = { name: c.getString('name'), unverified: c.getBool('unverified') };
    } catch (_) { campus = null; }
  }
  if (!core.canAccess(util.roleOf(user), campus, util.env('MEDCOEL_PA_CAMPUSES'))) {
    throw new ForbiddenError('Catatan Patologi Anatomi eksklusif untuk mahasiswa FK Universitas Airlangga.');
  }
  return user;
}

function noStore(e, maxAge) {
  const h = e.response.header();
  h.set('Cache-Control', maxAge ? 'private, max-age=' + maxAge : 'private, no-store');
  h.set('Vary', 'Authorization');
  h.set('X-Content-Type-Options', 'nosniff');
}

function babDirs() {
  return $os.readDir(BASE + '/content')
    .map((x) => x.name())
    .filter((n) => /^bab-\d{2}-[a-z0-9-]+$/.test(n))
    .sort();
}
const dirOf = (id) => babDirs().find((d) => d.replace(/^bab-\d{2}-/, '') === id) || null;

// Nomor berkas soal tidak selalu sama dengan nomor folder bab (mis. Neoplasia), jadi dicari menurut id.
function soalFile(id) {
  const hit = $os.readDir(BASE + '/content/soal').map((x) => x.name()).find((n) => n === n.slice(0, 2) + '-' + id + '.json' && /^\d\d-/.test(n));
  return hit ? BASE + '/content/soal/' + hit : null;
}

/** Daftar bab + kelompok soal (24 bab + Farmakologi) dan praktikum. Ringan, dipakai hub dan daftar bab. */
function index() {
  const bab = babDirs().map((d) => {
    const b = readJson(BASE + '/content/' + d + '/bab.json');
    const sf = soalFile(b.id);
    const soal = sf ? tryJson(sf, null) : null;
    const jml = {};
    (soal ? soal.soal : []).forEach((q) => { jml[q.subtopik] = (jml[q.subtopik] || 0) + 1; });
    const bagian = (b.urutan || []).map((pid) => {
      const p = tryJson(BASE + '/content/' + d + '/' + pid + '.json', null);
      return { id: pid, judul: p ? p.judul : pid, soal: p ? (p.soal || []).length : 0, kartu: p ? (p.flashcard || []).length : 0, penekanan: core.emphasis(p ? (p.soal || []).length : 0) };
    });
    return { id: b.id, no: b.no, judul: b.judul, judulId: b.judulId || '', pembuka: b.pembuka || null, bagian: bagian, jumlahSoal: soal ? soal.jumlah : 0, soalIds: soal ? soal.soal.map((q) => q.id) : [], jumlahKartu: bagian.reduce((s, x) => s + x.kartu, 0) };
  });
  bab.sort((a, b) => a.no - b.no);
  const far = tryJson(BASE + '/content/soal/25-farmakologi.json', null);
  const prak = PRAKTIKUM.map((n) => {
    const p = tryJson(BASE + '/content/praktikum-' + n + '.json', null);
    return p ? { id: n, judul: p.judul, jumlahLesi: (p.lesi || []).length } : null;
  }).filter(Boolean);
  return { bab: bab, farmakologi: far ? { id: 'farmakologi', judul: 'Farmakologi', jumlahSoal: far.jumlah, soalIds: far.soal.map((q) => q.id) } : null, praktikum: prak };
}

/** Satu bab utuh: metadata, semua bagian, gambar (+ukuran), glosarium, dan spesifikasi visual. Dimuat lazy per bab. */
function chapter(id) {
  const d = core.isId(id) ? dirOf(id) : null;
  if (!d) throw new NotFoundError('Bab tidak ditemukan.');
  const dir = BASE + '/content/' + d;
  const meta = readJson(dir + '/bab.json');
  const bagian = (meta.urutan || []).map((pid) => readJson(dir + '/' + pid + '.json'));
  const peta = tryJson(BASE + '/content/visual/_peta.json', {})[id] || {};
  const vizIds = {};
  Object.keys(peta).forEach((k) => (peta[k] || []).forEach((v) => { vizIds[v] = 1; }));
  bagian.forEach((p) => {
    (String(p.standar || '').match(/\{\{viz:([a-z0-9-]+)\}\}/g) || []).forEach((t) => { vizIds[t.slice(6, -2)] = 1; });
    (p.visual || []).forEach((v) => { if (v && v.id) vizIds[v.id] = 1; });
  });
  const visual = {};
  Object.keys(vizIds).forEach((v) => { if (core.isId(v)) { const s = tryJson(BASE + '/content/visual/' + v + '.json', null); if (s) visual[v] = s; } });
  const glos = tryJson(BASE + '/content/glosarium-' + id + '.json', { istilah: [] });
  return {
    bab: meta,
    bagian: bagian,
    gambar: tryJson(dir + '/gambar.json', {}),
    ukuran: tryJson(BASE + '/assets/' + id + '/_meta.json', {}),
    glosarium: glos.istilah || [],
    visual: visual,
    petaVisual: peta,
  };
}

/** Indeks pencarian ringkas lintas bab, bagian, glosarium, dan lesi praktikum. Dibuat sekali lalu disimpan di memori server. */
function searchIndex() {
  const hit = $app.store().get('paSearchIndex');
  if (hit) return JSON.parse(hit);
  const cut = (t, n) => { const x = String(t || ''); return x.length > n ? x.slice(0, n - 1) + '…' : x; };
  const idx = index();
  const glosarium = [];
  idx.bab.forEach((b) => {
    const g = tryJson(BASE + '/content/glosarium-' + b.id + '.json', { istilah: [] });
    (g.istilah || []).forEach((x) => glosarium.push({ b: b.id, k: x.k, t: x.t, a: cut(x.a, 180) }));
  });
  const lesi = [];
  PRAKTIKUM.forEach((n) => {
    const p = tryJson(BASE + '/content/praktikum-' + n + '.json', null);
    if (p) (p.lesi || []).forEach((l) => lesi.push({ p: n, id: l.id, nama: l.nama, organ: l.organ || '', kelompok: l.kelompok || '', ciri: cut(l.ciriKunci, 140) }));
  });
  const out = {
    bab: idx.bab.map((b) => ({ id: b.id, no: b.no, judul: b.judul, judulId: b.judulId, bagian: b.bagian.map((x) => ({ id: x.id, judul: x.judul })) })),
    glosarium: glosarium,
    lesi: lesi,
  };
  $app.store().set('paSearchIndex', JSON.stringify(out));
  return out;
}

function soal(id) {
  const f = core.isId(id) ? soalFile(id) : null;
  const data = f ? tryJson(f, null) : null;
  if (!data) throw new NotFoundError('Soal tidak ditemukan.');
  return data;
}

function praktikum(n) {
  if (PRAKTIKUM.indexOf(n) < 0) throw new NotFoundError('Praktikum tidak ditemukan.');
  return readJson(BASE + '/content/praktikum-' + n + '.json');
}

function asset(e, path) {
  const p = core.safeAsset(path);
  if (!p) throw new NotFoundError('Gambar tidak ditemukan.');
  let bytes;
  try { bytes = $os.readFile(BASE + '/assets/' + p); } catch (_) { throw new NotFoundError('Gambar tidak ditemukan.'); }
  noStore(e, 86400);
  return e.blob(200, 'image/webp', bytes);
}

function progressRecord(app, userId) {
  try { return app.findFirstRecordByFilter(COLL, 'user = {:u}', { u: userId }); } catch (_) { return null; }
}
function getProgress(user, app) {
  const r = progressRecord(app, user.id);
  return core.cleanProgress(r ? util.recJson(r, 'data', {}) : {});
}
function putProgress(user, app, body) {
  let clean;
  try { clean = core.cleanProgress(body); } catch (err) { throw new BadRequestError(String(err.message || err)); }
  app.runInTransaction((tx) => {
    let r = progressRecord(tx, user.id);
    if (!r) { r = new Record(tx.findCollectionByNameOrId(COLL)); r.set('user', user.id); }
    r.set('data', clean);
    tx.save(r);
  });
  return clean;
}

/** Pembungkus handler: periksa akses, jalankan fn, kirim JSON (cache privat opsional). */
function handle(e, fn, maxAge) {
  const user = guard(e);
  const out = fn(user);
  noStore(e, maxAge || 0);
  return e.json(200, out);
}

module.exports = { handle, guard, noStore, index, chapter, searchIndex, soal, praktikum, asset, getProgress, putProgress };
