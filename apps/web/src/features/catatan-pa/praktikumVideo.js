// Praktikum berbasis video (Patologi Klinik): fungsi murni untuk waktu, skor post-test, dan kunci progres. Tanpa React supaya bisa dites.

/** 95 -> "1:35"; 3725 -> "1:02:05". */
export function formatDetik(n) {
  const s = Math.max(0, Math.floor(Number(n) || 0));
  const h = Math.floor(s / 3600);
  const m = Math.floor((s % 3600) / 60);
  const d = String(s % 60).padStart(2, '0');
  return h ? `${h}:${String(m).padStart(2, '0')}:${d}` : `${m}:${d}`;
}

/** 300 -> "5 menit"; 90 -> "2 menit" (dibulatkan ke atas, minimal 1); 4000 -> "1 jam 7 menit". */
export function formatDurasi(n) {
  const mins = Math.max(1, Math.ceil((Number(n) || 0) / 60));
  const h = Math.floor(mins / 60);
  const m = mins % 60;
  return h ? `${h} jam${m ? ` ${m} menit` : ''}` : `${mins} menit`;
}

/** Ringkasan post-test dari daftar soal modul dan peta jawaban akun ({id: huruf}). */
export function postTestStats(soal, jawab = {}) {
  const list = soal || [];
  let done = 0;
  let benar = 0;
  list.forEach((q) => { const a = jawab[q.id]; if (a) { done += 1; if (a === q.kunci) benar += 1; } });
  const total = list.length;
  return { total, done, benar, salah: done - benar, skor: total ? Math.round((benar / total) * 100) : 0, selesai: total > 0 && done === total };
}

/** Indeks soal pertama yang belum dijawab; 0 bila semua sudah dijawab atau daftar kosong. */
export function firstUnanswered(soal, jawab = {}) {
  const i = (soal || []).findIndex((q) => !jawab[q.id]);
  return i < 0 ? 0 : i;
}

/** Kunci "sudah selesai" modul di progres akun (peta `paham`, format bab#bagian). */
export const SELESAI_BAB = 'praktikum';

/** Alamat gambar materi di endpoint aset (tanpa awalan assets/): praktikum-video/<modul>/<berkas>.webp */
export const modulImagePath = (modulId, file) => `praktikum-video/${modulId}/${file}`;

/** Nama pesan penilaian ramah dari skor (0-100). */
export function skorLabel(skor) {
  if (skor >= 80) return 'tinggi';
  if (skor >= 60) return 'cukup';
  return 'rendah';
}
