/// <reference path="../pb_data/types.d.ts" />

// PROGRES "CATATAN PATOLOGI ANATOMI" (akses eksklusif FK Universitas Airlangga).
//
// Satu baris per siswa: pilihan kedalaman baca, bagian yang sudah dipahami, kartu yang sudah dihafal, soal yang
// salah dan jawaban terakhir. Isinya hanya penanda (id bagian/soal dan huruf jawaban), tanpa teks bebas.
// Tidak ada aturan API publik: baca/tulis lewat GET/PUT /api/medcoel/catatan-pa/progres (lihat pb_hooks/catatan-pa.pb.js).
// Baris ikut terhapus bila akun dihapus (cascadeDelete).
migrate((app) => {
  const users = app.findCollectionByNameOrId("users");
  app.save(new Collection({
    name: "catatan_pa_progress",
    type: "base",
    listRule: null,
    viewRule: null,
    createRule: null,
    updateRule: null,
    deleteRule: null,
    fields: [
      { name: "user", type: "relation", required: true, maxSelect: 1, collectionId: users.id, cascadeDelete: true },
      { name: "data", type: "json", maxSize: 150000 },
      { name: "created", type: "autodate", onCreate: true, onUpdate: false },
      { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
    ],
    indexes: ["CREATE UNIQUE INDEX idx_catatan_pa_progress_user ON catatan_pa_progress (user)"],
  }));
}, (app) => {
  app.delete(app.findCollectionByNameOrId("catatan_pa_progress"));
});
