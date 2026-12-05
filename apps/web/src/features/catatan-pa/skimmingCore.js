// Pure helpers: every question stays in the document; filtering never paginates.
export const PACKETS = [
  { id: 'pa', mk: 'pa', slug: 'semua', name: 'Patologi Anatomi', short: 'PA', description: 'Kenali perubahan sel, jaringan, dan organ.', tone: 'rose' },
  { id: 'pk', mk: 'pk', slug: 'semua', name: 'Patologi Klinik', short: 'PK', description: 'Pahami hasil laboratorium dan makna klinisnya.', tone: 'blue' },
  { id: 'fk-utb', mk: 'fk', slug: 'utb', name: 'Farmakologi · UTB', short: 'UTB', description: 'Paket Ujian Tengah Blok, terpisah dari UAB.', tone: 'mint' },
  { id: 'fk-uab', mk: 'fk', slug: 'uab', name: 'Farmakologi · UAB', short: 'UAB', description: 'Paket Ujian Akhir Blok, terpisah dari UTB.', tone: 'mint' },
];
export const packetById = (id) => PACKETS.find((p) => p.id === id) || null;
export const searchable = (s) => String(s || '').normalize('NFKC').toLocaleLowerCase('id');
export function canGrade(q) {
  return q.status !== 'meragukan' && q.status !== 'belum-dipastikan' && !!q.options?.some((o) => o.label === q.answer);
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
export function filterQuestions(questions, { search = '', topic = '', filter = 'semua', source = '' } = {}, saved = {}) {
  const needle = searchable(search).trim();
  return questions.filter((q) => {
    if (topic && q.topic !== topic) return false;
    if (source && !(q.sources || []).some((s) => s.kind === source)) return false;
    const chosen = saved.answers?.[q.id];
    if (filter === 'belum' && chosen) return false;
    if (filter === 'salah' && (!canGrade(q) || !chosen || chosen === q.answer)) return false;
    if (filter === 'tandai' && !saved.marked?.[q.id]) return false;
    if (filter === 'tinjau' && canGrade(q)) return false;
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
