// DUNIA LUAR: Raka (rakaSvg resmi) di KIRI layar menghadap kanan; satu goresan kecil di JARI telunjuk kanan-layar (dekat kamera). Kamera hook masuk ke goresan itu;
// goresan yang sama pulih bertahap di adegan 6 dan di penutup. Goresan + tetes darah digambar sebagai lapisan di atas jari resmi (rakaSvg tidak diubah).
import { f1, clamp, lerp, sm, eo, K, ka, camG, pchip, rk, raka, rIdle, lerpState, armShape } from './common.js';
export const RM = { k: 1.12, floor: 1290, cx: 300 }; RM.ty = RM.floor - 778 * RM.k;
export const ARM = { wx: 296, wy: 478, ex: 348, ey: 486, finger: 1, fa: -76, front: 1, hold: 0, holdRot: 0 };
const ARM_L = { wx: 86, wy: 556, ex: 88, ey: 488, finger: 0, fa: -90, front: 0, hold: 0, holdRot: 0 };
const SCR_U = 0.62;                                                  // posisi goresan sepanjang jari (0 = pangkal, 1 = ujung)
const hand = armShape('R', ARM).hand, FL = 12 + 52 * ARM.finger, fa = ARM.fa * Math.PI / 180;
export const SCR = { x: hand[0] + Math.cos(fa) * FL * SCR_U, y: hand[1] + Math.sin(fa) * FL * SCR_U };
export const rpt = (x, y) => [RM.cx + (x - 200) * RM.k, RM.ty + y * RM.k];
export const SCR_SCREEN = rpt(SCR.x, SCR.y);
const base = (expr, o = {}) => raka(expr, 'netral', { yaw: 0.5, gazeX: 0.8, gazeY: -0.2, lean: 1, armR: { ...ARM }, armL: { ...ARM_L }, ...o });
export function rakaState(t, mode) {
  if (mode === 'hook') { const a = base('kaget', { gazeY: -0.3 }), b = base('khawatir', { gazeY: -0.2, tilt: 3 }), c = base('berpikir', { gazeY: -0.3, tilt: 4 });
    return rIdle(lerpState(lerpState(a, b, sm((t - 0.4) / 0.5)), c, sm((t - 2.8) / 0.7)), t); }
  if (mode === 'heal') return rIdle(lerpState(base('berpikir', { gazeY: -0.3, tilt: 3 }), base('lega', { gazeY: -0.2 }), sm((t - 63.0) / 1.0)), t);
  const a = base('lega', { gazeY: -0.2 }), b = base('senang', { gazeY: -0.1, happyEyes: 0.8 });                   // penutup
  return rIdle(lerpState(a, b, sm((t - 90.2) / 0.6)), t);
}
/** goresan + tetes darah pada jari: scr 0..1 (1 = baru tergores), blood 0..1 (tetes), heal 0..1 (pulih) */
export function scratchOverlay(o) {
  const { blood = 0, scr = 1 } = o; if (scr < 0.02 && blood < 0.02) return '';
  const a = fa * 180 / Math.PI, x = SCR.x, y = SCR.y;
  return `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(a + 90)})">`
    + `<path d="M-8 -5.5L8 4.5" stroke="${K.blood}" stroke-width="${f1(2.6 * scr + 0.4)}" stroke-linecap="round" opacity="${f1(clamp(scr * 1.1))}"/><path d="M-8 -5.5L8 4.5" stroke="#F7A596" stroke-width="${f1(6 * scr)}" stroke-linecap="round" opacity="${f1(0.4 * scr)}"/>`
    + (blood > 0.02 ? `<g opacity="${f1(clamp(blood * 1.5))}"><circle cx="9" cy="5" r="${f1(2.2 + 3 * blood)}" fill="${K.blood}"/><ellipse cx="8.2" cy="3.9" rx="1.2" ry="0.8" fill="#fff" opacity=".6"/>${blood > 0.5 ? `<path d="M9 8L9 ${f1(8 + 9 * (blood - 0.5))}" stroke="${K.blood}" stroke-width="2.6" stroke-linecap="round"/>` : ''}</g>` : '')
    + `</g>`;
}
export function bg() {
  return `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F2EFE6"/><rect x="-200" y="${RM.floor - 6}" width="1500" height="1200" fill="#D9C8AC"/><rect x="-200" y="${RM.floor - 20}" width="1500" height="16" fill="#C9B796"/>`
    + `<circle cx="140" cy="560" r="190" fill="#EADFC4" opacity=".7"/><rect x="740" y="470" width="260" height="330" rx="22" fill="#D5E6EE"/><rect x="756" y="486" width="228" height="298" rx="14" fill="#EAF4F8"/><rect x="864" y="486" width="12" height="298" fill="#D5E6EE"/><rect x="756" y="626" width="228" height="12" fill="#D5E6EE"/>`;
}
export function rakaWorld(st, ov, uid = 'rW') {
  const r = rk(st, RM.cx, RM.ty, RM.k, uid), body = `translate(0 ${f1(st.bob)}) rotate(${f1(st.lean)} 200 580)`;
  return { svg: bg() + r.svg + `<g transform="translate(${f1(r.tx)} ${f1(r.ty)}) scale(${RM.k})"><g transform="${body}">${scratchOverlay(ov)}</g></g>`, r };
}
export const overlayAt = (t, mode) => mode === 'hook' ? { scr: 1, blood: clamp(0.5 + 0.5 * sm((t - 0.2) / 1.2)) * (1 - 0.0) } : mode === 'heal' ? { scr: 1 - sm((t - 62.6) / 1.5), blood: 0 } : { scr: Math.max(0, 0.18 * (1 - sm((t - 88.0) / 1.0))), blood: 0 };
const hookCam = (() => { const [sx, sy] = SCR_SCREEN, k = [[0, 540, 960, 0], [0.7, 520, 990, 0.1], [2.2, sx + 8, sy - 8, 1.3], [3.4, sx, sy, Math.log(6.2)], [6.3, sx, sy, Math.log(6.6)]];
  const f = pchip(k.map((q) => [q[0], q[1]])), g = pchip(k.map((q) => [q[0], q[2]])), h = pchip(k.map((q) => [q[0], q[3]])); return (t) => [f(t), g(t), Math.exp(h(t))]; })();
export function sceneWorld(t, mode) {
  const st = rakaState(t, mode), { svg } = rakaWorld(st, overlayAt(t, mode), 'r' + mode[0]);
  let ring = ''; if (mode === 'hook') { const zc = hookCam(t)[2], rg = ka(t, -0.3, 2.6, 0.3) * (1 - clamp((zc - 1.5) / 0.8)); if (rg > 0.01) { const pr = (44 + 5 * Math.sin(t * 7)) / Math.sqrt(zc), [sx, sy] = SCR_SCREEN; ring = `<circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(pr)}" fill="none" stroke="#172B38" stroke-width="9" opacity="${f1(0.25 * rg)}"/><circle cx="${f1(sx)}" cy="${f1(sy)}" r="${f1(pr)}" fill="none" stroke="#fff" stroke-width="5" opacity="${f1(0.95 * rg)}"/>`; } }
  const [cx, cy, z] = mode === 'hook' ? hookCam(t) : mode === 'heal' ? (() => { const k = sm((t - 62.4) / 1.8), [sx, sy] = SCR_SCREEN; return [lerp(sx, 540, k), lerp(sy, 960, k), lerp(6, 1.0, k)]; })() : [540, 960, 1];
  return { A: camG(svg + ring, z, cx, cy, 540, 960), U: '', z };
}
