/// <reference path="../pb_data/types.d.ts" />

// Muat soal UKMPPD Catatan DM (content/soal-dm) sekali setiap PocketBase dijalankan, seperti materi.pb.js.
// Bukan migrasi: deploy/update-medcoel.sh menolak migrasi yang mengubah jumlah baris tabel questions.
cronAdd("medcoelSoalDm", "* * * * *", () => {
  // MEDCOEL_SOAL_DM=0 mematikan pemuatan (dipakai tes API di CI, yang mengandaikan bank soal kosong).
  if ($os.getenv("MEDCOEL_SOAL_DM") === "0" || $app.store().get("soalDmDimuat")) return;
  $app.store().set("soalDmDimuat", true);
  try {
    require(`${__hooks}/lib/soalDmIsi.js`).muat($app);
  } catch (err) {
    console.log("[soal-dm] gagal memuat soal: " + err);
  }
});
