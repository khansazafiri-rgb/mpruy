/// <reference path="../pb_data/types.d.ts" />

// Batas laju yang aman untuk satu jaringan kampus.
//
// PocketBase menghitung batas per alamat IP. Mahasiswa di Wi-Fi kampus (atau operator seluler dengan CGNAT) keluar
// lewat satu IP, jadi batas lama (login 20 per 5 menit, pendaftaran 10 per jam, semua API 600 per menit) habis oleh
// satu kelas. Batas per IP dilonggarkan untuk sekitar 100-150 orang sekaligus; perlindungan terhadap satu akun atau
// satu email pindah ke hitungan per akun: lib/loginGuard.js (login) dan signup.pb.js (kode email).
// Login superuser tetap memakai aturan lama "*:auth" (20 per 5 menit).
const BARU = [
  { label: "/api/", audience: "@guest", duration: 60, maxRequests: 1200 },
  { label: "/api/", audience: "@auth", duration: 60, maxRequests: 3000 },
  { label: "users:auth", audience: "@guest", duration: 300, maxRequests: 150 },
  { label: "/api/medcoel/signup/", audience: "@guest", duration: 600, maxRequests: 1500 },
  { label: "POST /api/medcoel/signup/start", audience: "@guest", duration: 3600, maxRequests: 200 },
  { label: "POST /api/medcoel/signup/resend", audience: "@guest", duration: 3600, maxRequests: 100 },
  { label: "/api/medcoel/password/", audience: "", duration: 3600, maxRequests: 200 },
  { label: "/api/medcoel/upload/", audience: "", duration: 600, maxRequests: 400 },
];
const LAMA = [
  { label: "/api/", audience: "", duration: 60, maxRequests: 600 },
  { label: "/api/medcoel/signup/", audience: "@guest", duration: 600, maxRequests: 60 },
  { label: "POST /api/medcoel/signup/start", audience: "@guest", duration: 3600, maxRequests: 10 },
  { label: "POST /api/medcoel/signup/resend", audience: "@guest", duration: 3600, maxRequests: 10 },
  { label: "/api/medcoel/password/", audience: "", duration: 3600, maxRequests: 20 },
  { label: "/api/medcoel/upload/", audience: "", duration: 600, maxRequests: 60 },
];

migrate((app) => {
  const settings = app.settings();
  const label = BARU.map((r) => r.label);
  // Aturan lain (termasuk yang ditambah admin) dibiarkan.
  const lain = settings.rateLimits.rules.filter((r) => label.indexOf(r.label) < 0)
    .map((r) => ({ label: r.label, audience: r.audience, duration: r.duration, maxRequests: r.maxRequests }));
  settings.rateLimits.rules = lain.concat(BARU);
  app.save(settings);
}, (app) => {
  const settings = app.settings();
  const label = BARU.map((r) => r.label);
  const lain = settings.rateLimits.rules.filter((r) => label.indexOf(r.label) < 0)
    .map((r) => ({ label: r.label, audience: r.audience, duration: r.duration, maxRequests: r.maxRequests }));
  settings.rateLimits.rules = lain.concat(LAMA);
  app.save(settings);
});
