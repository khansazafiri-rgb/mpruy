// Pemutar MedCoel: fungsi murni (tanpa React/DOM) supaya bisa dites.

export const RATES = [0.5, 0.75, 1, 1.25, 1.5, 1.75, 2];
export const SKIP = 10;

/** 1.25 -> "1,25×" */
export const rateLabel = (r) => `${String(r).replace('.', ',')}×`;

/** Detik untuk melanjutkan. Baru sebentar, atau sudah hampir habis = mulai dari awal. */
export function resumeAt(p) {
  if (!p || !(p.duration > 0)) return 0;
  return p.position < 10 || p.position >= p.duration * 0.95 ? 0 : Math.floor(p.position);
}

/** Progres di perangkat dan di akun: posisi diambil dari yang paling baru, status selesai dari mana pun. */
export function newest(local, server) {
  if (!local || !server) return local || server || null;
  const n = local.at > server.at ? local : server;
  return { ...n, done: !!(local.done || server.done) };
}

/** Detik yang benar-benar terputar di antara dua `timeupdate`. Lompatan (geser, +10 dtk) tidak dihitung. */
export function playedBetween(before, now, rate = 1) {
  const d = now - before;
  return d > 0 && d <= 2 * Math.max(1, rate) ? d : 0;
}

/** Letak jari/kursor pada garis waktu, 0..1. `turned` = pemutar diputar 90° searah jarum jam (layar penuh mendatar di HP tegak). */
export function railFraction(x, y, rect, turned) {
  const n = turned ? (y - rect.top) / rect.height : (x - rect.left) / rect.width;
  return Number.isFinite(n) ? Math.min(1, Math.max(0, n)) : 0;
}

/** Ketukan di sepertiga kiri/kanan -> -1 / 1, di tengah -> 0. */
export const tapSide = (f) => (f < 1 / 3 ? -1 : f > 2 / 3 ? 1 : 0);

/** Kode galat <video> -> jenis pesan. */
export const errorKind = (code, online = true) => (!online ? 'offline' : code === 4 || code === 3 ? 'berkas' : 'jaringan');
