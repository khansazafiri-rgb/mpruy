// Logika murni untuk "Catatan Patologi Anatomi" (akses eksklusif FK Universitas Airlangga).
// Tanpa akses berkas/PocketBase supaya bisa dites di Node dan dipakai di hook.
'use strict';

// Kampus yang berhak. Bisa diganti lewat MEDCOEL_PA_CAMPUSES (dipisah koma) tanpa mengubah kode.
const DEFAULT_CAMPUSES = ['FK Universitas Airlangga'];

const pv = typeof __hooks !== 'undefined' ? require(__hooks + '/lib/praktikumVideoCore.js') : require('./praktikumVideoCore.js');

const norm = (s) => String(s == null ? '' : s).normalize('NFKC').toLowerCase().replace(/\s+/g, ' ').trim();

function allowedCampuses(raw) {
  const list = String(raw || '').split(',').map(norm).filter(Boolean);
  return list.length ? list : DEFAULT_CAMPUSES.map(norm);
}

/**
 * Hak akses: admin selalu boleh; selain itu akun harus terhubung ke record kampus RESMI
 * (bukan "tulis sendiri" dan bukan yang belum diperiksa admin) yang namanya ada di daftar.
 * campus = { name, unverified } atau null.
 */
function canAccess(role, campus, allowedRaw) {
  if (role === 'admin') return true;
  if (!campus || campus.unverified) return false;
  return allowedCampuses(allowedRaw).indexOf(norm(campus.name)) >= 0;
}

// `laporan` = folder tambahan (laporan praktikum mahasiswa: foto dan penjelasan per lesi); fotonya dilayani
// lewat jalur aset  laporan-praktikum/<berkas>.webp  dengan pemeriksaan akses yang sama.
// Mata kuliah di dalam akses eksklusif. Data tiap mata kuliah ada di content/<folder>; hak aksesnya sama.
// emphasis = [ambang "sering", ambang "penting"] (jumlah soal per bagian). PK punya rata-rata soal per bab lebih sedikit.
const SUBJECTS = {
  pa: { id: 'pa', folder: 'catatan-pa', nama: 'Patologi Anatomi', emphasis: [4, 2], praktikum: ['p2', 'p3', 'p4', 'p5', 'p6'], farmakologi: true, laporan: 'catatan-pa-laporan' },
  // praktikumVideo = folder paket Praktikum berbasis video (video + materi + post-test + flashcard), lihat praktikumVideoCore.js.
  pk: { id: 'pk', folder: 'catatan-pk', nama: 'Patologi Klinik', emphasis: [3, 2], praktikum: [], farmakologi: false, praktikumVideo: 'catatan-pk-praktikum' },
  // Farmakologi: penekanan RELATIF terhadap rata-rata frekuensi soal per bagian dalam bab itu (bab 144 soal dan bab 3 soal sama-sama punya 🔴🟡🟢);
  // soal bergambar berformat PNG (assets/soal), bab dibedakan ujian UTB/UAB.
  fk: { id: 'fk', folder: 'catatan-fk', nama: 'Farmakologi', emphasis: 'relatif', praktikum: [], farmakologi: false, png: true },
};
const subjectOf = (mk) => (Object.prototype.hasOwnProperty.call(SUBJECTS, mk) ? SUBJECTS[mk] : null);

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const isId = (s) => typeof s === 'string' && s.length <= 64 && ID.test(s);

const ASSET = /^(?:[a-z0-9]+(?:-[a-z0-9]+)*\/(?:p[2-6]\/)?[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.webp)$/;
const ASSET_PNG = /^soal\/[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.png$/; // hanya gambar soal, hanya untuk mata kuliah yang membolehkan (fk)
/**
 * Jalur gambar yang boleh dilayani: <folder>/<berkas>.webp, dan untuk mata kuliah yang punya praktikum juga
 * praktikum/pN/<berkas>.webp. Tanpa "..", tanpa titik di depan. Mata kuliah tanpa praktikum (PK) tidak boleh sub-folder.
 */
function safeAsset(path, mk) {
  const s = subjectOf(mk || 'pa');
  if (!s) return null;
  const p = String(path || '');
  if (p.length > 160 || p.indexOf('..') >= 0 || p.indexOf('//') >= 0 || p.charAt(0) === '/') return null;
  if (s.png && ASSET_PNG.test(p)) return p;
  if (s.praktikumVideo && p.indexOf('praktikum-video/') === 0) return pv.safeModulImage(p) ? p : null; // gambar materi modul video
  if (!ASSET.test(p)) return null;
  const parts = p.split('/');
  const sub = /^p[2-6]$/.test(parts[1] || '') && parts.length === 3;
  if (sub && (!s.praktikum.length || parts[0] !== 'praktikum')) return null;
  if (!sub && parts.length !== 2) return null;
  return p;
}

/** 🔴 sering / 🟡 penting / 🟢 dasar dari jumlah soal per bagian; ambangnya per mata kuliah (PA ≥4/2–3, PK ≥3/2, FK relatif ke rata-rata bab: argumen avg). */
function emphasis(n, mk, avg) {
  const k = Number(n) || 0;
  const t = (subjectOf(mk || 'pa') || SUBJECTS.pa).emphasis;
  if (t === 'relatif') { const a = Number(avg) > 0 ? Number(avg) : 1; return k >= 3 && k >= 1.5 * a ? 'sering' : k >= 2 && k >= 0.75 * a ? 'penting' : 'dasar'; }
  return k >= t[0] ? 'sering' : k >= t[1] ? 'penting' : 'dasar';
}

const MAX_PROGRESS_BYTES = 120000;
const DEPTHS = ['dari-nol', 'standar', 'ringkas'];
const flagMap = (v, keyRe, max) => {
  const out = {};
  if (!v || typeof v !== 'object' || Array.isArray(v)) return out;
  Object.keys(v).slice(0, max).forEach((k) => { if (keyRe.test(k) && v[k]) out[k] = 1; });
  return out;
};

/** Membersihkan progres kiriman klien: hanya kunci yang dikenal, bentuk dan ukuran dibatasi. */
function cleanProgress(raw) {
  const r = raw && typeof raw === 'object' ? raw : {};
  const out = {
    kedalaman: DEPTHS.indexOf(r.kedalaman) >= 0 ? r.kedalaman : 'standar',
    paham: flagMap(r.paham, /^[a-z0-9-]{1,64}#[a-z0-9-]{1,64}$/, 600),
    kartu: flagMap(r.kartu, /^[a-z0-9-]{1,64}#[a-z0-9-]{1,64}#\d{1,3}$/, 3000),
    salah: flagMap(r.salah, /^[a-z0-9-]{1,64}$/, 1000),
    jawab: {},
  };
  if (r.jawab && typeof r.jawab === 'object' && !Array.isArray(r.jawab)) {
    Object.keys(r.jawab).slice(0, 1000).forEach((k) => {
      if (/^[a-z0-9-]{1,64}$/.test(k) && /^[A-E]$/.test(String(r.jawab[k]))) out.jawab[k] = String(r.jawab[k]);
    });
  }
  if (JSON.stringify(out).length > MAX_PROGRESS_BYTES) throw new Error('Progres terlalu besar.');
  return out;
}

const DB_PROGRESS_MAX = 480000; // batas kolom JSON di migrasi 1800003500 = 500000

/**
 * Progres satu akun disimpan dalam satu baris: bagian Patologi Anatomi tetap datar (seperti sebelum ada PK),
 * bagian Patologi Klinik di kunci "pk". Membaca satu mata kuliah selalu lewat cleanProgress.
 */
function readProgress(stored, mk) {
  const s = stored && typeof stored === 'object' ? stored : {};
  return cleanProgress(mk && mk !== 'pa' ? s[mk] : s);
}

/** Gabungkan progres baru satu mata kuliah ke data tersimpan tanpa menyentuh mata kuliah lain (PA datar; lainnya di kunci mk). */
function mergeProgress(stored, mk, incoming) {
  const s = stored && typeof stored === 'object' ? stored : {};
  const clean = cleanProgress(incoming);
  const keep = (k) => (s[k] ? cleanProgress(s[k]) : null);
  const others = Object.keys(SUBJECTS).filter((k) => k !== 'pa' && k !== mk);
  const out = mk === 'pa' ? clean : Object.assign({}, cleanProgress(s), { [mk]: clean });
  others.forEach((k) => { const v = keep(k); if (v) out[k] = v; });
  if (JSON.stringify(out).length > DB_PROGRESS_MAX) throw new Error('Progres terlalu besar.');
  return out;
}

module.exports = { SUBJECTS, subjectOf, readProgress, mergeProgress, DEFAULT_CAMPUSES, norm, allowedCampuses, canAccess, isId, safeAsset, emphasis, cleanProgress, MAX_PROGRESS_BYTES };
