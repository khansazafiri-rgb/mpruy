// Logika murni SKDI untuk Catatan DM: gambar per stase, urutan prioritas tingkat kompetensi,
// dan daftar "target kompetensi" yang dicentang mahasiswa sendiri. Tanpa React supaya bisa dites.

/** Gambar per stase (memakai keluarga ilustrasi mata kuliah di /illustrations). */
export const STASE_ART = {
  IPD: 'ilmu-penyakit-dalam', BED: 'ilmu-bedah', ANK: 'ilmu-kesehatan-anak', OBG: 'kehamilan-persalinan',
  NEU: 'sistem-saraf', PSI: 'psikiatri-kesehatan-jiwa', THT: 'sistem-indra-tht', MAT: 'sistem-indra-mata',
  KUL: 'sistem-integumen-kulit-kelamin', FOR: 'histologi', IKM: 'imunologi', ANE: 'anestesiologi-dasar',
  RAD: 'radiologi-dasar', IGD: 'multisistem-kegawatdaruratan', ORT: 'ilmu-bedah-ortopedi', REH: 'sistem-muskuloskeletal',
  PK: 'patologi-klinik', PA: 'patologi', FAR: 'farmakologi',
};
export const artOf = (kode) => STASE_ART[kode] || 'umum';

/**
 * Tingkat baku sebuah butir. Penyakit: 4A/3B/3A/2/1. Keterampilan (Miller): 4/3/2/1.
 * Bila tingkat kosong, diturunkan dari kategori SKDI 2026 (Tuntas = 4A; tatalaksana awal dan rujuk = 3A, atau 3B bila gawat).
 */
export function tingkatBaku(x, jenis) {
  const raw = String(x?.tingkat || '').trim();
  const m = raw.match(/^([1-4])\s*([AB])?/i);
  if (jenis === 'keterampilan') return m ? m[1] : '';
  if (m) return m[1] === '4' ? '4A' : m[1] === '3' ? `3${(m[2] || (x?.gawat ? 'B' : 'A')).toUpperCase()}` : m[1];
  const kat = String(x?.kategori || '');
  if (/^Tuntas/i.test(kat)) return '4A';
  if (/^Tatalaksana awal/i.test(kat)) return x?.gawat ? '3B' : '3A';
  return '';
}

/** Kelompok tingkat, diurutkan dari yang paling dituntut (paling penting dikuasai) ke yang paling ringan. */
export const KELOMPOK = {
  penyakit: [
    { t: '4A', judul: 'Tingkat 4A · tangani sendiri sampai tuntas', arti: 'Kamu harus bisa mendiagnosis dan menatalaksana penyakit ini secara mandiri dan tuntas. Ini inti dokter layanan primer, jadi kuasai dulu.' },
    { t: '3B', judul: 'Tingkat 3B · gawat darurat', arti: 'Kenali cepat, beri terapi awal yang menyelamatkan nyawa atau mencegah kecacatan, lalu rujuk.' },
    { t: '3A', judul: 'Tingkat 3A · terapi awal lalu rujuk', arti: 'Diagnosis klinis, beri terapi pendahuluan (bukan gawat darurat), rujuk ke spesialis yang tepat, dan tindak lanjuti saat pasien kembali.' },
    { t: '2', judul: 'Tingkat 2 · diagnosis lalu rujuk', arti: 'Kenali gambaran klinisnya, tegakkan diagnosis klinis, lalu rujuk dengan tepat.' },
    { t: '1', judul: 'Tingkat 1 · kenali dan jelaskan', arti: 'Kenali gambaran klinisnya dan bisa menjelaskannya kepada pasien serta keluarga.' },
    { t: '', judul: 'Tingkat belum tercantum', arti: 'Tingkat kompetensinya belum tercantum di data SKDI yang dipakai.' },
  ],
  keterampilan: [
    { t: '4', judul: 'Miller 4 · lakukan mandiri', arti: 'Kamu harus mampu melakukan keterampilan ini sendiri pada pasien (does).' },
    { t: '3', judul: 'Miller 3 · lakukan di bawah supervisi', arti: 'Pernah melakukan di bawah supervisi atau mendemonstrasikannya pada simulasi (shows how).' },
    { t: '2', judul: 'Miller 2 · tahu caranya', arti: 'Tahu cara melakukannya dan pernah melihat atau didemonstrasikan (knows how).' },
    { t: '1', judul: 'Miller 1 · tahu teorinya', arti: 'Memahami teori dan indikasinya (knows).' },
    { t: '', judul: 'Tingkat belum tercantum', arti: 'Tingkat Miller-nya belum tercantum di data SKDI yang dipakai.' },
  ],
};

// Pencari bagian catatan untuk tiap target (supaya target bisa langsung menunjuk bagian yang mengajarkannya).
const SEC = {
  klinis: (s) => s.key === 'klinis' || /manifestasi|gejala|gambaran klinis/i.test(s.judul),
  diagnosis: (s) => s.key !== 'banding' && /^diagnosis\b(?!\s*banding)|penegakan|pemeriksaan penunjang/i.test(s.judul),
  banding: (s) => s.key === 'banding',
  tatalaksana: (s) => s.key === 'tatalaksana',
  rujuk: (s) => /rujuk/i.test(s.judul),
  edukasi: (s) => /edukasi|pencegahan|konseling/i.test(s.judul),
  teori: (s) => /dasar teori|indikasi|anatomi|prinsip/i.test(s.judul),
  langkah: (s) => s.key === 'langkah',
  osce: (s) => s.key === 'tilik' || s.key === 'skenario',
  kasus: (s) => s.key === 'vinyet',
};

/**
 * Target kompetensi yang harus dicapai untuk tingkat ini, berurutan.
 * Tiap target: { id, t: kalimat "aku sudah ...", sec: kunci pencari bagian }.
 */
export function targetKompetensi(tingkat, jenis) {
  if (jenis === 'keterampilan') {
    const n = +tingkat || 4;
    const all = [
      { id: 'tahu', t: 'Aku tahu teorinya: indikasi, kontraindikasi, dan alat yang dibutuhkan', sec: 'teori' },
      { id: 'lihat', t: 'Aku tahu urutan langkahnya dan sudah pernah melihat atau didemonstrasikan', sec: 'langkah' },
      { id: 'supervisi', t: 'Aku sudah pernah melakukannya di bawah supervisi atau pada simulasi OSCE', sec: 'osce' },
      { id: 'mandiri', t: 'Aku mampu melakukannya sendiri pada pasien', sec: 'langkah' },
    ];
    return all.slice(0, n);
  }
  const t = tingkat || '3A';
  const kenali = { id: 'kenali', t: 'Aku bisa mengenali gambaran klinisnya', sec: 'klinis' };
  const diag = { id: 'diagnosis', t: 'Aku bisa menegakkan diagnosis klinis (anamnesis, pemeriksaan fisik, penunjang sederhana)', sec: 'diagnosis' };
  const banding = { id: 'banding', t: 'Aku bisa membedakannya dari diagnosis banding', sec: 'banding' };
  const rujuk = { id: 'rujuk', t: 'Aku tahu kapan dan ke mana merujuk, dan cara menindaklanjutinya', sec: 'rujuk' };
  const temu = { id: 'temu', t: 'Aku sudah pernah menemui atau ikut menangani pasien ini di stase', sec: 'kasus' };
  if (t === '1') return [kenali, { id: 'jelaskan', t: 'Aku bisa menjelaskannya kepada pasien dan keluarga', sec: 'edukasi' }];
  if (t === '2') return [kenali, diag, banding, rujuk];
  if (t === '3A') return [kenali, diag, banding, { id: 'terapi', t: 'Aku bisa memberi terapi pendahuluan yang tepat', sec: 'tatalaksana' }, rujuk, temu];
  if (t === '3B') return [kenali, diag, { id: 'terapi', t: 'Aku bisa memberi terapi awal gawat darurat untuk menyelamatkan nyawa atau mencegah kecacatan', sec: 'tatalaksana' }, rujuk, temu];
  return [kenali, diag, banding, { id: 'tuntas', t: 'Aku bisa menatalaksananya sendiri sampai tuntas', sec: 'tatalaksana' }, { id: 'edukasi', t: 'Aku bisa memberi edukasi dan pencegahan', sec: 'edukasi' }, temu];
}

/** Indeks bagian (dalam e.bagian) yang mengajarkan target; -1 bila tidak ada. */
export function bagianUntuk(bagian, sec) {
  const f = SEC[sec];
  return f ? (bagian || []).findIndex(f) : -1;
}

/** Status kompetensi satu butir dari daftar target yang dicentang: 'belum' | 'sebagian' | 'tercapai'. */
export function statusKompetensi(done, total) {
  const n = (done || []).length;
  if (!n) return 'belum';
  return n >= total ? 'tercapai' : 'sebagian';
}

/**
 * Butir SKDI unik dari indeks (satu butir bisa muncul di beberapa stase): dikelompokkan per jenis lalu per tingkat.
 * Tiap butir: { skdi, judul, jenis, tingkat, gawat, sistem, lokasi: [{stase, bab, id}] }.
 */
export function butirSkdi(index) {
  const by = new Map();
  for (const s of index?.stase || []) {
    for (const b of s.bab) {
      for (const x of b.butir) {
        const kode = x.skdi || `${b.id}/${x.id}`;
        const key = `${b.jenis}|${kode}`;
        if (!by.has(key)) {
          by.set(key, { skdi: x.skdi || '', judul: x.judul.replace(/\s*\(butir ganda\)\s*$/i, ''), jenis: b.jenis, tingkat: tingkatBaku(x, b.jenis), gawat: !!x.gawat, sistem: x.sistem || '', lokasi: [] });
        }
        by.get(key).lokasi.push({ stase: s.kode, bab: b.id, id: x.id });
      }
    }
  }
  return [...by.values()];
}

/** Urutkan butir dalam satu kelompok: gawat darurat dulu, lalu menurut abjad. */
export const urutButir = (a, b) => (b.gawat - a.gawat) || a.judul.localeCompare(b.judul, 'id');
