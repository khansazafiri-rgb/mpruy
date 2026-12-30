/// <reference path="../pb_data/types.d.ts" />

// Login: paling banyak 10 password salah per akun dari satu IP dalam 15 menit (lib/loginGuard.js).
onRecordAuthWithPasswordRequest((e) => {
  const g = require(`${__hooks}/lib/loginGuard.js`);
  const store = e.app.store();
  // Akun yang dikenal memakai id-nya, jadi Login ID dan email berbagi satu hitungan.
  const key = g.keyOf(e.record ? e.record.id : e.identity, e.realIP());
  if (!g.attempt(store, key, Date.now())) {
    throw new TooManyRequestsError("Password salah terlalu sering. Tunggu 15 menit atau pakai Lupa password.");
  }
  e.next();
  g.reset(store, key);
}, "users");

cronAdd("medcoelLoginGuard", "*/30 * * * *", () => {
  require(`${__hooks}/lib/loginGuard.js`).sweep($app.store(), Date.now());
});
