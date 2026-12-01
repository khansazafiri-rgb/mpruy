/// <reference path="../pb_data/types.d.ts" />

// CATATAN PATOLOGI ANATOMI, akses eksklusif mahasiswa FK Universitas Airlangga.
// Setiap endpoint memeriksa kampus akun di server (lib/catatanPa.js guard); akun lain mendapat 403.
// Data ada di content/catatan-pa (bukan folder publik). Gambar dilayani lewat /aset/ dengan pemeriksaan yang sama.
// Handler PocketBase terisolasi: tiap handler memuat modulnya sendiri.
routerAdd("GET", "/api/medcoel/catatan-pa/akses", (e) => require(`${__hooks}/lib/catatanPa.js`).handle(e, () => ({ ok: true })));
routerAdd("GET", "/api/medcoel/catatan-pa/index", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.index(), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/cari-indeks", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.searchIndex(), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/bab/{id}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.chapter(e.request.pathValue("id")), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/soal/{id}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.soal(e.request.pathValue("id")), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/praktikum/{n}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.praktikum(e.request.pathValue("n")), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/progres", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, (user) => pa.getProgress(user, e.app)); });
routerAdd("PUT", "/api/medcoel/catatan-pa/progres", (e) => {
  const pa = require(`${__hooks}/lib/catatanPa.js`);
  const u = require(`${__hooks}/lib/util.js`);
  return pa.handle(e, (user) => pa.putProgress(user, e.app, u.body(e)));
});
routerAdd("GET", "/api/medcoel/catatan-pa/aset/{path...}", (e) => {
  const pa = require(`${__hooks}/lib/catatanPa.js`);
  pa.guard(e);
  return pa.asset(e, e.request.pathValue("path"));
});
