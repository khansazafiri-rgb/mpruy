// Mata kuliah di dalam akses eksklusif kampus. Modul murni (tanpa React) supaya bisa dipakai pencarian dan dites.
// emphasis = [ambang "sering", ambang "penting"] = jumlah soal per bagian; sama dengan server (catatanPaCore.js).
import { PRAKTIKUM_UJI, SHOW_PRAKTIKUM } from '../../lib/visibility.js';

export const HUB = '/catatan-pa';

export const SUBJECTS = {
  pa: {
    mk: 'pa', slug: 'patologi-anatomi', nama: 'Patologi Anatomi', art: 'patologi', emphasis: [4, 2], praktikum: SHOW_PRAKTIKUM,
    blurb: SHOW_PRAKTIKUM ? 'Bab bergambar, latihan soal, flashcard, praktikum, dan Spot Test.' : 'Bab bergambar, latihan soal, dan flashcard.', storeKey: 'medcoel.pa.progres',
  },
  pk: {
    mk: 'pk', slug: 'patologi-klinik', nama: 'Patologi Klinik', art: 'patologi-klinik', emphasis: [3, 2], praktikum: false, praktikumVideo: SHOW_PRAKTIKUM || !!PRAKTIKUM_UJI,
    blurb: SHOW_PRAKTIKUM ? 'Bab bergambar, skema interaktif, latihan soal, flashcard, dan praktikum video.' : 'Bab bergambar, skema interaktif, latihan soal, dan flashcard.', storeKey: 'medcoel.pk.progres',
  },
};
SUBJECTS.fk = {
  mk: 'fk', slug: 'farmakologi', nama: 'Farmakologi', art: 'farmakologi', emphasis: 'relatif', praktikum: false, ujian: true,
  blurb: 'Bab bergambar, skema interaktif, kalkulator dosis, dan latihan soal UAB dan UTB.', storeKey: 'medcoel.fk.progres',
};
/** Urutan dan judul kelompok ujian (Farmakologi): UAB = ujian berikutnya, UTB = sudah diujikan. */
export const UJIAN = [
  { id: 'UAB', judul: 'UAB · ujian berikutnya' },
  { id: 'UTB', judul: 'UTB · sudah diujikan' },
];
for (const s of Object.values(SUBJECTS)) s.base = `${HUB}/${s.slug}`;

export const SUBJECT_LIST = [SUBJECTS.pa, SUBJECTS.pk, SUBJECTS.fk];
export const subjectBySlug = (slug) => SUBJECT_LIST.find((s) => s.slug === slug) || null;

/** Alamat lama (sebelum ada dua mata kuliah) = Patologi Anatomi. */
export const PA_BASE = SUBJECTS.pa.base;
