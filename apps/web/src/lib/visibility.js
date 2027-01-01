// Fitur yang sementara disembunyikan di website dan aplikasi. Kode dan datanya tetap ada:
// ubah ke true untuk menampilkannya lagi (menu, tombol, langkah jalur Lab, pencarian, dan rute ikut kembali).
/** Semua tentang atlas: /anatomy (Atlas 3D, pustaka, kuis atlas, Live 4D Lab) dan langkah jalur Lab yang memakainya. */
export const SHOW_ATLAS = false;
/** Praktikum di catatan PA dan PK: kartu lesi, Spot Test, video praktikum, dan paket ujian praktikum. */
export const SHOW_PRAKTIKUM = false;

// Uji coba terbatas pemutar Praktikum PK: SATU modul, hanya di build/dev dengan `--mode uji-praktikum`.
// Sengaja memakai mode Vite, bukan variabel env, supaya berkas .env tidak bisa menyalakannya di build produksi biasa.
export const PRAKTIKUM_UJI = import.meta.env?.MODE === 'uji-praktikum' ? 'pk1-hb-sahli' : null;
/** Apakah modul video praktikum PK ini boleh tampil? */
export const praktikumVideoBoleh = (id) => SHOW_PRAKTIKUM || id === PRAKTIKUM_UJI;
