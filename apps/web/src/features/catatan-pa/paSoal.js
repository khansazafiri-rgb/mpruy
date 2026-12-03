// Latihan soal Catatan PA: pengonversi format paket -> format soal MEDCOEL, lencana kunci, filter, dan statistik.
// Murni (tanpa React) supaya mudah dites. Bank soal MEDCOEL tidak dipakai: soal paket hanya hidup di fitur eksklusif ini.

/** Soal paket -> bentuk yang dimengerti OptionList/RichContent MEDCOEL (pilihan ganda A-E). */
export function toQuestion(q) {
  const exp = (q.pembahasan && q.pembahasan.opsi) || {};
  return {
    id: q.id,
    qtype: 'A',
    stem: q.stem,
    options: Object.keys(q.opsi || {}).sort().map((label) => ({ label, text: q.opsi[label], explanation: exp[label] || '' })),
    answer: q.kunci,
    explanation: (q.pembahasan && q.pembahasan.benar) || '',
  };
}

/** Lencana status kunci. 'dari-pengguna' (kunci dari file mahasiswa) tidak diberi lencana khusus. */
export const KEY_BADGE = {
  meragukan: { chip: 'chip-warn', icon: '⚠️', label: 'Kunci diragukan', hint: 'Kunci jawaban soal ini diragukan. Konfirmasi ke dosen sebelum dipegang.' },
  disimpulkan: { chip: 'chip-info', icon: 'ℹ️', label: 'Kunci disimpulkan', hint: 'Kunci disimpulkan dari materi, bukan dari kunci resmi.' },
  'terverifikasi-sumber': { chip: 'chip-brand', icon: '✓', label: 'Kunci cocok dengan sumber', hint: 'Kunci cocok dengan slide dosen dan file pengguna.' },
};
// Patologi Klinik dan Farmakologi: hanya "meragukan" dan "disimpulkan" yang diberi lencana (dua status lain = kunci biasa, tanpa lencana).
const PK_BADGE = {
  meragukan: { ...KEY_BADGE.meragukan, label: 'Kunci diragukan, cek dosen' },
  disimpulkan: { ...KEY_BADGE.disimpulkan, label: 'Kunci disimpulkan' },
};
export const keyBadge = (q, mk) => (mk && mk !== 'pa' ? PK_BADGE : KEY_BADGE)[q.status_kunci] || null;

/** Soal tanpa pilihan jawaban (mis. tipe "short"): ditampilkan dengan tombol "Tampilkan jawaban". */
export const hasOptions = (q) => !!q.opsi && Object.keys(q.opsi).length > 0;

/** "Catatan QC" kecil bila qcKunci punya catatan atau usulan; selain itu null. */
export function qcNote(q) {
  const c = q.qcKunci;
  if (!c) return null;
  const catatan = String(c.catatan || '').trim();
  const usulan = String(c.usulan || '').trim();
  return catatan || usulan ? { catatan, usulan } : null;
}

/** "bab#bagian" -> {bab, bagian}; bagian boleh kosong (soal Farmakologi tidak punya bagian). */
export function parseLink(ref) {
  const m = /^([a-z0-9-]+)(?:#([a-z0-9-]+))?$/.exec(String(ref || ''));
  return m ? { bab: m[1], bagian: m[2] || '' } : null;
}

/** Peta id soal -> id kelompok (bab atau 'farmakologi'), dari payload index server. */
export function idToGroup(index) {
  const map = {};
  (index?.bab || []).forEach((b) => (b.soalIds || []).forEach((id) => { map[id] = b.id; }));
  (index?.farmakologi?.soalIds || []).forEach((id) => { map[id] = 'farmakologi'; });
  return map;
}

export const MODES = [
  { value: 'semua', label: 'Semua' },
  { value: 'belum', label: 'Belum' },
  { value: 'salah', label: 'Salah' },
];

/** Soal yang tampil menurut filter bagian dan mode. progress = {jawab, salah}. */
export function filterSoal(list, { bagian = '', mode = 'semua' } = {}, progress = {}) {
  const jawab = progress.jawab || {};
  const salah = progress.salah || {};
  return list.filter((q) => {
    if (bagian && q.subtopik !== bagian) return false;
    if (mode === 'belum') return !jawab[q.id];
    if (mode === 'salah') return !!salah[q.id];
    return true;
  });
}

/** Ringkasan untuk daftar soal: dikerjakan, benar, salah. */
export function statsOf(list, progress = {}) {
  const jawab = progress.jawab || {};
  const salah = progress.salah || {};
  let done = 0;
  let wrong = 0;
  list.forEach((q) => { if (jawab[q.id]) { done += 1; if (salah[q.id]) wrong += 1; } });
  return { total: list.length, done, wrong, right: done - wrong };
}

/** Status satu soal untuk papan nomor: 'benar' | 'salah' | 'kosong'. */
export function statusOf(q, progress = {}) {
  if (!(progress.jawab || {})[q.id]) return 'kosong';
  return (progress.salah || {})[q.id] ? 'salah' : 'benar';
}

export const BOARD_PAGE = 50; // nomor per halaman papan bila soal banyak
export const BOARD_THRESHOLD = 100; // sampai sejumlah ini papan ditampilkan sekaligus

/** Ukuran halaman papan nomor: ≤100 soal satu halaman penuh; lebih dari itu 50 nomor per halaman. */
export function boardPages(total) {
  const n = Math.max(0, Number(total) || 0);
  const size = n > BOARD_THRESHOLD ? BOARD_PAGE : Math.max(n, 1);
  return { size, pages: Math.max(1, Math.ceil(n / size)) };
}

/** Halaman papan (mulai 0) yang memuat posisi soal `pos`. */
export const boardPageOf = (pos, total) => Math.floor(Math.max(0, pos) / boardPages(total).size);

/** Ringkasan per kelompok (bab/farmakologi) untuk layar pilih bab: jumlah, dikerjakan, salah. */
export function groupStats(soalIds = [], progress = {}) {
  const jawab = progress.jawab || {};
  const salah = progress.salah || {};
  let done = 0;
  let wrong = 0;
  soalIds.forEach((id) => { if (jawab[id]) { done += 1; if (salah[id]) wrong += 1; } });
  return { total: soalIds.length, done, wrong };
}
