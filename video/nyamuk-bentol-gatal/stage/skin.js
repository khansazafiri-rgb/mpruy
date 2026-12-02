// PENAMPANG KULIT (satu model untuk seluruh video). Koordinat dunia: permukaan kulit y = 600 di titik gigitan x = 540 (SELALU titik yang sama dengan bentol di lengan Raka).
// Atas = udara/permukaan, bawah = dermis. Pembuluh kecil koral (melintang lalu turun, di kiri-bawah titik gigitan), sel mast tunggal di kiri, saraf emas dari kanan-bawah
// dengan ujung bebas di dekat permukaan. Saraf TIDAK pernah berada di dalam pembuluh; sel darah merah tetap di dalam pembuluh pada reaksi biasa.
import { f1, clamp, lerp, sm, eo, eio, eob, K, ka, op, rndf, ang, mixc, W } from './common.js';
import { pathPt } from './lib.js';
import { mosq, mosqAt } from './mosq.js';

export const SK = { ys: 600, bx: 540, vy: 930, mast: { x: 300, y: 782, r: 62 }, port: [540, 800], vtopY: 892 };
export const VD = 'M-300 930L560 930A140 140 0 0 1 700 1070L700 1330';
const VL = 860 + Math.PI / 2 * 140 + 260;
export const NERVE_D = 'M722 744C746 786 892 802 900 890L900 1340';
export const NERVE_END = [722, 744];
const rb = (t) => (t < 0 ? 0 : t);
// ------------------------------------------------------------------ keadaan (waktu -> angka)
export function S(t) {
  const phaseSlow = sm((t - 51.4) / 0.8);
  const fl1 = sm((t - 37.9) / 3.1), fl2 = sm((t - 62.6) / 2.8), flDown = 0.22 * phaseSlow, flFast = 1 + 0.9 * fl2;
  const fluid = clamp(fl1 * (1 - flDown) , 0, 1) * flFast;
  const dil = sm((t - 36.4) / 1.1) * (1 - 0.12 * phaseSlow) * (1 + 0.45 * fl2);
  const red = sm((t - 39.6) / 1.5) * (1 - 0.25 * phaseSlow) * (1 + 0.8 * fl2);
  const insert = sm((t - 13.5) / 1.3) * (1 - sm((t - 19.7) / 0.6));
  const sc = clamp((t - 66.4) / 1.1);
  return {
    fluid, dil, red, redW: 1 + 0.9 * fl2 + 0.3 * sm((t - 52) / 1), insert, gap: sm((t - 37.7) / 1.1) * (1 - 0.3 * phaseSlow), fl2, sc,
    bul: (92 * sm((t - 39.7) / 1.6) * (1 - 0.18 * phaseSlow)) + 56 * fl2, bw: 170 + 120 * fl2 + 20 * sm((t - 40) / 1.4),
    dent: insert * 9, slow: phaseSlow,
  };
}
export const surfY = (x, s) => { const d = x - SK.bx; return SK.ys - s.bul * Math.exp(-(d * d) / (s.bw * s.bw)) + s.dent * Math.exp(-(d * d) / 700); };
const gapX = (s) => { const w = 18 + 100 * eo(s.sc), c = 548 + 40 * eo(s.sc); return [c - w, c + w]; };
// ------------------------------------------------------------------ lapisan kulit
function layers(t, s, z) {
  const X0 = -300, X1 = 1400, st = 20, xs = []; for (let x = X0; x <= X1; x += st) xs.push(x);
  const gx = s.sc > 0.02 ? gapX(s) : [9e9, 9e9];
  const depth = (x) => (s.sc > 0.02 ? 42 * eo(s.sc) * Math.exp(-Math.pow((x - (gx[0] + gx[1]) / 2) / ((gx[1] - gx[0]) / 2 + 1), 8)) : 0);
  const top = (x, o) => f1(surfY(x, s) + o);
  const poly = (a, b) => `M${xs.map((x) => `${x} ${a(x)}`).join('L')}L${[...xs].reverse().map((x) => `${x} ${b(x)}`).join('L')}Z`;
  let g = `<rect x="-400" y="-200" width="2000" height="2600" fill="${K.air}"/>`;
  g += `<path d="${poly((x) => top(x, 90) , () => 1180)}" fill="${K.derm}"/>`;
  g += `<rect x="-400" y="1180" width="2000" height="600" fill="${K.fat}"/>`;
  for (let i = 0; i < 14; i++) { const cx = -250 + i * 120 + 30 * rndf(i), cy = 1210 + 40 * rndf(i + 9); g += `<ellipse cx="${f1(cx)}" cy="${f1(cy)}" rx="${f1(46 + 14 * rndf(i + 3))}" ry="${f1(26 + 8 * rndf(i + 5))}" fill="${K.fatD}" opacity=".35"/>`; }
  g += `<path d="M-400 1180C-200 1160 -100 1200 100 1180S500 1160 700 1190S1100 1170 1500 1186" fill="none" stroke="${K.dermD}" stroke-width="6"/>`;
  // serat kolagen halus
  for (let i = 0; i < 16; i++) { const y0 = 740 + 26 * i, ph = rndf(i) * 6; g += `<path d="M-300 ${y0}C-100 ${f1(y0 - 22 + ph)} 100 ${f1(y0 + 24)} 320 ${y0}S700 ${f1(y0 - 24)} 960 ${y0}S1300 ${f1(y0 + 16)} 1500 ${y0}" fill="none" stroke="${K.fibre}" stroke-width="5" opacity=".75"/>`; }
  // epidermis (dua pita) + sawar kulit (stratum korneum): bagian atas yang digaruk hilang di celah
  g += `<path d="${poly((x) => top(x, 18 + depth(x)), (x) => top(x, 90))}" fill="${K.epi}"/>`;
  for (let r = 0; r < 3; r++) for (let x = X0 + (r % 2) * 15; x <= X1; x += 30) { if (x > gx[0] - 4 && x < gx[1] + 4 && s.sc > 0.02) continue; const yy = surfY(x, s) + 34 + r * 18 + (r === 0 && depth(x) > 5 ? depth(x) : 0); g += `<ellipse cx="${x}" cy="${f1(yy)}" rx="12" ry="8" fill="none" stroke="${K.epiD}" stroke-width="2.4" opacity=".9"/>`; }
  const scPath = (x0, x1) => { const ax = xs.filter((x) => x >= x0 && x <= x1); if (ax.length < 2) return ''; return `<path d="M${ax.map((x) => `${x} ${top(x, 0)}`).join('L')}L${[...ax].reverse().map((x) => `${x} ${top(x, 18)}`).join('L')}Z" fill="${K.sc}"/>`; };
  if (s.sc > 0.02) {
    g += scPath(X0, gx[0]) + scPath(gx[1], X1);
    // permukaan lecet: jaringan mentah kemerahan di dasar celah + sedikit cairan
    const xa = xs.filter((x) => x >= gx[0] - 6 && x <= gx[1] + 6);
    g += `<path d="M${xa.map((x) => `${x} ${top(x, 18 + depth(x))}`).join('L')}" fill="none" stroke="#EE6F66" stroke-width="9" stroke-linecap="round" stroke-linejoin="round"/>`;
    for (let i = 0; i < 7; i++) { const x = lerp(gx[0] + 10, gx[1] - 10, (i + 0.5) / 7); g += `<circle cx="${f1(x)}" cy="${f1(surfY(x, s) + 14 + depth(x))}" r="${f1(4.5 * eo(s.sc))}" fill="#F7A59E"/>`; }
  } else g += scPath(X0, X1);
  g += `<path d="M${xs.map((x) => `${x} ${top(x, 90)}`).join('L')}" fill="none" stroke="${K.dermD}" stroke-width="5" opacity=".8"/>`;
  return { svg: g, depth, gx };
}
// ------------------------------------------------------------------ pembuluh kecil (koral) + sel darah merah
export function vesselR(sp, s) {            // sp = panjang sepanjang jalur (px)
  const bell = Math.exp(-Math.pow((sp - 780) / (230 + 170 * (s.redW - 1) + 40), 2));
  return 34 + 21 * Math.min(1.4, s.dil) * bell;
}
function vessel(t, s, z) {
  let wall = '', lum = '';
  const hot = clamp(s.dil);
  for (let sp = 0; sp <= VL; sp += 6) { const p = pathPt(VD, sp / VL), r = vesselR(sp, s); wall += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(r + 7)}"/>`; lum += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="${f1(r)}"/>`; }
  let g = `<g fill="${K.vessD}">${wall}</g><g fill="${mixc(K.lumen, K.lumenHot, hot)}">${lum}</g>`;
  // sel darah merah: tetap di dalam pembuluh
  const N = 16; let cells = '';
  for (let i = 0; i < N; i++) {
    const sp = ((i / N + t * 0.02) % 1) * (VL - 80) + 40, p = pathPt(VD, sp / VL), r = vesselR(sp, s), off = (rndf(i + 31) - 0.5) * 2 * Math.max(0, r - 17) * 0.75, nx = -Math.sin(p.ang), ny = Math.cos(p.ang);
    const cx = p.x + nx * off, cy = p.y + ny * off, a = p.ang * 180 / Math.PI;
    cells += `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(a + 12 * (rndf(i) - 0.5))})"><ellipse rx="15.5" ry="9.5" fill="${K.rbc}"/><ellipse rx="7" ry="3.8" fill="${K.rbcD}" opacity=".55"/></g>`;
  }
  g += cells;
  // celah dinding (lebih mudah dilalui): takik pada dinding atas, makin lebar bersama s.gap
  if (s.gap > 0.02) for (let i = 0; i < 5; i++) {
    const x = 418 + i * 52, sp = x + 300, r = vesselR(sp, s), w = 3 + 13 * s.gap;
    g += `<path d="M${f1(x - w)} ${f1(SK.vy - r - 10)}L${f1(x + w)} ${f1(SK.vy - r - 10)}L${f1(x + w * 0.6)} ${f1(SK.vy - r + 5)}L${f1(x - w * 0.6)} ${f1(SK.vy - r + 5)}Z" fill="${K.derm}"/>`;
  }
  return g;
}
// pembuluh superfisial kecil (kapiler dermis atas): ikut melebar => kemerahan
function loops(s) {
  let g = ''; const w = 4 + 6 * clamp(s.dil), col = mixc('#F4A096', K.vess, clamp(s.dil));
  for (const x of [330, 420, 650, 740]) { const y0 = surfY(x, s) + 104; g += `<path d="M${x - 14} ${f1(y0 + 40)}L${x - 14} ${f1(y0 + 8)}Q${x - 14} ${f1(y0 - 6)} ${x} ${f1(y0 - 6)}Q${x + 14} ${f1(y0 - 6)} ${x + 14} ${f1(y0 + 8)}L${x + 14} ${f1(y0 + 40)}" fill="none" stroke="${col}" stroke-width="${f1(w)}" stroke-linecap="round"/>`; }
  return g;
}
// ------------------------------------------------------------------ jaringan ikat: sel, cairan antarsel
const CELLS = (() => { const a = []; for (let i = 0; a.length < 12 && i < 200; i++) { const x = -150 + 1350 * rndf(i * 3 + 1), y = 745 + 130 * rndf(i * 3 + 2); if (Math.hypot(x - SK.mast.x, y - SK.mast.y) < 110) continue; if (Math.abs(x - 540) < 24 && y < 830) continue; if (x > 640 && x < 900 && y > 700 && y < 800) continue; if (a.some((c) => Math.hypot(c.x - x, c.y - y) < 120)) continue; a.push({ x, y, a: 360 * rndf(i + 7) }); } return a; })();
function fluidBlob(t, s) {
  const f = clamp(s.fluid / 1.9, 0, 1) * 1.9; if (f < 0.01) return '';
  const top = surfY(540, s) + 92, bot = 884, cy = (top + bot) / 2 + 8, rx = 36 + 150 * Math.min(f, 1) + 130 * Math.max(0, f - 1), ry = Math.min((bot - top) / 2 - 4, 16 + 60 * Math.min(f, 1) + 12 * Math.max(0, f - 1));
  const n = 28; let d = '';
  for (let i = 0; i < n; i++) { const a = i / n * Math.PI * 2, w = 1 + 0.06 * Math.sin(a * 3 + t * 1.2) + 0.04 * Math.sin(a * 5 - t); const x = 540 + Math.cos(a) * rx * w, y = cy + Math.sin(a) * ry * w; d += (i ? 'L' : 'M') + f1(x) + ' ' + f1(y); }
  return `<path d="${d}Z" fill="${K.fluid}" opacity=".62" stroke="${K.fluidD}" stroke-width="3" stroke-dasharray="2 9" stroke-linecap="round"/>`
    + [0, 1, 2, 3, 4, 5].map((i) => `<circle cx="${f1(540 + (rndf(i + 40) - 0.5) * 2 * rx * 0.62)}" cy="${f1(cy + (rndf(i + 50) - 0.5) * 2 * ry * 0.5)}" r="${f1(5 + 4 * rndf(i))}" fill="#fff" opacity=".5"/>`).join('');
}
function cells(t, s) {
  let g = ''; const f = Math.min(s.fluid, 1.9);
  for (const c of CELLS) { const d = Math.hypot(c.x - 540, c.y - 810) + 1, k = 78 * f * Math.exp(-Math.pow(d / 300, 2)); const x = c.x + (c.x - 540) / d * k, y = c.y + (c.y - 810) / d * k * 0.6;
    g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(c.a)})"><ellipse rx="34" ry="17" fill="${K.cell}" stroke="${K.cellD}" stroke-width="3"/><ellipse cx="3" rx="11" ry="7" fill="${K.nuc}"/></g>`; }
  return g;
}
// ------------------------------------------------------------------ saraf (emas) dengan ujung bebas
const SENS = [[722, 744], [686, 718], [750, 706]];
export function nerve(t, s, z, act) {
  const col = K.nerve, w = 11;
  let g = `<path d="${NERVE_D}" fill="none" stroke="${K.nerveD}" stroke-width="${w + 6}" stroke-linecap="round"/>`;
  g += `<path d="M722 744L686 722M722 744L752 712" fill="none" stroke="${K.nerveD}" stroke-width="${w * 0.62 + 6}" stroke-linecap="round"/>`;
  if (act > 0.02) g += `<path d="${NERVE_D}" fill="none" stroke="${K.nerveL}" stroke-width="${f1(w + 26 * act)}" stroke-linecap="round" opacity="${f1(0.5 * act)}"/><circle cx="722" cy="744" r="${f1(30 * act + 6 * Math.sin(t * 14) * act)}" fill="${K.nerveL}" opacity="${f1(0.55 * act)}"/>`;
  g += `<path d="${NERVE_D}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`;
  g += `<path d="M722 744L686 722M722 744L752 712" fill="none" stroke="${col}" stroke-width="${w * 0.62}" stroke-linecap="round"/>`;
  for (const [x, y] of [[722, 744], [686, 722], [752, 712]]) g += `<circle cx="${x}" cy="${y}" r="${f1(11 + 3 * act)}" fill="${act > 0.3 ? '#FFD35C' : col}" stroke="${K.nerveD}" stroke-width="3.4"/>`;
  return g;
}
export function pulses(t, t0, t1, speed = 0.85) {   // butir sinyal emas yang bergerak sepanjang saraf dari ujung ke bawah
  let g = ''; const Ls = 140 + 12 + 460 + 8; if (t < t0 || t > t1) return '';
  for (let i = 0; i < 5; i++) { const u = clamp((t - t0 - i * 0.34) * speed / 1.25); if (u <= 0 || u >= 1) continue; const p = pathPt(NERVE_D, u); g += `<circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="17" fill="#fff" stroke="${K.nerveD}" stroke-width="5"/><circle cx="${f1(p.x)}" cy="${f1(p.y)}" r="8" fill="${K.nerve}"/>`; }
  return g;
}
// ------------------------------------------------------------------ sel mast tunggal + IgE
export const IGE_A = [-82, -44, -4, 36, 76, 116];
export const BIND = [{ a: -63, t0: 29.6 }, { a: 16, t0: 30.2 }];                // protein saliva menjembatani dua Y bersebelahan
export const rotP = (cx, cy, r, a) => [cx + Math.cos(ang(a)) * r, cy + Math.sin(ang(a)) * r];
const GR = Array.from({ length: 22 }, (_, k) => ({ a: k * 360 / 22 + 8 * rndf(k), r: 0.5 + 0.34 * rndf(k + 11), tf: 32.72 + k * 0.085 }));
export const granPos = (k) => { const c = SK.mast, g = GR[k % 22]; const [x, y] = rotP(c.x, c.y, c.r * g.r, g.a); return [x, y, g]; };
export function mastCell(t, s, z, dim = 1) {
  const c = SK.mast, wob = (a) => 1 + 0.025 * Math.sin(a * 3 + t * 1.4) + 0.02 * Math.sin(a * 5 - t * 1.1);
  let d = ''; for (let i = 0; i < 40; i++) { const a = i / 40 * Math.PI * 2, r = c.r * wob(a); d += (i ? 'L' : 'M') + f1(c.x + Math.cos(a) * r) + ' ' + f1(c.y + Math.sin(a) * r); }
  let g = `<g opacity="${f1(dim)}">`;
  // IgE (huruf Y biru) terikat pada permukaan sel; hanya dirinci saat kamera dekat
  const showIgE = clamp((z - 1.4) / 0.7);
  if (showIgE > 0.01) for (const a of IGE_A) { const [x0, y0] = rotP(c.x, c.y, c.r - 2, a), [x1, y1] = rotP(c.x, c.y, c.r + 26, a), [xa, ya] = rotP(c.x, c.y, c.r + 26 + 22 * Math.cos(ang(40)), a + 0); const ar = (sg) => { const an = ang(a) + sg * ang(38); return [x1 + Math.cos(an) * 24, y1 + Math.sin(an) * 24]; }; const A1 = ar(-1), A2 = ar(1);
    g += `<g opacity="${f1(showIgE)}" stroke="${K.ige}" stroke-width="6.5" stroke-linecap="round" fill="none"><path d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}M${f1(x1)} ${f1(y1)}L${f1(A1[0])} ${f1(A1[1])}M${f1(x1)} ${f1(y1)}L${f1(A2[0])} ${f1(A2[1])}"/></g>`; }
  g += `<path d="${d}Z" fill="${K.mast}" stroke="${K.mastD}" stroke-width="5"/>`;
  g += `<ellipse cx="${f1(c.x - 8)}" cy="${f1(c.y - 6)}" rx="${f1(c.r * 0.34)}" ry="${f1(c.r * 0.27)}" fill="${K.mastN}"/>`;
  // granula ungu di dalam sel; setelah aktivasi: terbuka dan mengosongkan isinya
  for (let k = 0; k < 22; k++) { const [x, y, gg] = granPos(k), u = clamp((t - gg.tf) / 0.5), shake = clamp(1 - Math.abs(t - 32.2) / 0.6) * Math.sin(t * 60 + k) * 1.4 * (t > 31.8 && t < 32.9 ? 1 : 0);
    const out = eio(u), [xe, ye] = rotP(c.x, c.y, c.r * 0.93, gg.a);
    g += u < 0.98 ? `<circle cx="${f1(lerp(x, xe, out) + shake)}" cy="${f1(lerp(y, ye, out))}" r="${f1(7.2 * (1 - 0.35 * out))}" fill="${K.hist}" stroke="${K.histD}" stroke-width="2.4"/>` : `<circle cx="${f1(xe)}" cy="${f1(ye)}" r="4.5" fill="${K.mast}" stroke="${K.mastD}" stroke-width="2.4"/>`; }
  return g + `</g>`;
}
// ------------------------------------------------------------------ saliva (tetes hijau lemon + butir protein)
const SAL = Array.from({ length: 18 }, (_, i) => { const a = (-35 + 250 * rndf(i + 61)) * Math.PI / 180, r = 18 + 70 * rndf(i + 71); return { t0: 15.15 + i * 0.2, cx: SK.port[0] + Math.cos(a) * r * 1.1 - 10, cy: SK.port[1] + Math.sin(a) * r * 0.62 + 4 }; });
export const SAL_CAM = (t) => salPos(0, t);
export function salPos(i, t) {
  const p = SAL[i], u = eo(clamp((t - p.t0) / 0.9)); let x = lerp(SK.port[0] - 6, p.cx, u), y = lerp(SK.port[1], p.cy, u);
  if (i < 6) { const q = clamp((t - 24.5 - i * 0.12) / (4.6 + i * 0.1)), tg = [SK.mast.x + 130 + 12 * i, SK.mast.y - 10 + 20 * i - 40]; x = lerp(x, tg[0], eio(q)); y = lerp(y, tg[1], eio(q)); }
  x += Math.sin(t * 1.7 + i * 2.1) * 3; y += Math.cos(t * 1.4 + i) * 3; return [x, y];
}
export function protein(x, y, r, e = '') { const pts = Array.from({ length: 6 }, (_, k) => { const a = k * Math.PI / 3 + 0.3; return `${f1(x + Math.cos(a) * r)} ${f1(y + Math.sin(a) * r)}`; }); return `<path d="M${pts.join('L')}Z" fill="${K.salP}" stroke="#244F0B" stroke-width="2.2" ${e}/>`; }
function saliva(t, s, z) {
  if (t < 15.1) return ''; let g = '';
  const bound = (i) => i < 2 ? BIND[i] : null, c = SK.mast;
  for (let i = 0; i < SAL.length; i++) {
    if (t < SAL[i].t0) continue; let [x, y] = salPos(i, t); const dissolve = 1 - sm((t - 60) / 2) * 0;
    const b = bound(i);
    if (b && t > 28.8) { const q = sm((t - 28.8) / 1.0 - 0) , [tx, ty] = rotP(c.x, c.y, c.r + 26 + 24 * Math.cos(ang(38)) + 11, b.a + 20); x = lerp(x, tx, sm((t - 29.0 - 0.0) / 1.2)); y = lerp(y, ty, sm((t - 29.0) / 1.2)); }
    if (b && t > 29.8) { const [tx, ty] = rotP(c.x, c.y, c.r + 26 + 24 * Math.cos(ang(38)) + 11, b.a + 20); x = tx; y = ty; }
    const r = 15 * (t > 27 && i < 6 ? 0.8 : 1), fadeO = i < 2 ? 1 : i < 6 ? 1 - sm((t - 30.2) / 1.0) : 1 - sm((t - 24.4) / 2.2); if (fadeO < 0.02) continue;
    if (b && t > 29.8) { g += protein(x, y, 11); continue; }     // ikatan: hanya butir protein yang menjembatani Y
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(r)}" fill="${K.sal}" stroke="${K.salD}" stroke-width="3.2" opacity="${f1(dissolve * fadeO)}"/>` + protein(x + 1, y + 1, 5.6, `opacity="${f1(fadeO)}"`);
  }
  return g;
}
// ------------------------------------------------------------------ mediator: histamin = bulatan ungu, mediator lain = belah ketupat lilac
const N_MED = 26;
export const MEDS = Array.from({ length: N_MED }, (_, i) => {
  const grp = [0, 1, 2, 3, 4][i % 5], A = grp < 2, B = grp === 2 || grp === 3;
  const W1 = A ? [360 + 270 * rndf(i + 5), 852 + 10 * rndf(i)] : B ? [440 + 110 * rndf(i + 7), 745 + 70 * rndf(i + 3)] : [SK.mast.x + 60 + 80 * rndf(i), SK.mast.y + 50 + 40 * rndf(i)];
  const N1 = B ? [708 + 36 * (rndf(i + 13) - 0.3), 744 + 26 * (rndf(i + 17) - 0.5) - 10] : null;
  return { i, A, B, diamond: i % 3 === 2, t0: 32.76 + i * 0.075, W1, N1, tn: 41.3 + (i % 5) * 0.12 };
});
export function medPos(m, t) {
  const [gx, gy] = granPos(m.i % 22), u = eo(clamp((t - m.t0) / 1.9)); let x = lerp(gx, m.W1[0], u), y = lerp(gy, m.W1[1], u);
  if (m.N1) { const q = eio(clamp((t - m.tn) / 2.5)); x = lerp(x, m.N1[0], q); y = lerp(y, m.N1[1], q); }
  const wob = clamp(1 - (t - m.t0) / 6) * 0 + 1; x += Math.sin(t * 2.3 + m.i * 1.7) * 5 * wob; y += Math.cos(t * 2.0 + m.i * 1.3) * 5 * wob; return [x, y];
}
export function mediators(t, z) {
  if (t < 32.76 || t > 52.2) return ''; const ms = lerp(1.9, 1, clamp((z - 1.1) / 1.2)), a = 1 - sm((t - 51.2) / 0.9); let g = '';
  for (const m of MEDS) { if (t < m.t0) continue; const [x, y] = medPos(m, t);
    g += m.diamond ? `<path d="M${f1(x)} ${f1(y - 11 * ms)}L${f1(x + 9 * ms)} ${f1(y)}L${f1(x)} ${f1(y + 11 * ms)}L${f1(x - 9 * ms)} ${f1(y)}Z" fill="${K.medi}" stroke="${K.mediD}" stroke-width="${f1(2.6)}" opacity="${f1(a)}"/>`
      : `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(7.4 * ms)}" fill="${K.hist}" stroke="${K.histD}" stroke-width="2.6" opacity="${f1(a)}"/>`; }
  return g;
}
// ------------------------------------------------------------------ cairan (plasma) yang keluar lewat celah dinding
function leakDrops(t, s) {
  if (s.gap < 0.05) return ''; let g = '';
  for (let i = 0; i < 18; i++) { const x0 = 418 + (i % 5) * 52, ph = ((t * 0.55 + rndf(i + 90)) % 1), r = vesselR(x0 + 300, s), y0 = SK.vy - r - 12, y = y0 - ph * (46 + 60 * rndf(i + 3)), x = x0 + Math.sin(ph * 6 + i) * 8 + (rndf(i + 70) - 0.5) * 30 * ph; const a = Math.sin(ph * Math.PI) * clamp(s.gap) * (1 - 0.7 * s.slow) * (t < 62 ? 1 : 1);
    g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5.5 + 3 * rndf(i))}" fill="${K.fluid}" stroke="${K.fluidD}" stroke-width="2.4" opacity="${f1(a)}"/>`; }
  return g;
}
// ------------------------------------------------------------------ sel imun fase lambat (biru-indigo)
const IMM = Array.from({ length: 9 }, (_, i) => ({ i, x0: 430 + 36 * i + 10 * rndf(i), t0: 52.7 + i * 0.36, tx: 540 + (rndf(i + 31) - 0.5) * 170, ty: 748 + (rndf(i + 41) - 0.35) * 70 }));
export function immuneCells(t) {
  if (t < 52.6) return ''; let g = '';
  for (const c of IMM) { if (t < c.t0) continue; const u = eio(clamp((t - c.t0) / 2.6)); if (u <= 0) continue; const y0 = 884, x = lerp(c.x0, c.tx, u) + Math.sin(t * 2 + c.i) * 3, y = lerp(y0 + 20, c.ty, u) + Math.cos(t * 1.8 + c.i) * 3, sq = u < 0.2 ? 0.6 + 2 * u : 1;
    const fade = 1 - sm((t - 62.2) / 0.5) * 0;
    g += `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(sq)} ${f1(1 / Math.max(0.65, sq))})" opacity="${fade}"><circle r="22" fill="${K.imm}" stroke="${K.immD}" stroke-width="3.6"/><path d="M-9 -4Q-4 -12 2 -6Q9 -12 11 -2Q10 6 4 5Q-1 11 -7 6Q-12 2 -9 -4Z" fill="${K.imN}"/></g>`; }
  return g;
}
// ------------------------------------------------------------------ nyamuk di penampang: badan + alat mulut luar (labium); stylet (dua saluran) di dalam kulit
export function mosqLanding(t) {
  if (t < 10.9 || t > 21.8) return { svg: '', tip: [SK.bx, SK.ys] };
  const tipX = SK.bx, tipY = SK.ys - 2;
  const arr = eo(clamp((t - 11.0) / 0.95)), dep = sm((t - 19.7) / 1.5), fedv = sm((t - 16.8) / 2.6);
  let x = tipX + 420 * (1 - arr) + 700 * dep, y = tipY - 20 - 500 * (1 - arr) - 520 * dep + (1 - arr) * 40 * Math.sin(t * 8);
  const fly = arr < 0.98 || dep > 0.01, flap = fly ? t * 44 : t * 3, rot = -35 - (fly ? 10 * (1 - arr) + 15 * dep : 0);
  const m = mosqAt(x, y, { rot, s: 1.55, flap, fed: fedv, legs: fly ? t * 6 : 0, ex: fly ? 0.9 : 1, prob: 120 });
  return { svg: m.svg, tip: m.tip, flying: fly };
}
// Dua saluran (stylet) di dalam kulit: kiri = saliva turun (hijau lemon), kanan = darah naik (koral). Tidak pernah satu pipa dua arah.
export function stylets(t, s, z) {
  if (s.insert < 0.01) return ''; const k = s.insert, x0 = SK.bx, y0 = SK.ys - 4 + s.dent * 0.6, yL = lerp(y0, 800, eo(k)), yR = lerp(y0, 912, eo(k));
  let g = `<rect x="${x0 - 19}" y="${f1(y0 - 4)}" width="38" height="${f1(yR - y0 + 8)}" rx="10" fill="#8E7C72" opacity=".4"/>`;
  g += `<rect x="${x0 - 15}" y="${f1(y0)}" width="13" height="${f1(yL - y0)}" rx="6.5" fill="${K.sal}" stroke="${K.salD}" stroke-width="3"/>`;
  g += `<rect x="${x0 + 2}" y="${f1(y0)}" width="13" height="${f1(yR - y0)}" rx="6.5" fill="${K.vess}" stroke="${K.vessD}" stroke-width="3"/>`;
  // aliran: tetes saliva TURUN di kiri (15,0 - 19,6), sel darah merah NAIK di kanan (16,8 - 19,6): arah berbeda, saluran berbeda
  if (t > 15.0 && t < 19.8) for (let i = 0; i < 5; i++) { const ph = ((t * 0.9 + i / 5) % 1), y = lerp(y0 + 6, yL - 6, ph); g += `<circle cx="${x0 - 8.5}" cy="${f1(y)}" r="3.6" fill="#fff" stroke="${K.salD}" stroke-width="1.6" opacity="${f1(Math.sin(ph * Math.PI))}"/>`; }
  if (t > 16.7 && t < 19.8) for (let i = 0; i < 6; i++) { const ph = ((t * 0.9 + i / 6) % 1), y = lerp(yR - 6, y0 + 6, ph); g += `<circle cx="${x0 + 8.5}" cy="${f1(y)}" r="4" fill="${K.rbc}" stroke="${K.rbcD}" stroke-width="1.4" opacity="${f1(Math.sin(ph * Math.PI))}"/>`; }
  if (t > 15.0 && t < 19.8) g += `<path d="M${x0 - 15} 800L${x0 - 36} 806" stroke="${K.salD}" stroke-width="3" stroke-linecap="round"/>`;
  return g;
}
// bekas tusukan kecil setelah nyamuk pergi
function puncture(t, s) { const a = sm((t - 20.4) / 0.6) * (1 - sm((t - 62) / 2) * 0); if (a < 0.02) return ''; return `<path d="M${SK.bx - 6} ${f1(surfY(SK.bx, s) + 2)}L${SK.bx + 6} ${f1(surfY(SK.bx, s) + 2)}L${SK.bx} ${f1(surfY(SK.bx, s) + 40)}Z" fill="#B9644E" opacity="${f1(0.8 * a * (1 - s.sc))}"/>`; }
// kemerahan permukaan: gradasi koral di epidermis, melebar
function redWash(t, s) {
  if (s.red < 0.02) return ''; const rw = 150 * s.redW + 60 * clamp(s.red);
  return `<defs><radialGradient id="rw"><stop offset="0" stop-color="#F0594B" stop-opacity="${f1(0.55 * Math.min(1, s.red))}"/><stop offset=".6" stop-color="#F0594B" stop-opacity="${f1(0.3 * Math.min(1, s.red))}"/><stop offset="1" stop-color="#F0594B" stop-opacity="0"/></radialGradient></defs><ellipse cx="540" cy="${f1(surfY(540, s) + 50)}" rx="${f1(rw)}" ry="${f1(52 + 10 * s.redW)}" fill="url(#rw)"/>`;
}

// ------------------------------------------------------------------ garukan (jari) + mikroorganisme
export function scratchLayer(t, s, L) {
  let g = '';
  if (t > 65.9 && t < 68.5) {
    const a = clamp((t - 65.9) / 0.3) * (1 - sm((t - 67.8) / 0.6)), mv = clamp((t - 66.3) / 1.1), wig = Math.sin(t * 17) * 7 * (mv > 0 && mv < 1 ? 1 : 0);
    const fx = lerp(455, 640, eo(mv)) + wig + 140 * sm((t - 67.8) / 0.7), fy = surfY(fx, s) - 10 - 250 * (1 - clamp((t - 65.9) / 0.5)) * (1 - 0) - 190 * sm((t - 67.8) / 0.7) + 4 * Math.sin(t * 25);
    g += `<g opacity="${f1(a)}" transform="translate(${f1(fx)} ${f1(fy)}) rotate(26)"><path d="M-44 -520L-44 -44A44 44 0 0 0 44 -44L44 -520Z" fill="${K.skin}" stroke="${K.skinD}" stroke-width="6"/><rect x="-26" y="-118" width="52" height="88" rx="24" fill="#FDE5D6" stroke="${K.skinD}" stroke-width="4"/></g>`;
  }
  if (t > 68.0 && s.sc > 0.3) {
    const gx = L.gx, cxg = (gx[0] + gx[1]) / 2;
    for (let i = 0; i < 11; i++) {
      const u = eio(clamp((t - 68.2 - i * 0.1) / 1.9)); if (t < 68.2 + i * 0.1) continue; const x0 = 330 + 440 * rndf(i + 3), y0 = 470 + 60 * rndf(i + 5), inside = i % 2 === 0, tx = cxg + (rndf(i + 9) - 0.5) * 80, ty = inside ? surfY(cxg, s) + 40 + 24 * rndf(i + 11) : surfY(tx, s) - 22 - 20 * rndf(i + 12);
      const x = lerp(x0, tx, u) + Math.sin(t * 3 + i) * 4 * (1 - u), y = lerp(y0, ty, u), r = (rndf(i + 20) * 70 - 35) + 40 * (1 - u);
      g += `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(r)})"><rect x="-27" y="-11" width="54" height="22" rx="11" fill="${K.bac}" stroke="${K.bacD}" stroke-width="3.4"/><rect x="-18" y="-6" width="22" height="6" rx="3" fill="#C9B95F" opacity=".85"/></g>`;
    }
  }
  return g;
}
export function bacPos(t, s, L) { const gx = L.gx, cxg = (gx[0] + gx[1]) / 2, u = eio(clamp((t - 68.2 - 0) / 1.9)); return [lerp(330 + 440 * rndf(3), cxg, u), lerp(470 + 60 * rndf(5), surfY(cxg, s) + 40 + 24 * rndf(11), u)]; }
// ------------------------------------------------------------------ gabungan
export function skinWorld(t, z = 1, o = {}) {
  const s = S(t), L = layers(t, s, z), act = o.act ?? 0;
  let g = L.svg + fluidBlob(t, s) + cells(t, s) + redWash(t, s) + loops(s) + puncture(t, s) + stylets(t, s, z) + vessel(t, s, z) + leakDrops(t, s) + nerve(t, s, z, act) + pulses(t, 44.45, 47.2);
  g += mastCell(t, s, z, o.dim ?? 1) + saliva(t, s, z) + mediators(t, z) + immuneCells(t);
  const m = mosqLanding(t); g += m.svg + scratchLayer(t, s, L);
  return { svg: g, s, L };
}
