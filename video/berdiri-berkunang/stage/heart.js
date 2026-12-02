// C. JANTUNG (18,2 - 25,8): satu bilik besar, sudut dan skala sama sebelum/sesudah berdiri. Garis putus = pengisian bilik SEBELUM berdiri.
// Rantai: venous return turun -> pengisian bilik turun -> stroke volume turun -> tekanan turun (semua relatif, tidak pernah nol).
import { f1, clamp, lerp, sm, eo, K, T, tw, op, tag, mixc } from './common.js';
import { VR, EDV, ESV, SVf, beatPhase, venPos, artPos } from './model.js';
import { mkPl, plAt } from './vasc.js';
export const VC = [580, 960], AC = [300, 880];
const vol = (t) => { const ph = beatPhase(t), e = EDV(t); if (ph < 0.5) return lerp(ESV, e, sm(ph / 0.5)); if (ph < 0.6) return e; if (ph < 0.82) return lerp(e, ESV, sm((ph - 0.6) / 0.22)); return ESV; };
export const ejecting = (t) => { const ph = beatPhase(t); return ph >= 0.6 && ph < 0.82 ? Math.sin((ph - 0.6) / 0.22 * Math.PI) : 0; };
const cav = (v, k = 1) => `rx="${f1(120 * Math.sqrt(v) * k)}" ry="${f1(165 * Math.sqrt(v) * k)}"`;
function chev(x, y, ang, col, w = 2.6, s = 7) { const c = Math.cos(ang), n = Math.sin(ang); return `<path d="M${f1(x - s * c + s * n)} ${f1(y - s * n - s * c)}L${f1(x + s * c)} ${f1(y + s * n)}L${f1(x - s * c - s * n)} ${f1(y - s * n + s * c)}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`; }
export function heartSvg(t, a = 1) {
  const v = vol(t), sv = SVf(t), vr = VR(t), ej = ejecting(t), edv = EDV(t);
  let s = `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F7F2E4"/>`;
  // vena (kembali ke jantung): tebal dan kecepatan mengikuti venous return
  const vein = mkPl([[110, 1250], [150, 1130], [230, 1000], [280, 920]]);
  s += `<path d="M${vein.pts.map((p) => p.join(' ')).join('L')}" stroke="${K.veinD}" stroke-width="${f1(10 + 34 * vr + 5)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M${vein.pts.map((p) => p.join(' ')).join('L')}" stroke="${K.veinFill}" stroke-width="${f1(10 + 34 * vr)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  { const off = venPos(t) % 34; for (let d = off; d < vein.len; d += 34) { const q = plAt(vein, d); s += chev(q.x, q.y, q.ang, K.veinHi, 3.2, 8 + 6 * vr); } }
  // atrium (ruang penerima) tampak disederhanakan
  s += `<ellipse cx="${AC[0]}" cy="${AC[1]}" rx="104" ry="92" fill="${K.veinD}"/><ellipse cx="${AC[0]}" cy="${AC[1]}" rx="92" ry="80" fill="${K.veinFill}"/>`;
  // aorta (keluar jantung): lebar mengikuti ejeksi dan stroke volume
  const wA = 16 + 46 * (sv / 0.6) * (0.25 + 0.75 * ej);
  s += `<path d="M670 800C720 720 745 650 735 570" stroke="${K.artD}" stroke-width="${f1(wA + 6)}" fill="none" stroke-linecap="round"/><path d="M670 800C720 720 745 650 735 570" stroke="${K.art}" stroke-width="${f1(wA)}" fill="none" stroke-linecap="round"/>`;
  s += `<path d="M705 566L735 518L765 566Z" fill="${K.art}" stroke="${K.artD}" stroke-width="4" stroke-linejoin="round" opacity="${f1(0.55 + 0.45 * (sv / 0.6))}"/>`;
  // bilik: dinding otot tetap, rongga berubah volume
  const rot = -16;
  s += `<g transform="translate(${VC[0]} ${VC[1]}) rotate(${rot})"><ellipse cx="0" cy="0" rx="206" ry="262" fill="${K.heart}" stroke="${K.heartD}" stroke-width="8"/><ellipse cx="0" cy="0" ${cav(1, 1)} fill="none" stroke="#fff" stroke-width="5" stroke-dasharray="14 10" opacity=".95"/><ellipse cx="0" cy="0" ${cav(v)} fill="${K.heartIn}" stroke="${K.heartD}" stroke-width="5"/></g>`;
  // tanda katup antara atrium dan bilik
  s += `<path d="M395 890L470 930" stroke="${K.heartD}" stroke-width="10" stroke-linecap="round" opacity=".55"/>`;
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
/** rantai label bertahap (kolom kiri atas) */
export function chainSvg(t) {
  const steps = [['VENOUS RETURN', 15.6, K.veinD], ['PENGISIAN BILIK', 18.58, K.heartD], ['STROKE VOLUME', 20.9, K.heartD], ['TEKANAN DARAH', 23.9, K.pressD]];
  let s = '', y = 452;
  steps.forEach(([txt, t0, col], i) => {
    const a = clamp((t - t0) / 0.3); if (a > 0) { const size = 34, w = tw(txt, size) + 100, x = 36; s += `<g opacity="${f1(a * 100) / 100}" transform="translate(0 ${f1((1 - eo(a)) * 18)})"><rect x="${x + 4}" y="${y + 6}" width="${w}" height="64" rx="32" fill="rgba(0,0,0,.2)"/><rect x="${x}" y="${y}" width="${w}" height="64" rx="32" fill="#fff"/><path d="M${x + w - 34} ${y + 18}V${y + 44}M${x + w - 48} ${y + 32}L${x + w - 34} ${y + 48}L${x + w - 20} ${y + 32}Z" stroke="${K.warn}" stroke-width="8" fill="${K.warn}" stroke-linejoin="round" stroke-linecap="round"/>${T(txt, x + 30 + (w - 100) / 2 + 0, y + 43, { size, fill: col, anchor: 'middle' })}</g>`; }
    if (i < steps.length - 1) { const nx = clamp((t - steps[i + 1][1]) / 0.3); if (nx > 0) s += `<path d="M70 ${y + 70}v14" stroke="${K.warn}" stroke-width="5" stroke-linecap="round" opacity="${f1(nx)}"/>`; }
    y += 84;
  });
  return s;
}
