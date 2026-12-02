// Elemen layar: penanda perbesaran, legenda sel, "WAKTU BERLALU", kartu POLA UMUM (A/B/C), ikon pola perdarahan/trombosis, rangkaian penutup.
import { f1, clamp, lerp, sm, eo, eob, K, ka, op, tag, T, tw, pill, FOREST, rect } from './common.js';
import { plt, fgnRod, rbc } from './vessel.js';

export function scaleBadge(txt, t, t0, t1, y = 1232) {
  const a = ka(t, t0, t1, 0.3); if (a <= 0.01) return ''; const s = 32, w = tw(txt, s) + 120, x0 = 540 - w / 2;
  return `<g opacity="${f1(a)}">${rect(x0 + 3, y - 31, w, 68, 'rgba(0,0,0,.28)', 34)}${rect(x0, y - 36, w, 68, '#fff', 34)}<circle cx="${x0 + 40}" cy="${y - 4}" r="14" fill="none" stroke="${FOREST}" stroke-width="5"/><path d="M${x0 + 50} ${y + 6}l12 12" stroke="${FOREST}" stroke-width="6" stroke-linecap="round"/>${T(txt, x0 + 72 + (w - 72) / 2 - 8, y + 10, { size: s, fill: FOREST })}</g>`;
}
/** legenda: daftar [ikonSvg(x,y), teks] sebaris di bawah */
export function legend(items, a, y = 1232) {
  if (a <= 0.01) return ''; const s = 30, ws = items.map((it) => tw(it[1], s) + 96), gap = 14, tot = ws.reduce((p, c) => p + c, 0) + gap * (items.length - 1); let x = 540 - tot / 2, g = `<g opacity="${f1(a)}">`;
  items.forEach((it, i) => { g += `${rect(x + 3, y - 31, ws[i], 68, 'rgba(0,0,0,.28)', 34)}${rect(x, y - 36, ws[i], 68, '#fff', 34)}${it[0](x + 40, y - 2)}${T(it[1], x + 70 + (ws[i] - 70) / 2 - 8, y + 9, { size: s, fill: FOREST })}`; x += ws[i] + gap; });
  return g + `</g>`;
}
export const IC = {
  rbc: (x, y) => rbc(x, y, 0, 0.75), plt: (x, y) => plt(x, y, { act: 0.2, s: 1.3 }), fgn: (x, y) => fgnRod(x, y, 0, 0.85),
  fib: (x, y) => `<path d="M${x - 22} ${y + 4}L${x + 22} ${y - 4}" stroke="${K.fibD}" stroke-width="9" stroke-linecap="round"/><path d="M${x - 22} ${y + 4}L${x + 22} ${y - 4}" stroke="${K.fib}" stroke-width="5" stroke-linecap="round"/>`,
  vwf: (x, y) => [0, 1, 2, 3, 4].map((i) => `<circle cx="${x - 20 + i * 10}" cy="${y + 5 * Math.sin(i * 1.5)}" r="4.8" fill="${K.vwf}" stroke="${K.vwfD}" stroke-width="2"/>`).join(''),
  endo: (x, y) => `<rect x="${x - 24}" y="${y - 7}" width="48" height="14" rx="6" fill="${K.endo}" stroke="${K.endoD}" stroke-width="3"/>`,
};
export function timeWash(t, t0 = 54.25, t1 = 55.4) {
  const a = ka(t, t0, t1, 0.35); if (a <= 0.01) return ''; const cx = 540, cy = 860, k = (t - t0) / (t1 - t0), fall = (t * 1.2) % 1, top = 1 - clamp(k), bot = clamp(k);
  const glass = `<g transform="translate(${cx} ${cy})"><path d="M-110 -170L110 -170L110 -150C110 -80 40 -30 14 0C40 30 110 80 110 150L110 170L-110 170L-110 150C-110 80 -40 30 -14 0C-40 -30 -110 -80 -110 -150Z" fill="#fff" stroke="${FOREST}" stroke-width="14" stroke-linejoin="round"/>`
    + `<path d="M-84 -148L84 -148C80 -92 30 -48 8 -20L-8 -20C-30 -48 -80 -92 -84 -148Z" fill="${K.gold}" opacity="${f1(0.4 + 0.6 * top)}" transform="translate(0 ${f1(lerp(0, 60, bot))})"/>`
    + `<path d="M-72 150C-60 110 -30 92 0 80C30 92 60 110 72 150Z" fill="${K.gold}" transform="translate(0 ${f1(lerp(70, 0, bot))})"/><path d="M0 -20L0 120" stroke="${K.gold}" stroke-width="6" stroke-dasharray="10 12" stroke-dashoffset="${f1(-fall * 22)}"/>`
    + `<rect x="-132" y="-196" width="264" height="26" rx="13" fill="${FOREST}"/><rect x="-132" y="170" width="264" height="26" rx="13" fill="${FOREST}"/></g>`;
  return `<g opacity="${f1(a)}"><rect x="0" y="0" width="1080" height="1920" fill="#F7F2E4" opacity=".93"/>${glass}${pill(['WAKTU BERLALU'], 540, 1150, { size: 70, bg: K.navy, fg: '#fff' })}</g>`;
}
// ---------------- ikon pola (A: kulit + selaput lendir, B: jaringan dalam, C: aliran terhambat)
const CARD = (x, y, w, h, a, inner, ring = '#fff') => `<g opacity="${f1(clamp(a))}" transform="translate(0 ${f1((1 - clamp(a)) * 40)})">${rect(x + 5, y + 12, w, h, 'rgba(0,0,0,.22)', 36)}${rect(x, y, w, h, '#fff', 36)}${rect(x, y, w, h, 'none', 36, `stroke="${ring}" stroke-width="6"`)}${inner}</g>`;
export const patIcon = {
  A: (cx, cy) => `<rect x="${cx - 105}" y="${cy - 50}" width="100" height="90" rx="14" fill="${K.skin}" stroke="${K.skinD}" stroke-width="4"/>` + [[-80, -20], [-60, 10], [-30, -30], [-40, 18], [-90, 14], [-20, 0]].map(([a, b]) => `<circle cx="${cx + a - 5}" cy="${cy + b}" r="5.2" fill="${K.blood}"/>`).join('')
    + `<path d="M${cx + 10} ${cy - 40}C${cx + 10} ${cy - 60} ${cx + 105} ${cy - 60} ${cx + 105} ${cy - 40}L${cx + 105} ${cy + 20}C${cx + 105} ${cy + 46} ${cx + 10} ${cy + 46} ${cx + 10} ${cy + 20}Z" fill="#F29BA0" stroke="#C85F6A" stroke-width="4"/><path d="M${cx + 20} ${cy - 8}L${cx + 95} ${cy - 8}" stroke="#C85F6A" stroke-width="4"/>` + [[35, 14], [62, 24], [82, 12]].map(([a, b]) => `<circle cx="${cx + a}" cy="${cy + b}" r="5" fill="${K.blood}"/>`).join(''),
  B: (cx, cy) => `<rect x="${cx - 110}" y="${cy - 56}" width="220" height="30" rx="10" fill="${K.skin}" stroke="${K.skinD}" stroke-width="4"/><rect x="${cx - 110}" y="${cy - 24}" width="220" height="86" rx="14" fill="${K.musc}" stroke="${K.muscD}" stroke-width="4"/>` + `<ellipse cx="${cx}" cy="${cy + 20}" rx="76" ry="30" fill="${K.blood}" opacity=".85"/><ellipse cx="${cx}" cy="${cy + 20}" rx="76" ry="30" fill="none" stroke="${K.bloodD}" stroke-width="4" stroke-dasharray="4 8"/>`,
  C: (cx, cy) => `<rect x="${cx - 120}" y="${cy - 30}" width="240" height="64" rx="32" fill="${K.lumen}" stroke="${K.wallD}" stroke-width="7"/>` + [[-90, 4], [-62, -8], [-72, 16]].map(([a, b]) => rbc(cx + a, cy + b, 10, 0.62)).join('') + `<path d="M${cx - 6} ${cy - 24}C${cx + 10} ${cy - 10} ${cx + 36} ${cy - 10} ${cx + 46} ${cy + 4}C${cx + 40} ${cy + 22} ${cx + 4} ${cy + 26} ${cx - 10} ${cy + 22}Z" fill="${K.pltA}" stroke="${K.pltD}" stroke-width="4"/>` + `<path d="M${cx + 70} ${cy - 56}l30 30m0 -30l-30 30" stroke="${K.warn}" stroke-width="9" stroke-linecap="round"/>`,
};
/** kartu POLA UMUM: icon, judul 1-2 baris; a = keterlihatan (0..1) */
export function patCard(key, lines, x, y, a, active) {
  const w = 332, h = 300, cx = x + w / 2; if (a <= 0.01) return '';
  return CARD(x, y, w, h, a, `<g transform="translate(${f1(cx - 4)} ${f1(y + 110)}) scale(0.86) translate(${-cx} 0)">${patIcon[key](cx, 0)}</g>` + lines.map((l, i) => T(l, cx, y + 232 + i * 42, { size: 33, fill: FOREST })).join('') + `<circle cx="${x + 34}" cy="${y + 34}" r="26" fill="${active ? K.warn : K.navy}"/>${T(key, x + 34, y + 46, { size: 34, fill: '#fff' })}`, active ? K.warn : '#fff');
}
// ---------------- rangkaian penutup: batasi kebocoran -> tutup dengan trombosit -> kuatkan dengan fibrin -> pulihkan jaringan
const NI = {
  a: (x, y) => `<path d="M${x - 52} ${y - 10}L${x + 52} ${y - 10}M${x - 52} ${y + 10}L${x + 52} ${y + 10}" stroke="${K.wallD}" stroke-width="8" stroke-linecap="round"/><path d="M${x - 30} ${y - 40}L${x - 30} ${y - 18}M${x - 38} ${y - 28}L${x - 30} ${y - 18}L${x - 22} ${y - 28}M${x + 30} ${y + 40}L${x + 30} ${y + 18}M${x + 22} ${y + 28}L${x + 30} ${y + 18}L${x + 38} ${y + 28}" stroke="${K.warn}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
  b: (x, y) => [[-26, 8], [0, -10], [26, 8], [-10, 22], [14, 24]].map(([a, b], i) => plt(x + a, y + b, { act: 1, s: 1.1, rot: i * 40 })).join(''),
  c: (x, y) => `<path d="M${x - 46} ${y - 14}Q${x} ${y - 40} ${x + 46} ${y + 4}M${x - 44} ${y + 14}Q${x + 4} ${y + 40} ${x + 46} ${y - 8}M${x - 20} ${y - 32}L${x + 10} ${y + 34}M${x + 22} ${y - 34}L${x - 4} ${y + 36}" stroke="${K.fibD}" stroke-width="9" stroke-linecap="round" fill="none"/><path d="M${x - 46} ${y - 14}Q${x} ${y - 40} ${x + 46} ${y + 4}M${x - 44} ${y + 14}Q${x + 4} ${y + 40} ${x + 46} ${y - 8}M${x - 20} ${y - 32}L${x + 10} ${y + 34}M${x + 22} ${y - 34}L${x - 4} ${y + 36}" stroke="${K.fib}" stroke-width="5" stroke-linecap="round" fill="none"/>`,
  d: (x, y) => `<rect x="${x - 50}" y="${y - 30}" width="100" height="62" rx="14" fill="${K.skin}" stroke="${K.skinD}" stroke-width="4"/><path d="M${x - 24} ${y + 2}L${x - 6} ${y + 18}L${x + 28} ${y - 16}" stroke="${K.ok}" stroke-width="12" stroke-linecap="round" stroke-linejoin="round" fill="none"/>`,
};
export function chain(t, t0) {
  const nodes = [{ ic: 'a', l: ['BATASI', 'KEBOCORAN'], t0 }, { ic: 'b', l: ['TUTUP DENGAN', 'TROMBOSIT'], t0: t0 + 0.65 }, { ic: 'c', l: ['KUATKAN', 'DENGAN FIBRIN'], t0: t0 + 1.3 }, { ic: 'd', l: ['PULIHKAN', 'JARINGAN'], t0: t0 + 1.95 }];
  let s = ''; const x = 590, w = 452, h = 150, gap = 36, y0 = 460;
  nodes.forEach((n, i) => { const k = eob(clamp((t - n.t0) / 0.45)); if (k <= 0.01) return; const y = y0 + i * (h + gap), slide = (1 - k) * 90, last = i === 3;
    if (i > 0) { const k0 = clamp((t - n.t0 + 0.25) / 0.25); s += `<path d="M${x + w / 2} ${y - gap + 3}L${x + w / 2} ${f1(y - gap + 3 + (gap - 9) * k0)}" stroke="${FOREST}" stroke-width="8" stroke-linecap="round" opacity="${f1(k)}"/><path d="M${x + w / 2 - 14} ${y - 15}L${x + w / 2} ${y - 3}L${x + w / 2 + 14} ${y - 15}" fill="none" stroke="${FOREST}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(k * k0)}"/>`; }
    s += `<g opacity="${f1(clamp(k))}" transform="translate(${f1(slide)} 0)">${rect(x + 4, y + 10, w, h, 'rgba(0,0,0,.22)', 40)}${rect(x, y, w, h, '#fff', 40)}${rect(x, y, w, h, 'none', 40, `stroke="${last ? K.ok : '#E8E2D0'}" stroke-width="${last ? 7 : 4}"`)}${NI[n.ic](x + 80, y + h / 2)}${T(n.l[0], x + 160 + (w - 180) / 2, y + 66, { size: 42, fill: FOREST })}${T(n.l[1], x + 160 + (w - 180) / 2, y + 114, { size: 42, fill: last ? K.ok : FOREST })}</g>`; });
  return s;
}
