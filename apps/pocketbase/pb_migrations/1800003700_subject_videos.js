/// <reference path="../pb_data/types.d.ts" />

// Video pembelajaran per mata kuliah, boleh dikaitkan ke satu BAB. Yang disimpan hanya tautannya (YouTube, atau berkas
// .mp4/.webm lewat https), bukan berkas videonya. Siswa aktif hanya melihat yang tidak disembunyikan; hanya admin yang menulis.
migrate((app) => {
  const subjects = app.findCollectionByNameOrId("subjects");
  const chapters = app.findCollectionByNameOrId("chapters");
  const ADMIN = "@request.auth.role = 'admin'";
  const READ = "(@request.auth.id != '' && @request.auth.disabled = false && hidden = false && subject.hidden = false && chapter.hidden != true) || " + ADMIN;
  app.save(new Collection({
    name: "subject_videos",
    type: "base",
    listRule: READ,
    viewRule: READ,
    createRule: ADMIN,
    updateRule: ADMIN,
    deleteRule: ADMIN,
    fields: [
      { name: "subject", type: "relation", required: true, maxSelect: 1, collectionId: subjects.id, cascadeDelete: true },
      { name: "chapter", type: "relation", required: false, maxSelect: 1, collectionId: chapters.id, cascadeDelete: false },
      { name: "title", type: "text", required: true, max: 200 },
      { name: "url", type: "text", required: true, max: 500, pattern: "^https://.+" },
      { name: "order", type: "number", onlyInt: true, min: 0 },
      { name: "hidden", type: "bool" },
      { name: "created", type: "autodate", onCreate: true, onUpdate: false },
      { name: "updated", type: "autodate", onCreate: true, onUpdate: true },
    ],
    indexes: ["CREATE INDEX idx_subject_videos_subject ON subject_videos (subject)"],
  }));
}, (app) => {
  app.delete(app.findCollectionByNameOrId("subject_videos"));
});
