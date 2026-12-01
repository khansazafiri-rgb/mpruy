// Latihan soal Catatan PA: pengonversi format paket -> format soal MEDCOEL, lencana kunci, filter, dan statistik.
// Murni (tanpa React) supaya mudah dites. Bank soal MEDCOEL tidak dipakai: soal paket hanya hidup di fitur eksklusif ini.

/** Soal paket -> bentuk yang dimengerti OptionList/RichContent MEDCOEL (pilihan ganda A-E). */
export function toQuestion(q) {
  const exp = (q.pembahasan && q.pembahasan.opsi) || {};
  return {
    id: q.id,
    qtype: 'A',
    stem: q.stem,
    options: Object.keys(q.opsi).sort().map((label) => ({ label, text: q.opsi[label], explanation: exp[label] || '' })),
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
export const keyBadge = (q) => KEY_BADGE[q.status_kunci] || null;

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
