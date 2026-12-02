// Nyamuk betina vektor sederhana (tampak samping, menghadap kiri). Asal koordinat lokal = pusat kepala; alat mulut menunjuk ke kiri-bawah.
// mosq({ hx, hy, rot, s, flap, fed, legs, prob, ex }): hx, hy = pusat kepala di layar/dunia; rot derajat (searah jarum jam); s skala; flap = fase sayap (rad); fed 0..1 (perut terisi darah);
// prob = panjang alat mulut (px lokal); ex 0..1 = kaki terjulur. Mengembalikan { svg, tip: [x, y] } (ujung alat mulut di koordinat dunia).
import { f1, K, ang } from './common.js';
export const PROB_PHI = 55;                                        // sudut alat mulut di bawah sumbu badan (derajat)
export function mosqTipOffset(prob, rot, s) {                      // vektor kepala -> ujung alat mulut di dunia
  const a = ang(180 - PROB_PHI), vx = Math.cos(a) * prob, vy = Math.sin(a) * prob, r = ang(rot);
  return [(vx * Math.cos(r) - vy * Math.sin(r)) * s, (vx * Math.sin(r) + vy * Math.cos(r)) * s];
}
export function mosq(o) {
  const { hx, hy, rot = 0, s = 1, flap = 0, fed = 0, legs = 0, prob = 96 } = o, fedC = fed > 0.01;
  const a = ang(180 - PROB_PHI), px = Math.cos(a) * prob, py = Math.sin(a) * prob;
  const off = mosqTipOffset(prob, rot, s);
  const wingA = (k) => -34 + 22 * Math.sin(flap + k);                                    // sayap bergetar (aman bila flap tetap)
  const abd = 118 + 34 * fed, abdH = 15 + 14 * fed, abdCol = fed > 0.01 ? K.rbc : K.mos;
  const abdFill = fed > 0 ? `<path d="M${f1(40 + 118 + abd * 0.0)} 0" />` : '';
  const leg = (x0, dx, k) => { const kx = x0 + dx * 0.55, ky = 40 + 22 * (1 - o.ex || 0) + k * 4, ex2 = x0 + dx + (legs ? Math.sin(legs + k) * 8 : 0), ey2 = 96 + 26 * (o.ex || 0) + k * 6; return `<path d="M${f1(x0)} 14L${f1(kx)} ${f1(ky)}L${f1(ex2)} ${f1(ey2)}" fill="none" stroke="${K.mos}" stroke-width="3.4" stroke-linecap="round" stroke-linejoin="round"/>`; };
  const body = `<g transform="translate(${f1(hx)} ${f1(hy)}) rotate(${f1(rot)}) scale(${s})">`
    + [`<ellipse cx="82" cy="-18" rx="64" ry="13" fill="${K.wing}" stroke="${K.wingD}" stroke-width="2.5" opacity=".62" transform="rotate(${f1(wingA(0))} 56 -12)"/>`, `<ellipse cx="82" cy="-18" rx="58" ry="11" fill="${K.wing}" stroke="${K.wingD}" stroke-width="2.5" opacity=".5" transform="rotate(${f1(wingA(1.6) - 12)} 56 -12)"/>`].join('')
    + leg(52, -34, 0) + leg(64, 6, 1) + leg(76, 46, 2)
    + `<path d="M${f1(px)} ${f1(py)}L0 4" stroke="${K.mos}" stroke-width="5.2" stroke-linecap="round"/>`
    + `<ellipse cx="0" cy="0" rx="21" ry="16" fill="${K.mos}"/><circle cx="-6" cy="-4" r="4.2" fill="#fff" opacity=".55"/>`
    + `<path d="M-8 -12L-34 -34M-2 -14L-18 -42" stroke="${K.mos}" stroke-width="2.6" stroke-linecap="round"/>`
    + `<ellipse cx="46" cy="-4" rx="31" ry="24" fill="#5A4848"/><ellipse cx="40" cy="-12" rx="14" ry="8" fill="${K.mosL}" opacity=".45"/>`
    + `<path d="M70 -9C${f1(70 + abd * 0.4)} -${f1(abdH + 3)} ${f1(70 + abd * 0.85)} -${f1(abdH)} ${f1(70 + abd)} ${f1(abdH * 0.1)}C${f1(70 + abd * 0.9)} ${f1(abdH + 4)} ${f1(70 + abd * 0.45)} ${f1(abdH + 6)} 70 12Z" fill="${abdCol}"/>`
    + [0.25, 0.5, 0.75].map((u) => `<path d="M${f1(70 + abd * u)} ${f1(-abdH * 0.85 * (1 - u * 0.3))}L${f1(70 + abd * u - 4)} ${f1(abdH * 0.9)}" stroke="${fedC ? K.rbcD : K.mosL}" stroke-width="3.4" opacity=".7"/>`).join('')
    + abdFill + `</g>`;
  return { svg: body, tip: [hx + off[0], hy + off[1]] };
}
// Pembantu: tempatkan nyamuk sehingga ujung alat mulutnya tepat di (tx, ty)
export function mosqAt(tx, ty, o) { const off = mosqTipOffset(o.prob ?? 96, o.rot ?? 0, o.s ?? 1); return mosq({ ...o, hx: tx - off[0], hy: ty - off[1] }); }
