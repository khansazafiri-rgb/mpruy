// Catatan eksklusif kampus (Patologi Anatomi "pa" dan Patologi Klinik "pk"): baca data dari content/catatan-<mk>
// dan jaga akses (hanya FK Universitas Airlangga).
// Data TIDAK ada di folder publik web; semua lewat endpoint yang memeriksa kampus akun di setiap permintaan.
'use strict';
const root = typeof __hooks !== 'undefined' ? __hooks : __dirname + '/..';
const util = require(root + '/lib/util.js');
const core = require(root + '/lib/catatanPaCore.js');

const COLL = 'catatan_pa_progress';

/** Mata kuliah dari alamat; selain pa/pk = 404 (tidak membocorkan apa pun). */
function subj(mk) {
  const s = core.subjectOf(mk || 'pa');
  if (!s) throw new NotFoundError('Mata kuliah tidak ditemukan.');
  return s;
}
const baseOf = (mk) => root + '/../content/' + subj(mk).folder;

// Bahasa isi (?lang=en). Berkas sumber berbahasa Indonesia; terjemahan Inggris ada di berkas "overlay" X.en.json di sampingnya
// ({"v":1,"s":{"/jalur/ke/string": "teks Inggris"}}). Hanya string yang sudah ada di sumber yang ditimpa; string tanpa terjemahan
// tetap Indonesia. Handler berjalan serentak-sinkron per runtime, jadi variabel modul ini aman dipakai per permintaan.
let LANG = 'id';
function setLang(l) { LANG = l === 'en' ? 'en' : 'id'; return LANG; }
function applyOverlay(data, ov) {
  const map = ov && ov.s;
  if (!map || typeof map !== 'object') return data;
  Object.keys(map).forEach((ptr) => {
    const parts = ptr.split('/').slice(1);
    let cur = data;
    for (let i = 0; i < parts.length - 1 && cur != null; i++) cur = typeof cur === 'object' ? cur[parts[i]] : undefined;
    const last = parts[parts.length - 1];
    if (cur != null && typeof cur === 'object' && typeof cur[last] === 'string' && typeof map[ptr] === 'string') cur[last] = map[ptr];
  });
  return data;
}
function readJson(path) {
  const data = JSON.parse(toString($os.readFile(path)));
  if (LANG !== 'en') return data;
  let ov = null;
  try { ov = JSON.parse(toString($os.readFile(path.replace(/\.json$/, '.en.json')))); } catch (_) { return data; }
  return applyOverlay(data, ov);
}
const tryJson = (path, fallback) => { try { return readJson(path); } catch (_) { return fallback; } };

/** Akun ini berhak (kampus resmi FK UNAIR atau admin)? Dipakai guard() dan token media video. */
function checkCampus(app, user) {
  let campus = null;
  const id = user.getString('campus');
  if (id) {
    try {
      const c = app.findRecordById('campuses', id);
      campus = { name: c.getString('name'), unverified: c.getBool('unverified') };
    } catch (_) { campus = null; }
  }
  if (!core.canAccess(util.roleOf(user), campus, util.env('MEDCOEL_PA_CAMPUSES'))) {
    throw new ForbiddenError('Catatan eksklusif ini hanya untuk mahasiswa FK Universitas Airlangga.');
  }
  return user;
}

/** Pengguna yang berhak, atau 401/403. */
function guard(e) {
  return checkCampus(e.app, util.requireUser(e));
}

function noStore(e, maxAge) {
  const h = e.response.header();
  h.set('Cache-Control', maxAge ? 'private, max-age=' + maxAge : 'private, no-store');
  h.set('Vary', 'Authorization');
  h.set('X-Content-Type-Options', 'nosniff');
}

function babDirs(mk) {
  return $os.readDir(baseOf(mk) + '/content')
    .map((x) => x.name())
    .filter((n) => /^bab-\d{2}-[a-z0-9-]+$/.test(n))
    .sort();
}
const dirOf = (mk, id) => babDirs(mk).find((d) => d.replace(/^bab-\d{2}-/, '') === id) || null;

// Nomor berkas soal tidak selalu sama dengan nomor folder bab (mis. Neoplasia), jadi dicari menurut id.
function soalFile(mk, id) {
  const hit = $os.readDir(baseOf(mk) + '/content/soal').map((x) => x.name()).find((n) => n === n.slice(0, 2) + '-' + id + '.json' && /^\d\d-/.test(n));
  return hit ? baseOf(mk) + '/content/soal/' + hit : null;
}

/** Daftar bab + kelompok soal (24 bab + Farmakologi) dan praktikum. Ringan, dipakai hub dan daftar bab. */
// Laporan praktikum (tambahan, mis. untuk PA). Ringan di memori: dibaca per permintaan.
const laporanPath = (mk) => (subj(mk).laporan ? root + '/../content/' + subj(mk).laporan : null);
function laporan(mk) {
  const d = laporanPath(mk);
  return d ? tryJson(d + '/laporan.json', null) : null;
}

function index(mk) {
  const S = subj(mk); const BASE = baseOf(mk);
  const bab = babDirs(mk).map((d) => {
    const b = readJson(BASE + '/content/' + d + '/bab.json');
    const sf = soalFile(mk, b.id);
    const soal = sf ? tryJson(sf, null) : null;
    const jml = {};
    (soal ? soal.soal : []).forEach((q) => { jml[q.subtopik] = (jml[q.subtopik] || 0) + 1; });
    // Mata kuliah dengan penekanan relatif (FK): frekuensi = jumlah kemunculan soal (field freq) per bagian, dibanding rata-rata bab.
    const rel = S.emphasis === 'relatif';
    const frek = {};
    (soal ? soal.soal : []).forEach((q) => { frek[q.subtopik] = (frek[q.subtopik] || 0) + (Number(q.freq) > 0 ? Number(q.freq) : 1); });
    const urut = b.urutan || [];
    const avg = rel ? (urut.reduce((t, pid) => t + (frek[pid] || 0), 0) / Math.max(urut.length, 1)) || 1 : 0;
    const bagian = urut.map((pid) => {
      const p = tryJson(BASE + '/content/' + d + '/' + pid + '.json', null);
      const n = p ? (p.soal || []).length : 0;
      return { id: pid, judul: p ? p.judul : pid, soal: n, kartu: p ? (p.flashcard || []).length : 0, frekuensi: frek[pid] || 0, penekanan: rel ? core.emphasis(frek[pid] || 0, mk, avg) : core.emphasis(n, mk) };
    });
    return { ujian: soal && soal.ujian ? soal.ujian : null, id: b.id, no: b.no, judul: b.judul, judulId: b.judulId || '', pembuka: b.pembuka || null, bagian: bagian, jumlahSoal: soal ? soal.jumlah : 0, soalIds: soal ? soal.soal.map((q) => q.id) : [], jumlahKartu: bagian.reduce((s, x) => s + x.kartu, 0) };
  });
  bab.sort((a, b) => a.no - b.no);
  const far = S.farmakologi ? tryJson(BASE + '/content/soal/25-farmakologi.json', null) : null;
  const prak = S.praktikum.map((n) => {
    const p = tryJson(BASE + '/content/praktikum-' + n + '.json', null);
    return p ? { id: n, judul: p.judul, jumlahLesi: (p.lesi || []).length } : null;
  }).filter(Boolean);
  const out = { mk: S.id, nama: S.nama, bab: bab, farmakologi: far ? { id: 'farmakologi', judul: 'Farmakologi', jumlahSoal: far.jumlah, soalIds: far.soal.map((q) => q.id) } : null, praktikum: prak };
  if (S.praktikumVideo) out.praktikumVideo = pvList(mk).map((m) => ({ id: m.id, no: m.no, judul: m.judul }));
  return out;
}

/** Satu bab utuh: metadata, semua bagian, gambar (+ukuran), glosarium, dan spesifikasi visual. Dimuat lazy per bab. */
function chapter(mk, id) {
  const BASE = baseOf(mk);
  const d = core.isId(id) ? dirOf(mk, id) : null;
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
function searchIndex(mk) {
  const S = subj(mk); const BASE = baseOf(mk);
  const cache = 'paSearchIndex:' + S.id + ':' + LANG;
  const hit = $app.store().get(cache);
  if (hit) return JSON.parse(hit);
  const cut = (t, n) => { const x = String(t || ''); return x.length > n ? x.slice(0, n - 1) + '…' : x; };
  const idx = index(mk);
  const glosarium = [];
  idx.bab.forEach((b) => {
    const g = tryJson(BASE + '/content/glosarium-' + b.id + '.json', { istilah: [] });
    (g.istilah || []).forEach((x) => glosarium.push({ b: b.id, k: x.k, t: x.t, a: cut(x.a, 180) }));
  });
  const lesi = [];
  S.praktikum.forEach((n) => {
    const p = tryJson(BASE + '/content/praktikum-' + n + '.json', null);
    if (p) (p.lesi || []).forEach((l) => lesi.push({ p: n, id: l.id, nama: l.nama, organ: l.organ || '', kelompok: l.kelompok || '', ciri: cut(l.ciriKunci, 140) }));
  });
  const out = {
    bab: idx.bab.map((b) => ({ id: b.id, no: b.no, judul: b.judul, judulId: b.judulId, bagian: b.bagian.map((x) => ({ id: x.id, judul: x.judul })) })),
    glosarium: glosarium,
    lesi: lesi,
  };
  $app.store().set(cache, JSON.stringify(out));
  return out;
}

function soal(mk, id) {
  const f = core.isId(id) ? soalFile(mk, id) : null;
  const data = f ? tryJson(f, null) : null;
  if (!data) throw new NotFoundError('Soal tidak ditemukan.');
  return data;
}

// Private source snapshots: never put question banks in the web public directory.
function skimming(mk, paket) {
  subj(mk);
  if (!((mk === 'pa' || mk === 'pk') && paket === 'semua') && !(mk === 'pa' && paket === 'praktikum') && !(mk === 'fk' && (paket === 'utb' || paket === 'uab'))) {
    throw new NotFoundError('Paket skimming tidak ditemukan.');
  }
  const data = tryJson(baseOf(mk) + '/skimming/' + paket + '.json', null);
  if (!data || !Array.isArray(data.questions)) throw new NotFoundError('Paket skimming belum tersedia.');
  return data;
}

function praktikum(mk, n) {
  if (subj(mk).praktikum.indexOf(n) < 0) throw new NotFoundError('Praktikum tidak ditemukan.');
  const mod = readJson(baseOf(mk) + '/content/praktikum-' + n + '.json');
  const lap = laporan(mk);
  if (lap && lap.lesi) {
    // tiap lesi mendapat blok "laporan" (penjelasan + foto dari laporan praktikum) bila ada
    (mod.lesi || []).forEach((l) => { if (lap.lesi[l.id]) l.laporan = lap.lesi[l.id]; });
    mod.laporanSumber = lap.sumber; mod.laporanCatatan = lap.catatan;
  }
  return mod;
}


// ---------------------------------------------------------------------------
// Praktikum berbasis video (mis. Patologi Klinik): content/<folder>/modul/<id>/{modul.json, video.mp4, poster.webp, subtitle.vtt, gambar/*.webp}.
// Format dan validator: lib/praktikumVideoCore.js. Folder yang diawali "_" (mis. _template) tidak dilayani.
// <video>/<track> tidak bisa mengirim header Authorization, jadi berkas media dilayani lewat alamat bertoken: token JWT berumur
// 6 jam yang ditandatangani dengan tokenKey akun (berubah bila kata sandi diganti), hanya untuk satu modul, dan akses kampus
// diperiksa ulang di setiap permintaan. Streaming memakai FileFS (Range/seek didukung, berkas tidak dimuat utuh ke memori).
// ---------------------------------------------------------------------------
const pvCore = () => require(root + '/lib/praktikumVideoCore.js');
const MEDIA_TTL = 6 * 3600;

function pvBase(mk) {
  const f = subj(mk).praktikumVideo;
  if (!f) throw new NotFoundError('Praktikum tidak ditemukan.');
  return root + '/../content/' + f + '/modul';
}
function pvIds(mk) {
  let names = [];
  try { names = $os.readDir(pvBase(mk)).map((x) => x.name()); } catch (err) { if (err instanceof NotFoundError) throw err; return []; }
  return names.filter((n) => pvCore().isId(n)).sort();
}
function pvExists(dir, name) { try { return $os.stat(dir + '/' + name) != null; } catch (_) { return false; } }
function pvRead(mk, id) {
  if (!pvCore().isId(id)) throw new NotFoundError('Modul praktikum tidak ditemukan.');
  const dir = pvBase(mk) + '/' + id;
  try { return readJson(dir + '/modul.json'); } catch (_) { throw new NotFoundError('Modul praktikum tidak ditemukan.'); }
}
// Modul yang tidak lolos validator (format rusak, video hilang) disembunyikan dari mahasiswa supaya halaman tidak kosong/error;
// penulis modul melihat penyebabnya lewat `node scripts/praktikum-video.mjs validate` dan `npm test`.
function pvNames(dir) { try { return $os.readDir(dir).map((x) => x.name()); } catch (_) { return []; } }
function pvUsable(mk, id, mod) {
  const dir = pvBase(mk) + '/' + id;
  return !!mod && pvCore().validateModul(mod, id, { files: new Set(pvNames(dir)), images: new Set(pvNames(dir + '/gambar')) }).length === 0;
}
function pvList(mk) {
  const out = [];
  pvIds(mk).forEach((id) => {
    let m = null;
    try { m = readJson(pvBase(mk) + '/' + id + '/modul.json'); } catch (_) { m = null; }
    if (pvUsable(mk, id, m)) out.push(pvCore().summarize(m, pvExists(pvBase(mk) + '/' + id, 'poster.webp')));
  });
  out.sort((a, b) => a.no - b.no);
  return out;
}

const pvKey = (user) => user.tokenKey() + ':praktikum-video';
function pvToken(user, mk, id) { return $security.createJWT({ uid: user.id, mk: mk, mod: id }, pvKey(user), MEDIA_TTL); }

/** Daftar modul untuk halaman Praktikum. */
function praktikumVideoList(mk) {
  return { mk: subj(mk).id, modul: pvList(mk) };
}

/** Satu modul utuh + alamat media bertoken (relatif terhadap /api/medcoel/catatan/{mk}/). */
function praktikumVideo(user, mk, id) {
  const mod = pvRead(mk, id);
  const dir = pvBase(mk) + '/' + id;
  if (!pvUsable(mk, id, mod)) throw new NotFoundError('Modul praktikum tidak ditemukan.');
  const t = '?t=' + pvToken(user, subj(mk).id, id);
  const media = { video: 'media/' + id + '/video.mp4' + t };
  if (mod.video && mod.video.poster && pvExists(dir, 'poster.webp')) media.poster = 'media/' + id + '/poster.webp' + t;
  if (mod.video && mod.video.subtitle && pvExists(dir, 'subtitle.vtt')) media.subtitle = 'media/' + id + '/subtitle.vtt' + t;
  // pratinjau garis waktu: hanya bila sprite dan WebVTT-nya lengkap; bila tidak, pemutar menampilkan cap waktu saja
  if (pvExists(dir, 'thumbs.jpg') && pvExists(dir, 'thumbs.vtt')) { media.thumbs = 'media/' + id + '/thumbs.jpg' + t; media.thumbsVtt = 'media/' + id + '/thumbs.vtt' + t; }
  mod.media = media;
  return mod;
}

/** Berkas media (video/poster/subtitle/thumbs) dengan token; Range dilayani PocketBase. */
function pvMedia(e, mk, id, file) {
  const c = pvCore();
  const S = subj(mk);
  if (!S.praktikumVideo || !c.isId(id) || !c.isMediaFile(file)) throw new NotFoundError('Berkas tidak ditemukan.');
  const token = String(util.query(e, 't') || '');
  if (!token) throw new UnauthorizedError('Silakan masuk dulu.');
  let claims; let user;
  try {
    claims = $security.parseUnverifiedJWT(token);
    user = e.app.findRecordById('users', String(claims.uid));
    $security.parseJWT(token, pvKey(user));
  } catch (_) { throw new UnauthorizedError('Tautan video sudah kedaluwarsa. Muat ulang halaman.'); }
  if (claims.mk !== S.id || claims.mod !== id) throw new ForbiddenError('Tautan video ini bukan untuk modul tersebut.');
  if (user.getBool('disabled') || user.getString('deletedAt')) throw new ForbiddenError('Akun ini sedang nonaktif.');
  checkCampus(e.app, user);
  const dir = pvBase(mk) + '/' + id;
  if (!pvExists(dir, file)) throw new NotFoundError('Berkas tidak ditemukan.');
  const h = e.response.header();
  h.set('Cache-Control', 'private, max-age=3600');
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('Content-Type', c.mediaType(file));
  return e.fileFS($os.dirFS(dir), file);
}

function asset(e, mk, path) {
  const p = core.safeAsset(path, mk);
  if (!p) throw new NotFoundError('Gambar tidak ditemukan.');
  let bytes;
  const lp = laporanPath(mk);
  const pvImg = pvCore().safeModulImage(p);
  const dir = pvImg ? pvBase(mk) + '/' + pvImg.modul + '/gambar/' + pvImg.file
    : lp && /^laporan-praktikum\//.test(p) ? lp + '/assets/' + p.slice('laporan-praktikum/'.length) : baseOf(mk) + '/assets/' + p;
  try { bytes = $os.readFile(dir); } catch (_) { throw new NotFoundError('Gambar tidak ditemukan.'); }
  noStore(e, 86400);
  return e.blob(200, /\.png$/.test(p) ? 'image/png' : 'image/webp', bytes);
}

function progressRecord(app, userId) {
  try { return app.findFirstRecordByFilter(COLL, 'user = {:u}', { u: userId }); } catch (_) { return null; }
}
function getProgress(user, app, mk) {
  subj(mk);
  const r = progressRecord(app, user.id);
  return core.readProgress(r ? util.recJson(r, 'data', {}) : {}, mk || 'pa');
}
function putProgress(user, app, body, mk) {
  subj(mk);
  const m = mk || 'pa';
  let out;
  app.runInTransaction((tx) => {
    let r = progressRecord(tx, user.id);
    if (!r) { r = new Record(tx.findCollectionByNameOrId(COLL)); r.set('user', user.id); }
    try { out = core.mergeProgress(util.recJson(r, 'data', {}), m, body); } catch (err) { throw new BadRequestError(String(err.message || err)); }
    r.set('data', out);
    tx.save(r);
  });
  return core.readProgress(out, m);
}

/** Pembungkus handler: periksa akses, jalankan fn, kirim JSON (cache privat opsional). */
function handle(e, fn, maxAge) {
  const user = guard(e);
  const lang = setLang(util.query(e, 'lang'));
  const out = fn(user);
  noStore(e, maxAge || 0);
  if (lang === 'en') e.response.header().set('Content-Language', 'en');
  return e.json(200, out);
}

module.exports = { applyOverlay, handle, guard, checkCampus, noStore, praktikumVideoList, praktikumVideo, pvMedia, index, chapter, searchIndex, soal, skimming, praktikum, asset, getProgress, putProgress };

