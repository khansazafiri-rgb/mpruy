/// <reference path="../pb_data/types.d.ts" />

// Video pembelajaran: satu video utama per BAB (subject_videos, sudah ada) dan per butir Catatan DM (dm_videos, baru).
// Yang disimpan hanya tautan dan metadata; berkas videonya tidak pernah masuk database atau git.
//
//   subject_videos   ditambah 3 kolom opsional (poster, duration, media). Baris, id, dan aturan akses lama TIDAK berubah.
//   dm_videos        video per butir; kuncinya id butir di content/catatan-dm (mis. p26-kvs-t02), bukan judul. Satu URL boleh
//                    dipakai banyak butir. Hanya admin yang bisa membaca koleksinya; siswa lewat /api/medcoel/catatan-dm/video.
//   video_mappings   video yang belum jelas milik BAB/butir mana, menunggu admin memastikan.
//   video_progress   posisi terakhir dan status selesai per siswa per video. Hanya lewat /api/medcoel/video/progress.
//
// `media` = sidik alamat video (lib/video.js). Video yang sama di beberapa butir punya media yang sama, jadi progresnya ikut sama.
migrate((app) => {
  const ADMIN = "@request.auth.role = 'admin'";
  const URL = "^https://.+";
  const stamps = [
    { name: "created", type: "autodate", onCreate: true, onUpdate: false },
    { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
  ];
  const meta = [
    { name: "poster", type: "text", max: 500, pattern: "^(https://.+)?$" },
    { name: "duration", type: "number", onlyInt: true, min: 0 },
  ];

  const sv = app.findCollectionByNameOrId("subject_videos");
  sv.fields.add(new TextField({ name: "poster", max: 500, pattern: "^(https://.+)?$" }));
  sv.fields.add(new NumberField({ name: "duration", onlyInt: true, min: 0 }));
  sv.fields.add(new TextField({ name: "media", max: 64 }));
  sv.indexes = sv.indexes.concat(["CREATE INDEX idx_subject_videos_chapter ON subject_videos (chapter)"]);
  app.save(sv);
  // Isi `media` baris lama langsung di tabel: tanggal `updated`, URL, dan judulnya tidak tersentuh.
  const video = require(`${__hooks}/lib/video.js`);
  app.findAllRecords("subject_videos").forEach((r) => {
    app.db().newQuery("UPDATE subject_videos SET media = {:m} WHERE id = {:id}").bind({ m: video.mediaOf(r.getString("url")), id: r.id }).execute();
  });

  app.save(new Collection({
    name: "dm_videos",
    type: "base",
    listRule: ADMIN, viewRule: ADMIN, createRule: ADMIN, updateRule: ADMIN, deleteRule: ADMIN,
    fields: [
      { name: "butir", type: "text", required: true, max: 64, pattern: "^[a-z0-9]+(-[a-z0-9]+)*$" },
      { name: "title", type: "text", required: true, max: 200 },
      { name: "url", type: "text", required: true, max: 500, pattern: URL },
      { name: "order", type: "number", onlyInt: true, min: 0 },
      { name: "hidden", type: "bool" },
      { name: "media", type: "text", max: 64 },
    ].concat(meta, stamps),
    indexes: ["CREATE UNIQUE INDEX idx_dm_videos_butir_url ON dm_videos (butir, url)"],
  }));

  app.save(new Collection({
    name: "video_mappings",
    type: "base",
    listRule: ADMIN, viewRule: ADMIN, createRule: ADMIN, updateRule: ADMIN, deleteRule: ADMIN,
    fields: [
      { name: "kind", type: "select", required: true, maxSelect: 1, values: ["bab", "dm"] },
      { name: "title", type: "text", required: true, max: 200 },
      { name: "url", type: "text", required: true, max: 500, pattern: URL },
      { name: "code", type: "text", max: 120 }, // kode apa adanya dari berkas impor, bila ada
      { name: "suggestion", type: "text", max: 64 }, // tebakan id BAB/butir; tidak pernah dipasang tanpa persetujuan admin
    ].concat(meta, stamps),
    indexes: ["CREATE UNIQUE INDEX idx_video_mappings_row ON video_mappings (kind, url, title)"],
  }));

  app.save(new Collection({
    name: "video_progress",
    type: "base",
    listRule: null, viewRule: null, createRule: null, updateRule: null, deleteRule: null,
    fields: [
      { name: "user", type: "relation", required: true, maxSelect: 1, collectionId: app.findCollectionByNameOrId("users").id, cascadeDelete: true },
      { name: "media", type: "text", required: true, max: 64 },
      { name: "kind", type: "select", required: true, maxSelect: 1, values: ["bab", "dm"] },
      { name: "video", type: "text", required: true, max: 15 }, // baris video yang terakhir dibuka, untuk "lanjut menonton"
      { name: "position", type: "number", min: 0 },
      { name: "duration", type: "number", min: 0 },
      { name: "watched", type: "number", min: 0 }, // detik yang benar-benar diputar, bukan dilompati
      { name: "done", type: "bool" },
    ].concat(stamps),
    indexes: ["CREATE UNIQUE INDEX idx_video_progress_user_media ON video_progress (user, media)"],
  }));
}, (app) => {
  ["video_progress", "video_mappings", "dm_videos"].forEach((n) => app.delete(app.findCollectionByNameOrId(n)));
  const sv = app.findCollectionByNameOrId("subject_videos");
  sv.indexes = sv.indexes.filter((x) => x.indexOf("idx_subject_videos_chapter") < 0);
  ["poster", "duration", "media"].forEach((n) => sv.fields.removeByName(n));
  app.save(sv);
});
