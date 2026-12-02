// A. HOOK (0 - 6,4 dtk): frame pertama Raka sudah bangkit dari kursi; setelah berdiri muncul vignette ringan (pandangan subjektif, tanpa layar berputar).
import { f1, clamp, lerp, sm, eo, K, chip, op, camG, pchip, rk, raka, rIdle, lerpState, rndf } from './common.js';
import { seatedU, standS, chair, room, rg, rp, SK } from './seat.js';
export const standAmt = (t) => 0.2 + 0.8 * sm(t / 1.5);
export function hookState(t) {
  const s = standAmt(t), push = 10 * Math.sin(Math.PI * clamp(t / 1.5)) * (t < 1.5 ? 1 : 0);
  const e1 = 'netral', a = seatedU(e1, { yaw: 0.4, gazeX: 0.8, gazeY: 0.2 }), b = standS(e1, { yaw: 0.4, gazeX: 0.8, gazeY: 0.2 });
  let st = lerpState(a, b, s); st.lean += push;
  const f = lerpState(raka('netral', 'duduk', { yaw: 0.4, gazeX: 0.8, gazeY: 0.4 }), raka('bingung', 'duduk', { yaw: 0.4, gazeX: 0.8, gazeY: 1, tilt: 4 }), sm((t - 1.9) / 0.6));
  const g = lerpState(f, raka('berpikir', 'duduk', { yaw: 0.4, gazeX: 0.8, gazeY: 1, tilt: 4 }), sm((t - 3.9) / 0.6));
  for (const k of ['happyEyes', 'wide', 'browL', 'browR', 'mouth', 'blink', 'tilt']) st[k] = JSON.parse(JSON.stringify(g[k]));
  return rIdle(st, t);
}
/** vignette ringan: gelap tipis di tepi + bintik kecil yang melayang pelan (subjektif; layar tidak berputar) */
export function vignette(t, a) {
  if (a <= 0.01) return '';
  let s = `<defs><radialGradient id="vg" cx="50%" cy="46%" r="62%"><stop offset="52%" stop-color="#101A3A" stop-opacity="0"/><stop offset="100%" stop-color="#101A3A" stop-opacity="${f1(0.42 * a * 100) / 100}"/></radialGradient></defs><rect x="0" y="0" width="1080" height="1920" fill="url(#vg)"/>`;
  for (let i = 0; i < 16; i++) { const ang = rndf(i * 3 + 1) * 6.283, r = 360 + rndf(i * 7 + 2) * 330, x = 540 + Math.cos(ang) * r * 0.85 + 14 * Math.sin(t * 1.3 + i), y = 930 + Math.sin(ang) * r + 14 * Math.cos(t * 1.1 + i * 2), pu = 0.45 + 0.55 * Math.sin(t * 2.4 + i * 1.7) ** 2; s += `<circle cx="${f1(x)}" cy="${f1(y)}" r="${f1(5 + 8 * rndf(i + 9))}" fill="${i % 3 === 0 ? '#fff' : '#9DB0D6'}" opacity="${f1(0.42 * a * pu * 100) / 100}"/>`; }
  return s;
}
export const hookVig = (t) => sm((t - 1.9) / 0.7) * (1 - sm((t - 4.6) / 1.0));
export function sceneHook(t, out) {
  const st = hookState(t), r = rk(st, SK.cx, SK.ty, SK.k, 'rH');
  let w = room() + rg(chair()) + r.svg;
  const z = lerp(1.18, 1.0, sm(t / 1.6)), cy = lerp(1020, 960, sm(t / 1.6));
  out.A += camG(w, z, 500, cy, 540, 960);
  out.U += vignette(t, hookVig(t));
  out.U += chip(['BERDIRI,', 'KOK BERKUNANG?'], t, 2.2, 6.3, { size: 62, bg: K.red, fg: '#fff' });
}
