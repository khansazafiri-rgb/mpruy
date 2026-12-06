// Skema membran ujung saraf sensorik (SATU orientasi: LUAR sel di ATAS, DALAM sel di BAWAH) dengan kanal TRPV1. Koordinat lokal berpusat di kanal; membran melintang di y = 0.
// Kapsaisin (jingga, cincin + ekor) dan ion positif (ungu, tanda +) berbeda bentuk dan warna; panas tinggi = garis bergelombang merah (bukan angka suhu).
import { f1, clamp, lerp, sm, eo, K, T, rndf } from './common.js';
export function capsaicin(x, y, rot = 0, s = 1, a = 1) {
  const hex = [0, 1, 2, 3, 4, 5].map((i) => `${f1(Math.cos(i * 1.047 + 0.52) * 15)} ${f1(Math.sin(i * 1.047 + 0.52) * 15)}`).join('L');
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${s})" opacity="${f1(a * 100) / 100}"><path d="M15 6C34 6 40 -6 58 -2C70 1 74 12 88 12" fill="none" stroke="${K.capD}" stroke-width="9" stroke-linecap="round"/><path d="M${hex}Z" fill="${K.cap}" stroke="${K.capD}" stroke-width="5" stroke-linejoin="round"/><circle cx="0" cy="0" r="5" fill="#FFD3A6"/></g>`;
}
export const ionSvg = (x, y, a = 1, r = 15) => `<g opacity="${f1(a * 100) / 100}"><circle cx="${f1(x)}" cy="${f1(y)}" r="${r}" fill="${K.ion}" stroke="${K.ionD}" stroke-width="3.5"/><path d="M${f1(x - r * 0.5)} ${f1(y)}h${f1(r)}M${f1(x)} ${f1(y - r * 0.5)}v${f1(r)}" stroke="#fff" stroke-width="3.6" stroke-linecap="round"/></g>`;
export const heatSvg = (x, y, a, t) => { let s = ''; for (let i = 0; i < 3; i++) { const xx = x - 60 + i * 60, ph = t * 5 + i; s += `<path d="M${f1(xx)} ${f1(y + 60)}q18 -26 0 -52t0 -52t0 -52" fill="none" stroke="${K.heat}" stroke-width="9" stroke-linecap="round" transform="translate(${f1(4 * Math.sin(ph))} ${f1(-6 * Math.sin(ph + 1))})"/>`; } return `<g opacity="${f1(a * 100) / 100}">${s}</g>`; };
/** posisi ion k pada waktu t (lokal). tOpen = awal membuka; mengembalikan null bila belum muncul */
export function ionPos(k, t, tOpen, gap = 0.55) {
  const tk = tOpen + 1.4 + gap * k, u = t - tk; if (u < 0) return null;
  const sx = (rndf(k * 3 + 1) - 0.5) * 140, rx = (rndf(k * 7 + 2) - 0.5) * 360, ry = 90 + rndf(k * 5 + 3) * 110;
  if (u < 0.9) { const v = eo(u / 0.9); return { x: lerp(sx, 0, v), y: lerp(-300, -46, v), in: false }; }
  if (u < 1.4) { const v = (u - 0.9) / 0.5; return { x: 0, y: lerp(-46, 60, v), in: false }; }
  const v = eo(clamp((u - 1.4) / 1.1)); return { x: lerp(0, rx, v) + 4 * Math.sin(t * 3 + k), y: lerp(60, ry, v) + 4 * Math.cos(t * 2.6 + k), in: true };
}
export const ionCount = (t, tOpen, gap = 0.55, n = 14) => { let c = 0; for (let k = 0; k < n; k++) if (t >= tOpen + 1.4 + gap * k + 1.0) c++; return c; };
/** gambar membran. o: { x, y, s, open (0..1), capDock (0..1), capFree (0..1 jumlah mengambang), heat (0..1), t, tOpen, nIons, w (lebar rongga) } */
export function membraneSvg(o) {
  const { x = 540, y = 800, s = 1, open = 0, capDock = 0, capFree = 0, heat = 0, t = 0, tOpen = 99, nIons = 14, w = 540, uid = 'm', H = 480 } = o;
  const gap = 8 + 30 * open;
  let d = `<g transform="translate(${f1(x)} ${f1(y)}) scale(${s})"><defs><clipPath id="${uid}c"><rect x="${-w}" y="${-H}" width="${2 * w}" height="${2 * H}"/></clipPath></defs><g clip-path="url(#${uid}c)">`;
  d += `<rect x="${-w}" y="${-H}" width="${2 * w}" height="${H}" fill="${K.out}"/><rect x="${-w}" y="0" width="${2 * w}" height="${H}" fill="${K.inn}"/>`;
  // bilayer lipid
  for (let i = -w; i <= w; i += 36) for (const [yy, dir] of [[-26, -1], [26, 1]]) { if (Math.abs(i) < 100) continue; d += `<path d="M${i} ${yy}v${-dir * 22}M${i + 8} ${yy}v${-dir * 22}" stroke="${K.memD}" stroke-width="4" stroke-linecap="round"/><circle cx="${i + 4}" cy="${yy}" r="13" fill="${K.mem}" stroke="${K.memD}" stroke-width="3"/>`; }
  // kanal TRPV1 (dua sisi + gerbang); membuka = celah melebar
  const body = (sg) => `<path d="M${sg * gap} -150C${sg * (gap + 28)} -150 ${sg * (gap + 90)} -140 ${sg * (gap + 96)} -92L${sg * (gap + 96)} 92C${sg * (gap + 90)} 140 ${sg * (gap + 28)} 150 ${sg * gap} 150C${sg * (gap + 10)} 90 ${sg * (gap - 2)} 40 ${sg * (gap + 2)} 0C${sg * (gap - 2)} -40 ${sg * (gap + 10)} -90 ${sg * gap} -150Z" fill="${K.chan}" stroke="${K.chanD}" stroke-width="6" stroke-linejoin="round"/><path d="M${sg * (gap + 30)} -110v220" stroke="${K.chanHi}" stroke-width="7" stroke-linecap="round" opacity=".7"/>`;
  d += body(-1) + body(1);
  d += `<path d="M${-gap - 4} -4Q0 ${12 - 14 * open} ${gap + 4} -4" fill="none" stroke="${K.chanD}" stroke-width="${f1(10 * (1 - open))}" opacity="${f1(1 - open)}" stroke-linecap="round"/>`;
  // kapsaisin terikat di sisi kanal (menghadap luar), dan yang mengambang dari atas
  for (const [dx, dy, rot, sg] of [[-120, -70, 200, -1], [120, -40, -20, 1]]) d += capsaicin(sg * (gap + 100) + (dx > 0 ? 6 : -6), dy, rot, 0.8, capDock);
  for (let i = 0; i < 5; i++) { const a = clamp(capFree * 5 - i), px = -330 + i * 150 + 16 * Math.sin(t * 1.3 + i), py = -250 + 40 * Math.sin(t * 0.9 + i * 2) + (1 - eo(clamp(capFree * 1.2))) * -60; if (a > 0 && capDock < 0.6) d += capsaicin(px, py, 20 + i * 40, 0.8, clamp(a) * (1 - capDock)); }
  if (heat > 0.02) d += heatSvg(0, -250, heat, t);
  // ion
  for (let k = 0; k < nIons; k++) { const p = ionPos(k, t, tOpen); if (p) d += ionSvg(p.x, p.y, 1, 15); }
  d += `</g>`;
  return d + `</g>`;
}
