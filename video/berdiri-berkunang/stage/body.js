// Adegan tubuh: Raka resmi (rakaSvg) duduk atau berdiri (kepala di atas, tungkai di bawah, gravitasi ke bawah layar) dengan lapisan sirkulasi sederhana di atasnya. Satu model tubuh dan satu skala di semua adegan tubuh.
import { f1, clamp, lerp, sm, eo, K, T, tw, op, chip, tag, callout, rk, raka, rIdle, lerpState, camG } from './common.js';
import { seatedU, standS, chair, setLeg } from './seat.js';
import { vascSvg, miniHeart, miniBrain, HEART, BRAINP } from './vasc.js';
import { POOL, VR, VC, HRP, CON, beatPhase, venPos, artPos, VIGN, P, F } from './model.js';
export const BK = { cx: 400, ty: 419, k: 1.12 };
export const bp = (x, y) => [BK.cx + (x - 200) * BK.k, BK.ty + y * BK.k];
export const bg = (inner) => `<g transform="translate(${f1(BK.cx - 200 * BK.k)} ${f1(BK.ty)}) scale(${BK.k})">${inner}</g>`;
export const FLOORY = () => bp(0, 778)[1];
export const bgRoom = () => {
  const fy = FLOORY() - 20;
  return `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F2EFE6"/><rect x="-200" y="${f1(fy)}" width="1500" height="1200" fill="#DDCDB1"/><rect x="-200" y="${f1(fy - 14)}" width="1500" height="16" fill="#C9B796"/><circle cx="80" cy="560" r="190" fill="#EADFC4" opacity=".7"/>`;
};
const FACE = ['happyEyes', 'wide', 'browL', 'browR', 'mouth', 'blink', 'fxBurst', 'sweat', 'gazeX', 'gazeY', 'yaw', 'tilt', 'dizzy', 'dizzyT'];
const withFace = (body, f) => { const o = JSON.parse(JSON.stringify(body)); for (const k of FACE) o[k] = JSON.parse(JSON.stringify(f[k])); return o; };
/** keadaan Raka: duduk -> berdiri (s: 0..1), ekspresi dari expr */
export function posture(s, expr = 'netral', o = {}) {
  const a = seatedU(expr, { yaw: 0.15, gazeX: 0.2, ...o }), b = standS(expr, { yaw: 0.15, gazeX: 0.2, ...o });
  const st = lerpState(a, b, s); st.lean = (st.lean || 0) + (o.leanPush || 0) * Math.sin(Math.PI * clamp(s));
  return st;
}
/** state tubuh + lapisan sirkulasi. o: st, t, pool, vc, bv, seated (gambar kursi), dim (opasitas Raka) */
export function bodySvg(t, o) {
  const st = o.st, ph = beatPhase(t), dim = o.dim ?? 0.6;
  const r = rk(st, BK.cx, BK.ty, BK.k, o.uid || 'rB');
  let s = bgRoom();
  if (o.chair) s += op(o.chairA ?? 1, bg(chair()));
  s += `<g opacity="${dim}">${r.svg}</g>`;
  s += bg(`<g>${miniBrain()}${vascSvg(st, { pool: o.pool ?? POOL(t), vc: o.vc ?? VC(t), bv: o.bv ?? 1, vp: o.vp ?? venPos(t), ap: o.ap ?? artPos(t) })}${miniHeart(ph, o.force ?? CON(t))}</g>`);
  return s;
}
