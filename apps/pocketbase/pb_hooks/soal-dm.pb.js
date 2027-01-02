/// <reference path="../pb_data/types.d.ts" />

// Soal UKMPPD per bab/butir Catatan Dokter Muda (lib/soalDm.js). Wajib login.
routerAdd("GET", "/api/medcoel/catatan-dm/soal/{bab}", (e) => {
  const m = require(`${__hooks}/lib/soalDm.js`);
  const user = m.user(e);
  return e.json(200, m.ringkas(e.app, user, e.request.pathValue("bab")));
});
routerAdd("POST", "/api/medcoel/catatan-dm/soal/{bab}/mulai", (e) => {
  const m = require(`${__hooks}/lib/soalDm.js`);
  const u = require(`${__hooks}/lib/util.js`);
  const user = m.user(e);
  return e.json(200, m.mulai(e.app, user, e.request.pathValue("bab"), u.body(e)));
});
