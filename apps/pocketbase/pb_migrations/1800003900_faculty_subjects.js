/// <reference path="../pb_data/types.d.ts" />

// Mata kuliah per fakultas. `faculty` kosong = katalog kedokteran (semua baris lama, tidak diubah);
// "kedokteran-gigi" / "farmasi" = mata kuliah khususnya. `groupName` = kelompok di halaman Mata kuliah.
migrate((app) => {
  const subjects = app.findCollectionByNameOrId("subjects");
  subjects.fields.add(new TextField({ name: "faculty", max: 40 }));
  subjects.fields.add(new TextField({ name: "groupName", max: 80 }));
  app.save(subjects);
}, (app) => {
  const subjects = app.findCollectionByNameOrId("subjects");
  subjects.fields.removeByName("faculty");
  subjects.fields.removeByName("groupName");
  app.save(subjects);
});
