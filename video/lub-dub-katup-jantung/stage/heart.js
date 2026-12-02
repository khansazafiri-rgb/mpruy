// Jantung 2D anatomis (tampak depan/anterior; SATU orientasi: jantung KANAN di KIRI layar, jantung KIRI di KANAN layar). Geometri dasar kontur jantung (HP) dari video/ekg-garis-layar/stage/heart.js.
// Empat ruang dan empat katup selalu di posisi yang sama: TV (trikuspid) antara serambi kanan-bilik kanan, MV (mitral) antara serambi kiri-bilik kiri, PV (pulmonal) di jalan keluar bilik kanan, AoV (aorta) di jalan keluar bilik kiri.
// Semua gerak (katup, bilik, aliran, getaran) memakai fase siklus bersama dari cycle.js.
import { f1, clamp, lerp, sm, K, T, tw, op } from './common.js';
import { phi, pOf, aAV, aSL, volume, qIn, qEj, qLeak, cumFlow, pressures, recentEvent } from './cycle.js';
export const HP = 'M300 560C130 440 40 330 40 210C40 110 110 52 190 52C245 52 282 78 300 112C318 78 355 52 410 52C490 52 560 110 560 210C560 330 470 440 300 560Z';
export const HX = { TV: [147, 276], MV: [461, 276], PV: [268, 240], AoV: [357, 240], RA: [146, 170], LA: [460, 170], RV: [150, 420], LV: [430, 420], AO: [357, 140], PA: [268, 140], SEP: [300, 400] };
const mkPl = (pts) => { const cum = [0]; for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1])); return { pts, cum, len: cum[cum.length - 1] }; };
const plAt = (pl, s) => { const ss = clamp(s, 0, pl.len); let i = 1; while (i < pl.pts.length - 1 && pl.cum[i] < ss) i++; const a = pl.pts[i - 1], b = pl.pts[i], u = (ss - pl.cum[i - 1]) / Math.max(1e-6, pl.cum[i] - pl.cum[i - 1]); return [lerp(a[0], b[0], u), lerp(a[1], b[1], u), Math.atan2(b[1] - a[1], b[0] - a[0])]; };
const CH = {
  inL: mkPl([[462, 40], [462, 250], [452, 330], [432, 430]]), inR: mkPl([[146, 40], [146, 250], [150, 330], [152, 430]]),
  ejL: mkPl([[420, 430], [382, 330], [357, 240], [357, 130], [420, 40], [500, 50]]), ejR: mkPl([[152, 430], [230, 330], [268, 240], [268, 130], [210, 50]]),
  leak: mkPl([[430, 390], [452, 310], [461, 262], [468, 190], [466, 100]]),
};
function dots(pl, prog, n, r, col, alpha, o = {}) {
  let s = ''; for (let i = 0; i < n; i++) { const u = (((i / n + prog) % 1) + 1) % 1, [x, y, ang] = plAt(pl, u * pl.len), w = (o.wob ?? 0) * Math.sin(u * 40 + i * 2.1 + (o.ph ?? 0)); s += `<circle cx="${f1(x - Math.sin(ang) * w)}" cy="${f1(y + Math.cos(ang) * w)}" r="${f1(r)}" fill="${col}" stroke="#fff" stroke-width="2.2" opacity="${f1(alpha * 100) / 100}"/>`; }
  return s;
}
const leaf = (h, e, bend, col, w, edge) => { const mx = (h[0] + e[0]) / 2 + bend[0], my = (h[1] + e[1]) / 2 + bend[1]; const d = `M${f1(h[0])} ${f1(h[1])}Q${f1(mx)} ${f1(my)} ${f1(e[0])} ${f1(e[1])}`; return `<path d="${d}" fill="none" stroke="${edge}" stroke-width="${w + 5}" stroke-linecap="round"/><path d="${d}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round"/>`; };
const lerp2 = (a, b, t) => [lerp(a[0], b[0], t), lerp(a[1], b[1], t)];
/** SVG jantung. o: { x, y, sc, mode: 'normal' | 'AS' | 'MR', hl: ['MV', ...], dim, uid } -- (x, y) = layar untuk koordinat lokal (300, 290) */
export function heartSvg(t, o = {}) {
  const { x = 540, y = 800, sc = 1.05, mode = 'normal', hl = [], uid = 'h', lens = true } = o;
  const f = phi(t), p = pOf(f), aav = aAV(p), asl = aSL(p), V = volume(p), sy = Math.sqrt(V), sx = 0.82 + 0.18 * sy, ev = recentEvent(t, 0.9);
  const asF = mode === 'AS' ? 0.33 : 1, aslE = asl * asF;
  const vib = (kind) => (ev && ev.kind === kind ? 3.2 * Math.sin(ev.age * 70) * Math.exp(-ev.age * 7) * ev.level : 0);
  const id = (n) => `${n}${uid}`, tr = (cx, cy, sX, sY) => `translate(${cx} ${cy}) scale(${f1(sX * 1000) / 1000} ${f1(sY * 1000) / 1000}) translate(${-cx} ${-cy})`;
  let d = `<defs><clipPath id="${id('hp')}"><path d="${HP}"/></clipPath></defs><g transform="translate(${f1(x)} ${f1(y)}) scale(${sc}) translate(-300 -290)">`;
  // pembuluh besar dan masukan (di belakang)
  const tube = (dd, w, col) => `<path d="${dd}" fill="none" stroke="${K.line}" stroke-width="${w + 8}" stroke-linecap="round" stroke-linejoin="round"/><path d="${dd}" fill="none" stroke="${col}" stroke-width="${w}" stroke-linecap="round" stroke-linejoin="round"/>`;
  d += tube('M357 240V120C357 20 484 -14 524 76L544 160', 50, K.bl) + tube('M268 240V130C268 52 198 18 138 44', 50, K.br) + tube('M120 100V14', 44, K.br) + tube('M466 100V14', 44, K.bl);
  // miokardium
  d += `<path d="${HP}" fill="${K.restV}"/><g clip-path="url(#${id('hp')})"><rect x="0" y="0" width="600" height="262" fill="${K.restA}"/></g>`;
  // rongga (darah): serambi tetap, bilik berubah volume (rata atas pada cincin katup)
  d += `<g clip-path="url(#${id('hp')})"><rect x="66" y="92" width="160" height="184" rx="40" fill="${K.br}"/><rect x="386" y="92" width="148" height="184" rx="40" fill="${K.bl}"/>`;
  d += `<g transform="${tr(150, 284, sx, sy)}"><path d="M64 284H240V232H296V462C240 506 140 470 64 344Z" fill="${K.br}"/></g>`;
  d += `<g transform="${tr(430, 284, sx, sy)}"><path d="M330 232H384V284H534C534 380 484 466 404 504C360 522 334 502 330 462Z" fill="${K.bl}"/></g>`;
  d += `<rect x="240" y="226" width="56" height="62" fill="${K.br}"/><rect x="330" y="226" width="54" height="62" fill="${K.bl}"/></g>`;
  // otot papilaris dan korda (di rongga bilik)
  const ty = (v) => 284 + (v - 284) * sy, tips = { tvL: [100, ty(452)], tvR: [204, ty(462)], mvL: [420, ty(466)], mvR: [500, ty(446)] };
  d += Object.values(tips).map((q) => `<ellipse cx="${q[0]}" cy="${f1(q[1])}" rx="15" ry="19" fill="${K.rest}" stroke="${K.line}" stroke-width="4"/>`).join('');
  // ---------------------------------------------------------------- darah berputar pelan di dalam rongga (aliran tidak berhenti walau katup tertutup) + panah gaya kontraksi
  const swirl = (cx, cy, rx, ry, n, col, dir, off) => { let s = ''; for (let i = 0; i < n; i++) { const a = t * 1.5 * dir + i * 6.283 / n + off, rr = 0.55 + 0.45 * Math.sin(i * 2.3 + t * 0.7); s += `<circle cx="${f1(cx + Math.cos(a) * rx * rr)}" cy="${f1(cy + Math.sin(a) * ry * rr)}" r="8" fill="${col}" stroke="#fff" stroke-width="2.4" opacity=".68"/>`; } return s; };
  d += swirl(146, 180, 46, 60, 11, K.brHi, 1, 0) + swirl(460, 180, 44, 60, 11, K.blHi, -1, 1) + `<g transform="${tr(150, 284, sx, sy)}">${swirl(150, 400, 54, 54, 7, K.brHi, 1, 0.5)}</g><g transform="${tr(430, 284, sx, sy)}">${swirl(430, 395, 70, 60, 8, K.blHi, -1, 0.2)}</g>`;
  const fa = p < 0.33 ? clamp((pressures(p, mode).pv - 14) / 90) : p < 0.43 ? 0.35 * (1 - (p - 0.33) / 0.10) : p >= 0.765 ? 0.18 + 0.5 * (p - 0.765) / 0.035 : 0;
  if (fa > 0.03) { const inward = p < 0.33 ? 1 : -1; for (const [cx0, cy0, rx0, ry0] of [[150, 400, 96, 100], [430, 395, 108, 108]]) for (let i = 0; i < 6; i++) { const a = 2.4 + i * 0.62 + (inward < 0 ? 0 : 0), mv = 7 * Math.sin(t * 3 + i), bx = cx0 + Math.cos(a) * (rx0 + 20 - inward * mv), by = cy0 + Math.sin(a) * (ry0 + 20 - inward * mv); const ax = -Math.cos(a) * inward, ay = -Math.sin(a) * inward; d += `<path d="M${f1(bx - ay * 9 - ax * 10)} ${f1(by + ax * 9 - ay * 10)}L${f1(bx + ax * 12)} ${f1(by + ay * 12)}L${f1(bx + ay * 9 - ax * 10)} ${f1(by - ax * 9 - ay * 10)}" fill="none" stroke="#FFE8A0" stroke-width="6" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(fa * 0.9 * 100) / 100}"/>`; } }
  // ---------------------------------------------------------------- katup AV
  const avCol = K.valve, avEdge = K.valveD, jv = vib('S1');
  const tvC = { L: [143, 268], R: [151, 268] }, tvO = { L: [78, ty(372)], R: [222, ty(372)] };
  const mvC = mode === 'MR' ? { L: [444, 270], R: [478, 270] } : { L: [457, 268], R: [465, 268] }, mvO = { L: [396, ty(372)], R: [528, ty(358)] };
  const cho = (c, tip, a) => `<path d="M${f1(c[0])} ${f1(c[1])}L${f1(tip[0])} ${f1(tip[1])}" stroke="${K.chord}" stroke-width="3" opacity="${f1(0.35 + 0.65 * (1 - a))}" ${a > 0.5 ? 'stroke-dasharray="6 6"' : ''}/>`;
  const av = (name, hinges, C, O, tipL, tipR, ma) => {
    const eL = lerp2(C.L, O.L, aav), eR = lerp2(C.R, O.R, aav); eL[1] += jv; eR[1] -= jv; let s = '';
    s += cho(eL, tipL, aav) + cho(eR, tipR, aav);
    s += leaf(hinges[0], eL, [0, -10 * (1 - aav) - (ma ? 8 * (1 - aav) : 0)], avCol, 11, avEdge) + leaf(hinges[1], eR, [0, -10 * (1 - aav)], avCol, 11, avEdge);
    return s;
  };
  d += av('TV', [[68, 278], [226, 278]], tvC, tvO, tips.tvL, tips.tvR, false) + av('MV', [[388, 278], [534, 278]], mvC, mvO, tips.mvL, tips.mvR, mode === 'MR');
  // ---------------------------------------------------------------- katup semilunar (aorta, pulmonal)
  const slCol = mode === 'AS' ? K.calc : K.valve, slEdge = mode === 'AS' ? '#9C8440' : K.valveD, js = vib('S2');
  const sl = (hL, hR, cL, cR, oL, oR, a, calc) => {
    const eL = lerp2(cL, oL, a), eR = lerp2(cR, oR, a); eL[1] += js; eR[1] -= js;
    const bend = (1 - a) * 12;
    return leaf(hL, eL, [-4 * a, bend], slCol, calc ? 15 : 11, slEdge) + leaf(hR, eR, [4 * a, bend], slCol, calc ? 15 : 11, slEdge);
  };
  d += sl([240, 240], [296, 240], [265, 256], [271, 256], [236, 220], [300, 220], asl, false);
  d += sl([330, 240], [384, 240], [354, 256], [360, 256], [326, 220], [388, 220], aslE, mode === 'AS');
  // ---------------------------------------------------------------- aliran darah (partikel mengikuti integral aliran fase bersama)
  const cin = cumFlow('in', f), cej = cumFlow('ej', f), clk = cumFlow('lk', f), qe = qEj(p), qi = qIn(p);
  if (aav > 0.5 && qi > 0.02) d += dots(CH.inL, cin * 0.9, 8, 7.5, K.blHi, clamp(qi * 1.6), { wob: 3, ph: f * 8 }) + dots(CH.inR, cin * 0.9, 8, 7.5, K.brHi, clamp(qi * 1.6), { wob: 3, ph: f * 8 });
  if (asl > 0.3 && Math.abs(qe) > 0.02) { const jet = mode === 'AS'; d += dots(CH.ejL, cej * (jet ? 1.6 : 0.9), jet ? 11 : 8, jet ? 6.5 : 7.5, jet ? K.turb : K.blHi, clamp(Math.abs(qe) * (qe < 0 ? 5 : 1.6)), { wob: jet ? 9 : 3, ph: f * 14 }) + dots(CH.ejR, cej * 0.9, 8, 7.5, K.brHi, clamp(Math.abs(qe) * 1.6), { wob: 3, ph: f * 8 }); }
  if (mode === 'MR' && qLeak(p) > 0.05) d += dots(CH.leak, clk * 1.4, 9, 6.5, K.turb, clamp(qLeak(p) * 1.4), { wob: 6, ph: f * 12 });
  if (mode === 'AS' && asl > 0.3 && qe > 0.05) for (let i = 0; i < 4; i++) { const yy = 120 + i * 34, ww = 10 + 7 * Math.sin(f * 30 + i); d += `<path d="M${f1(338 + 6 * i)} ${yy}q${ww} -12 ${2 * ww} 0t${2 * ww} 0" fill="none" stroke="${K.turb}" stroke-width="4.5" stroke-linecap="round" opacity="${f1(clamp(qe) * 0.9)}"/>`; }
  // ---------------------------------------------------------------- garis sekat + kontur
  d += `<path d="M300 112V232M300 276C300 380 300 470 300 556" fill="none" stroke="${K.line}" stroke-width="12" opacity=".9"/><path d="${HP}" fill="none" stroke="${K.line}" stroke-width="9" stroke-linejoin="round"/>`;
  d += `<circle cx="68" cy="278" r="9" fill="${K.restV}" stroke="${K.line}" stroke-width="4"/><circle cx="226" cy="278" r="9" fill="${K.restV}" stroke="${K.line}" stroke-width="4"/><circle cx="388" cy="278" r="9" fill="${K.restV}" stroke="${K.line}" stroke-width="4"/><circle cx="534" cy="278" r="9" fill="${K.restV}" stroke="${K.line}" stroke-width="4"/>`;
  // ---------------------------------------------------------------- getaran (gelombang halus dari katup yang baru menutup) -- bukan dua daun yang "bertabrakan"
  const evw = recentEvent(t, 7.5);
  if (evw) {
    const origin = evw.kind === 'S1' ? [HX.TV, HX.MV] : [HX.PV, HX.AoV], col = evw.kind === 'S1' ? K.s1 : K.s2;
    for (const [ox, oy] of origin) for (let k = 0; k < (evw.slow ? 6 : 3); k++) {
      const per = evw.slow ? 1.1 : 0.09, a = evw.age - k * per, win = evw.slow ? 6.6 : 0.85; if (a <= 0 || a > win) continue;
      const r = 14 + (evw.slow ? a * 60 : a * 230), al = clamp((1 - a / win) * evw.level * (1 - k * (evw.slow ? 0.1 : 0.22)));
      d += `<circle cx="${ox}" cy="${oy}" r="${f1(r)}" fill="none" stroke="#fff" stroke-width="9" opacity="${f1(al * 0.7 * 100) / 100}" clip-path="url(#${id('hp')})"/><circle cx="${ox}" cy="${oy}" r="${f1(r)}" fill="none" stroke="${col}" stroke-width="4" opacity="${f1(al * 100) / 100}" clip-path="url(#${id('hp')})"/>`;
    }
  }
  // ---------------------------------------------------------------- sorot katup
  for (const name of hl) { const [hx, hy] = HX[name], pul = 0.5 + 0.5 * Math.sin(t * 7); d += `<circle cx="${hx}" cy="${hy}" r="${f1(56 + 4 * pul)}" fill="none" stroke="#fff" stroke-width="11"/><circle cx="${hx}" cy="${hy}" r="${f1(56 + 4 * pul)}" fill="none" stroke="${K.gold}" stroke-width="6" stroke-dasharray="14 9"/>`; }
  return d + `</g>`;
}
/** koordinat layar untuk titik lokal jantung */
export const hpt = (lx, ly, o = {}) => { const { x = 540, y = 800, sc = 1.05 } = o; return [x + (lx - 300) * sc, y + (ly - 290) * sc]; };
