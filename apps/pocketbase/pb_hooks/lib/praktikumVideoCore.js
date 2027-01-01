// Praktikum berbasis video (Patologi Klinik): format modul + validator. Logika murni (tanpa akses berkas/PocketBase)
// supaya dipakai tes Node dan "kontrak" untuk siapa pun yang menambah modul (lihat content/catatan-pk-praktikum/README_FORMAT.md).
'use strict';

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const SOAL_ID = /^[a-z0-9-]{1,64}$/;           // sama dengan kunci progres "jawab" (catatanPaCore.cleanProgress)
const GAMBAR = /^[A-Za-z0-9][A-Za-z0-9._-]{0,80}\.webp$/;
const KOTAK_JENIS = ['intuisi', 'mikroskop', 'klinis', 'ujian'];
const BLOK_TIPE = ['teks', 'gambar', 'tabel', 'kotak', 'visual'];
const VISUAL_JENIS = ['racik', 'urutkan', 'pasangan', 'pohon', 'banding', 'alur', 'kalkulator', 'spot'];
const BENTUK = ['tabung', 'pipet', 'gelas', 'slide'];
const HEX = /^#[0-9a-fA-F]{6}$/;
const MAX_VISUAL_JSON = 16000;

// Nama berkas media tetap supaya tidak ada nama liar yang bisa diminta lewat alamat.
// thumbs.jpg + thumbs.vtt = pratinjau garis waktu (sprite + WebVTT dengan #xywh), dibuat oleh `praktikum-video.mjs thumbs`. Opsional.
const MEDIA_FILES = { 'video.mp4': 'video/mp4', 'poster.webp': 'image/webp', 'subtitle.vtt': 'text/vtt; charset=utf-8', 'thumbs.jpg': 'image/jpeg', 'thumbs.vtt': 'text/vtt; charset=utf-8' };
const MAX_VIDEO_BYTES = 120 * 1024 * 1024;     // batas keras; anjuran ≤ 30 MB per video (H.264 720p, faststart)
const MAX_SOAL = 40;
const MAX_KARTU = 80;

const isId = (s) => typeof s === 'string' && s.length <= 64 && ID.test(s);
const str = (v, max) => typeof v === 'string' && v.trim().length > 0 && v.length <= max;
const int = (v) => Number.isInteger(v) && v >= 0;
const isMediaFile = (name) => Object.prototype.hasOwnProperty.call(MEDIA_FILES, name);
const mediaType = (name) => (isMediaFile(name) ? MEDIA_FILES[name] : null);

/** Jalur gambar materi modul yang boleh dilayani: praktikum-video/<modul>/<berkas>.webp */
function safeModulImage(path) {
  const p = String(path || '');
  const m = /^praktikum-video\/([a-z0-9-]+)\/([^/]+)$/.exec(p);
  return m && isId(m[1]) && GAMBAR.test(m[2]) && p.length <= 160 ? { modul: m[1], file: m[2] } : null;
}


/** Memeriksa satu blok visual interaktif (spec). Pesan galat berbahasa Indonesia ditambahkan lewat bad(). */
function validateVisual(spec, at, bad, images) {
  if (!spec || typeof spec !== 'object' || Array.isArray(spec)) return bad(`${at}.spec harus objek`);
  if (VISUAL_JENIS.indexOf(spec.jenis) < 0) return bad(`${at}.spec.jenis harus salah satu: ${VISUAL_JENIS.join(', ')}`);
  if (!str(spec.judul, 140)) bad(`${at}.spec.judul wajib`);
  if (JSON.stringify(spec).length > MAX_VISUAL_JSON) bad(`${at}.spec terlalu besar (maks ${MAX_VISUAL_JSON} karakter)`);
  const arr = (v, min, max) => Array.isArray(v) && v.length >= min && v.length <= max;
  const j = spec.jenis;
  if (j === 'racik') {
    if (!arr(spec.wadah, 1, 6)) return bad(`${at}.spec.wadah harus 1-6 wadah`);
    if (!arr(spec.bahan, 1, 12)) return bad(`${at}.spec.bahan harus 1-12 bahan`);
    if (!arr(spec.langkah, 2, 24)) return bad(`${at}.spec.langkah harus 2-24 langkah`);
    const wid = new Set(); const bid = new Set();
    spec.wadah.forEach((w, i) => {
      if (!w || !isId(w.id) || wid.has(w.id)) bad(`${at}.spec.wadah[${i}].id harus kebab-case dan unik`); else wid.add(w.id);
      if (!str(w && w.label, 60)) bad(`${at}.spec.wadah[${i}].label wajib`);
      if (w && w.bentuk != null && BENTUK.indexOf(w.bentuk) < 0) bad(`${at}.spec.wadah[${i}].bentuk harus salah satu: ${BENTUK.join(', ')}`);
      if (w && w.tanda != null && !str(w.tanda, 80)) bad(`${at}.spec.wadah[${i}].tanda harus teks`);
    });
    spec.bahan.forEach((b, i) => {
      if (!b || !isId(b.id) || bid.has(b.id)) bad(`${at}.spec.bahan[${i}].id harus kebab-case dan unik`); else bid.add(b.id);
      if (!str(b && b.label, 80)) bad(`${at}.spec.bahan[${i}].label wajib`);
      if (!b || !HEX.test(String(b.warna || ''))) bad(`${at}.spec.bahan[${i}].warna harus hex #rrggbb`);
    });
    spec.langkah.forEach((l, i) => {
      const lt = `${at}.spec.langkah[${i}]`;
      if (!l || typeof l !== 'object') return bad(`${lt} harus objek`);
      if (!wid.has(l.wadah)) bad(`${lt}.wadah "${l.wadah}" tidak ada di daftar wadah`);
      if (!bid.has(l.bahan)) bad(`${lt}.bahan "${l.bahan}" tidak ada di daftar bahan`);
      if (!str(l.t, 300)) bad(`${lt}.t wajib (maks 300 karakter)`);
      if (!str(l.kenapa, 400)) bad(`${lt}.kenapa wajib (maks 400 karakter)`);
      if (l.jumlah != null && !str(l.jumlah, 60)) bad(`${lt}.jumlah harus teks (maks 60)`);
      if (l.jeda != null && !str(l.jeda, 200)) bad(`${lt}.jeda harus teks (maks 200)`);
      if (l.grup != null && !int(l.grup)) bad(`${lt}.grup harus bilangan bulat ≥ 0`);
    });
    // kelompok `grup` harus berurutan (tidak terpotong kelompok lain), supaya urutan antar kelompok tidak ambigu
    const seen = []; let prev = null;
    spec.langkah.forEach((l, i) => {
      const k = l && l.grup != null ? 'g' + l.grup : '#' + i;
      if (k !== prev) { if (seen.indexOf(k) >= 0) bad(`${at}.spec.langkah[${i}].grup ${l.grup} terpotong kelompok lain; satu grup harus berurutan`); seen.push(k); prev = k; }
    });
    // setiap bahan yang dipakai di wadah-nya hanya boleh satu kali per wadah (menghindari langkah ganda yang tak terbedakan)
    const pair = new Set();
    spec.langkah.forEach((l, i) => { const k = l && l.wadah + '|' + l.bahan; if (pair.has(k)) bad(`${at}.spec.langkah[${i}] menuang bahan yang sama ke wadah yang sama dua kali`); pair.add(k); });
  } else if (j === 'urutkan') {
    if (!arr(spec.langkah, 3, 14)) return bad(`${at}.spec.langkah harus 3-14 langkah`);
    spec.langkah.forEach((l, i) => {
      if (!l || !str(l.t, 300)) bad(`${at}.spec.langkah[${i}].t wajib (maks 300 karakter)`);
      if (l && l.kenapa != null && !str(l.kenapa, 400)) bad(`${at}.spec.langkah[${i}].kenapa harus teks (maks 400)`);
    });
  } else if (j === 'pasangan') {
    if (!arr(spec.pasangan, 2, 8)) return bad(`${at}.spec.pasangan harus 2-8 pasang`);
    spec.pasangan.forEach((p, i) => { if (!p || !str(p.a, 200) || !str(p.b, 200)) bad(`${at}.spec.pasangan[${i}] butuh a dan b (teks)`); });
  } else if (j === 'pohon') {
    const sm = spec.simpul;
    if (!sm || typeof sm !== 'object' || !str(spec.mulai, 40) || !sm[spec.mulai]) return bad(`${at}.spec.mulai harus menunjuk simpul yang ada`);
    Object.keys(sm).forEach((id) => {
      const n = sm[id];
      if (!n || typeof n !== 'object') return bad(`${at}.spec.simpul.${id} harus objek`);
      if (n.hasil != null) { if (!str(n.hasil, 200)) bad(`${at}.spec.simpul.${id}.hasil harus teks`); return; }
      if (!str(n.tanya, 300)) bad(`${at}.spec.simpul.${id}.tanya wajib`);
      if (!arr(n.opsi, 2, 6)) return bad(`${at}.spec.simpul.${id}.opsi harus 2-6 pilihan`);
      n.opsi.forEach((o, i) => { if (!o || !str(o.t, 200) || !sm[o.ke]) bad(`${at}.spec.simpul.${id}.opsi[${i}] butuh t dan ke (simpul yang ada)`); });
    });
  } else if (j === 'banding') {
    if (!arr(spec.panel, 2, 4)) return bad(`${at}.spec.panel harus 2-4 panel`);
    spec.panel.forEach((p, i) => { if (!p || !str(p.judul, 80) || !arr(p.nilai, 1, 14) || !p.nilai.every((x) => typeof x === 'string')) bad(`${at}.spec.panel[${i}] butuh judul dan nilai (daftar teks)`); });
    if (spec.baris != null && !(Array.isArray(spec.baris) && spec.baris.every((x) => typeof x === 'string'))) bad(`${at}.spec.baris harus daftar teks`);
  } else if (j === 'alur') {
    if (!arr(spec.langkah, 2, 16)) return bad(`${at}.spec.langkah harus 2-16 langkah`);
    spec.langkah.forEach((l, i) => { if (!l || !str(l.t, 200)) bad(`${at}.spec.langkah[${i}].t wajib`); });
  } else if (j === 'kalkulator') {
    if (!arr(spec.input, 1, 6) || !spec.input.every((f) => f && /^[a-z][a-z0-9]{0,11}$/.test(String(f.k)) && str(f.l, 80) && typeof f.v === 'number')) return bad(`${at}.spec.input harus 1-6 isian {k, l, v(angka)}`);
    if (!spec.hasil || !str(spec.hasil.l, 80) || !str(spec.hasil.f, 200)) bad(`${at}.spec.hasil butuh l dan f (rumus)`);
    if (spec.langkah != null && !(arr(spec.langkah, 1, 8) && spec.langkah.every((l) => l && str(l.l, 120) && str(l.f, 200)))) bad(`${at}.spec.langkah harus daftar {l, f}`);
  } else if (j === 'spot') {
    if (!arr(spec.pilihan, 2, 10) || !spec.pilihan.every((p) => p && isId(p.id) && str(p.nama, 120))) return bad(`${at}.spec.pilihan harus 2-10 pilihan {id, nama}`);
    if (!arr(spec.kasus, 1, 20)) return bad(`${at}.spec.kasus harus 1-20 foto`);
    const ids = new Set(spec.pilihan.map((p) => p.id));
    spec.kasus.forEach((k, i) => {
      const kt = `${at}.spec.kasus[${i}]`;
      if (!k || !GAMBAR.test(String(k.file || ''))) bad(`${kt}.file harus nama berkas .webp di gambar/`);
      else if (images && !images.has(k.file)) bad(`${kt}.file "${k.file}" tidak ada di gambar/`);
      if (!k || !ids.has(k.jawab)) bad(`${kt}.jawab harus id pilihan`);
      if (!k || !arr(k.petunjuk, 1, 5) || !k.petunjuk.every((x) => str(x, 300))) bad(`${kt}.petunjuk harus 1-5 teks`);
      if (!k || !str(k.penjelasan, 500)) bad(`${kt}.penjelasan wajib`);
    });
  }
}

/**
 * Memeriksa satu modul. mod = isi modul.json; folder = nama folder modul;
 * ctx = { files: Set nama berkas di folder modul, images: Set nama berkas di gambar/, babIds: Set id bab PK (opsional), otherSoalIds: Set (opsional) }.
 * Mengembalikan daftar pesan galat berbahasa Indonesia (kosong = lolos).
 */
function validateModul(mod, folder, ctx) {
  const errs = [];
  const bad = (m) => errs.push(m);
  const files = (ctx && ctx.files) || new Set();
  const images = (ctx && ctx.images) || new Set();
  if (!mod || typeof mod !== 'object' || Array.isArray(mod)) return ['modul.json harus berupa objek'];
  if (/\bTODO\b/.test(JSON.stringify(mod))) bad('masih ada penanda "TODO" di modul.json: isi atau hapus sebelum dipublikasikan');

  if (!isId(mod.id)) bad('id harus kebab-case huruf kecil (a-z, 0-9, tanda hubung)');
  if (mod.id !== folder) bad(`id "${mod.id}" harus sama dengan nama folder "${folder}"`);
  if (!Number.isInteger(mod.no) || mod.no < 1) bad('no harus bilangan bulat ≥ 1 (urutan modul)');
  if (!str(mod.judul, 140)) bad('judul wajib (maks 140 karakter)');
  if (!str(mod.ringkas, 500)) bad('ringkas wajib (1-2 kalimat, maks 500 karakter)');

  // video
  const v = mod.video;
  let durasi = 0;
  if (!v || typeof v !== 'object') bad('video wajib: { file: "video.mp4", durasiDetik: <angka> }');
  else {
    if (v.file !== 'video.mp4') bad('video.file harus "video.mp4"');
    else if (!files.has('video.mp4')) bad('berkas video.mp4 tidak ada di folder modul');
    if (!Number.isInteger(v.durasiDetik) || v.durasiDetik < 1 || v.durasiDetik > 4 * 3600) bad('video.durasiDetik harus bilangan bulat detik (1..14400)');
    else durasi = v.durasiDetik;
    if (v.poster != null) { if (v.poster !== 'poster.webp') bad('video.poster harus "poster.webp"'); else if (!files.has('poster.webp')) bad('berkas poster.webp tidak ada'); }
    if (v.subtitle != null) { if (v.subtitle !== 'subtitle.vtt') bad('video.subtitle harus "subtitle.vtt"'); else if (!files.has('subtitle.vtt')) bad('berkas subtitle.vtt tidak ada'); }
  }

  // bab terkait (opsional)
  if (mod.bab != null) {
    if (!Array.isArray(mod.bab) || mod.bab.length > 6 || !mod.bab.every(isId)) bad('bab harus daftar id bab PK (maks 6), mis. ["urinalisis"]');
    else if (ctx && ctx.babIds) mod.bab.forEach((b) => { if (!ctx.babIds.has(b)) bad(`bab "${b}" tidak ada di Catatan PK`); });
  }

  // materi pembahasan
  if (!Array.isArray(mod.materi) || mod.materi.length < 1) bad('materi wajib minimal 1 bagian');
  else {
    const seen = new Set();
    mod.materi.forEach((s, i) => {
      const at = `materi[${i}]`;
      if (!s || typeof s !== 'object') return bad(`${at} harus objek`);
      if (!isId(s.id)) bad(`${at}.id harus kebab-case`); else if (seen.has(s.id)) bad(`${at}.id "${s.id}" dobel`); else seen.add(s.id);
      if (!str(s.judul, 140)) bad(`${at}.judul wajib`);
      if (s.detik != null && (!int(s.detik) || (durasi && s.detik > durasi))) bad(`${at}.detik harus bilangan bulat ≥ 0 dan ≤ durasi video`);
      if (!Array.isArray(s.blok) || s.blok.length < 1) return bad(`${at}.blok wajib minimal 1 blok`);
      s.blok.forEach((b, j) => {
        const bt = `${at}.blok[${j}]`;
        if (!b || typeof b !== 'object' || BLOK_TIPE.indexOf(b.tipe) < 0) return bad(`${bt}.tipe harus salah satu: ${BLOK_TIPE.join(', ')}`);
        if (b.tipe === 'teks' && !str(b.isi, 6000)) bad(`${bt}.isi (teks) wajib, maks 6000 karakter`);
        if (b.tipe === 'gambar') {
          if (!GAMBAR.test(String(b.file || ''))) bad(`${bt}.file harus nama berkas .webp di folder gambar/`);
          else if (!images.has(b.file)) bad(`${bt}.file "${b.file}" tidak ada di gambar/`);
          if (!str(b.alt, 300)) bad(`${bt}.alt wajib (deskripsi gambar)`);
          if (!str(b.caption, 400)) bad(`${bt}.caption wajib`);
        }
        if (b.tipe === 'tabel') {
          const okKolom = Array.isArray(b.kolom) && b.kolom.length >= 2 && b.kolom.every((c) => typeof c === 'string');
          if (!okKolom) bad(`${bt}.kolom harus daftar ≥ 2 judul kolom`);
          else if (!Array.isArray(b.baris) || b.baris.length < 1 || !b.baris.every((r) => Array.isArray(r) && r.length === b.kolom.length && r.every((c) => typeof c === 'string'))) bad(`${bt}.baris harus daftar baris dengan jumlah sel = jumlah kolom`);
        }
        if (b.tipe === 'kotak') {
          if (KOTAK_JENIS.indexOf(b.jenis) < 0) bad(`${bt}.jenis harus salah satu: ${KOTAK_JENIS.join(', ')}`);
          if (!str(b.isi, 2000)) bad(`${bt}.isi wajib`);
        }
        if (b.tipe === 'visual') validateVisual(b.spec, bt, bad, images);
      });
    });
  }

  // post-test
  const pt = mod.posttest;
  if (!pt || typeof pt !== 'object' || !Array.isArray(pt.soal) || pt.soal.length < 1) bad('posttest.soal wajib minimal 1 soal');
  else {
    if (pt.soal.length > MAX_SOAL) bad(`posttest.soal maks ${MAX_SOAL} soal`);
    const seen = new Set();
    pt.soal.forEach((q, i) => {
      const at = `posttest.soal[${i}]`;
      if (!q || typeof q !== 'object') return bad(`${at} harus objek`);
      if (typeof q.id !== 'string' || !SOAL_ID.test(q.id)) bad(`${at}.id harus a-z, 0-9, tanda hubung (maks 64)`);
      else {
        if (q.id.indexOf(`${folder}-`) !== 0) bad(`${at}.id "${q.id}" harus diawali "${folder}-" supaya tidak bentrok dengan soal lain`);
        if (seen.has(q.id)) bad(`${at}.id "${q.id}" dobel`);
        if (ctx && ctx.otherSoalIds && ctx.otherSoalIds.has(q.id)) bad(`${at}.id "${q.id}" sudah dipakai soal lain`);
        seen.add(q.id);
      }
      if (q.tipe !== 'mcq') bad(`${at}.tipe harus "mcq"`);
      if (!str(q.stem, 3000)) bad(`${at}.stem wajib`);
      const letters = q.opsi && typeof q.opsi === 'object' ? Object.keys(q.opsi).sort() : [];
      const okLetters = letters.length >= 4 && letters.length <= 5 && letters.every((l, k) => l === String.fromCharCode(65 + k));
      if (!okLetters) bad(`${at}.opsi harus berisi A-D atau A-E berurutan`);
      else if (!letters.every((l) => str(q.opsi[l], 800))) bad(`${at}.opsi: semua pilihan harus teks tidak kosong`);
      if (okLetters && letters.indexOf(q.kunci) < 0) bad(`${at}.kunci harus salah satu huruf opsi`);
      if (!q.pembahasan || !str(q.pembahasan.benar, 3000)) bad(`${at}.pembahasan.benar wajib`);
      else if (q.pembahasan.opsi != null) {
        const po = q.pembahasan.opsi;
        if (typeof po !== 'object' || Array.isArray(po) || !Object.keys(po).every((l) => letters.indexOf(l) >= 0 && typeof po[l] === 'string')) bad(`${at}.pembahasan.opsi harus peta huruf opsi -> teks`);
      }
    });
  }

  // flashcard
  if (!Array.isArray(mod.flashcard) || mod.flashcard.length < 1) bad('flashcard wajib minimal 1 kartu');
  else {
    if (mod.flashcard.length > MAX_KARTU) bad(`flashcard maks ${MAX_KARTU} kartu`);
    mod.flashcard.forEach((c, i) => { if (!c || !str(c.depan, 600) || !str(c.belakang, 1200)) bad(`flashcard[${i}] butuh depan dan belakang (teks)`); });
  }
  return errs;
}

/** Ringkasan ringan untuk daftar modul (tanpa isi materi/soal). */
function summarize(mod, hasPoster) {
  return {
    id: mod.id, no: mod.no, judul: mod.judul, ringkas: mod.ringkas,
    durasiDetik: mod.video ? mod.video.durasiDetik : 0,
    bagian: (mod.materi || []).length,
    jumlahSoal: ((mod.posttest && mod.posttest.soal) || []).length,
    jumlahKartu: (mod.flashcard || []).length,
    poster: !!hasPoster,
  };
}

module.exports = { VISUAL_JENIS, validateVisual, ID, SOAL_ID, MEDIA_FILES, MAX_VIDEO_BYTES, KOTAK_JENIS, BLOK_TIPE, isId, isMediaFile, mediaType, safeModulImage, validateModul, summarize };
