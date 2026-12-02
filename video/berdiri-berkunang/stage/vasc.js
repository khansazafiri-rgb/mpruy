// Pembuluh darah pada tubuh Raka (koordinat Raka; kepala di atas, jantung di dada, tungkai di bawah; gravitasi selalu ke bawah layar).
// ARTERI: merah, partikel bulat, panah segitiga penuh (keluar jantung). VENA: biru, partikel chevron, panah chevron berongga (kembali ke jantung).
import { f1, clamp, lerp, sm, K } from './common.js';
import { legShape } from '../../../brand/characters/raka/raka.js';
import { venPos, artPos } from './model.js';
export const HEART = [214, 470], BRAINP = [200, 168];
export function mkPl(pts) { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, cum, len: cum[cum.length - 1] }; }
export function plAt(p, s) {
  const ss = clamp(s, 0, p.len); let i = 1; while (i < p.pts.length - 1 && p.cum[i] < ss) i++;
  const a = p.pts[i - 1], b = p.pts[i], u = (ss - p.cum[i - 1]) / Math.max(1e-6, p.cum[i] - p.cum[i - 1]);
  return { x: lerp(a[0], b[0], u), y: lerp(a[1], b[1], u), ang: Math.atan2(b[1] - a[1], b[0] - a[0]) };
}
const dPath = (pts) => 'M' + pts.map((p) => `${f1(p[0])} ${f1(p[1])}`).join('L');
const offs = (pts, o) => pts.map((p, i) => { const a = pts[Math.max(0, i - 1)], b = pts[Math.min(pts.length - 1, i + 1)], dx = b[0] - a[0], dy = b[1] - a[1], L = Math.hypot(dx, dy) || 1; return [p[0] - dy / L * o, p[1] + dx / L * o]; });
const reverse = (pts) => [...pts].reverse();
/** semua garis tengah pembuluh untuk keadaan Raka st (kaki duduk atau berdiri mengikuti legShape) */
export function vessels(st) {
  const legs = {};
  for (const side of ['L', 'R']) { const D = legShape(side, st).dots.map((d) => [d[0], d[1]]); legs[side] = D; }
  const aorta = [[222, 500], [216, 530], [208, 548], [204, 560]], vcava = [[196, 560], [199, 540], [204, 520], [208, 500]];
  const carotid = [[218, 438], [222, 392], [230, 352], [252, 322], [264, 268], [254, 214], [226, 178]], jug = [[188, 438], [184, 392], [176, 352], [152, 322], [140, 268], [150, 214], [176, 178]];
  const legArt = {}, legVein = {};
  for (const side of ['L', 'R']) { const D = legs[side].slice(1); legArt[side] = mkPl([[204, 560], ...offs(D, -11)]); legVein[side] = mkPl([...reverse(offs(D, 11)), [196, 560]]); }
  return { aorta: mkPl(aorta), vcava: mkPl(vcava), carotid: mkPl(carotid), jug: mkPl(jug), legArt, legVein, legs };
}
// ------------------------------------------------------------------ gambar pembuluh + partikel
function particles(pl, pos, spacing, kind, a = 1, big = 1) {
  let s = ''; const n = Math.floor(pl.len / spacing) + 1, off = pos % spacing;
  for (let i = 0; i < n; i++) {
    const d = i * spacing + off; if (d > pl.len) continue; const q = plAt(pl, d);
    if (kind === 'art') s += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="${f1(4.2 * big)}" fill="${K.artHi}" stroke="${K.artD}" stroke-width="1.6" opacity="${a}"/>`;
    else s += `<path d="M${f1(q.x - 5 * big * Math.cos(q.ang) + 5 * big * Math.sin(q.ang))} ${f1(q.y - 5 * big * Math.sin(q.ang) - 5 * big * Math.cos(q.ang))}L${f1(q.x + 5 * big * Math.cos(q.ang))} ${f1(q.y + 5 * big * Math.sin(q.ang))}L${f1(q.x - 5 * big * Math.cos(q.ang) - 5 * big * Math.sin(q.ang))} ${f1(q.y - 5 * big * Math.sin(q.ang) + 5 * big * Math.cos(q.ang))}" fill="none" stroke="${K.veinHi}" stroke-width="${f1(2.2 * big)}" stroke-linecap="round" stroke-linejoin="round" opacity="${a}"/>`;
  }
  return s;
}
/** o = { pool 0..1, vr (posisi vena), ar (posisi arteri), vc 0..1 penyempitan, bv volume relatif, vrAmt kecepatan 0..1 } */
export function vascSvg(st, o) {
  const V = vessels(st), pool = o.pool ?? 0, vc = o.vc ?? 0, bv = o.bv ?? 1, vp = o.vp ?? 0, ap = o.ap ?? 0, vcl = 1 - 0.35 * vc;
  let s = '';
  // penampung vena perut (ellips di bawah sweater) dan vena tungkai menebal saat menumpuk
  const poolW = (u, side) => (9 + pool * bv * 10 * (0.35 + 0.65 * Math.sin(clamp(u) * Math.PI * 0.9)) ) * (1 - 0.3 * vc);
  s += `<ellipse cx="204" cy="540" rx="${f1(28 + 20 * pool * bv)}" ry="${f1(12 + 10 * pool * bv)}" fill="${K.vein}" opacity="${f1(0.2 + 0.4 * pool * bv)}" stroke="${K.veinD}" stroke-width="2.5"/>`;
  const strokeVein = (pl, w0, wfun) => { let t = ''; for (let i = 0; i < pl.pts.length - 1; i++) { const u = 1 - i / (pl.pts.length - 1); const w = wfun ? wfun(u) : w0; t += `<path d="${dPath([pl.pts[i], pl.pts[i + 1]])}" stroke="${K.veinD}" stroke-width="${f1(w + 3)}" fill="none" stroke-linecap="round"/>`; } for (let i = 0; i < pl.pts.length - 1; i++) { const u = 1 - i / (pl.pts.length - 1); const w = wfun ? wfun(u) : w0; t += `<path d="${dPath([pl.pts[i], pl.pts[i + 1]])}" stroke="${K.veinFill}" stroke-width="${f1(w)}" fill="none" stroke-linecap="round"/>`; } return t; };
  const strokeArt = (pl, w) => `<path d="${dPath(pl.pts)}" stroke="${K.artD}" stroke-width="${f1(w + 3)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="${dPath(pl.pts)}" stroke="${K.art}" stroke-width="${f1(w)}" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`;
  const aw = 9 * (1 - 0.32 * vc);
  // vena: jugular, vena kava, vena tungkai (tebal mengikuti penumpukan)
  s += strokeVein(V.jug, 5) + strokeVein(V.vcava, 9 + pool * bv * 3) + strokeVein(V.legVein.L, 0, (u) => poolW(u)) + strokeVein(V.legVein.R, 0, (u) => poolW(u));
  s += strokeArt(V.carotid, 5) + strokeArt(V.aorta, 9) + strokeArt(V.legArt.L, aw) + strokeArt(V.legArt.R, aw);
  // partikel (vena: kecepatan mengikuti venous return; arteri: mengikuti denyut)
  const vpk = (pl, a) => particles(pl, vp, 24, 'vein', a), apk = (pl, a) => particles(pl, ap, 24, 'art', a);
  s += vpk(V.jug, 1) + vpk(V.vcava, 1) + vpk(V.legVein.L, 1) + vpk(V.legVein.R, 1);
  s += apk(V.carotid, 1) + apk(V.aorta, 1) + apk(V.legArt.L, 1) + apk(V.legArt.R, 1);
  // gelembung "darah menumpuk" di perut dan tungkai (jumlah naik bertahap, bukan seluruh darah)
  const nB = Math.round(pool * bv * 7);
  for (const side of ['L', 'R']) for (let i = 0; i < nB; i++) { const u = 0.35 + 0.6 * (i / 7), D = V.legs[side], k = Math.round(u * (D.length - 1)), q = D[k]; s += `<circle cx="${f1(q[0] + (side === 'L' ? -13 : 13))}" cy="${f1(q[1])}" r="${f1(4 + 2.5 * pool)}" fill="${K.veinFill}" stroke="${K.veinD}" stroke-width="1.8" opacity="${f1(0.55 + 0.4 * pool)}"/>`; }
  void vcl; return s;
}
/** jantung kecil (frontal) di dada Raka: berdenyut mengikuti fase */
export function miniHeart(ph, force = 1) {
  const sq = 1 - 0.1 * force * Math.max(0, Math.sin(ph * Math.PI * 2)) ** 2;
  return `<g transform="translate(${HEART[0]} ${HEART[1]}) scale(${f1(sq * 1000) / 1000})"><path d="M0 26C-30 8 -30 -22 -10 -22C-2 -22 0 -14 0 -12C0 -14 2 -22 10 -22C30 -22 30 8 0 26Z" fill="${K.heart}" stroke="${K.heartD}" stroke-width="3.5" stroke-linejoin="round"/></g>`;
}
export function miniBrain() { return `<g transform="translate(${BRAINP[0]} ${BRAINP[1]})"><path transform="scale(.8)" d="M-34 6C-44 -14 -26 -34 -6 -28C4 -38 28 -34 30 -18C46 -14 44 8 30 14C26 28 4 30 -2 22C-14 32 -34 22 -34 6Z" fill="${K.brain}" stroke="${K.brainD}" stroke-width="3" stroke-linejoin="round" opacity=".95"/></g>`; }
