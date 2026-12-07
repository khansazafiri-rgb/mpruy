/// <reference path="../pb_data/types.d.ts" />

// CATATAN DOKTER MUDA (DM): bab bergambar per stase dari katalog SKDI. Wajib login; data ada di content/catatan-dm
// (bukan folder publik) dan gambar dilayani lewat /aset/ dengan pemeriksaan login yang sama.
// Handler PocketBase terisolasi: tiap handler memuat modulnya sendiri.
routerAdd("GET", "/api/medcoel/catatan-dm/index", (e) => { const m = require(`${__hooks}/lib/catatanDm.js`); return m.handle(e, () => m.index(), 300); });
routerAdd("GET", "/api/medcoel/catatan-dm/cari", (e) => { const m = require(`${__hooks}/lib/catatanDm.js`); return m.handle(e, () => m.cari(), 300); });
routerAdd("GET", "/api/medcoel/catatan-dm/glosarium", (e) => { const m = require(`${__hooks}/lib/catatanDm.js`); return m.handle(e, () => m.glosarium(), 300); });
routerAdd("GET", "/api/medcoel/catatan-dm/cakupan", (e) => { const m = require(`${__hooks}/lib/catatanDm.js`); return m.handle(e, () => m.cakupan(), 300); });
routerAdd("GET", "/api/medcoel/catatan-dm/bab/{id}", (e) => { const m = require(`${__hooks}/lib/catatanDm.js`); return m.handle(e, () => m.bab(e.request.pathValue("id")), 300); });
routerAdd("GET", "/api/medcoel/catatan-dm/aset/{path...}", (e) => {
  const m = require(`${__hooks}/lib/catatanDm.js`);
  require(`${__hooks}/lib/util.js`).requireUser(e);
  return m.asset(e, e.request.pathValue("path"));
});
