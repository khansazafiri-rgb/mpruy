// Urutan adegan (t = detik video = detik narasi). Satu model tubuh (Raka resmi + sirkulasi), satu skala indikator (TEKANAN, ALIRAN OTAK), satu model hemodinamik (model.js).
import { f1, clamp, lerp, sm, eo, K, T, tw, op, chip, tag, callout, caption, iris, camG, ka, raka, lerpState, rIdle } from './common.js';
import { sceneHook } from './hook.js';
import { bodySvg, posture, bp, BK } from './body.js';
import { heartSvg, chainSvg } from './heart.js';
import { brainSvg, viewInset } from './brain.js';
import { baroSvg, strips } from './baro.js';
import { gaugePanel, tracePanel, efferentPanel } from './gauges.js';
import { tagA, chipA, legendAV, gravityArrow, arrowG } from './ui.js';
import { P, F, VIGN, SYM, VAG, SCEN, CURVES, POOL } from './model.js';
import { vignette } from './hook.js';
import { standS } from './seat.js';
const mixU = (a, b, p) => (p < 0.5 ? op(1 - p * 2, a) : '') + (p >= 0.5 ? op((p - 0.5) * 2, b) : '');
const HEARTP = bp(214, 470);
// ------------------------------------------------------------------ B. DUDUK vs BERDIRI (6,4 - 18,6)
function sceneBody1(t, out) {
  const s = t < 11.0 ? 0 : sm((t - 11.1) / 1.2), st = rIdle(posture(s, 'netral', { leanPush: 5 }), t);
  const zu = sm((t - 16.6) / 1.7), z = 1 + 1.45 * zu, cx = lerp(540, HEARTP[0], zu), cy = lerp(960, HEARTP[1], zu);
  const w = bodySvg(t, { st, chair: true, chairA: 1 - sm((t - 12.2) / 0.7), t });
  out.A += camG(w, z, cx, cy, 540, 960);
  let u = '';
  u += chip(['DUDUK: DARAH KEMBALI', 'KE JANTUNG LANCAR'], t, 6.6, 10.9, { size: 50 });
  u += chip(['DARAH BERGESER KE BAWAH'], t, 11.0, 15.5, { size: 52 });
  u += chipA('VENOUS RETURN', t, 15.6, 18.4, 1, { size: 54 });
  u += legendAV(ka(t, 7.0, 17.0, 0.4) * 1, 650, 470);
  u += gravityArrow(ka(t, 12.5, 15.6, 0.4), 780, 770, 1200);
  const lx = 150;
  u += tag('TUNGKAI', 560, 1215, ka(t, 14.3, 15.9, 0.25), { size: 30 });
  u += tag('PERUT', 560, 1070, ka(t, 14.85, 15.9, 0.25), { size: 30 });
  u += tag('DARAH MASIH BERGERAK', 400, 405, 0, { size: 30 });
  out.U += u;
}
// ------------------------------------------------------------------ C. JANTUNG (18,0 - 26,4)
function sceneHeart(t, out) {
  out.A += heartSvg(t);
  let u = chainSvg(t);
  u += chip(['PENGISIAN BILIK TURUN', 'VOLUME DIPOMPA IKUT TURUN'], t, 18.5, 23.8, { size: 46 });
  u += chip(['TEKANAN IKUT TURUN SESAAT'], t, 23.85, 25.9, { size: 50 });
  u += tag('garis putus = pengisian sebelum berdiri', 470, 1256, ka(t, 18.6, 25.7, 0.4), { size: 27 });
  u += tag('VENA: KEMBALI', 330, 1200, ka(t, 18.2, 22.5, 0.4), { size: 30 });
  u += tag('AORTA: KELUAR', 605, 470, ka(t, 20.8, 25.7, 0.4), { size: 30, bg: '#fff' });
  u += tag('paru tidak digambar', 790, 1215, ka(t, 18.6, 21.0, 0.4), { size: 26, bg: '#FFF8E0' });
  out.U += u + gaugePanel(t, ka(t, 23.85, 26.2, 0.4), { P: P(t), F: F(t) });
}
// ------------------------------------------------------------------ D. OTAK DAN GEJALA (25,9 - 35,6)
function sceneBrain(t, out) {
  out.A += brainSvg(t);
  let u = '';
  u += chip(['PERFUSI DAPAT TURUN SESAAT'], t, 26.05, 35.0, { size: 48 });
  u += gaugePanel(t, 1, { P: P(t), F: F(t) });
  u += viewInset(t, ka(t, 29.0, 35.5, 0.4), 60, 985);
  u += tag('MELAYANG', 580, 1100, ka(t, 30.8, 32.3, 0.25), { size: 32, bg: '#EFE9FF', fg: '#4D3A9A' });
  u += tag('PANDANGAN MENGGELAP', 580, 1100, ka(t, 32.3, 33.6, 0.25), { size: 32, bg: '#EFE9FF', fg: '#4D3A9A' });
  u += tag('BERKUNANG-KUNANG', 580, 1100, ka(t, 33.65, 35.2, 0.25), { size: 32, bg: '#EFE9FF', fg: '#4D3A9A' });
  u += tag('relatif turun, bukan berhenti', 560, 1252, ka(t, 27.2, 34.8, 0.4), { size: 28, bg: '#FFF8E0' });
  out.U += u;
}
// ------------------------------------------------------------------ E. BAROREFLEKS (35,2 - 46,5)
function sceneBaro(t, out) {
  out.A += baroSvg(t);
  let u = '';
  u += chip(['TUBUH PUNYA KOMPENSASI'], t, 35.2, 37.7, { size: 54 });
  u += chip(['RESEPTOR REGANG MENDETEKSI', 'PENURUNAN TEKANAN'], t, 37.75, 42.6, { size: 46 });
  u += chip(['KE BATANG OTAK'], t, 42.65, 46.2, { size: 56 });
  u += callout('SINUS KAROTIS', 170, 760, 330, 835, ka(t, 38.7, 40.4, 0.25), { size: 32, col: K.affD });
  u += callout('LENGKUNG AORTA', 190, 990, 440, 1045, ka(t, 39.6, 41.8, 0.25), { size: 32, col: K.affD });
  u += callout('RESEPTOR REGANG', 190, 650, 340, 805, ka(t, 37.8, 38.7, 0.25), { size: 30, col: K.affD });
  u += strips(t, ka(t, 40.3, 46.4, 0.4));
  u += tagA('IMPULS AFEREN', 880, 760, ka(t, 40.4, 46.0, 0.3), 1, { size: 28, bg: '#fff', fg: K.affD, arrow: K.affD });
  u += tag('IX / X → NTS', 190, 560, ka(t, 43.4, 46.3, 0.3), { size: 32, bg: K.aff, fg: K.navy });
  u += tag('jalur disederhanakan', 190, 618, ka(t, 43.4, 46.3, 0.3), { size: 26, bg: '#FFF8E0' });
  u += tag('BATANG OTAK', 600, 410, 0, {});
  out.U += u;
}
// ------------------------------------------------------------------ F. KOMPENSASI TERLIHAT (46,0 - 57,3)
function sceneComp(t, out) {
  const st = rIdle(posture(1, t < 54.8 ? 'bingung' : 'lega', { yaw: 0.15 }), t);
  out.A += bodySvg(t, { st, t });
  let u = '';
  u += vignette(t, 0.55 * VIGN(t));
  u += chip(['KOMPENSASI BAROREFLEKS'], t, 46.2, 48.0, { size: 52, bg: K.gold, fg: K.navy });
  u += chip(['DENYUT SEDIKIT LEBIH CEPAT,', 'KONTRAKSI MENGUAT'], t, 48.05, 49.95, { size: 46 });
  u += chip(['PEMBULUH TERTENTU MENYEMPIT'], t, 49.98, 51.8, { size: 50 });
  u += chip(['TEKANAN DAN ALIRAN OTAK', 'BIASANYA KEMBALI TERJAGA'], t, 51.85, 56.9, { size: 46 });
  u += gaugePanel(t, 1, { P: P(t), F: F(t) }, { x: 776, y: 470 });
  u += efferentPanel(t, ka(t, 46.2, 56.9, 0.4), { x: 652, y: 925, sym: SYM(t), vag: VAG(t) });
  u += tagA('DENYUT', 150, 940, ka(t, 48.4, 50.3, 0.25), -1, { size: 30 });
  u += tagA('KONTRAKSI', 150, 1004, ka(t, 48.9, 50.6, 0.25), -1, { size: 28 });
  u += tag('PULIH', 150, 700, ka(t, 55.4, 57.2, 0.3), { size: 32, bg: '#E3F7EE', fg: '#17714F' });
  out.U += u;
}
// ------------------------------------------------------------------ G. PERBANDINGAN PATOLOGI (56,6 - 74,6)
function scenePatho(t, out) {
  const sc = SCEN.find((q) => t >= q.t0 && t < q.t1) || (t >= 67.62 ? SCEN[2] : null), cur = sc ? sc.id : null;
  const bv = cur === 'A' ? sc.bv : 1, vc = sc ? sc.vc : (t > 56.6 ? 0.2 : 0.55);
  const st = rIdle(posture(1, t < 67 ? 'bingung' : 'khawatir', { yaw: 0.15 }), t);
  out.A += bodySvg(t, { st, t, pool: 1, bv: bv, vc: vc, uid: 'rP' });
  let u = '';
  u += chip(['KOMPENSASI BISA', 'TIDAK MENCUKUPI'], t, 56.85, 60.7, { size: 52, bg: K.warn, fg: '#fff' });
  u += chip(['A. VOLUME CAIRAN', 'TUBUH BERKURANG'], t, 60.8, 63.55, { size: 48 });
  u += chip(['B. PENGARUH OBAT', 'TERTENTU'], t, 63.6, 65.2, { size: 48 });
  u += chip(['C. SISTEM SARAF', 'OTONOM TERGANGGU'], t, 65.22, 67.6, { size: 48 });
  u += chip(['TEKANAN LEBIH MENETAP', 'RENDAH SAAT BERDIRI'], t, 67.62, 69.95, { size: 48, bg: K.warn, fg: '#fff' });
  u += chip(['HIPOTENSI ORTOSTATIK', 'BILA MEMENUHI KRITERIA'], t, 70.0, 72.8, { size: 46 });
  u += chip(['GEJALA ≠ DIAGNOSIS'], t, 72.85, 74.6, { size: 58, bg: K.gold, fg: K.navy });
  const prog = { cur, A: clamp((t - 60.9) / 1.8), B: clamp((t - 63.65) / 1.4), C: clamp((t - 65.25) / 2.0) };
  u += tracePanel(t, ka(t, 57.4, 74.7, 0.5), prog, { x: 690, y: 500, w: 330, h: 270 });
  // keluaran eferen untuk skenario (C: lemah; B/A: ada tetapi respons pembuluh terganggu/volume kurang)
  const sym = !cur ? 1.5 : sc.sym, vag = !cur ? 0.7 : sc.vag;
  u += efferentPanel(t, ka(t, 57.4, 74.7, 0.5), { x: 652, y: 925, sym, vag });
  const ring = (x, y, rx, ry, a) => (a > 0.01 ? `<ellipse cx="${f1(x)}" cy="${f1(y)}" rx="${rx}" ry="${ry}" fill="none" stroke="${K.warn}" stroke-width="9" stroke-dasharray="16 10" opacity="${f1(a)}"/>` : '');
  const [ax, ay] = bp(204, 548), [lx, ly] = bp(204, 690);
  u += ring(ax, ay, 100, 52, ka(t, 60.86, 63.6, 0.3)) + ring(lx, ly, 120, 130, ka(t, 63.6, 65.22, 0.3));
  const ca = ka(t, 65.22, 67.62, 0.3); if (ca > 0.01) u += `<rect x="646" y="919" width="412" height="262" rx="36" fill="none" stroke="${K.warn}" stroke-width="9" stroke-dasharray="16 10" opacity="${f1(ca)}"/>`;
  out.U += u;
}
// ------------------------------------------------------------------ H. KEMBALI KE RAKA (74,0 - 86,3)
const CH = [['REDISTRIBUSI DARAH', 77.98], ['POMPA / TEKANAN', 79.68], ['KOMPENSASI', 81.1], ['PERFUSI', 82.5]];
function sceneEnd(t, out) {
  const st = rIdle(posture(1, t < 82.5 ? 'berpikir' : 'lega', { yaw: 0.15 }), t);
  out.A += bodySvg(t, { st, t, pool: 1, vc: 0.5 });
  let u = '';
  u += chip(['BUKAN SEMATA-MATA', '“DARAH TURUN KE KAKI”'], t, 74.3, 77.9, { size: 52 });
  u += chip(['PERPINDAHAN DARAH LEBIH CEPAT', 'DARIPADA KOMPENSASI'], t, 80.1, 82.4, { size: 44, bg: K.warn, fg: '#fff' });
  let y = 470;
  CH.forEach(([txt, t0], i) => {
    const a = clamp((t - t0) / 0.3), on = t >= t0 && (i === 3 || t < CH[i + 1][1]), size = 30, w = tw(txt, size) + 56;
    if (a > 0) u += `<g opacity="${f1(a * 100) / 100}"><rect x="${690 + 4}" y="${y + 6}" width="${f1(w)}" height="60" rx="30" fill="rgba(0,0,0,.2)"/><rect x="690" y="${y}" width="${f1(w)}" height="60" rx="30" fill="${on ? K.gold : '#fff'}"/>${T(txt, 690 + w / 2, y + 40, { size, fill: K.navy })}</g>`;
    if (i < 3 && clamp((t - CH[i + 1][1]) / 0.3) > 0) u += `<path d="M720 ${y + 66}v20" stroke="${K.warn}" stroke-width="5" stroke-linecap="round"/>`;
    y += 86;
  });
  // sorot bergilir pada bagian tubuh: kaki/perut, jantung, leher, kepala
  const spots = [bp(204, 640), bp(214, 470), bp(222, 380), bp(200, 168)], idx = CH.reduce((m, c, i) => (t >= c[1] ? i : m), -1);
  if (idx >= 0) { const [x, yy] = spots[idx]; u += `<circle cx="${f1(x)}" cy="${f1(yy)}" r="${f1(70 + 10 * Math.sin(t * 8))}" fill="none" stroke="${K.gold}" stroke-width="10" stroke-dasharray="18 12" opacity=".95"/>`; }
  out.U += u;
}
// ------------------------------------------------------------------ urutan
export async function frame(t) {
  const out = { A: '', U: '' };
  const S = { hook: { A: '', U: '' }, b1: { A: '', U: '' }, he: { A: '', U: '' }, br: { A: '', U: '' }, ba: { A: '', U: '' }, co: { A: '', U: '' }, pa: { A: '', U: '' }, en: { A: '', U: '' } };
  if (t < 6.9) sceneHook(t, S.hook);
  if (t >= 6.2 && t < 18.8) sceneBody1(t, S.b1);
  if (t >= 18.0 && t < 26.4) sceneHeart(t, S.he);
  if (t >= 25.7 && t < 35.9) sceneBrain(t, S.br);
  if (t >= 35.0 && t < 46.9) sceneBaro(t, S.ba);
  if (t >= 45.9 && t < 57.4) sceneComp(t, S.co);
  if (t >= 56.4 && t < 74.9) scenePatho(t, S.pa);
  if (t >= 74.2) sceneEnd(t, S.en);
  const cross = (a, b, t0, d, cx, cy, id) => { const p = (t - t0) / d; return { A: iris(a.A, b.A, cx, cy, p, id), U: mixU(a.U, b.U, p) }; };
  let r;
  if (t < 6.2) r = S.hook;
  else if (t < 6.9) r = cross(S.hook, S.b1, 6.2, 0.7, 540, 880, 'i1');
  else if (t < 18.0) r = S.b1;
  else if (t < 18.6) r = cross(S.b1, S.he, 18.0, 0.6, 540, 960, 'i2');
  else if (t < 25.7) r = S.he;
  else if (t < 26.4) r = cross(S.he, S.br, 25.7, 0.7, 720, 540, 'i3');
  else if (t < 35.0) r = S.br;
  else if (t < 35.6) r = cross(S.br, S.ba, 35.0, 0.6, 400, 700, 'i4');
  else if (t < 45.9) r = S.ba;
  else if (t < 46.5) r = cross(S.ba, S.co, 45.9, 0.6, 430, 950, 'i5');
  else if (t < 56.4) r = S.co;
  else if (t < 57.0) r = cross(S.co, S.pa, 56.4, 0.6, 430, 950, 'i6');
  else if (t < 74.2) r = S.pa;
  else if (t < 74.8) r = cross(S.pa, S.en, 74.2, 0.6, 430, 950, 'i7');
  else r = S.en;
  out.A = r.A; out.U = r.U + caption(t);
  return out;
}
