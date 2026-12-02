// Tampilan MOLEKUL (lensa bulat, skala dinaikkan eksplisit): (1) permukaan trombosit aktif: faktor -> Xa/Va -> trombin -> fibrinogen menjadi fibrin (jalur DISEDERHANAKAN),
// (2) jembatan fibrinogen antar trombosit lewat reseptor GPIIb/IIIa. Fibrinogen = batang biru langit (larut); fibrin = benang emas; keduanya TIDAK pernah berwarna sama.
import { f1, clamp, lerp, sm, eo, eio, K, rndf, ka, mixc, tag, callout } from './common.js';
import { fgnRod, plt } from './vessel.js';

const CX = 540, CY = 900, RL = 430;
const pac = (x, y, r, a, fill, stroke, mouth = 36) => `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><path d="M0 0L${f1(r * Math.cos(mouth * Math.PI / 180))} ${f1(-r * Math.sin(mouth * Math.PI / 180))}A${r} ${r} 0 1 0 ${f1(r * Math.cos(mouth * Math.PI / 180))} ${f1(r * Math.sin(mouth * Math.PI / 180))}Z" fill="${fill}" stroke="${stroke}" stroke-width="4" stroke-linejoin="round"/></g>`;
const SCL = 1.4;
const FG = [[-200, -105, 0], [135, -150, 1], [-45, -190, 2], [205, -45, 3], [-215, -5, 4], [75, -85, 5]];
const TC = (i) => 44.75 + i * 0.42;
const FIN = (i) => [-190 + i * 76, -70 + 10 * Math.sin(i * 1.7)];
export function lensR(t) { return RL * eo((t - 41.3) / 0.55) * (1 - sm((t - 48.0) / 0.6)); }
export function coagLens(t) {
  const R = lensR(t); if (R < 4) return { svg: '', R: 0 };
  let g = `<clipPath id="cl"><circle cx="${CX}" cy="${CY}" r="${f1(R)}"/></clipPath><g clip-path="url(#cl)"><g transform="translate(${CX} ${CY}) scale(${SCL})">`;
  g += `<rect x="-460" y="-460" width="920" height="920" fill="#FBF4EC"/>`;
  for (let i = 0; i < 40; i++) g += `<circle cx="${f1(-420 + 840 * rndf(i + 4))}" cy="${f1(-400 + 520 * rndf(i + 5))}" r="${f1(2 + 3 * rndf(i + 6))}" fill="#EBDFCE" opacity=".8"/>`;
  // membran trombosit aktif (di dasar lensa)
  g += `<path d="M-460 190C-300 150 -170 205 0 175S300 150 460 190L460 460L-460 460Z" fill="${K.pltA}" stroke="${K.pltD}" stroke-width="9"/>`;
  for (let x = -440; x <= 440; x += 28) { const y = 180 - 22 * Math.sin((x + 460) / 260) + (x * 0.01); g += `<circle cx="${x}" cy="${f1(y + 10)}" r="8.5" fill="#C8B2F0" stroke="${K.pltD}" stroke-width="2.4"/><path d="M${x - 3} ${f1(y + 20)}l-2 14M${x + 3} ${f1(y + 20)}l2 14" stroke="${K.pltD}" stroke-width="2.4" stroke-linecap="round"/>`; }
  // rangkaian aktivasi faktor (ringkas): titik demi titik menyala
  for (let i = 0; i < 4; i++) { const on = sm((t - 41.9 - i * 0.28) / 0.25), x = -215 + i * 46, y = -212 + (i % 2) * 18; g += `<circle cx="${x}" cy="${y}" r="14" fill="${mixc('#D8D1C5', K.xa, on)}" stroke="#8E8678" stroke-width="3.4"/>` + (i < 3 ? `<path d="M${x + 22} ${y}L${x + 30} ${y + (i % 2 ? -18 : 18) * 0.9}" stroke="#8E8678" stroke-width="4" stroke-linecap="round"/>` : ''); }
  // faktor X dan V turun ke membran, menyala, lalu membentuk kompleks Xa/Va
  const dx = clamp((t - 42.0) / 0.8), dv = clamp((t - 42.2) / 0.8), actX = sm((t - 42.8) / 0.3), actV = sm((t - 42.8) / 0.3);
  const xp = [lerp(-150, -34, eo(dx)), lerp(-170, 112, eo(dx))], vp = [lerp(150, 34, eo(dv)), lerp(-190, 112, eo(dv))];
  g += pac(xp[0], xp[1], 30, 30 - 20 * actX, mixc('#CFC8BD', K.xa, actX), mixc('#8E8678', '#A9531A', actX), 38);
  g += `<path d="M${f1(vp[0] + 4)} ${f1(vp[1] - 28)}A30 30 0 1 0 ${f1(vp[0] + 4)} ${f1(vp[1] + 28)}" fill="none" stroke="${mixc('#8E8678', '#B24E8B', actV)}" stroke-width="15" stroke-linecap="round"/><path d="M${f1(vp[0] + 4)} ${f1(vp[1] - 28)}A30 30 0 1 0 ${f1(vp[0] + 4)} ${f1(vp[1] + 28)}" fill="none" stroke="${mixc('#CFC8BD', K.va, actV)}" stroke-width="8" stroke-linecap="round"/>`;
  // protrombin (abu-abu) dipotong kompleks -> trombin (merah-oranye) yang dilepas
  const pa = clamp((t - 43.0) / 0.5), pro = t < 43.55;
  if (pro) g += `<ellipse cx="0" cy="${f1(lerp(30, 100, eo(pa)))}" rx="26" ry="15" fill="${K.pro}" stroke="#8E8678" stroke-width="3.6" transform="rotate(-8)"/>`;
  [[0, 0], [1, 0.45], [2, 0.9]].forEach(([k, d]) => { const u = clamp((t - 43.55 - d) / 1.9); if (t < 43.55 + d) return; const x = lerp(0, [-40, 90, -150][k], eo(u)), y = lerp(105, [-60, -110, -30][k], eo(u)) + 4 * Math.sin(t * 3 + k); g += pac(x, y, 22, -40 + 12 * Math.sin(t * 4 + k), K.thr, '#9E2A20', 34); });
  // fibrinogen (larut) -> fibrin (benang) ketika disentuh trombin
  FG.forEach(([x0, y0, i]) => { const tc = TC(i), conv = sm((t - tc) / 0.35), mv = eio(clamp((t - tc - 0.3) / 1.4)), [fx, fy] = FIN(i), x = lerp(x0 + 12 * Math.sin(t * 1.4 + i), fx, mv), y = lerp(y0 + 8 * Math.cos(t * 1.1 + i), fy, mv), a = lerp(20 * (i - 2), 0, mv);
    if (t >= tc - 0.1 && t < tc + 0.5) { const q = 1 - Math.abs((t - tc - 0.2) / 0.3); g += pac(x + 30, y - 24, 18, 200, K.thr, '#9E2A20', 34); g += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(30 + 16 * q)}" fill="none" stroke="${K.thr}" stroke-width="4" opacity="${f1(clamp(q) * 0.7)}"/>`; }
    g += conv > 0.5 ? `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a)})"><path d="M-30 0L30 0" stroke="${K.fibD}" stroke-width="12" stroke-linecap="round"/><path d="M-30 0L30 0" stroke="${K.fib}" stroke-width="7" stroke-linecap="round"/></g>` : fgnRod(x, y, a, 2.2); });
  const th = sm((t - 47.0) / 1.0); if (th > 0.01) { g += `<g opacity="${f1(th)}" fill="none" stroke-linecap="round"><path d="M-200 -62C-110 -92 -40 -48 40 -76S150 -70 226 -64" stroke="${K.fibD}" stroke-width="13"/><path d="M-200 -62C-110 -92 -40 -48 40 -76S150 -70 226 -64" stroke="${K.fib}" stroke-width="8"/><path d="M-120 -80L-90 -20M-10 -62L20 -120M110 -74L90 -10M180 -66L206 -118" stroke="${K.fibD}" stroke-width="9"/><path d="M-120 -80L-90 -20M-10 -62L20 -120M110 -74L90 -10M180 -66L206 -118" stroke="${K.fib}" stroke-width="5"/></g>`; }
  g += `</g></g><circle cx="${CX}" cy="${CY}" r="${f1(R)}" fill="none" stroke="${K.gold}" stroke-width="12"/>`;
  return { svg: g, R };
}
// posisi layar untuk label di lensa
export const lensPt = (x, y) => [CX + x * SCL, CY + y * SCL];
export const lensFin = (i) => { const [x, y] = FIN(i); return lensPt(x, y); };
export const lensFg = (i) => { const [x, y] = FG[i]; return lensPt(x, y); };
// ------------------------------------------------------------------ jembatan fibrinogen (GPIIb/IIIa) antar dua trombosit aktif
const BX = 820, BY = 660, BR = 190;
export function bridgeLens(t, t0, t1) {
  const a = ka(t, t0, t1, 0.35); if (a <= 0.01) return '';
  const R = BR * eo((t - t0) / 0.5) * (1 - sm((t - t1 + 0.4) / 0.4)); let g = `<clipPath id="bl"><circle cx="${BX}" cy="${BY}" r="${f1(R)}"/></clipPath><g clip-path="url(#bl)"><g transform="translate(${BX} ${BY})"><rect x="-220" y="-220" width="440" height="440" fill="#FBF4EC"/>`;
  g += plt(-118, 6, { act: 1, s: 5.2, rot: 12 }) + plt(118, 6, { act: 1, s: 5.2, rot: -20 });
  const k = sm((t - t0 - 0.4) / 0.6);
  g += `<g opacity="${f1(k)}">` + [-1, 1].map((sg) => `<path d="M${sg * 56} -22L${sg * 42} -22M${sg * 56} 34L${sg * 42} 34M${sg * 56} 6L${sg * 38} 6" stroke="${K.gpD}" stroke-width="7" stroke-linecap="round" fill="none"/>`).join('') + fgnRod(0, 6, 0, 2.8) + `</g></g></g><circle cx="${BX}" cy="${BY}" r="${f1(R)}" fill="none" stroke="${K.gold}" stroke-width="10" opacity="${f1(a)}"/>`;
  return g;
}
export const bridgePt = (x, y) => [BX + x, BY + y];
