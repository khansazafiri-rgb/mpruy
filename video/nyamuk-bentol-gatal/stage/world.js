// Peta ruang DUNIA LUAR (satu orientasi): Raka di KIRI layar menghadap kanan; lengan kanan-layar (armR, dekat kamera) disilangkan di depan badan.
// Lokasi gigitan = SATU titik di lengan bawah itu (u = BITE_U sepanjang kurva lengan dari bahu ke pergelangan), sama di hook, selingan bentol, dorongan menggaruk, dan penutup.
// Lengan baju digulung (kulit terbuka) hanya sebagai lapisan di atas lengan kanonik; bentol = lapisan di atas kulit itu.
import { f1, clamp, lerp, sm, eo, eio, K, ka, op, camG, pchip, rk, raka, rIdle, lerpState, armShape, rakaSvg, ang, mixc } from './common.js';
import { PALETTE } from '../../../brand/characters/raka/raka.js';
import { mosq, mosqAt } from './mosq.js';

export const RM = { k: 1.12, floor: 1290, cx: 318 }; RM.ty = RM.floor - 778 * RM.k;
export const BITE_I = 31;                                          // indeks titik pada 41 bulatan lengan (0 = bahu, 40 = pergelangan)
export const ARM_R = { wx: 222, wy: 534, ex: 322, ey: 506, finger: 0, fa: -90, front: 1, hold: 0, holdRot: 0 };
const ARM_L_REST = { wx: 86, wy: 556, ex: 88, ey: 488, finger: 0, fa: -90, front: 0, hold: 0, holdRot: 0 };
const bitePt = (() => { const d = armShape('R', ARM_R).dots[BITE_I]; return { x: d[0], y: d[1], r: d[2] }; })();
export const BITE = { ...bitePt };
export const rpt = (x, y) => [RM.cx + (x - 200) * RM.k, RM.ty + y * RM.k];
export const BITE_SCREEN = rpt(BITE.x, BITE.y);
// tangan kiri-layar (armL) menuju titik (hx, hy) koordinat Raka
function armLTo(hx, hy, extra = {}) {
  const a = { ...ARM_L_REST, wx: hx, wy: hy, ex: lerp(76, 112, clamp((hx - 86) / 160)), ey: lerp(500, 506, clamp((hx - 86) / 160)), front: 1, ...extra };
  const h = armShape('L', a).hand; a.wx += hx - h[0]; a.wy += hy - h[1]; return a;
}
const base = (expr, o = {}) => raka(expr, 'netral', { yaw: 0.5, gazeX: 0.8, gazeY: 0.9, lean: 1, armR: { ...ARM_R }, ...o });
export function rakaState(t, mode) {
  // mode: 'hook' | 'urge' | 'end'
  if (mode === 'hook') {
    const k1 = sm((t - 0.35) / 0.9) * (1 - sm((t - 2.6) / 0.5)), k2 = sm((t - 2.9) / 0.6);
    const scratch = Math.sin(t * 15) * 5 * sm((t - 1.7) / 0.3) * (1 - sm((t - 2.4) / 0.3));
    const l = armLTo(lerp(86, BITE.x - 4, k1) + scratch * 1.2, lerp(556, BITE.y - 2, k1) + scratch * 0.7);
    const a = base('kaget', { armL: l, gazeY: 1, gazeX: 0.7 }), b = base('khawatir', { armL: l, gazeY: 1, gazeX: 0.7 }), c = base('berpikir', { armL: { ...ARM_L_REST }, gazeY: 0.6, gazeX: 0.5, tilt: 4 });
    let st = lerpState(a, b, sm((t - 0.35) / 0.5)); st = lerpState(st, c, k2);
    return rIdle(st, t);
  }
  if (mode === 'urge') {                                          // 48,6 - 51,6: setelah sinyal tiba, Raka mulai ingin menggaruk
    const k = sm((t - 48.9) / 1.0), k3 = sm((t - 49.9) / 0.9);
    const rest = base('lega', { armL: { ...ARM_L_REST }, gazeY: 0.2, gazeX: 0.3, yaw: 0.35 });
    const itch = base('khawatir', { armL: armLTo(lerp(110, BITE.x - 14, k3), lerp(520, BITE.y - 4, k3)), gazeY: 1, gazeX: 0.7, tilt: 3 });
    return rIdle(lerpState(rest, itch, k), t);
  }
  if (mode === 'bentol') {                                        // selingan 40,9 - 42,4: bentol terlihat di lengan
    return rIdle(base('berpikir', { armL: { ...ARM_L_REST }, gazeY: 1, gazeX: 0.8, tilt: 4 }), t);
  }
  // end: 70,9 - 78,0
  const a = base('berpikir', { armL: { ...ARM_L_REST }, gazeY: 1, gazeX: 0.8, tilt: 3 }), b = base('lega', { armL: { ...ARM_L_REST }, gazeY: 0.3, gazeX: 0.5, yaw: 0.2 }), c = base('senang', { armL: { ...ARM_L_REST }, gazeY: 0, gazeX: 0.2, yaw: 0.1, armR: { ...ARM_R }, happyEyes: 0.8 });
  let st = lerpState(a, b, sm((t - 71.6) / 0.8)); st = lerpState(st, c, sm((t - 76.2) / 0.6));
  return rIdle(st, t);
}
// ------------------------------------------------------------------ gambar
export function roomBg() {
  return `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F2EFE6"/><rect x="-200" y="${RM.floor - 6}" width="1500" height="1200" fill="#D9C8AC"/><rect x="-200" y="${RM.floor - 20}" width="1500" height="16" fill="#C9B796"/>`
    + `<circle cx="140" cy="560" r="190" fill="#EADFC4" opacity=".7"/><rect x="720" y="470" width="260" height="330" rx="22" fill="#D5E6EE"/><rect x="736" y="486" width="228" height="298" rx="14" fill="#EAF4F8"/><rect x="844" y="486" width="12" height="298" fill="#D5E6EE"/><rect x="736" y="626" width="228" height="12" fill="#D5E6EE"/>`;
}
/** lapisan di atas lengan R (koordinat Raka): lengan baju digulung (kulit + pita lipatan) + bentol. bentol = { h 0..1 tinggi, red 0..1 kemerahan, big 1 = lebih besar } */
export function armOverlay(bentol, id = 'bt') {
  const D = armShape('R', ARM_R).dots, iCuff = 24, iEnd = 38; let s = '';
  for (let i = iCuff; i <= iEnd; i++) s += `<circle cx="${f1(D[i][0])}" cy="${f1(D[i][1])}" r="${f1(D[i][2] - 1.5)}" fill="${K.skin}"/>`;
  const dx = D[iCuff + 1][0] - D[iCuff - 1][0], dy = D[iCuff + 1][1] - D[iCuff - 1][1], an = Math.atan2(dy, dx) * 180 / Math.PI - 90, rc = D[iCuff][2] + 3;
  s += `<g transform="translate(${f1(D[iCuff][0])} ${f1(D[iCuff][1])}) rotate(${f1(an)})"><rect x="${f1(-rc)}" y="-8" width="${f1(rc * 2)}" height="17" rx="8.5" fill="#15625D"/><rect x="${f1(-rc + 3)}" y="-8" width="${f1(rc * 2 - 6)}" height="5" rx="2.5" fill="#2A8C85"/></g>`;
  const b = D[BITE_I], bx = D[BITE_I + 1][0] - D[BITE_I - 1][0], by = D[BITE_I + 1][1] - D[BITE_I - 1][1], ba = Math.atan2(by, bx) * 180 / Math.PI;
  const h = bentol.h, rd = bentol.red;
  if (h > 0.01 || rd > 0.01) {
    const big = bentol.big || 1, R0 = 15 * big;
    s += `<g transform="translate(${f1(b[0])} ${f1(b[1])}) rotate(${f1(ba)})">`
      + `<ellipse cx="0" cy="0" rx="${f1(R0 * 1.8 * rd)}" ry="${f1(R0 * 1.45 * rd)}" fill="#F5897C" opacity="${f1(0.42 * rd)}"/>`
      + `<ellipse cx="0" cy="0" rx="${f1(R0 * 1.3 * rd)}" ry="${f1(R0 * 1.05 * rd)}" fill="#F26B5E" opacity="${f1(0.5 * rd)}"/>`
      + (h > 0.01 ? `<ellipse cx="0" cy="${f1(-2 * h)}" rx="${f1(R0 * 0.95 * h)}" ry="${f1(R0 * 0.8 * h)}" fill="#F7A196"/><ellipse cx="${f1(-R0 * 0.2 * h)}" cy="${f1(-R0 * 0.3 * h)}" rx="${f1(R0 * 0.42 * h)}" ry="${f1(R0 * 0.26 * h)}" fill="#FFD2C9"/><ellipse cx="0" cy="${f1(R0 * 0.62 * h)}" rx="${f1(R0 * 0.85 * h)}" ry="${f1(R0 * 0.14 * h)}" fill="#D9594C" opacity=".55"/>` : '')
      + `</g>`;
  }
  return s;
}
export function rakaWorld(st, bentol, uid = 'rW') {
  const r = rk(st, RM.cx, RM.ty, RM.k, uid), body = `translate(0 ${f1(st.bob)}) rotate(${f1(st.lean)} 200 580)`;
  const ov = `<g transform="translate(${f1(r.tx)} ${f1(r.ty)}) scale(${RM.k})"><g transform="${body}">${armOverlay(bentol, uid + 'b')}`
    // tangan kiri-layar digambar lagi DI ATAS lapisan bentol: bentuk yang sama dari armShape() resmi (bulatan lengan baju + telapak), warna PALETTE resmi
    + (st.armL.front > 0.5 ? (() => { const a = armShape('L', st.armL); return `<g fill="${PALETTE.sleeveFront}">${a.dots.map((q) => `<circle cx="${f1(q[0])}" cy="${f1(q[1])}" r="${f1(q[2])}"/>`).join('')}<circle cx="${f1(a.hand[0])}" cy="${f1(a.hand[1])}" r="22" fill="${PALETTE.skin}"/></g>`; })() : '')
    + `</g></g>`;
  return { svg: roomBg() + r.svg + ov, r };
}
// gerak kecil "gatal": garis zigzag yang naik dari bentol
export function itchMarks(t, x, y, k, a) {
  if (a <= 0.01) return ''; let s = '';
  for (let i = 0; i < 3; i++) { const ph = ((t * 1.3 + i / 3) % 1), xx = x + (i - 1) * 34 * k, yy = y - 34 * k - ph * 60 * k, o = Math.sin(ph * Math.PI) * a; s += `<path d="M${f1(xx - 7 * k)} ${f1(yy + 14 * k)}l${f1(7 * k)} ${f1(-9 * k)}l${f1(-7 * k)} ${f1(-9 * k)}l${f1(7 * k)} ${f1(-9 * k)}" fill="none" stroke="#6A3FC0" stroke-width="${f1(5 * k)}" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(o)}"/>`; }
  return s;
}
// ------------------------------------------------------------------ A. HOOK (0 - 6,2)
const HOOK_Z = 5.2;
export const hookCam = (() => {
  const [bx, by] = BITE_SCREEN, k = [[0, 540, 960, 0], [0.6, 520, 990, 0.05], [1.6, bx + 6, by - 4, 0.9], [3.0, bx, by, Math.log(HOOK_Z)], [6.2, bx, by, Math.log(HOOK_Z * 1.06)]];
  const f = pchip(k.map((q) => [q[0], q[1]])), g = pchip(k.map((q) => [q[0], q[2]])), h = pchip(k.map((q) => [q[0], q[3]]));
  return (t) => [f(t), g(t), Math.exp(h(t))];
})();
export const bentolHook = (t) => ({ h: 0.9 + 0.1 * Math.sin(t * 2), red: 1, big: 1 });
export function sceneHook(t, out) {
  const st = rakaState(t, 'hook'), { svg, r } = rakaWorld(st, bentolHook(t), 'rH');
  let w = svg;
  // nyamuk baru lepas dari lengan: terbang menjauh ke kanan-atas (sayap bergetar)
  const [bx, by] = BITE_SCREEN, u = clamp(t / 1.5), fly = sm(u);
  const tx = bx + 8 + 640 * fly, ty = by - 30 - 560 * fly - 28 * Math.sin(t * 7), rot = -32 - 14 * fly;
  const m = mosqAt(tx, ty, { rot, s: 0.42, flap: t * 46, legs: t * 6, ex: 1 - fly * 0.6, prob: 96 });
  if (t < 1.8) w += `<g opacity="${f1(1 - clamp((t - 1.3) / 0.45))}">${m.svg}</g>`;
  w += itchMarks(t, bx, by, 1, sm((t - 1.1) / 0.4));
  // cincin penanda berdenyut pada bentol (bidikan lebar)
  const [, , zc] = hookCam(t), rg = ka(t, -0.3, 2.6, 0.3) * (1 - clamp((zc - 1.5) / 0.8)); if (rg > 0.01) { const pr = (44 + 5 * Math.sin(t * 7)) / Math.sqrt(zc); w += `<circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(pr)}" fill="none" stroke="#172B38" stroke-width="9" opacity="${f1(0.25 * rg)}"/><circle cx="${f1(bx)}" cy="${f1(by)}" r="${f1(pr)}" fill="none" stroke="#fff" stroke-width="5" opacity="${f1(0.95 * rg)}"/>`; }
  const [cx2, cy2, z] = hookCam(t);
  out.A += camG(w, z, cx2, cy2, 540, 960);
  return { r };
}

// ------------------------------------------------------------------ B. selingan bentol (40,6 - 42,5), C. dorongan menggaruk (48,4 - 51,8), D. penutup (70,4 - 78,0)
export const bentolAt = (t, mode) => (mode === 'bentol' ? { h: sm((t - 40.8) / 0.8), red: sm((t - 40.6) / 0.9), big: 1 } : { h: 1, red: mode === 'end' ? 0.85 : 1, big: 1 });
export function sceneWorld(t, mode, camFn) {
  const out = { A: '', U: '' }, st = rakaState(t, mode), { svg } = rakaWorld(st, bentolAt(t, mode), 'r' + mode[0]), [bx, by] = BITE_SCREEN;
  let w = svg;
  if (mode === 'urge') w += itchMarks(t, bx, by, 1.1, sm((t - 49.2) / 0.5) * (1 - sm((t - 51.4) / 0.3)));
  if (mode === 'bentol') w += itchMarks(t, bx, by, 1.1, 0);
  const [cx, cy, z] = camFn(t);
  out.A = camG(w, z, cx, cy, 540, 960);
  return out;
}
export const camBentol = (t) => { const k = sm((t - 40.6) / 1.6), [bx, by] = BITE_SCREEN; return [lerp(bx, bx - 40, k), lerp(by, by - 70, k), lerp(3.4, 2.2, k)]; };
export const camUrge = (t) => { const k = sm((t - 48.5) / 2.8), [bx, by] = BITE_SCREEN; return [lerp(540, bx - 60, k), lerp(960, by - 130, k), lerp(1.0, 1.3, k)]; };
export const camEnd = () => [540, 960, 1];
