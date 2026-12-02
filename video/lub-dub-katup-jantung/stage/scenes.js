// Urutan adegan (t = detik video = detik narasi). SATU fase siklus (cycle.js) menggerakkan semua katup, tekanan, aliran, getaran, dan bunyi S1/S2.
// Orientasi tetap: jantung kanan di KIRI layar, jantung kiri di KANAN layar (tampak depan). Empat ruang dan empat katup selalu di posisi yang sama.
import { f1, clamp, lerp, sm, eo, K, T, tw, op, chip, tag, callout, caption, iris, camG, ka, raka } from './common.js';
import { heartSvg, hpt } from './heart.js';
import { phi, pOf, recentEvent, CYC } from './cycle.js';
import { pressureBars, timeline } from './panels.js';
import { rakaListen, listenSvg } from './rk.js';
const H0 = { x: 540, y: 770, sc: 1.2 }, hp = (lx, ly) => hpt(lx, ly, H0);
const mixU = (a, b, p) => (p < 0.5 ? op(1 - p * 2, a) : '') + (p >= 0.5 ? op((p - 0.5) * 2, b) : '');
const SLOW = (t) => (t >= 7.9 && t < 54.25) || (t >= 69.2 && t < 84.3);
const roomBg = `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F2EFE6"/><rect x="-200" y="1290" width="1500" height="1200" fill="#DDCDB1"/><rect x="-200" y="1276" width="1500" height="16" fill="#C9B796"/><circle cx="120" cy="620" r="190" fill="#EADFC4" opacity=".7"/>`;
const creamBg = `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F7F2E4"/>`;
// ------------------------------------------------------------------ A. HOOK (0 - 7,9)
function sceneHook(t, out) {
  const st = rakaListen(t < 5 ? 'berpikir' : 'netral', t, { gazeY: 0.9 }), L = listenSvg(st, t, 540, 395, 1.15, 'rH');
  const zu = sm((t - 5.6) / 1.7), z = 1 + 0.9 * zu, cx = lerp(540, L.chest[0], zu), cy = lerp(960, L.chest[1], zu);
  out.A += camG(roomBg + L.svg, z, cx, cy, 540, 960);
  out.chest = L.chest;
  out.U += chip(['APA YANG BUNYI', '“LUB-DUB”?'], t, 0.3, 7.3, { size: 58, bg: K.red, fg: '#fff' });
  const ev = recentEvent(t, 0.38);
  if (ev && t < 7.6) { const a = clamp(1 - ev.age / 0.38) * (0.5 + 0.5 * ev.level), s1 = ev.kind === 'S1'; out.U += tag(s1 ? 'LUB' : 'DUB', 800, s1 ? 960 : 1040, a, { size: 46, bg: s1 ? K.s1 : K.s2, fg: '#fff' }); }
}
// ------------------------------------------------------------------ B. JANTUNG (6,9 - 84,6)
function sceneHeart(t, out) {
  // mode katup (contoh patologi diberi label eksplisit)
  const mode = t >= 70.7 && t < 73.3 ? 'AS' : t >= 73.35 && t < 79.9 ? 'MR' : 'normal';
  const ev6 = t >= 54.3 && t < 69.2 ? recentEvent(t, 0.4) : null, hl = ev6 ? (ev6.kind === 'S1' ? ['TV', 'MV'] : ['PV', 'AoV']) : [];
  out.A += creamBg + heartSvg(t, { ...H0, mode, hl });
  let u = '';
  const a = (t0, t1, f = 0.3) => ka(t, t0, t1, f);
  // ---- adegan 2: pengisian
  u += chip(['PENGISIAN: SERAMBI', 'MENGALIRKAN DARAH KE BILIK'], t, 8.15, 14.1, { size: 46 });
  u += tag('TAMPAK DEPAN: JANTUNG KANAN DI KIRI LAYAR', 540, 506, a(8.3, 13.9), { size: 28, bg: '#FFF8E0' });
  u += tag('KANAN', 112, 830, a(8.3, 13.9), { size: 32 }) + tag('KIRI', 968, 830, a(8.3, 13.9), { size: 32 });
  u += tag('SERAMBI', 540, 626, a(8.6, 13.9), { size: 28 }) + tag('BILIK', 540, 930, a(9.4, 13.9), { size: 28 });
  u += chip(['KATUP AV TERBUKA'], t, 14.15, 18.3, { size: 56 });
  u += callout('MITRAL', 880, 640, 733, 753, a(14.44, 18.3, 0.25), { size: 34, col: K.valveD, ex: 880 - tw('MITRAL', 34) / 2 - 23 });
  u += callout('TRIKUSPID', 195, 640, 352, 753, a(15.02, 18.3, 0.25), { size: 34, col: K.valveD, ex: 195 + tw('TRIKUSPID', 34) / 2 + 23 });
  // ---- adegan 3: S1
  u += chip(['BILIK BERKONTRAKSI:', 'TEKANAN NAIK'], t, 18.4, 21.45, { size: 48 });
  u += chip(['KATUP AV MENUTUP'], t, 21.5, 25.1, { size: 56 });
  u += chip(['S1 — AWAL SISTOL'], t, 25.12, 33.0, { size: 58, bg: K.s1, fg: '#fff' });
  u += tag('GETARAN MENYEBAR', 540, 506, a(25.15, 28.5, 0.3), { size: 30, bg: '#E6FBF7', fg: K.waveD });
  u += tag('SEMUA KATUP SESAAT TERTUTUP', 540, 506, a(33.1, 35.9, 0.3), { size: 30, bg: '#FFF8E0' });
  // ---- adegan 4: ejeksi
  u += chip(['TEKANAN BILIK > PEMBULUH KELUAR'], t, 33.14, 35.85, { size: 42 });
  u += chip(['EJEKSI'], t, 35.9, 40.8, { size: 66, bg: K.gold, fg: K.navy });
  u += callout('KATUP AORTA', 850, 520, 608, 710, a(35.4, 40.8, 0.25), { size: 32, col: K.valveD, ex: 850 - tw('KATUP AORTA', 32) / 2 - 23 });
  u += callout('KATUP PULMONAL', 235, 520, 501, 710, a(36.0, 40.8, 0.25), { size: 32, col: K.valveD, ex: 235 + tw('KATUP PULMONAL', 32) / 2 + 23 });
  u += tag('KATUP AV TETAP TERTUTUP', 540, 960, a(36.2, 40.6, 0.3), { size: 28, bg: '#FFF8E0' });
  // ---- adegan 5: S2
  u += chip(['BILIK RELAKSASI:', 'TEKANAN TURUN'], t, 40.85, 44.2, { size: 48 });
  u += chip(['ALIRAN BALIK SESAAT', '→ KATUP MENUTUP'], t, 44.25, 49.4, { size: 48 });
  u += chip(['S2 — AWAL DIASTOL'], t, 49.47, 52.6, { size: 58, bg: K.s2, fg: '#fff' });
  u += chip(['BILIK TERISI KEMBALI'], t, 52.65, 54.3, { size: 54 });
  // ---- adegan 6: dengar dan lihat
  u += chip(['S1 → SISTOL → S2', '→ DIASTOL → S1'], t, 54.4, 62.6, { size: 54 });
  u += chip(['BUNYI TAMBAHAN: ANTARA S1–S2', 'ATAU SETELAH S2'], t, 62.7, 69.1, { size: 46 });
  u += tag('KECEPATAN ISTIRAHAT', 540, 448, a(54.4, 69.1, 0.3), { size: 28, bg: '#E3F7EE', fg: '#17714F' });
  // ---- adegan 7: patologi
  u += chip(['A. KATUP NORMAL:', 'BUKAAN MEMADAI'], t, 69.2, 70.65, { size: 48 });
  u += chip(['B. CONTOH: STENOSIS', 'KATUP AORTA'], t, 70.7, 73.3, { size: 50, bg: '#FFE7CC', fg: '#7A3E00' });
  u += chip(['C. CONTOH: REGURGITASI', 'KATUP MITRAL'], t, 73.35, 76.55, { size: 50, bg: '#FFE7CC', fg: '#7A3E00' });
  u += chip(['ALIRAN + GETARAN BERUBAH', '→ BISING JANTUNG'], t, 76.6, 79.85, { size: 48 });
  u += chip(['SATU BUNYI TAMBAHAN', 'BELUM CUKUP UNTUK DIAGNOSIS'], t, 79.95, 84.25, { size: 46, bg: K.gold, fg: K.navy });
  u += callout('BUKAAN SEMPIT', 895, 540, 608, 710, a(70.8, 73.2, 0.25), { size: 30, col: '#9C6A00', ex: 895 - tw('BUKAAN SEMPIT', 30) / 2 - 23 });
  u += tag('JET CEPAT + TURBULEN', 880, 610, a(71.0, 73.2, 0.3), { size: 28, bg: '#FFF1DE', fg: '#7A3E00' });
  u += callout('KATUP TIDAK MENUTUP RAPAT', 800, 640, 733, 753, a(73.45, 76.45, 0.25), { size: 28, col: '#9C6A00', ex: 800 - tw('KATUP TIDAK MENUTUP RAPAT', 28) / 2 - 23 });
  u += tag('ALIRAN BALIK KE SERAMBI SAAT SISTOL', 640, 506, a(73.8, 76.5, 0.3), { size: 26, bg: '#FFF1DE', fg: '#7A3E00' });
  u += tag('ALIRAN TURBULEN + GETARAN → BISING', 600, 506, a(76.7, 79.8, 0.3), { size: 26, bg: '#FFF1DE', fg: '#7A3E00' });
  u += tag('CONTOH — BUKAN SEMUA STENOSIS/REGURGITASI SAMA', 540, 440, a(70.8, 79.85, 0.4) * 0, { size: 24 });
  // ---- penanda kecepatan
  u += tag('ILUSTRASI DIPERLAMBAT', 540, 448, SLOW(t) ? ka(t, 7.95, 84.25, 0.4) * (t >= 8.15 && t < 14.1 ? 0 : 1) : 0, { size: 28, bg: '#FFF1C2' });
  
  // ---- panel bawah: batang tekanan (adegan 2-5, A, akhir) atau garis waktu (adegan 6, B/C, bising)
  const showBars = (t >= 8.0 && t < 54.3) || (t >= 69.2 && t < 70.7) || t >= 79.95, bandB = t >= 70.7 && t < 73.3, bandC = t >= 73.35 && t < 79.95;
  if (showBars) u += pressureBars(t, clamp((t - 8.0) / 0.4), { mode });
  if (t >= 54.3 && t < 69.2) u += timeline(t, ka(t, 54.3, 69.2, 0.3));
  if (bandB) u += timeline(t, 1, { noMark: true, band: [0.09, 0.30], bandTxt: 'BISING EJEKSI: TENGAH SISTOL (CONTOH)' });
  if (bandC) u += timeline(t, 1, { noMark: true, band: [0.0, 0.33], bandTxt: 'BISING HOLOSISTOLIK: SEPANJANG SISTOL (CONTOH)' });
  out.U += u;
}
// ------------------------------------------------------------------ C. KEMBALI KE RAKA (84,3 - 91,1)
function sceneEnd(t, out) {
  const st = rakaListen(t < 89.2 ? 'berpikir' : 'senang', t, { gazeY: 0.8 }), L = listenSvg(st, t, 330, 512, 1.0, 'rE');
  const ev = recentEvent(t, 0.4), hl = ev ? (ev.kind === 'S1' ? ['TV', 'MV'] : ['PV', 'AoV']) : [];
  out.A += roomBg + L.svg + `<g>${heartSvg(t, { x: 800, y: 760, sc: 0.64, hl, uid: 'e' })}</g>`;
  let u = chip(['WAKTU · LOKASI ·', 'PEMERIKSAAN LAIN'], t, 85.4, 89.3, { size: 54 });
  if (ev) { const s1 = ev.kind === 'S1'; u += tag(s1 ? 'S1' : 'S2', 800, 1010, clamp(1 - ev.age / 0.4), { size: 44, bg: s1 ? K.s1 : K.s2, fg: '#fff' }); }
  u += timeline(t, 1);
  out.U += u;
}
export async function frame(t) {
  const out = { A: '', U: '' };
  const S = { hook: { A: '', U: '' }, he: { A: '', U: '' }, en: { A: '', U: '' } };
  if (t < 8.0) sceneHook(t, S.hook);
  if (t >= 6.9 && t < 84.95) sceneHeart(t, S.he);
  if (t >= 84.2) sceneEnd(t, S.en);
  const cross = (a, b, t0, d, cx, cy, id) => { const p = (t - t0) / d; return { A: iris(a.A, b.A, cx, cy, p, id), U: mixU(a.U, b.U, p) }; };
  let r;
  if (t < 6.9) r = S.hook;
  else if (t < 7.9) r = cross(S.hook, S.he, 6.9, 1.0, 540, 960, 'i1');
  else if (t < 84.2) r = S.he;
  else if (t < 84.9) r = cross(S.he, S.en, 84.2, 0.7, 540, 770, 'i2');
  else r = S.en;
  out.A = r.A; out.U = r.U + caption(t);
  const fl = clamp(1 - Math.abs(t - 7.9) / 0.09); if (fl > 0) out.U += `<rect x="0" y="0" width="1080" height="1920" fill="#fff" opacity="${f1(0.55 * fl * 100) / 100}"/>`;
  return out;
}
