// Rangkuman halaman Progres: minggu demi minggu (Senin sampai Minggu, WIB) dan satu kesimpulan dari angkanya.
const DAY = 86400000;
const ms = (d) => Date.parse(`${d}T00:00:00Z`);
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const dow = (d) => (new Date(ms(d)).getUTCDay() + 6) % 7; // 0 = Senin
const mondayOf = (d) => iso(ms(d) - dow(d) * DAY);
const total = (rows) => rows.reduce((a, d) => ({ answered: a.answered + d.answered, correct: a.correct + d.correct, active: a.active + (d.answered > 0 ? 1 : 0) }), { answered: 0, correct: 0, active: 0 });

/** 12 minggu dari server; server lama belum mengirimnya, jadi minggu yang utuh dihitung dari 30 hari terakhir. */
export function weeksOf({ weekly, daily }) {
  if (weekly?.length) return weekly;
  const by = new Map();
  daily.forEach((d) => { const k = mondayOf(d.date); by.set(k, [...(by.get(k) || []), d]); });
  return [...by].filter(([k]) => k >= daily[0].date).map(([start, rows]) => ({ start, ...total(rows) }));
}

/** Minggu ini dibanding minggu lalu sampai hari yang sama, supaya adil di tengah minggu. */
export function paceOf(daily) {
  const n = dow(daily.at(-1).date) + 1;
  return { now: total(daily.slice(-n)), before: total(daily.slice(-n - 7, -7)), lastWeek: total(daily.slice(-n - 7, -n)) };
}

export function verdict(daily) {
  const { now, before, lastWeek } = paceOf(daily);
  const diff = now.answered - before.answered;
  if (!now.answered && !lastWeek.answered) return total(daily).answered
    ? { title: 'Sudah lebih dari seminggu berhenti', text: 'Satu soal hari ini cukup untuk mulai lagi.' }
    : { title: 'Belum ada yang tercatat', text: 'Kerjakan satu soal, lalu perkembanganmu muncul di sini.' };
  if (!now.answered) return { title: 'Minggu ini belum mulai', text: `Minggu lalu kamu mengerjakan ${lastWeek.answered} soal.` };
  if (!lastWeek.answered) return { title: 'Kamu mulai jalan lagi', text: `Minggu lalu kosong, minggu ini sudah ${now.answered} soal.` };
  if (diff > 0) return { title: 'Lebih rajin dari minggu lalu', text: `${diff} soal lebih banyak dibanding hari yang sama minggu lalu.` };
  if (diff < 0) return { title: 'Lebih pelan dari minggu lalu', text: `${-diff} soal lagi untuk menyamai hari yang sama minggu lalu.` };
  return { title: 'Sama seperti minggu lalu', text: `${now.answered} soal, persis di hari yang sama minggu lalu.` };
}

/** Mata kuliah yang paling perlu diulang: akurasi terendah di bawah 70%, minimal 10 jawaban supaya angkanya berarti. */
export const weakest = (subjects) => subjects.filter((s) => s.answered >= 10 && s.correctPct < 70).sort((a, b) => a.correctPct - b.correctPct)[0] || null;

/** Empat minggu terakhir untuk kalender; null = hari yang belum tiba. */
export function calendar(daily) {
  const n = dow(daily.at(-1).date) + 1;
  const cells = [...daily.slice(-n - 21), ...Array(7 - n).fill(null)];
  return [0, 1, 2, 3].map((i) => cells.slice(i * 7, i * 7 + 7));
}

const BULAN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
export const monthOf = (d) => BULAN[Number(d.slice(5, 7)) - 1];
export function weekLabel(start) {
  const end = iso(ms(start) + 6 * DAY);
  const a = Number(start.slice(8)), b = Number(end.slice(8));
  return monthOf(start) === monthOf(end) ? `${a}–${b} ${monthOf(end)}` : `${a} ${monthOf(start)} – ${b} ${monthOf(end)}`;
}
