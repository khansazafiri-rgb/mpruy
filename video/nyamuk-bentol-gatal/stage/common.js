// Pembantu bersama video "Nyamuk, bentol, dan gatal". 1080 x 1920, 30 fps. Gaya vektor datar 2D MEDCOEL; Raka kanonik lewat rakaSvg() (brand/characters/raka/raka.js).
// Kode warna TETAP (nama + bentuk + warna): kulit hangat; saraf = emas; pembuluh = koral; mediator (histamin = bulatan ungu, mediator lain = belah ketupat lilac);
// saliva = hijau lemon (tetes + butir protein); IgE = huruf Y biru; cairan (plasma) = biru muda; sel imun fase lambat = biru-indigo; mikroorganisme = batang zaitun.
import { f1, clamp, lerp, sm, eo, eio, eob, seg, win, pop, track, pchip, R, C, P, T, G, FONT, tw, pill, rndf, GOLD, FOREST, INK } from './lib.js';
import { raka, rakaSvg, armShape, lerpState, idle as rIdle } from '../../../brand/characters/raka/raka.js';
export { raka, rIdle, lerpState, rakaSvg, armShape };
export * from './lib.js';
export const CUES = await (await fetch('../cues.json')).json(); export const W = CUES.w;
export const NOCAP = new URLSearchParams(location.search).has('nocap');
export const CREAM = '#F7F2E4', NAVY = '#16224A', CORAL = '#F2735E';
export const K = {
  air: '#F4EFE3', sc: '#D79B73', scD: '#B97C57', epi: '#F2C29B', epiD: '#E2A67E', derm: '#F9D8B9', dermD: '#EDBB93', fibre: '#EFC7A3', fat: '#FBE9B5', fatD: '#EBCF87', cell: '#F0C9A6', cellD: '#D9A57C', nuc: '#C98F6C',
  nerve: '#F2B21B', nerveD: '#B77F00', nerveL: '#FFE08A',
  vess: '#F08073', vessD: '#C9453B', lumen: '#FAB9B0', lumenHot: '#F79A90', rbc: '#D93636', rbcD: '#9E1F27', rbcHi: '#F5777D',
  hist: '#8A52E0', histD: '#5E2EB0', medi: '#C7ADF7', mediD: '#7A4FD0', mast: '#E9E0F8', mastD: '#9A80D4', mastN: '#B7A2E6',
  ige: '#2C5FBA', igeD: '#1B3D82', sal: '#B8DE52', salD: '#6E9A1C', salP: '#3E7A18', fluid: '#9ED9F4', fluidD: '#4FA9D3',
  imm: '#7C90E0', immD: '#3E4FA6', imN: '#4A58B8', bac: '#8B7A2F', bacD: '#5E5016', warn: '#E5483C', ok: '#2F9E6E',
  skin: '#F7BC8E', skinD: '#EAA676', skinDk: '#8D5A3C', skinDkD: '#6E442C', skinMd: '#C98A5E', skinMdD: '#A86B43',
  mos: '#4A3B3B', mosL: '#8E7C72', wing: '#DCE8F2', wingD: '#8AA2B8', ink: '#172B38', forest: '#0A3830', gold: '#FFC53D', navy: '#101A3A',
};
export const ka = (t, t0, t1, f = 0.25) => clamp((t - t0) / f) * clamp((t1 - t) / f);
export const op = (a, inner) => `<g opacity="${f1(clamp(a) * 1000) / 1000}">${inner}</g>`;
export const camG = (inner, z, cx, cy, ox = 540, oy = 960) => `<g transform="translate(${f1(ox)} ${f1(oy)}) scale(${f1(z * 1000) / 1000}) translate(${f1(-cx)} ${f1(-cy)})">${inner}</g>`;
export function mixc(a, b, t) { const p = (h) => [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16)); const A = p(a), B = p(b), c = A.map((v, i) => Math.round(lerp(v, B[i], clamp(t)))); return '#' + c.map((v) => v.toString(16).padStart(2, '0')).join(''); }
export const ang = (a) => a * Math.PI / 180;
// ------------------------------------------------------------------ teks layar (area aman: atas >= y 250, takarir y 1306-1402)
export function chip(lines, t, t0, t1, o = {}) { const k = ka(t, t0, t1, o.f ?? 0.3); return k > 0.01 ? pill(lines, o.x ?? 540, (o.y ?? 250) + (1 - eo(clamp((t - t0) / 0.35))) * -40, { a: k, size: o.size ?? 56, bg: o.bg, fg: o.fg, k: o.k }) : ''; }
export function tag(txt, x, y, a = 1, o = {}) {
  if (a <= 0.01) return ''; const size = o.size ?? 36, w = tw(txt, size) + 46, h = size + 26;
  return `<g opacity="${f1(a * 100) / 100}"><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2 + 5)}" width="${f1(w)}" height="${f1(h)}" rx="${h / 2}" fill="rgba(0,0,0,.28)"/><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${f1(h)}" rx="${h / 2}" fill="${o.bg ?? '#fff'}"/>${T(txt, x, y + size * 0.36, { size, fill: o.fg ?? FOREST })}</g>`;
}
/** label dengan garis penunjuk: kotak di (tx, ty), ujung garis di (ax, ay) pada benda; k = 0..1 panjang garis */
export function callout(txt, tx, ty, ax, ay, a, o = {}) {
  if (a <= 0.01) return ''; const size = o.size ?? 38, w = tw(txt, size) + 46, h = size + 26, col = o.col ?? GOLD, k = o.k ?? 1;
  const ex = o.ex ?? (ax < tx ? tx - w / 2 : tx + w / 2), ey = o.ey ?? ty, ux = lerp(ex, ax, k), uy = lerp(ey, ay, k);
  return `<g opacity="${f1(a * 100) / 100}"><path d="M${f1(ex)} ${f1(ey)}L${f1(ux)} ${f1(uy)}" stroke="#000" stroke-opacity=".3" stroke-width="9" stroke-linecap="round" transform="translate(0 4)"/><path d="M${f1(ex)} ${f1(ey)}L${f1(ux)} ${f1(uy)}" stroke="${col}" stroke-width="6" stroke-linecap="round"/><circle cx="${f1(ux)}" cy="${f1(uy)}" r="${f1(11 * k)}" fill="${col}" stroke="${INK}" stroke-width="3"/></g>` + tag(txt, tx, ty, a, { size, bg: o.bg, fg: o.fg });
}
export function caption(t) {
  if (NOCAP || t >= CUES.cut) return '';
  const c = CUES.cap.find(([a, b]) => t >= a - 0.04 && t < b); if (!c) return '';
  const a = clamp((t - c[0]) / 0.12); let size = 50; while (tw(c[2], size) + 70 > 980 && size > 36) size -= 2;
  const w = Math.min(980, tw(c[2], size) + 70);
  return `<g opacity="${f1(a * 100) / 100}">${R(540 - w / 2, 1306, w, 96, 'rgba(8,18,30,.92)', 34)}${T(c[2], 540, 1306 + 48 + size * 0.36, { size, fill: '#fff' })}</g>`;
}
// ------------------------------------------------------------------ Raka
export const rk = (st, cx, ty, k, uid, o = {}) => { const tx = cx - 200 * k; return { svg: `<g transform="translate(${f1(tx)} ${f1(ty)}) scale(${k})">${rakaSvg(st, { bare: true, uid, shadow: false, ...o })}</g>`, at: (x, y) => [tx + x * k, ty + y * k], tx, ty, k }; };
/** peralihan lensa: lama digambar dulu, baru di dalam lingkaran (cx, cy, jari-jari p*Rmax) ; p 0..1 */
export function iris(oldS, newS, cx, cy, p, id = 'iris', ring = K.gold) {
  const pp = clamp(p); if (pp <= 0.001) return oldS; if (pp >= 0.999) return newS; const r = pp * 2300;
  return `${oldS}<mask id="${id}"><rect x="-4000" y="-4000" width="9000" height="9000" fill="#000"/><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="#fff"/></mask><g mask="url(#${id})">${newS}</g><circle cx="${f1(cx)}" cy="${f1(cy)}" r="${f1(r)}" fill="none" stroke="${ring}" stroke-width="${f1(14 * (1 - pp) + 3)}" opacity="${f1(1 - pp * 0.6)}"/>`;
}
export const rect = (x, y, w, h, fill, rx = 0, e = '') => `<rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${f1(h)}" rx="${rx}" fill="${fill}" ${e}/>`;
export { f1, clamp, lerp };
