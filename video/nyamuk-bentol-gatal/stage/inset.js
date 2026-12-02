// INSET ORIENTASI TUBUH (45,6 - 48,8): Raka resmi (rakaSvg) dengan lintasan sinyal gatal digambar di atasnya (skematis, tembus pandang):
// titik gigitan di lengan bawah -> saraf lengan -> sumsum tulang belakang (di tengah badan) -> naik di balik kepala -> otak (gelembung di atas kepala).
// Urutan benar: saraf sensorik -> sumsum tulang belakang -> otak. Tidak ada saraf di dalam pembuluh darah.
import { f1, clamp, lerp, sm, eo, K, ka, tag, rk, raka, rIdle, rakaSvg, armShape, T, tw } from './common.js';
import { ARM_R, BITE_I } from './world.js';
export const INS = { x: 640, y: 468, w: 410, h: 700, k: 0.8 };
const CORD = { x: 200, y0: 392, y1: 560 };
// titik lintasan (koordinat Raka)
const arm = armShape('R', ARM_R).dots;
const PATH = (() => { const p = []; for (let i = BITE_I; i >= 2; i -= 2) p.push([arm[i][0], arm[i][1]]); p.push([arm[0][0], arm[0][1]]); p.push([232, 452], [CORD.x, CORD.y1 - 26], [CORD.x, CORD.y0], [CORD.x, 330], [CORD.x, 150], [CORD.x, 52], [CORD.x, -14]); return p; })();
const SEG = (() => { const L = [0]; for (let i = 1; i < PATH.length; i++) L.push(L[i - 1] + Math.hypot(PATH[i][0] - PATH[i - 1][0], PATH[i][1] - PATH[i - 1][1])); return L; })();
const TOT = SEG[SEG.length - 1];
const at = (u) => { const d = clamp(u) * TOT; let i = 1; while (i < SEG.length - 1 && SEG[i] < d) i++; const k = (d - SEG[i - 1]) / (SEG[i] - SEG[i - 1] || 1); return [lerp(PATH[i - 1][0], PATH[i][0], k), lerp(PATH[i - 1][1], PATH[i][1], k)]; };
const pathD = (u) => { const d = clamp(u) * TOT; let s = `M${f1(PATH[0][0])} ${f1(PATH[0][1])}`; for (let i = 1; i < PATH.length; i++) { if (SEG[i] <= d) s += `L${f1(PATH[i][0])} ${f1(PATH[i][1])}`; else { const k = (d - SEG[i - 1]) / (SEG[i] - SEG[i - 1]); s += `L${f1(lerp(PATH[i - 1][0], PATH[i][0], k))} ${f1(lerp(PATH[i - 1][1], PATH[i][1], k))}`; break; } } return s; };
const T_ARM_END = 0, uArm = SEG[Math.floor((PATH.length - 1) / 2)] / TOT;
export function insetBody(t) {
  const a = ka(t, 45.55, 48.5, 0.3); if (a < 0.01) return '';
  const cx = INS.x + INS.w - 126, ty = INS.y + 96, k = INS.k, st = rIdle(raka('netral', 'netral', { yaw: 0.12, gazeX: 0.2, gazeY: 0.5, armR: { ...ARM_R }, armL: { wx: 86, wy: 556, ex: 88, ey: 488, finger: 0, fa: -90, front: 0, hold: 0, holdRot: 0 } }), t);
  const urge = sm((t - 48.0) / 0.5), r = rk(st, cx, ty, k, 'rI');
  const p = clamp((t - 46.0) / 2.15);                 // 46,0 (sinyal berjalan) -> 48,15 (otak)
  const g = (inner) => `<g transform="translate(${f1(r.tx)} ${f1(r.ty)}) scale(${k})">${inner}</g>`;
  const [px, py] = at(p), brain = `<g transform="translate(${CORD.x} -48)"><ellipse rx="64" ry="42" fill="#F3D5E8" stroke="#B2619A" stroke-width="7"/><path d="M-6 -36C-8 -16 8 -10 -2 8M-36 -14C-22 -10 -22 4 -34 12M26 -16C14 -8 16 6 30 10" fill="none" stroke="#B2619A" stroke-width="5" stroke-linecap="round"/>${urge > 0 ? `<g stroke="${K.nerve}" stroke-width="7" stroke-linecap="round" opacity="${f1(urge)}"><path d="M-80 -30l-26 -12M80 -30l26 -12M0 -58l0 -22M-74 14l-28 10M74 14l28 10"/></g>` : ''}</g>`;
  const cordSvg = `<rect x="${CORD.x - 9}" y="${CORD.y0}" width="18" height="${CORD.y1 - CORD.y0}" rx="9" fill="#FFF3C8" stroke="${K.nerveD}" stroke-width="4"/>` + Array.from({ length: 6 }, (_, i) => `<path d="M${CORD.x - 20} ${CORD.y0 + 22 + i * 26}L${CORD.x + 20} ${CORD.y0 + 22 + i * 26}" stroke="${K.nerveD}" stroke-width="4" opacity=".55" stroke-linecap="round"/>`).join('');
  const route = `<path d="${pathD(1)}" fill="none" stroke="#000" stroke-opacity=".25" stroke-width="16" stroke-linecap="round" stroke-linejoin="round" transform="translate(0 4)"/><path d="${pathD(1)}" fill="none" stroke="${K.nerveD}" stroke-width="13" stroke-linecap="round" stroke-linejoin="round"/><path d="${pathD(1)}" fill="none" stroke="${K.nerve}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round"/>`;
  const done = `<path d="${pathD(p)}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-linejoin="round" opacity=".9"/>`;
  const dot = p > 0 && p < 1 ? `<circle cx="${f1(px)}" cy="${f1(py)}" r="19" fill="#fff" stroke="${K.nerveD}" stroke-width="6"/><circle cx="${f1(px)}" cy="${f1(py)}" r="9" fill="${K.nerve}"/>` : '';
  const [bx, by] = at(0), ring = `<circle cx="${f1(arm[BITE_I][0])}" cy="${f1(arm[BITE_I][1])}" r="${f1(26 + 4 * Math.sin(t * 8))}" fill="none" stroke="#fff" stroke-width="7"/><circle cx="${f1(arm[BITE_I][0])}" cy="${f1(arm[BITE_I][1])}" r="${f1(26 + 4 * Math.sin(t * 8))}" fill="none" stroke="${K.warn}" stroke-width="3.5"/>`;
  // kepala digambar lagi di atas lintasan (klip bulat): lintasan naik "di balik" kepala lalu muncul di atasnya
  const clip = `<clipPath id="hdI"><ellipse cx="${f1(r.tx + 200 * k)}" cy="${f1(r.ty + 208 * k)}" rx="${f1(138 * k)}" ry="${f1(156 * k)}"/></clipPath>`;
  let s = `<g opacity="${f1(a)}"><rect x="${INS.x + 6}" y="${INS.y + 12}" width="${INS.w}" height="${INS.h}" rx="40" fill="rgba(0,0,0,.28)"/><rect x="${INS.x}" y="${INS.y}" width="${INS.w}" height="${INS.h}" rx="40" fill="#fff"/>`
    + `<rect x="${INS.x}" y="${INS.y}" width="${INS.w}" height="${INS.h}" rx="40" fill="none" stroke="${K.gold}" stroke-width="6"/>`
    + r.svg + g(cordSvg + route + done + ring + dot) + `<defs>${clip}</defs><g clip-path="url(#hdI)">${r.svg}</g>` + g(brain);
  // label inset: kolom kiri kartu (di luar badan Raka); garis penunjuk ke sumsum dan otak
  const lab = (txt, x, y, al) => tag(txt, x, y, al, { size: 30, bg: '#fff', fg: K.forest });
  const sc = (x, y) => r.at(x, y), lineTo = (x0, y0, x1, y1, al) => `<g opacity="${f1(al)}"><path d="M${f1(x0)} ${f1(y0)}L${f1(x1)} ${f1(y1)}" stroke="${K.nerveD}" stroke-width="5" stroke-linecap="round"/><circle cx="${f1(x1)}" cy="${f1(y1)}" r="8" fill="${K.nerve}" stroke="${K.ink}" stroke-width="3"/></g>`;
  const cs = sc(CORD.x, 470), bs = sc(200, -48), al1 = sm((t - 47.0) / 0.3), al2 = sm((t - 47.7) / 0.3), lx = INS.x + 78;
  s += lineTo(lx + 44, cs[1], cs[0] - 10, cs[1], al1) + lab('SUMSUM', lx, cs[1] - 48, al1) + lab('TULANG', lx, cs[1], al1) + lab('BELAKANG', lx, cs[1] + 48, al1);
  s += lineTo(lx + 36, bs[1], bs[0] - 66, bs[1], al2) + lab('OTAK', lx, bs[1], al2);
  s += `</g>`;
  return s;
}
