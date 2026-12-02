// Indikator bersama (satu skala di semua adegan): TEKANAN dan ALIRAN OTAK (relatif; garis putus = nilai sebelum berdiri), kurva tekanan setelah berdiri (patologi), dan panel keluaran eferen.
import { f1, clamp, lerp, sm, eo, K, T, tw, op, pchip } from './common.js';
import { P, F, SYM, VAG, CURVES, SCEN } from './model.js';
const YMIN = 0.55, YMAX = 1.08;
const yOf = (v, y0, h) => y0 + h - (clamp(v, YMIN, YMAX) - YMIN) / (YMAX - YMIN) * h;
/** dua batang indikator: x0 kiri panel, y0 atas batang, h tinggi. vals = { P, F } */
export function gaugePanel(t, a, vals, o = {}) {
  if (a <= 0.01) return ''; const x0 = o.x ?? 776, y0 = o.y ?? 470, h = o.h ?? 330, w = 100, gap = 40, base = yOf(1, y0, h);
  let s = `<rect x="${x0 - 16}" y="${y0 - 52}" width="${2 * w + gap + 32}" height="${h + 148}" rx="34" fill="#fff" opacity=".94"/><rect x="${x0 - 12}" y="${y0 - 48}" width="${2 * w + gap + 24}" height="${h + 140}" rx="30" fill="none" stroke="#E4DECB" stroke-width="3"/>`;
  const bar = (x, v, col, colD, lab) => `<rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="22" fill="#EEF1F2"/><clipPath id="gc${lab}"><rect x="${x}" y="${y0}" width="${w}" height="${h}" rx="22"/></clipPath><g clip-path="url(#gc${lab})"><rect x="${x}" y="${f1(yOf(v, y0, h))}" width="${w}" height="${f1(y0 + h - yOf(v, y0, h) + 2)}" fill="${col}"/><rect x="${x}" y="${f1(yOf(v, y0, h))}" width="${w}" height="9" fill="${colD}" opacity=".55"/></g>`;
  s += bar(x0, vals.P, K.press, K.pressD, 'P') + bar(x0 + w + gap, vals.F, K.flow, K.flowD, 'F');
  s += `<path d="M${x0 - 10} ${f1(base)}H${x0 + 2 * w + gap + 10}" stroke="${K.ink}" stroke-width="4" stroke-dasharray="10 8" opacity=".75"/>`;
  s += T('TEKANAN', x0 + w / 2, y0 + h + 42, { size: 28, fill: K.forest }) + T('ALIRAN', x0 + w + gap + w / 2, y0 + h + 36, { size: 28, fill: K.forest }) + T('OTAK', x0 + w + gap + w / 2, y0 + h + 68, { size: 28, fill: K.forest });
  s += T('sebelum berdiri', x0 + w + gap / 2, y0 - 16, { size: 24, fill: '#5b6b6a', w: 700 });
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
/** kurva tekanan setelah berdiri: normal (putus-putus, tetap) vs skenario yang sedang digambar. cur = id skenario aktif, prog = {A,B,C: 0..1} */
export function tracePanel(t, a, prog, o = {}) {
  if (a <= 0.01) return ''; const x0 = o.x ?? 660, y0 = o.y ?? 500, w = o.w ?? 380, h = o.h ?? 300;
  let s = `<rect x="${x0 - 18}" y="${y0 - 64}" width="${w + 36}" height="${h + 150}" rx="30" fill="#fff" opacity=".95"/>`;
  s += T('TEKANAN SETELAH BERDIRI', x0 + w / 2, y0 - 26, { size: 24, fill: K.forest });
  s += `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="12" fill="#F6F4EC"/><path d="M${x0} ${y0 + h}H${x0 + w}M${x0} ${y0}V${y0 + h}" stroke="#9AA6A5" stroke-width="3"/>`;
  s += `<path d="M${x0} ${f1(yOf(1, y0, h))}H${x0 + w}" stroke="${K.ink}" stroke-width="2.5" stroke-dasharray="6 7" opacity=".5"/>`;
  const curve = (fn, col, wd, dash, frac) => { let d = ''; const n = 60; for (let i = 0; i <= n * frac; i++) { const x = i / n; d += (i ? 'L' : 'M') + f1(x0 + x * w) + ' ' + f1(yOf(fn(x), y0, h)); } return `<path d="${d}" fill="none" stroke="${col}" stroke-width="${wd}" ${dash ? 'stroke-dasharray="10 8"' : ''} stroke-linecap="round" stroke-linejoin="round"/>`; };
  s += curve(CURVES.normal, K.grey, 5, true, 1);
  const cols = { A: '#E8665F', B: '#8E6AD6', C: K.press };
  for (const sc of SCEN) { const p = prog[sc.id] ?? 0; if (p > 0.01) s += curve(CURVES[sc.id], cols[sc.id], sc.id === prog.cur ? 9 : 5, false, clamp(p)); }
  s += T('WAKTU →', x0 + w - 60, y0 + h + 32, { size: 24, fill: '#5b6b6a', w: 700 });
  s += `<g>${T('putus-putus = respons normal', x0 + w / 2, y0 + h + 66, { size: 22, fill: '#5b6b6a', w: 700 })}</g>`;
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
/** panel keluaran eferen (terpisah dari aferen): simpatik naik, vagal turun */
export function efferentPanel(t, a, o = {}) {
  if (a <= 0.01) return ''; const x0 = o.x ?? 640, y0 = o.y ?? 690, w = 400, h = 250, sy = o.sym ?? SYM(t), vg = o.vag ?? VAG(t);
  const bar = (x, v, col, colD, lab, up) => { const bh = 140, by = y0 + 70, vv = clamp((v - 0.3) / 1.7); return `<rect x="${x}" y="${by}" width="64" height="${bh}" rx="18" fill="#EEF1F2"/><clipPath id="ec${lab}"><rect x="${x}" y="${by}" width="64" height="${bh}" rx="18"/></clipPath><g clip-path="url(#ec${lab})"><rect x="${x}" y="${f1(by + bh - vv * bh)}" width="64" height="${f1(vv * bh + 2)}" fill="${col}"/></g><path d="M${x - 8} ${f1(by + bh - clamp((1 - 0.3) / 1.7) * bh)}H${x + 72}" stroke="${K.ink}" stroke-width="3" stroke-dasharray="7 6" opacity=".7"/>`; };
  let s = `<rect x="${x0}" y="${y0}" width="${w}" height="${h}" rx="30" fill="#fff" opacity=".95"/>${T('KELUARAN (EFEREN)', x0 + w / 2, y0 + 40, { size: 26, fill: K.forest })}`;
  s += bar(x0 + 50, sy, K.sym, K.symD, 'S', true) + bar(x0 + 220, vg, K.vag, K.vagD, 'V', false);
  s += T('SIMPATIK', x0 + 82, y0 + 238, { size: 27, fill: K.symD }) + T('VAGAL', x0 + 252, y0 + 238, { size: 27, fill: K.vagD });
  const upA = (x, y, col) => `<path d="M${x} ${y + 34}V${y}M${x - 16} ${y + 16}L${x} ${y - 6}L${x + 16} ${y + 16}Z" stroke="${col}" stroke-width="9" fill="${col}" stroke-linejoin="round" stroke-linecap="round"/>`;
  const dnA = (x, y, col) => `<path d="M${x} ${y}V${y + 34}M${x - 16} ${y + 18}L${x} ${y + 40}L${x + 16} ${y + 18}Z" stroke="${col}" stroke-width="9" fill="${col}" stroke-linejoin="round" stroke-linecap="round"/>`;
  if (sy > 1.12) s += upA(x0 + 150, y0 + 96, K.symD); if (vg < 0.9) s += dnA(x0 + 320, y0 + 96, K.vagD);
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
