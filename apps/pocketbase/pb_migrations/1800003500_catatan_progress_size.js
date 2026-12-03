/// <reference path="../pb_data/types.d.ts" />

// Progres Catatan eksklusif kini memuat tiga mata kuliah (PA, PK, Farmakologi) dalam satu baris per siswa.
// Batas kolom JSON dinaikkan 150 KB -> 500 KB supaya siswa yang mengerjakan hampir semua soal dan kartu tetap muat.
// Hanya mengubah batas ukuran kolom (tanpa memindah/menghapus data); mundur mengembalikannya ke 150 KB.
migrate((app) => {
  const c = app.findCollectionByNameOrId("catatan_pa_progress");
  c.fields.getByName("data").maxSize = 500000;
  app.save(c);
}, (app) => {
  const c = app.findCollectionByNameOrId("catatan_pa_progress");
  c.fields.getByName("data").maxSize = 150000;
  app.save(c);
});
