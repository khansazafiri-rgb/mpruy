// Batas tebak password per akun dari satu alamat IP. Batas per IP saja tidak cukup: satu kampus berbagi satu IP.
// Kunci = akun + IP, supaya orang di jaringan lain tidak bisa mengunci akun milik orang lain.
const PREFIX = "login_gagal:";
const MAX = 10;
const WINDOW_MS = 15 * 60 * 1000;

const keyOf = (identity, ip) => PREFIX + String(identity || "").trim().toLowerCase().slice(0, 200) + "|" + (ip || "");

function parse(raw, now) {
  const [n, until] = String(raw || "").split("|").map(Number);
  return until > now ? { n, until } : { n: 0, until: now + WINDOW_MS };
}

// Dihitung sebelum password diperiksa, supaya percobaan serentak tidak lolos. Mengembalikan false bila sudah penuh.
function attempt(store, key, now) {
  let n = 0;
  store.setFunc(key, (old) => {
    const s = parse(old, now);
    n = s.n + 1;
    return n + "|" + s.until;
  });
  return n <= MAX;
}

const reset = (store, key) => store.remove(key);

function sweep(store, now) {
  const all = store.getAll();
  Object.keys(all).forEach((k) => {
    if (k.indexOf(PREFIX) === 0 && !(Number(String(all[k]).split("|")[1]) > now)) store.remove(k);
  });
}

module.exports = { MAX, WINDOW_MS, keyOf, attempt, reset, sweep };
