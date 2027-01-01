/// <reference path="../pb_data/types.d.ts" />

// VIDEO PEMBELAJARAN. Alamat video hanya dikirim ke akun yang sudah masuk dan aktif, lewat catatan yang memang boleh ia buka:
//   BAB preklinik  -> ikut /subjects/{slug} dan /chapters/{id}/notes (learn.pb.js)
//   butir DM       -> /catatan-dm/video/{butir} (penanda saja: /catatan-dm/video)
// Lihat docs/VIDEO_PEMBELAJARAN.md.

onRecordValidate((e) => {
  require(`${__hooks}/lib/video.js`).prepare(e.record);
  e.next();
}, "subject_videos", "dm_videos");

routerAdd("GET", "/api/medcoel/catatan-dm/video", (e) => {
  const user = require(`${__hooks}/lib/util.js`).requireUser(e);
  require(`${__hooks}/lib/catatanDm.js`).noStore(e);
  return e.json(200, require(`${__hooks}/lib/video.js`).dmMarks(e.app, user));
});

routerAdd("GET", "/api/medcoel/catatan-dm/video/{butir}", (e) => {
  const user = require(`${__hooks}/lib/util.js`).requireUser(e);
  const butir = e.request.pathValue("butir");
  if (!require(`${__hooks}/lib/catatanDmCore.js`).isId(butir)) throw new NotFoundError("Butir tidak ditemukan.");
  require(`${__hooks}/lib/catatanDm.js`).noStore(e);
  return e.json(200, { butir: butir, videos: require(`${__hooks}/lib/video.js`).ofButir(e.app, user, butir) });
});

routerAdd("PUT", "/api/medcoel/video/progress", (e) => {
  const u = require(`${__hooks}/lib/util.js`);
  const user = u.requireUser(e);
  return e.json(200, require(`${__hooks}/lib/video.js`).saveProgress(e.app, user, u.body(e)));
}, $apis.bodyLimit(4096));

routerAdd("POST", "/api/medcoel/admin/video/import", (e) => {
  const u = require(`${__hooks}/lib/util.js`);
  u.requireAdmin(e);
  return e.json(200, require(`${__hooks}/lib/video.js`).importRows(e.app, u.body(e)));
}, $apis.bodyLimit(2 << 20));

routerAdd("POST", "/api/medcoel/admin/video/mappings", (e) => {
  const u = require(`${__hooks}/lib/util.js`);
  u.requireAdmin(e);
  return e.json(200, require(`${__hooks}/lib/video.js`).linkMappings(e.app, u.body(e)));
}, $apis.bodyLimit(1 << 20));
