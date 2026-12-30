// Satu kalimat sapaan di Beranda aplikasi, dipilih dari keadaan pengguna yang sebenarnya.
export function homeLine({ streak, today, examDays, examName }) {
  if (examDays !== null && examDays !== undefined && examDays >= 0 && examDays <= 3) {
    const when = examDays === 0 ? 'hari ini' : examDays === 1 ? 'besok' : `${examDays} hari lagi`;
    return { mascot: 'nilo', mood: 'think', text: `${examName} ${when}. Ulangi soal yang pernah salah, ya.` };
  }
  if (streak === undefined || !today) return { mascot: 'kori', mood: 'wave', text: 'Mau mulai dari mana hari ini?' };
  if (today.answered > 0) return { mascot: 'kila', mood: 'cheer', text: `Hari ini kamu sudah mengerjakan ${today.answered} soal, ${today.correct} benar.` };
  if (streak > 0) return { mascot: 'kori', mood: 'happy', text: `Kamu sudah ${streak} hari beruntun. Satu soal hari ini cukup untuk menjaganya.` };
  return { mascot: 'kori', mood: 'wave', text: 'Kerjakan satu soal hari ini untuk memulai hari beruntunmu.' };
}
