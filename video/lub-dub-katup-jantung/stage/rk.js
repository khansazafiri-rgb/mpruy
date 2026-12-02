// Raka resmi (rakaSvg) dengan stetoskop: bagian dada pemakai di x = 236 (patch logo di atasnya). Stetoskop digambar sebagai lapisan di atas Raka; bentuk Raka tidak diubah.
import { f1, clamp, lerp, sm, eo, K, T, tw, op, raka, rIdle, lerpState, rk, armTo } from './common.js';
import { recentEvent } from './cycle.js';
export const CP = [238, 492];            // kepala stetoskop (koordinat Raka)
export function rakaListen(expr, t, o = {}) {
  const st = raka(expr, 'netral', { yaw: o.yaw ?? 0, gazeX: o.gazeX ?? 0, gazeY: o.gazeY ?? 0.9, tilt: o.tilt ?? 3, armR: armTo('R', CP[0] + 16, CP[1] + 12, { front: 1, ex: 326, ey: 560 }) });
  return rIdle(st, t);
}
/** lapisan stetoskop di koordinat Raka (digambar SETELAH Raka) */
export function stethoSvg(beat = 0) {
  const tube = `stroke="${K.tube}" stroke-width="7" fill="none" stroke-linecap="round" stroke-linejoin="round"`;
  return `<path d="M200 380C204 430 226 462 ${CP[0]} ${CP[1] - 14}" ${tube}/><path d="M200 380C160 372 100 338 80 268" ${tube}/><path d="M200 380C240 372 300 338 322 268" ${tube}/><circle cx="80" cy="262" r="8" fill="${K.steel}" stroke="${K.steelD}" stroke-width="3"/><circle cx="322" cy="262" r="8" fill="${K.steel}" stroke="${K.steelD}" stroke-width="3"/><circle cx="200" cy="380" r="7" fill="${K.tube}"/>`
    + `<circle cx="${CP[0]}" cy="${CP[1]}" r="${f1(26 + 2 * beat)}" fill="${K.steel}" stroke="${K.steelD}" stroke-width="5"/><circle cx="${CP[0]}" cy="${CP[1]}" r="14" fill="#E6EDF2" stroke="${K.steelD}" stroke-width="3"/>`;
}
/** Raka + stetoskop; (cx, ty, k) menempatkan Raka; mengembalikan { svg, chest: [x, y] layar } */
export function listenSvg(st, t, cx, ty, k, uid) {
  const ev = recentEvent(t, 0.3), beat = ev ? clamp(1 - ev.age / 0.3) * ev.level : 0, r = rk(st, cx, ty, k, uid);
  const [px, py] = r.at(CP[0], CP[1]);
  return { svg: `<g>${r.svg}<g transform="translate(${f1(cx - 200 * k)} ${f1(ty)}) scale(${k})">${stethoSvg(beat)}</g></g>`, chest: [px, py], beat, ev };
}
