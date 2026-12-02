// PENAMPANG (satu model, satu sudut untuk seluruh video). Kulit di atas (permukaan y = 520), jaringan di bawah, pembuluh HORIZONTAL (sumbu y = 900), darah SELALU mengalir kiri -> kanan.
// Luka = satu celah pada DINDING ATAS pembuluh di x = 640, dengan lorong goresan ke permukaan kulit (jari). Semua gerak = fungsi waktu (deterministik).
// Eritrosit koral (cakram), trombosit ungu (lebih kecil; aktif = bulat berduri), vWF = rantai manik hijau, fibrinogen = batang biru langit (larut), fibrin = benang emas (hanya setelah trombin).
import { f1, clamp, lerp, sm, eo, eio, K, rndf, mixc, ang } from './common.js';
import { pathPt } from './lib.js';

export const V = { y: 900, R: 72, wx: 640, surf: 520 };
export const rAt = (x, con) => V.R - 26 * con * Math.exp(-Math.pow((x - V.wx) / 170, 2));
export const yTop = (x, con = 0) => V.y - rAt(x, con);
const ENDO_W = 40, ENDO_S = 44, INJ = [596, 684];          // sel endotel selebar 40 px per 44 px; zona cedera = tiga sel di bawah celah
// ------------------------------------------------------------------ dasar: kulit + lorong luka + pembuluh
function skin(st) {
  let g = `<rect x="-400" y="-300" width="2300" height="3000" fill="${K.air}"/>`;
  g += `<rect x="-400" y="${V.surf}" width="2300" height="2400" fill="${K.derm}"/><rect x="-400" y="1260" width="2300" height="1400" fill="${K.fat}"/>`;
  for (let i = 0; i < 16; i++) g += `<ellipse cx="${f1(-300 + i * 120 + 40 * rndf(i))}" cy="${f1(1300 + 50 * rndf(i + 9))}" rx="${f1(48 + 14 * rndf(i + 3))}" ry="${f1(28 + 8 * rndf(i + 5))}" fill="${K.fatD}" opacity=".33"/>`;
  g += `<path d="M-400 1260C-200 1240 -100 1280 100 1260S500 1240 700 1270S1100 1250 1500 1266" fill="none" stroke="${K.dermD}" stroke-width="6"/>`;
  for (let i = 0; i < 12; i++) { const y0 = 668 + 26 * i; if (y0 > 780 && y0 < 1020) continue; g += `<path d="M-300 ${y0}C-100 ${f1(y0 - 20)} 100 ${f1(y0 + 22)} 320 ${y0}S700 ${f1(y0 - 22)} 960 ${y0}S1300 ${f1(y0 + 14)} 1500 ${y0}" fill="none" stroke="${K.fibre}" stroke-width="5" opacity=".7"/>`; }
  g += `<rect x="-400" y="${V.surf}" width="2300" height="78" fill="${K.epi}"/>`;
  for (let r = 0; r < 3; r++) for (let x = -300 + (r % 2) * 15; x <= 1500; x += 30) g += `<ellipse cx="${x}" cy="${V.surf + 26 + r * 18}" rx="12" ry="8" fill="none" stroke="${K.epiD}" stroke-width="2.4"/>`;
  g += `<rect x="-400" y="${V.surf}" width="2300" height="16" fill="${K.sc}"/><path d="M-400 ${V.surf + 78}L1900 ${V.surf + 78}" stroke="${K.dermD}" stroke-width="5" opacity=".8"/>`;
  return g;
}
function channel(t, st) {
  const w = st.chan; if (w <= 0.02) return ''; const x = V.wx, yb = yTop(x, st.con) - 6;
  const col = st.leak > 0.03 ? mixc('#EFA690', '#DD5A4F', clamp(0.2 + 0.8 * st.leak)) : mixc('#E9B195', K.clot, clamp(st.dried));
  const top = 15 * w, bot = 10.5 * w;
  let g = `<path d="M${f1(x - top)} ${V.surf - 2}L${f1(x - bot)} ${f1(yb)}L${f1(x + bot)} ${f1(yb)}L${f1(x + top)} ${V.surf - 2}Z" fill="${col}" stroke="${mixc('#B9573F', K.bloodD, st.leak)}" stroke-width="3"/>`;
  // tetes darah di mulut lorong (permukaan jari): tumbuh saat kebocoran, mengering saat berhenti
  const r = 7 + 17 * st.leak;
  if (st.leak > 0.03 || st.dried > 0.1) g += `<path d="M${f1(x - r)} ${V.surf - 2}C${f1(x - r)} ${f1(V.surf - r * 1.5)} ${f1(x + r)} ${f1(V.surf - r * 1.5)} ${f1(x + r)} ${V.surf - 2}Z" fill="${st.leak > 0.03 ? K.blood : K.clot}" opacity="${f1(clamp(st.leak * 3 + st.dried))}"/><ellipse cx="${f1(x - r * 0.35)}" cy="${f1(V.surf - r * 0.85)}" rx="${f1(r * 0.25)}" ry="${f1(r * 0.16)}" fill="#fff" opacity=".55"/>`;
  return g;
}
const XS = (() => { const a = []; for (let x = -300; x <= 1500; x += 20) a.push(x); return a; })();
function vesselBody(t, st) {
  const con = st.con, top = (x) => yTop(x, con), bot = (x) => V.y + rAt(x, con);
  const poly = (a, b) => `M${XS.map((x) => `${x} ${f1(a(x))}`).join('L')}L${[...XS].reverse().map((x) => `${x} ${f1(b(x))}`).join('L')}Z`;
  let g = `<path d="${poly((x) => top(x) - 22, (x) => bot(x) + 22)}" fill="${K.wall}" stroke="${K.wallD}" stroke-width="5"/>`;
  g += `<path d="${poly(top, bot)}" fill="${K.lumen}"/>`;
  // celah dinding atas (luka)
  if (st.gap > 0.02) {
    const w = 19 * st.gap, x = V.wx, y0 = top(x) - 25, y1 = top(x) + 2, col = st.leak > 0.03 ? K.blood : mixc('#E9B195', K.clot, st.dried);
    g += `<path d="M${f1(x - w - 5)} ${f1(y0)}L${f1(x - w + 2)} ${f1(y0 + 8)}L${f1(x - w - 3)} ${f1(y0 + 15)}L${f1(x - w + 3)} ${f1(y1)}L${f1(x + w - 3)} ${f1(y1)}L${f1(x + w + 3)} ${f1(y0 + 15)}L${f1(x + w - 2)} ${f1(y0 + 8)}L${f1(x + w + 5)} ${f1(y0)}Z" fill="${col}" stroke="${K.wallD}" stroke-width="3"/>`;
  }
  return g;
}
function endothelium(t, st) {
  const con = st.con, top = (x) => yTop(x, con), bot = (x) => V.y + rAt(x, con); let g = '';
  const cell = (cx, side, a = 1) => { const f = (x) => (side < 0 ? top(x) : bot(x) - 12), y0 = f(cx - 20), y1 = f(cx + 20), ym = f(cx);
    return `<path d="M${f1(cx - ENDO_W / 2)} ${f1(y0)}Q${f1(cx)} ${f1(ym - 1)} ${f1(cx + ENDO_W / 2)} ${f1(y1)}L${f1(cx + ENDO_W / 2)} ${f1(y1 + 12)}Q${f1(cx)} ${f1(ym + 12)} ${f1(cx - ENDO_W / 2)} ${f1(y0 + 12)}Z" fill="${K.endo}" stroke="${K.endoD}" stroke-width="2.6" opacity="${f1(a)}"/><ellipse cx="${f1(cx)}" cy="${f1(ym + 6)}" rx="9" ry="3.8" fill="${K.endoD}" opacity="${f1(0.55 * a)}"/>`; };
  for (let j = -18; j <= 24; j++) { const cx = V.wx + ENDO_S * j; g += cell(cx, 1);
    const inj = Math.abs(j) <= 1; let a = 1; if (inj) a = 1 - st.endoGone; if (a > 0.02) g += cell(cx, -1, a);
    if (inj && st.regrow > 0.02 && st.endoGone < 0.98) { /* sel baru bergeser dari tepi saat pemulihan: digambar lewat a (1 - endoGone) */ } }
  return g;
}
function collagen(t, st) {
  if (st.endoGone < 0.02) return ''; const top = (x) => yTop(x, st.con); let g = `<g opacity="${f1(st.endoGone)}">`;
  for (let x = INJ[0]; x <= INJ[1]; x += 8) { const y = top(x); g += `<path d="M${x} ${f1(y - 3)}L${x + 4} ${f1(y + 11)}" stroke="${K.collD}" stroke-width="5" stroke-linecap="round"/><path d="M${x + 4} ${f1(y - 3)}L${x} ${f1(y + 11)}" stroke="${K.coll}" stroke-width="3" stroke-linecap="round"/>`; }
  g += `<path d="M${INJ[0]} ${f1(top(INJ[0]) + 12)}${XS.filter((x) => x >= INJ[0] && x <= INJ[1]).map((x) => `L${x} ${f1(top(x) + 12)}`).join('')}" fill="none" stroke="${K.collD}" stroke-width="3" opacity=".6"/></g>`;
  return g;
}
// ------------------------------------------------------------------ aliran (integral kecepatan, di-cache per mode)
const FP = {};
export function flowPhase(t, mode, speed) {
  const c = FP[mode] ??= { dt: 0.05, a: [0] };
  const n = Math.floor(clamp(t, 0, 140) / c.dt); while (c.a.length <= n + 1) { const tt = (c.a.length - 1) * c.dt; c.a.push(c.a[c.a.length - 1] + c.dt * speed(tt)); }
  const f = clamp(t, 0, 140) / c.dt - n; return c.a[n] * (1 - f) + c.a[n + 1] * f;
}
const N_RBC = 30;
export function rbcs(t, st, mode = 'N') {
  const ph = flowPhase(t, mode, st.flowSpeed); let g = '';
  for (let i = 0; i < N_RBC; i++) {
    const L = 1600, x = ((i / N_RBC * L + ph * 150) % L) - 260, lane = (rndf(i + 3) - 0.5) * 2, r = rAt(x, st.con) - 22, y = V.y + lane * r * 0.8 + 4 * Math.sin(t * 2 + i), a = (rndf(i + 9) - 0.5) * 40 + 8 * Math.sin(t * 1.5 + i);
    let xx = x; if (st.clotX != null && st.clotP > 0.12 && y < yTop(x, 0) + st.clotH + 14 && x > st.clotX - 34 - (i % 7) * 24) xx = st.clotX - 34 - (i % 7) * 24;
    if (st.clotX != null && xx > st.clotX - 10 && xx < st.clotX + 220 && y < yTop(xx, 0) + st.clotH + 10 && st.clotH > 20 && xx === x) continue;
    g += rbc(xx, y, a, 1);
  }
  return g;
}
export function rbc(x, y, a = 0, s = 1) { return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})"><ellipse rx="19" ry="10.5" fill="${K.rbc}" stroke="${K.rbcD}" stroke-width="2.4"/><ellipse rx="8" ry="3.6" fill="${K.rbcD}" opacity=".5"/></g>`; }
// ------------------------------------------------------------------ trombosit
export function plt(x, y, o = {}) {
  const act = o.act ?? 0, r = lerp(7, 10.5, act), a = o.a ?? 0, rr = o.rot ?? 0; let g = `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a + rr)}) scale(${o.s ?? 1})" opacity="${f1(o.op ?? 1)}">`;
  if (act > 0.02) for (let k = 0; k < 8; k++) { const an = k / 8 * 360 + 11 * k, ln = 12 * act * (0.7 + 0.5 * rndf(k + 5)); g += `<path d="M0 0L${f1(Math.cos(ang(an)) * (r + ln))} ${f1(Math.sin(ang(an)) * (r + ln))}" stroke="${K.pltD}" stroke-width="${f1(4.2 * act + 1)}" stroke-linecap="round"/>`; }
  g += `<ellipse rx="${f1(lerp(10, r, act))}" ry="${f1(lerp(6, r, act))}" fill="${act > 0.5 ? K.pltA : K.plt}" stroke="${K.pltD}" stroke-width="2.6"/><circle cx="-2" cy="-1" r="1.9" fill="${K.pltD}"/><circle cx="3" cy="1.4" r="1.6" fill="${K.pltD}"/>`;
  if (o.gp) g += [-1, 0, 1].map((k) => `<path d="M${f1(k * 6)} ${f1(r * 0.6)}l0 8m0 0l-4 5m4 -5l4 5" stroke="${K.gp}" stroke-width="2.8" stroke-linecap="round" fill="none"/>`).join('');
  return g + `</g>`;
}
export function freePlatelets(t, st, mode = 'N') {
  const ph = flowPhase(t, mode, st.flowSpeed); let g = '';
  for (let i = 0; i < 16; i++) { const L = 1600, x = ((i / 16 * L + 90 + ph * 150) % L) - 260, side = i % 2 ? 1 : -1, lane = side * (0.55 + 0.4 * rndf(i + 21)), y = V.y + lane * (rAt(x, st.con) - 26) + 3 * Math.sin(t * 2.3 + i);
    if (st.clotX != null && x > st.clotX - 34 && x < st.clotX + 220 && st.clotH > 20 && y < yTop(x, 0) + st.clotH + 10) continue;
    g += plt(x, y, { a: t * 20 + i * 40 }); }
  return g;
}
// ------------------------------------------------------------------ vWF (rantai manik hijau) pada kolagen terbuka
export const VWF_X = [606, 620, 660, 676];
export function vwf(t, st) {
  if (st.vwfA < 0.02) return ''; let g = `<g opacity="${f1(st.vwfA)}">`;
  VWF_X.forEach((x0, k) => { const y0 = yTop(x0, st.con) + 2, n = 7, len = 22 + 14 * st.vwfStretch, sl = 0.35 + 0.5 * st.vwfStretch; let d = `M${x0} ${f1(y0)}`; const pts = [];
    for (let i = 1; i <= n; i++) { const u = i / n, x = x0 + sl * len * u * 1.6 + 3 * Math.sin(u * 9 + k + t * 2 * (1 - st.vwfStretch * 0.6)), y = y0 + len * u * (0.5 + 0.5 * st.vwfStretch) + 4; pts.push([x, y]); d += `L${f1(x)} ${f1(y)}`; }
    g += `<path d="${d}" fill="none" stroke="${K.vwfD}" stroke-width="2.4"/>` + pts.map(([x, y]) => `<circle cx="${f1(x)}" cy="${f1(y)}" r="4.2" fill="${K.vwf}" stroke="${K.vwfD}" stroke-width="1.8"/>`).join(''); });
  return g + `</g>`;
}
// ------------------------------------------------------------------ jadwal trombosit: adhesi (5), sumbatan/agregasi (mound), pergi (lisis atau lepas)
export const ADH = [{ x: 604, ta: 25.2 }, { x: 622, ta: 25.8 }, { x: 662, ta: 26.4 }, { x: 678, ta: 27.0 }, { x: 692, ta: 27.6 }];
const MR = [[0, 22, [-30, -10, 10, 30]], [1, 10, [-50, -32, -14, 4, 22, 40, 58]], [2, -4, [-44, -26, -8, 10, 28, 46]], [3, -18, [-14, 4]], [4, -32, [-6]], [5, -46, [-4]]];   // [baris, dy dari dinding, x relatif]
export const MOUND = (() => { const a = []; MR.forEach(([r, dy, xs]) => xs.forEach((dx, k) => a.push({ dx, dy, r, k }))); return a; })();
export function plugState(st) { const n = MOUND.length; return MOUND.map((m, j) => ({ ...m, ta: (st.lateT && j >= n - 3) ? st.lateT + (j - (n - 3)) * 0.6 : st.moundT0 + (st.moundT1 - st.moundT0) * (j / n) + 0.4 * rndf(j + 7) })); }
export function platelets(t, st) {
  let g = '';
  // adhesi + aktivasi (5 trombosit pertama menempel pada vWF/kolagen)
  ADH.forEach((p, i) => {
    const ta = st.adhT0 + (p.ta - 25.2), y1 = yTop(p.x, st.con) + 11, ap = clamp((t - ta) / 0.9), x = lerp(p.x - 260, p.x, eo(ap)), y = lerp(yTop(x, st.con) + 20 + 12 * (i % 2), y1, eo(ap));
    if (t < ta - 0.2 || (st.moundShow < 0.01 && !st.adhOnly && t > ta + 0.001 && false)) return;
    let a = 1; if (st.stick === false) { const tl = ta + 1.1 + 0.25 * i; if (t > tl) { const q = (t - tl); g += plt(p.x + q * 120, y1 - 6 - q * 12, { act: 0.4, op: clamp(1 - q / 1.8), gp: false }); return; } }
    const act = sm((t - st.shapeT) / 2.0) * (st.stick === false ? 0.5 : 1);
    if (st.plugGone && t > st.plugGone) a = 1 - sm((t - st.plugGone - i * 0.12) / 0.9);
    g += plt(x, y, { act, gp: ap > 0.8 && act < 0.8 && st.showGP, op: a, rot: 0, s: 1.25 });
  });
  // agregasi: sumbatan di lokasi luka (selalu di dinding atas, lumen lain tetap mengalir)
  if (st.moundShow > 0) {
    const pl = plugState(st), x0 = V.wx, y0 = yTop(V.wx, st.con);
    pl.forEach((m, j) => { const ap = clamp((t - m.ta) / 0.8); if (ap <= 0) return; const tx = x0 + m.dx * 1.3, ty = y0 + m.dy * 1.25 + 4, x = lerp(tx - 200, tx, eo(ap)), y = lerp(y0 + 36 + 22 * rndf(j), ty, eo(ap));
      let ox = 0, oy = 0, a = 1; const w = st.wobble * (1 + 0.5 * (m.r >= 2 ? 1 : 0.3)); ox = Math.sin(t * 7 + j) * 2.4 * w; oy = Math.cos(t * 6 + j * 2) * 2 * w;
      const dt = st.detach?.[j]; if (dt != null && t > dt) { const q = t - dt; ox += q * 110; oy += q * 14 + 8 * q * q; a = clamp(1 - q / 1.6); }
      if (st.lyse != null) a *= 1 - sm((t - st.lyse - 0.9 * rndf(j + 40)) / 1.2) * (st.lyseAmt ?? 0.7);
      if (a < 0.02) return; g += plt(x + ox, y + oy, { act: 0.4 + 0.6 * ap, op: a, rot: j * 31, s: 1.2 }); });
  }
  return g;
}
// ------------------------------------------------------------------ fibrinogen (larut) dan fibrin (benang)
export function fgnRod(x, y, a = 0, s = 1, col = K.fgn, colD = K.fgnD) { return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${s})"><path d="M-13 0L13 0" stroke="${colD}" stroke-width="3.4" stroke-linecap="round"/><circle cx="-13" cy="0" r="4.4" fill="${col}" stroke="${colD}" stroke-width="2"/><circle cx="0" cy="0" r="4.8" fill="${col}" stroke="${colD}" stroke-width="2"/><circle cx="13" cy="0" r="4.4" fill="${col}" stroke="${colD}" stroke-width="2"/></g>`; }
export function bridges(t, st) {            // fibrinogen penghubung GPIIb/IIIa antar trombosit (BIRU, bukan emas)
  if (st.bridgeA < 0.02) return ''; const x0 = V.wx, y0 = yTop(V.wx, st.con), pl = plugState(st); let g = `<g opacity="${f1(st.bridgeA)}">`;
  for (let j = 0; j < pl.length; j++) for (let k = j + 1; k < pl.length; k++) { const a = pl[j], b = pl[k]; if (Math.hypot((a.dx - b.dx) * 1.3, (a.dy - b.dy) * 1.25) < 28 && t > Math.max(a.ta, b.ta) + 0.9) { const mx = x0 + (a.dx + b.dx) * 0.65, my = y0 + (a.dy + b.dy) * 0.625 + 4, an = Math.atan2(b.dy - a.dy, b.dx - a.dx) * 180 / Math.PI; g += fgnRod(mx, my, an, 0.62); } }
  return g + `</g>`;
}
const FT = Array.from({ length: 60 }, (_, i) => { const a = rndf(i * 3 + 1) * 6.283, r = Math.sqrt(rndf(i * 3 + 2)), a2 = rndf(i * 3 + 3) * 6.283; return { ax: Math.cos(a) * r * 62, ay: Math.sin(a) * r * 40 - 6, bx: Math.cos(a2) * 64 * Math.sqrt(rndf(i + 70)), by: Math.sin(a2) * 42 * Math.sqrt(rndf(i + 90)) - 6, tg: rndf(i + 120), td: rndf(i + 150) }; });
export function fibrin(t, st) {
  if (st.fibM < 0.01) return ''; const x0 = V.wx, y0 = yTop(V.wx, st.con) + 2; let g = '', cut = '';
  const n = st.fibN ?? FT.length;
  for (let i = 0; i < n; i++) { const f = FT[i], p = clamp((st.fibM - f.tg * 0.8) / 0.25) * (st.fibMax ?? 1); if (p <= 0.01) continue;
    let vis = 1; if (st.fibL0 != null) vis = 1 - sm((t - st.fibL0 - 3.0 * f.td) / 0.8) * (st.fibLAmt ?? 0.88); if (vis < 0.02) continue;
    const ax = x0 + f.ax * 1.1, ay = y0 + f.ay * 0.9 + 14, bx = ax + (f.bx * 1.1 + 0 - f.ax * 1.1) * p, by = ay + (f.by * 0.9 + 14 - (f.ay * 0.9 + 14)) * p;
    g += `<path d="M${f1(ax)} ${f1(ay)}Q${f1((ax + bx) / 2 + 6 * Math.sin(i))} ${f1((ay + by) / 2 + 6 * Math.cos(i * 2))} ${f1(bx)} ${f1(by)}" stroke="${K.fibD}" stroke-width="5.4" stroke-linecap="round" fill="none" opacity="${f1(vis)}"/><path d="M${f1(ax)} ${f1(ay)}Q${f1((ax + bx) / 2 + 6 * Math.sin(i))} ${f1((ay + by) / 2 + 6 * Math.cos(i * 2))} ${f1(bx)} ${f1(by)}" stroke="${K.fib}" stroke-width="3" stroke-linecap="round" fill="none" opacity="${f1(vis)}"/>`;
    if (st.plas && st.fibL0 != null && i % 3 === 0) { const u = (t - st.fibL0 - 3.0 * f.td); if (u > -0.5 && u < 0.7) cut += plasmin((ax + bx) / 2, (ay + by) / 2, i * 40, clamp(1 - Math.abs(u) / 0.7) * 1); } }
  return g + cut;
}
export function plasmin(x, y, a = 0, k = 1) { if (k <= 0.02) return ''; return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)}) scale(${f1(0.7 + 0.3 * k)})" opacity="${f1(clamp(k * 1.6))}"><path d="M0 0L11 -8A13 13 0 1 0 11 8Z" fill="${K.plas}" stroke="${K.plasD}" stroke-width="2.6" stroke-linejoin="round"/><circle cx="-3" cy="-4" r="2.3" fill="${K.plasD}"/></g>`; }
// ------------------------------------------------------------------ darah yang keluar lewat celah (lorong ke permukaan) + eritrosit terperangkap
export function leakCells(t, st) {
  let g = ''; const x = V.wx, y0 = yTop(x, st.con) - 10, yS = V.surf + 26;
  for (let j = 0; j < 70; j++) { const tj = st.leakT0 + j * 0.34, p = (t - tj) / 1.15; if (p <= 0 || p >= 1) continue; if (rndf(j + 11) > st.leakAt(tj)) continue;
    const yy = lerp(y0 + 20, yS, eo(p)), xx = x + 4 * Math.sin(p * 9 + j), s = 0.52; g += rbc(xx, yy, 90 + 20 * Math.sin(j), s); }
  return g;
}
export function trapped(t, st) {
  if (st.trapA < 0.02) return ''; const y0 = yTop(V.wx, st.con); let g = `<g opacity="${f1(st.trapA)}">`;
  [[-26, 14, 18], [8, 24, -12], [28, 8, 30], [-6, 0, 80], [-34, -4, -50]].forEach(([dx, dy, a]) => { g += rbc(V.wx + dx, y0 + dy, a, 0.62); });
  return g + `</g>`;
}
// ------------------------------------------------------------------ penanda arah aliran + panah penyempitan
export function flowArrows(t, st, a) {
  if (a <= 0.01) return ''; let g = `<g opacity="${f1(a * 0.8)}" fill="none" stroke="${K.forest}" stroke-width="5" stroke-linecap="round" stroke-linejoin="round">`;
  const ph = (t * 0.5) % 1; for (let i = 0; i < 4; i++) { const x = ((i / 4 + ph) % 1) * 1000 - 120, y = V.y; g += `<path d="M${f1(x)} ${y}L${f1(x + 46)} ${y}M${f1(x + 32)} ${y - 12}L${f1(x + 46)} ${y}L${f1(x + 32)} ${y + 12}" opacity="${f1(Math.sin(((x + 120) / 1000) * Math.PI))}"/>`; }
  return g + `</g>`;
}
export function squeeze(t, st, a) {
  if (a <= 0.01) return ''; const x = V.wx; let g = `<g opacity="${f1(a)}" stroke="${K.warn}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none">`;
  for (const dx of [-90, 90]) { const yT = yTop(x + dx, st.con) - 30, yB = V.y + rAt(x + dx, st.con) + 30, k = 14 * Math.sin(t * 7); g += `<path d="M${x + dx} ${f1(yT - 24 + k)}L${x + dx} ${f1(yT + k)}M${x + dx - 10} ${f1(yT - 12 + k)}L${x + dx} ${f1(yT + k)}L${x + dx + 10} ${f1(yT - 12 + k)}"/><path d="M${x + dx} ${f1(yB + 24 - k)}L${x + dx} ${f1(yB - k)}M${x + dx - 10} ${f1(yB + 12 - k)}L${x + dx} ${f1(yB - k)}L${x + dx + 10} ${f1(yB + 12 - k)}"/>`; }
  return g + `</g>`;
}
// ------------------------------------------------------------------ gabungan satu model
export function model(t, st, mode = 'N') {
  let g = skin(st) + channel(t, st);
  if (st.pool > 0.01) g += pool(t, st);
  g += vesselBody(t, st) + flowArrows(t, st, st.arrowA ?? 0) + endothelium(t, st) + collagen(t, st) + rbcs(t, st, mode) + freePlatelets(t, st, mode);
  if (st.thrombus) g += thrombus(t, st);
  g += vwf(t, st) + platelets(t, st) + bridges(t, st) + trapped(t, st) + fibrin(t, st) + leakCells(t, st) + (st.extra ? st.extra(t) : '') + squeeze(t, st, st.squeezeA ?? 0);
  return g;
}
function pool(t, st) { const p = st.pool, x = V.wx; return `<ellipse cx="${x}" cy="${f1(V.surf + 200 + 20 * p)}" rx="${f1(30 + 200 * p)}" ry="${f1(14 + 90 * p)}" fill="${K.blood}" opacity="${f1(0.4 * Math.min(1, p * 1.4))}"/><ellipse cx="${x}" cy="${f1(V.surf + 200 + 20 * p)}" rx="${f1(30 + 200 * p)}" ry="${f1(14 + 90 * p)}" fill="none" stroke="${K.bloodD}" stroke-width="3" stroke-dasharray="4 8" opacity="${f1(0.6 * Math.min(1, p * 2))}"/>`; }
// trombosis (C): massa bekuan di DALAM lumen, tanpa luka pada dinding
const CP = Array.from({ length: 46 }, (_, i) => { const a = rndf(i + 301) * 6.283, r = Math.sqrt(rndf(i + 302)); return { u: Math.cos(a) * r, v: Math.sin(a) * r * 0.5 + 0.5, o: r + 0.3 * rndf(i + 303), kind: i % 5 === 0 ? 'r' : i % 5 === 3 ? 'f' : 'p' }; });
function thrombus(t, st) {
  const h = st.clotH; if (h < 4) return ''; const x0 = st.clotX + 40, y0 = yTop(x0, 0) , w = 78 + 34 * (h / 150); let g = '';
  g += `<path d="M${f1(x0 - w)} ${f1(y0 - 2)}C${f1(x0 - w * 0.9)} ${f1(y0 + h * 0.9)} ${f1(x0 + w * 0.9)} ${f1(y0 + h * 0.9)} ${f1(x0 + w)} ${f1(y0 - 2)}Z" fill="#F0D9C7" opacity=".92"/>`;
  CP.forEach((c, i) => { if (c.o > st.clotP * 1.35) return; const x = x0 + c.u * w * 0.85, y = y0 + 6 + c.v * h * 0.8;
    if (c.kind === 'r') g += rbc(x, y, 30 * c.u, 0.7); else if (c.kind === 'f') g += `<path d="M${f1(x - 26)} ${f1(y - 8)}L${f1(x + 24)} ${f1(y + 10)}" stroke="${K.fibD}" stroke-width="5" stroke-linecap="round"/><path d="M${f1(x - 26)} ${f1(y - 8)}L${f1(x + 24)} ${f1(y + 10)}" stroke="${K.fib}" stroke-width="3" stroke-linecap="round"/>`; else g += plt(x, y, { act: 1, rot: i * 40 }); });
  return g;
}
// ------------------------------------------------------------------ keadaan per mode
const baseSt = () => ({ con: 0, gap: 0, chan: 0, leak: 0, dried: 0, endoGone: 0, regrow: 0, flowSpeed: () => 1, vwfA: 0, vwfStretch: 0, adhT0: 25.2, shapeT: 28.6, showGP: false, moundT0: 31.0, moundT1: 35.0, moundShow: 0, wobble: 0, bridgeA: 0, fibM: 0, trapA: 0, leakT0: 15.0, leakAt: () => 0, arrowA: 0, squeezeA: 0, pool: 0, clotX: null, clotH: 0, clotP: 0, thrombus: false });
export function stN(t) {
  const s = baseSt(), inj = sm((t - 14.9) / 0.7), rep = sm((t - 55.0) / 3.4);
  s.chan = inj * (1 - sm((t - 61.0) / 2.6) * 0.92); s.gap = inj * (1 - rep); s.endoGone = inj * (1 - rep); s.regrow = rep;
  const Lf = (tt) => (tt < 15 ? 0 : tt < 15.9 ? sm((tt - 15) / 0.9) : tt < 18.6 ? 1 : tt < 22 ? lerp(1, 0.42, sm((tt - 18.6) / 3.2)) : tt < 33 ? 0.42 : tt < 36 ? lerp(0.42, 0.24, sm((tt - 33) / 3)) : tt < 49 ? 0.24 : tt < 53 ? lerp(0.24, 0, sm((tt - 49) / 4)) : 0);
  s.leakAt = (tt) => Lf(tt) * 0.9; s.leak = Lf(t); s.dried = sm((t - 52.5) / 2.0) * (1 - sm((t - 61) / 2.6));
  s.con = sm((t - 18.6) / 2.6) * (1 - sm((t - 57.4) / 1.6)); s.squeezeA = Math.max(0, Math.min(sm((t - 18.6) / 0.4), 1 - sm((t - 21.6) / 0.6)));
  s.vwfA = sm((t - 24.0) / 0.8) * (1 - sm((t - 59.5) / 3)); s.vwfStretch = sm((t - 24.4) / 1.4); s.showGP = t > 26 && t < 28.7;
  s.moundShow = 1; s.bridgeA = sm((t - 34.4) / 1.0) * (1 - sm((t - 48.6) / 1.4)); s.wobble = clamp(Math.min((t - 35.6) / 0.6, (38.7 - t) / 0.6)) * 1.0;
  s.detach = { 2: 36.3, 6: 36.9, 12: 37.5 }; s.fibM = sm((t - 47.8) / 5.4); s.trapA = sm((t - 50.0) / 2.6) * (1 - sm((t - 61.5) / 1.5));
  s.lateT = 49.4; s.fibL0 = 59.6; s.lyse = 60.0; s.lyseAmt = 0.75; s.fibLAmt = 0.9; s.plas = true; s.plugGone = 60.8; s.arrowA = clamp(Math.min((t - 7.5) / 0.6, (14.7 - t) / 0.6));
  if (t < 24.9) s.moundT0 = 999, s.moundT1 = 1000; else s.moundT0 = 31.0, s.moundT1 = 35.0;
  s.flowSpeed = () => 1; return s;
}
export function stA(t) {          // trombosit bermasalah: trombosit sulit melekat dan tidak membentuk sumbatan
  const u = t - 67.42, s = baseSt(); s.chan = 1; s.gap = 1; s.endoGone = 1; s.con = 0.55; s.leak = 1; s.leakT0 = 67.42; s.leakAt = () => 0.95; s.vwfA = 1; s.vwfStretch = 1; s.stick = false; s.adhT0 = 67.9; s.shapeT = 68.2; s.moundShow = 0;
  s.fibM = 0; s.leak = 0.95; return s;
}
export function stB(t) {          // faktor pembekuan bermasalah: sumbatan trombosit ada, fibrin tidak memadai
  const u = t - 74.12, s = baseSt(); s.chan = 1; s.gap = 1; s.endoGone = 1; s.con = 0.55; s.leak = 0.5; s.leakT0 = 74.12; s.leakAt = (tt) => 0.5; s.vwfA = 1; s.vwfStretch = 1; s.adhT0 = 74.12; s.shapeT = 74.6; s.moundT0 = 75.2; s.moundT1 = 77.2; s.moundShow = 1; s.showGP = false;
  s.fibM = sm((u - 3.0) / 3.6) * 0.5; s.fibN = 7; s.fibMax = 0.7; s.pool = sm((u - 1.2) / 5.5) * 0.9; s.wobble = 0.8 * sm((u - 3) / 1); s.detach = { 3: 78.3, 8: 79.1, 14: 80.0 };
  return s;
}
export function stC(t) {          // trombosis: tidak ada luka; bekuan tumbuh di dalam lumen dan menghambat aliran
  const u = t - 81.5, s = baseSt(); s.clotX = 600; s.clotH = 150 * sm((u - 0.9) / 5.0); s.clotP = sm((u - 0.9) / 5.0); s.thrombus = true; s.moundShow = 0;
  s.flowSpeed = (tt) => 1 - 0.95 * sm((tt - 83.8) / 3.8); return s;
}
export const stEnd = (t) => { const s = stN(52.6); s.arrowA = 0; return s; };    // keadaan normal akhir (sumbatan + fibrin) sebagai pembanding
