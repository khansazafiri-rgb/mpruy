// Mata kuliah di dalam akses eksklusif kampus. Modul murni (tanpa React) supaya bisa dipakai pencarian dan dites.
// emphasis = [ambang "sering", ambang "penting"] = jumlah soal per bagian; sama dengan server (catatanPaCore.js).
export const HUB = '/catatan-pa';

export const SUBJECTS = {
  pa: {
    mk: 'pa', slug: 'patologi-anatomi', nama: 'Patologi Anatomi', art: 'patologi', emphasis: [4, 2], praktikum: true,
    blurb: 'Bab bergambar, latihan soal, flashcard, praktikum, dan Spot Test.', storeKey: 'medcoel.pa.progres',
  },
  pk: {
    mk: 'pk', slug: 'patologi-klinik', nama: 'Patologi Klinik', art: 'patologi-klinik', emphasis: [3, 2], praktikum: false,
    blurb: 'Bab bergambar, skema interaktif, latihan soal, dan flashcard.', storeKey: 'medcoel.pk.progres',
  },
};
for (const s of Object.values(SUBJECTS)) s.base = `${HUB}/${s.slug}`;

export const SUBJECT_LIST = [SUBJECTS.pa, SUBJECTS.pk];
export const subjectBySlug = (slug) => SUBJECT_LIST.find((s) => s.slug === slug) || null;

/** Alamat lama (sebelum ada dua mata kuliah) = Patologi Anatomi. */
export const PA_BASE = SUBJECTS.pa.base;
