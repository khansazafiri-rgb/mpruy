// Fakultas yang ditampilkan di aplikasi. `program` = nama di koleksi `programs`.
// `slugs`: mata kuliah di katalog yang juga dipelajari di fakultas itu (null = semua).
// Katalog MEDCOEL saat ini berisi kurikulum kedokteran; mata kuliah khusus Kedokteran Gigi dan Farmasi belum ada,
// jadi keduanya hanya menampilkan ilmu dasar yang sama. Tambahkan slug di sini begitu mata kuliahnya dibuat.
export const FACULTIES = [
  { key: 'kedokteran', program: 'Kedokteran', label: 'Kedokteran', mascot: 'kori', slugs: null, spot: { to: '/catatan-dm/skdi', title: 'SKDI', text: 'Penyakit dan keterampilan yang harus dikuasai dokter, menurut tingkatnya' } },
  {
    key: 'kedokteran-gigi', program: 'Kedokteran Gigi', label: 'Kedokteran Gigi', mascot: 'kila', spot: { slug: 'anatomi', title: 'Anatomi kepala dan leher', text: 'Dasar untuk rongga mulut dan rahang, ada di mata kuliah Anatomi' },
    slugs: ['anatomi', 'anestesiologi-dasar', 'biokimia', 'embriologi', 'farmakologi', 'fisiologi', 'genetika-kedokteran', 'histologi', 'mikrobiologi', 'parasitologi', 'patologi-anatomi', 'patologi-klinik', 'radiologi-dasar'],
  },
  {
    key: 'farmasi', program: 'Farmasi', label: 'Farmasi', mascot: 'nilo', spot: { slug: 'farmakologi', title: 'Farmakologi', text: 'Mata kuliah inti untukmu, dari materi sampai latihan soal' },
    slugs: ['anatomi', 'biokimia', 'farmakologi', 'fisiologi', 'genetika-kedokteran', 'mikrobiologi', 'parasitologi', 'patologi-klinik'],
  },
];

export const facultyOf = (key) => FACULTIES.find((f) => f.key === key) || null;
export const facultyByProgram = (name) => FACULTIES.find((f) => f.program === name) || null;

/** Mata kuliah untuk satu fakultas. Fakultas lain (tidak dikenal) melihat semuanya. */
export function subjectsFor(faculty, subjects) {
  if (!faculty?.slugs) return subjects;
  return subjects.filter((s) => faculty.slugs.includes(s.slug));
}

const KEY = 'medcoel_fakultas';
const read = () => { try { return JSON.parse(localStorage.getItem(KEY) || '{}') || {}; } catch { return {}; } };
/** Pilihan fakultas di perangkat ini; id pengguna, atau 'tamu' sebelum masuk. */
export const savedFaculty = (id) => facultyOf(read()[id]);
export function saveFaculty(id, key) { try { localStorage.setItem(KEY, JSON.stringify({ ...read(), [id]: key })); } catch { /* mode privat */ } }

/** Fakultas akun ini: program studi di akun lebih dulu, lalu pilihan di perangkat. null = tidak diketahui. */
export const facultyOfUser = (me) => (me ? facultyByProgram(me.programName) || savedFaculty(me.id) : null);
/** SKDI adalah standar kompetensi dokter, jadi Catatan DM dan SKDI tidak ditampilkan untuk fakultas lain yang dikenal. */
export const hasSkdi = (faculty) => !faculty || faculty.key === 'kedokteran';

/** Langkah penyiapan yang masih kurang setelah masuk: fakultas dan/atau fokus. */
export function setupSteps(me, chosen) {
  if (!me || (me.role || 'user') !== 'user') return [];
  const out = [];
  if (!me.programName && !me.programOther && !chosen) out.push('fakultas');
  if (!(me.studyingSubjects || []).length) out.push('fokus');
  return out;
}
