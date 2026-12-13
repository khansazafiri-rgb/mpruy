// Pure helpers: every question stays in the document; filtering never paginates.
export const PACKETS = [
  { id: 'pa', mk: 'pa', slug: 'semua', name: 'Patologi Anatomi', short: 'PA', description: 'Kenali perubahan sel, jaringan, dan organ.', tone: 'rose' },
  { id: 'pa-praktikum', mk: 'pa', slug: 'praktikum', name: 'Ujian Praktikum PA', short: 'PRAKTIKUM', description: 'Soal ujian praktikum (Clavicle 2021, Neuron 2025, P2–P6) lengkap dengan foto lesi.', tone: 'blue' },
  { id: 'pk', mk: 'pk', slug: 'semua', name: 'Patologi Klinik', short: 'PK', description: 'Pahami hasil laboratorium dan makna klinisnya.', tone: 'blue' },
  { id: 'fk-utb', mk: 'fk', slug: 'utb', name: 'Farmakologi · UTB', short: 'UTB', description: 'Paket Ujian Tengah Blok, terpisah dari UAB.', tone: 'mint' },
  { id: 'fk-uab', mk: 'fk', slug: 'uab', name: 'Farmakologi · UAB', short: 'UAB', description: 'Paket Ujian Akhir Blok, terpisah dari UTB.', tone: 'mint' },
];
export const packetById = (id) => PACKETS.find((p) => p.id === id) || null;
export const searchable = (s) => String(s || '').normalize('NFKC').toLocaleLowerCase('id');
export function canGrade(q) {
  return !!q.options?.some((o) => o.label === q.answer);
}
export function cleanSaved(raw, questions) {
  const valid = new Map(questions.map((q) => [q.id, q]));
  const answers = {}; const marked = {};
  if (raw?.answers && typeof raw.answers === 'object') Object.entries(raw.answers).forEach(([id, letter]) => {
    if (valid.get(id)?.options.some((o) => o.label === letter)) answers[id] = letter;
  });
  if (raw?.marked && typeof raw.marked === 'object') Object.keys(raw.marked).forEach((id) => { if (valid.has(id) && raw.marked[id]) marked[id] = true; });
  return { answers, marked };
}
// "Sering keluar" = muncul di tabulasi lebih dari 2 kali (3 kali atau lebih).
export const FREQ_MIN = 3;
// Berapa kali satu soal muncul di tabulasi. Farmakologi menyimpannya di `frequency`; Patologi Klinik mencatat tiap
// kemunculan sebagai satu sumber berjenis `pdf`. Paket tanpa data kemunculan (mis. Patologi Anatomi) bernilai 0.
export function freqOf(q) {
  const f = Number(q?.frequency);
  if (Number.isFinite(f) && f > 0) return Math.floor(f);
  return (q?.sources || []).filter((s) => s.kind === 'pdf').length;
}
export const isSering = (q) => freqOf(q) >= FREQ_MIN;
// Urut dari yang paling sering keluar; soal sama sering tetap berurutan seperti semula.
export const bySeringDesc = (list) => list.map((q, i) => ({ q, i, f: freqOf(q) })).sort((a, b) => b.f - a.f || a.i - b.i).map((x) => x.q);
export function filterQuestions(questions, { search = '', topic = '', filter = 'semua', source = '', sering = false } = {}, saved = {}) {
  const needle = searchable(search).trim();
  return questions.filter((q) => {
    if (topic && q.topic !== topic) return false;
    if (sering && !isSering(q)) return false;
    if (source && !(q.sources || []).some((s) => s.kind === source)) return false;
    const chosen = saved.answers?.[q.id];
    if (filter === 'belum' && chosen) return false;
    if (filter === 'salah' && (!canGrade(q) || !chosen || chosen === q.answer)) return false;
    if (filter === 'tandai' && !saved.marked?.[q.id]) return false;
    return !needle || searchable([q.number, q.code, q.topic, q.stem, ...q.options.map((o) => o.text)].join(' ')).includes(needle);
  });
}
export function packetStats(questions, saved = {}) {
  let answered = 0; let right = 0; let wrong = 0; let ungraded = 0;
  for (const q of questions) {
    const chosen = saved.answers?.[q.id];
    if (!canGrade(q)) { ungraded += 1; if (chosen) answered += 1; continue; }
    if (!chosen) continue;
    answered += 1;
    if (chosen === q.answer) right += 1; else wrong += 1;
  }
  return { total: questions.length, answered, right, wrong, ungraded };
}
export const storageKey = (userId, packetId) => `medcoel.skimming.v1.${encodeURIComponent(userId || 'anon')}.${packetId}`;

// Acak deterministik (seed 0 = tidak diacak). Dipakai untuk urutan soal dan urutan opsi.
function rng(seed) {
  let a = (seed >>> 0) || 1;
  return () => { a = (a + 0x6D2B79F5) >>> 0; let t = a; t = Math.imul(t ^ (t >>> 15), t | 1); t ^= t + Math.imul(t ^ (t >>> 7), t | 61); return ((t ^ (t >>> 14)) >>> 0) / 4294967296; };
}
const hashStr = (s) => { let h = 2166136261; for (let i = 0; i < s.length; i += 1) { h ^= s.charCodeAt(i); h = Math.imul(h, 16777619); } return h >>> 0; };
function shuffled(list, seed) {
  const out = [...list]; const r = rng(seed);
  for (let i = out.length - 1; i > 0; i -= 1) { const j = Math.floor(r() * (i + 1)); [out[i], out[j]] = [out[j], out[i]]; }
  return out;
}
export const shuffleQuestions = (questions, seed) => (seed ? shuffled(questions, seed) : questions);
// Opsi yang merujuk opsi lain ("A dan B benar", "semua benar", "semua di atas") tidak boleh dipindah.
const REFERS = /\b[A-E]\b\s*(?:,|dan|&|\/|atau)\s*\b[A-E]\b|\b(?:semua|seluruh)\b[^.]{0,30}\b(?:benar|salah|di atas|diatas)\b|\btidak ada\b[^.]{0,20}\b(?:di atas|diatas|benar)\b|\b(?:all|none) of the above\b|\bsemua (?:jawaban|pilihan|opsi)\b/i;
export function canShuffleOptions(q) {
  return (q.options?.length || 0) > 1 && !q.options.some((o) => REFERS.test(String(o.text || '')));
}
// Kembalikan opsi dalam urutan tampil; setiap opsi membawa `shown` (huruf yang tampil) dan `label` asli (untuk kunci).
export function displayOptions(q, seed) {
  const list = seed && canShuffleOptions(q) ? shuffled(q.options, seed ^ hashStr(q.id)) : q.options;
  return list.map((o, i) => ({ ...o, shown: seed && canShuffleOptions(q) ? String.fromCharCode(65 + i) : o.label }));
}
