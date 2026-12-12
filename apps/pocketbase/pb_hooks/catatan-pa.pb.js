/// <reference path="../pb_data/types.d.ts" />

// CATATAN EKSKLUSIF KAMPUS (Patologi Anatomi "pa" dan Patologi Klinik "pk"), hanya mahasiswa FK Universitas Airlangga.
// Setiap endpoint memeriksa kampus akun di server (lib/catatanPa.js guard); akun lain mendapat 403.
// Data ada di content/catatan-pa, content/catatan-pk, dan content/catatan-pk-praktikum (video; bukan folder publik). Gambar dilayani lewat /aset/ dengan pemeriksaan yang sama.
// Alamat baru: /api/medcoel/catatan/{mk}/...  (mk = pa | pk). Alamat lama /api/medcoel/catatan-pa/... tetap hidup sebagai
// alias Patologi Anatomi supaya halaman yang masih memakai versi web lama tidak rusak.
// Handler PocketBase terisolasi: tiap handler memuat modulnya sendiri.

// ---- alamat baru, per mata kuliah ----
routerAdd("GET", "/api/medcoel/catatan/{mk}/skimming/{paket}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.skimming(e.request.pathValue("mk"), e.request.pathValue("paket")), 300); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/akses", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, () => { pa.index(mk); return { ok: true, mk: mk }; }); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/index", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, () => pa.index(mk), 300); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/cari-indeks", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, () => pa.searchIndex(mk), 300); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/bab/{id}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, () => pa.chapter(mk, e.request.pathValue("id")), 300); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/soal/{id}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, () => pa.soal(mk, e.request.pathValue("id")), 300); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/praktikum/{n}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, () => pa.praktikum(mk, e.request.pathValue("n")), 300); });
// Praktikum berbasis video (mis. Patologi Klinik): daftar modul, satu modul, dan berkas media bertoken (Range/seek).
routerAdd("GET", "/api/medcoel/catatan/{mk}/praktikum-video", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, () => pa.praktikumVideoList(mk), 60); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/praktikum-video/{id}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, (user) => pa.praktikumVideo(user, mk, e.request.pathValue("id"))); });
// <video> tidak bisa mengirim header Authorization: token ada di query (?t=), diperiksa di pvMedia (akun, modul, kampus).
routerAdd("GET", "/api/medcoel/catatan/{mk}/media/{id}/{file}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.pvMedia(e, e.request.pathValue("mk"), e.request.pathValue("id"), e.request.pathValue("file")); });
routerAdd("GET", "/api/medcoel/catatan/{mk}/progres", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); const mk = e.request.pathValue("mk"); return pa.handle(e, (user) => pa.getProgress(user, e.app, mk)); });
routerAdd("PUT", "/api/medcoel/catatan/{mk}/progres", (e) => {
  const pa = require(`${__hooks}/lib/catatanPa.js`);
  const u = require(`${__hooks}/lib/util.js`);
  const mk = e.request.pathValue("mk");
  return pa.handle(e, (user) => pa.putProgress(user, e.app, u.body(e), mk));
});
routerAdd("GET", "/api/medcoel/catatan/{mk}/aset/{path...}", (e) => {
  const pa = require(`${__hooks}/lib/catatanPa.js`);
  pa.guard(e);
  return pa.asset(e, e.request.pathValue("mk"), e.request.pathValue("path"));
});

// ---- alamat lama (alias Patologi Anatomi) ----
routerAdd("GET", "/api/medcoel/catatan-pa/akses", (e) => require(`${__hooks}/lib/catatanPa.js`).handle(e, () => ({ ok: true })));
routerAdd("GET", "/api/medcoel/catatan-pa/index", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.index('pa'), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/cari-indeks", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.searchIndex('pa'), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/bab/{id}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.chapter('pa', e.request.pathValue("id")), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/soal/{id}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.soal('pa', e.request.pathValue("id")), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/praktikum/{n}", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, () => pa.praktikum('pa', e.request.pathValue("n")), 300); });
routerAdd("GET", "/api/medcoel/catatan-pa/progres", (e) => { const pa = require(`${__hooks}/lib/catatanPa.js`); return pa.handle(e, (user) => pa.getProgress(user, e.app, 'pa')); });
routerAdd("PUT", "/api/medcoel/catatan-pa/progres", (e) => {
  const pa = require(`${__hooks}/lib/catatanPa.js`);
  const u = require(`${__hooks}/lib/util.js`);
  return pa.handle(e, (user) => pa.putProgress(user, e.app, u.body(e), 'pa'));
});
routerAdd("GET", "/api/medcoel/catatan-pa/aset/{path...}", (e) => {
  const pa = require(`${__hooks}/lib/catatanPa.js`);
  pa.guard(e);
  return pa.asset(e, 'pa', e.request.pathValue("path"));
});

