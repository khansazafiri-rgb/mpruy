// E. BAROREFLEKS (35,2 - 46,2): sinus karotis dan lengkung aorta; peregangan dinding BERKURANG saat tekanan turun, dan frekuensi impuls AFEREN (teal) MENURUN (bukan naik).
// Jalur aferen: IX (sinus karotis) dan X (lengkung aorta) -> batang otak (NTS), disederhanakan. Keluaran simpatik/vagal ada di panel EFEREN terpisah (gauges.js).
import { f1, clamp, lerp, sm, eo, K, T, tw, op, tag, callout } from './common.js';
import { P, AFF } from './model.js';
import { mkPl, plAt } from './vasc.js';
export const NTS = [430, 600], SINUS = [372, 840], ARCH = [560, 1040];
const IX = mkPl([[392, 826], [440, 760], [452, 680], [432, 618]]), XN = mkPl([[560, 1016], [640, 930], [628, 760], [520, 650], [448, 616]]);
// proses emisi impuls: laju = 3,2 impuls/dtk x AFF(t)
const DT = 1 / 60, N = 60 * 90, EMIT = []; { let c = 0, nx = 1; for (let i = 0; i <= N; i++) { const t = i * DT; c += 3.2 * AFF(t) * DT; while (c >= nx) { EMIT.push(t); nx++; } } }
const SP = 140;   // px/dtk sepanjang serat
function spikes(pl, t, col, colD) {
  let s = ''; for (const te of EMIT) { const age = t - te; if (age < 0) break; if (age > pl.len / SP + 0.05) continue; const q = plAt(pl, age * SP); s += `<path d="M${f1(q.x - 7 * Math.sin(q.ang))} ${f1(q.y + 7 * Math.cos(q.ang))}L${f1(q.x + 7 * Math.sin(q.ang))} ${f1(q.y - 7 * Math.cos(q.ang))}" stroke="${colD}" stroke-width="9" stroke-linecap="round"/><path d="M${f1(q.x - 6 * Math.sin(q.ang))} ${f1(q.y + 6 * Math.cos(q.ang))}L${f1(q.x + 6 * Math.sin(q.ang))} ${f1(q.y - 6 * Math.cos(q.ang))}" stroke="${col}" stroke-width="5" stroke-linecap="round"/>`; }
  return s;
}
const fibre = (pl) => `<path d="M${pl.pts.map((p) => p.join(' ')).join('L')}" stroke="#B9C9C8" stroke-width="10" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
function receptors(cx, cy, r, n, rot, p) {
  let s = ''; for (let i = 0; i < n; i++) { const a = rot + i * (Math.PI * 2 / n), x0 = cx + Math.cos(a) * (r + 2), y0 = cy + Math.sin(a) * (r + 2), L = 24 + 12 * p; s += `<path d="M${f1(x0)} ${f1(y0)}L${f1(x0 + Math.cos(a) * L)} ${f1(y0 + Math.sin(a) * L)}M${f1(x0 + Math.cos(a) * L * 0.6)} ${f1(y0 + Math.sin(a) * L * 0.6)}l${f1(Math.cos(a + 0.8) * 10)} ${f1(Math.sin(a + 0.8) * 10)}" stroke="${K.affD}" stroke-width="4.5" fill="none" stroke-linecap="round"/><circle cx="${f1(x0 + Math.cos(a) * L)}" cy="${f1(y0 + Math.sin(a) * L)}" r="5.5" fill="${K.aff}" stroke="${K.affD}" stroke-width="2"/>`; }
  return s;
}
export function baroSvg(t, a = 1) {
  const p = P(t), pn = (p - 0.62) / 0.38;                  // 0..1 peregangan relatif
  let s = `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F7F2E4"/>`;
  // batang otak + NTS (disederhanakan)
  s += `<path d="M300 420C300 320 420 300 500 340C560 370 560 470 520 520C500 560 470 640 460 720L400 720C400 650 380 580 340 520C310 490 300 460 300 420Z" fill="${K.brain}" stroke="${K.brainD}" stroke-width="6" opacity=".95"/><ellipse cx="${NTS[0]}" cy="${NTS[1]}" rx="46" ry="30" fill="${K.aff}" stroke="${K.affD}" stroke-width="5"/>`;
  // arteri karotis dengan sinus (menggelembung; kembang-kempis mengikuti tekanan) dan lengkung aorta
  const wl = 20 + 16 * pn, bR = 26 + 26 * pn;
  s += `<path d="M350 1290L360 1100L372 900L392 700" stroke="${K.artD}" stroke-width="${f1(2 * wl + 12)}" fill="none" stroke-linecap="round"/><path d="M350 1290L360 1100L372 900L392 700" stroke="${K.art}" stroke-width="${f1(2 * wl)}" fill="none" stroke-linecap="round"/>`;
  s += `<circle cx="${SINUS[0]}" cy="${SINUS[1]}" r="${f1(bR + 8)}" fill="${K.artD}"/><circle cx="${SINUS[0]}" cy="${SINUS[1]}" r="${f1(bR)}" fill="${K.art}"/>`;
  s += `<path d="M430 1290C430 1130 470 1020 560 1020C650 1020 690 1100 690 1290" stroke="${K.artD}" stroke-width="${f1(2 * (wl + 6) + 12)}" fill="none" stroke-linecap="round"/><path d="M430 1290C430 1130 470 1020 560 1020C650 1020 690 1100 690 1290" stroke="${K.art}" stroke-width="${f1(2 * (wl + 6))}" fill="none" stroke-linecap="round"/>`;
  // reseptor regang pada dinding
  s += receptors(SINUS[0], SINUS[1], bR + 6, 5, 0.1, pn) + receptors(ARCH[0], ARCH[1] + 24, wl + 14, 3, -2.4, pn).replace(/$/, '');
  // serat aferen + impuls (turun saat tekanan turun)
  s += fibre(IX) + fibre(XN) + spikes(IX, t, K.aff, K.affD) + spikes(XN, t, K.aff, K.affD);
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
/** panel pembanding frekuensi impuls aferen: NORMAL (tetap) vs SEKARANG (hidup), skala sama */
export function strips(t, a) {
  if (a <= 0.01) return ''; const x0 = 700, y0 = 470, w = 340, h = 96;
  let s = `<rect x="${x0 - 16}" y="${y0 - 54}" width="${w + 32}" height="${2 * h + 150}" rx="30" fill="#fff" opacity=".95"/>${T('IMPULS AFEREN', x0 + w / 2, y0 - 16, { size: 26, fill: K.forest })}`;
  const row = (y, lab, rate, live) => { let r = `<rect x="${x0}" y="${y}" width="${w}" height="${h}" rx="16" fill="#EEF4F3"/>${T(lab, x0 + 10, y + 26, { size: 24, fill: '#5b6b6a', anchor: 'start', w: 700 })}`; const sp = 40 / rate, off = live ? (t * 90) % sp : 0; for (let x = off; x < w - 14; x += sp) r += `<path d="M${f1(x0 + 12 + x)} ${y + 40}v40" stroke="${K.affD}" stroke-width="7" stroke-linecap="round"/>`; return r; };
  s += row(y0, 'NORMAL', 1, false) + row(y0 + h + 16, 'SEKARANG', AFF(t), true);
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
