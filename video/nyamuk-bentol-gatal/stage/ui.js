// Elemen layar (UI) khusus video ini: penanda fase, legenda, perbesaran, putar balik, "WAKTU BERLALU", kartu perbedaan antarorang, rangkaian penutup.
import { f1, clamp, lerp, sm, eo, eob, K, ka, op, tag, T, tw, R, C, P, FONT, pill, FOREST, INK, GOLD, rect } from './common.js';
import { protein } from './skin.js';

/** penanda fase: CEPAT | LAMBAT (aktif = berwarna) */
export function phaseBadge(t, which, a) {
  if (a <= 0.01) return ''; const w1 = 190, w2 = 220, x0 = 540 - (w1 + w2) / 2, y = 436, h = 62;
  const f = which === 'cepat';
  return `<g opacity="${f1(a)}">${rect(x0 + 3, y + 6, w1 + w2, h, 'rgba(0,0,0,.25)', 31)}${rect(x0, y, w1 + w2, h, '#fff', 31)}`
    + rect(f ? x0 + 4 : x0 + w1 + 4, y + 4, f ? w1 - 4 : w2 - 8, h - 8, f ? K.hist : K.imm, 27)
    + T('CEPAT', x0 + w1 / 2, y + 42, { size: 34, fill: f ? '#fff' : '#7A8A99' }) + T('LAMBAT', x0 + w1 + w2 / 2, y + 42, { size: 34, fill: f ? '#7A8A99' : '#fff' }) + `</g>`;
}
/** legenda mediator: bulatan ungu = histamin, belah ketupat lilac = mediator lain */
export function legend(a) {
  if (a <= 0.01) return ''; const y = 1232;
  const dot = (x) => `<circle cx="${x}" cy="${y}" r="13" fill="${K.hist}" stroke="${K.histD}" stroke-width="3.4"/>`, dia = (x) => `<path d="M${x} ${y - 15}L${x + 13} ${y}L${x} ${y + 15}L${x - 13} ${y}Z" fill="${K.medi}" stroke="${K.mediD}" stroke-width="3.4"/>`;
  const a1 = 'HISTAMIN', a2 = 'MEDIATOR LAIN', s = 32, w1 = tw(a1, s) + 100, w2 = tw(a2, s) + 100, gap = 16, x0 = 540 - (w1 + w2 + gap) / 2;
  return `<g opacity="${f1(a)}">${rect(x0 + 3, y - 31, w1, 68, 'rgba(0,0,0,.28)', 34)}${rect(x0, y - 36, w1, 68, '#fff', 34)}${dot(x0 + 38)}${T(a1, x0 + 62 + (w1 - 62) / 2 - 10, y + 11, { size: s, fill: FOREST })}`
    + `${rect(x0 + w1 + gap + 3, y - 31, w2, 68, 'rgba(0,0,0,.28)', 34)}${rect(x0 + w1 + gap, y - 36, w2, 68, '#fff', 34)}${dia(x0 + w1 + gap + 38)}${T(a2, x0 + w1 + gap + 62 + (w2 - 62) / 2 - 10, y + 11, { size: s, fill: FOREST })}</g>`;
}
/** penanda perpindahan skala (kaca pembesar + teks) */
export function scaleBadge(txt, t, t0, t1, y = 1232) {
  const a = ka(t, t0, t1, 0.3); if (a <= 0.01) return ''; const s = 32, w = tw(txt, s) + 120, x0 = 540 - w / 2;
  return `<g opacity="${f1(a)}">${rect(x0 + 3, y - 31, w, 68, 'rgba(0,0,0,.28)', 34)}${rect(x0, y - 36, w, 68, '#fff', 34)}<circle cx="${x0 + 40}" cy="${y - 4}" r="14" fill="none" stroke="${FOREST}" stroke-width="5"/><path d="M${x0 + 50} ${y + 6}l12 12" stroke="${FOREST}" stroke-width="6" stroke-linecap="round"/>${T(txt, x0 + 72 + (w - 72) / 2 - 8, y + 10, { size: s, fill: FOREST })}</g>`;
}
/** "putar balik": dua segitiga ke kiri + teks */
export function rewindBadge(t, t0, t1) {
  const a = ka(t, t0, t1, 0.25); if (a <= 0.01) return ''; const txt = 'SAAT DIGIGIT', s = 54, w = tw(txt, s) + 190, x = 540, y = 250 + (1 - eo(clamp((t - t0) / 0.3))) * -40, x0 = x - w / 2;
  const tri = (cx) => `<path d="M${cx + 16} ${y + 24}L${cx - 12} ${y + 50}L${cx + 16} ${y + 76}Z" fill="#fff"/>`;
  return `<g opacity="${f1(a)}">${rect(x0 + 3, y + 8, w, 100, 'rgba(0,0,0,.28)', 50)}${rect(x0, y, w, 100, K.navy, 50)}${tri(x0 + 52)}${tri(x0 + 92)}${T(txt, x0 + 110 + (w - 110) / 2, y + 68, { size: s, fill: '#fff' })}</g>`;
}
/** "WAKTU BERLALU": tabir krem + jam pasir (tanpa jam/jadwal pasti) */
export function timeWash(t) {
  const a = ka(t, 51.25, 52.4, 0.35) * 1; if (a <= 0.01) return '';
  const cx = 540, cy = 860, k = (t - 51.25) / 1.15, fall = (t * 1.2) % 1, top = 1 - clamp(k), bot = clamp(k);
  const glass = `<g transform="translate(${cx} ${cy})"><path d="M-110 -170L110 -170L110 -150C110 -80 40 -30 14 0C40 30 110 80 110 150L110 170L-110 170L-110 150C-110 80 -40 30 -14 0C-40 -30 -110 -80 -110 -150Z" fill="#fff" stroke="${FOREST}" stroke-width="14" stroke-linejoin="round"/>`
    + `<path d="M-84 -148L84 -148C80 -92 30 -48 8 -20L-8 -20C-30 -48 -80 -92 -84 -148Z" fill="${K.gold}" opacity="${f1(0.4 + 0.6 * top)}" transform="translate(0 ${f1(lerp(0, 60, bot))})"/>`
    + `<path d="M-72 150C-60 110 -30 92 0 80C30 92 60 110 72 150Z" fill="${K.gold}" transform="translate(0 ${f1(lerp(70, 0, bot))})"/><path d="M0 -20L0 120" stroke="${K.gold}" stroke-width="6" stroke-dasharray="10 12" stroke-dashoffset="${f1(-fall * 22)}"/>`
    + `<rect x="-132" y="-196" width="264" height="26" rx="13" fill="${FOREST}"/><rect x="-132" y="170" width="264" height="26" rx="13" fill="${FOREST}"/></g>`;
  return `<g opacity="${f1(a)}"><rect x="0" y="0" width="1080" height="1920" fill="#F7F2E4" opacity=".93"/>${glass}${pill(['WAKTU BERLALU'], 540, 1150, { size: 70, bg: K.navy, fg: '#fff' })}</g>`;
}
/** tiga profil kulit dengan ukuran bentol berbeda (kulit terang, sedang, gelap); tanpa angka */
export function reactionCards(t) {
  const a = ka(t, 59.7, 62.5, 0.4); if (a <= 0.01) return '';
  let s = `<rect x="0" y="0" width="1080" height="1920" fill="#F7F2E4" opacity="${f1(0.9 * a)}"/>`;
  const defs = [{ x: 40, sk: K.skin, skD: K.skinD, hh: 22, name: 'KECIL', t0: 59.95 }, { x: 380, sk: K.skinMd, skD: K.skinMdD, hh: 56, name: 'SEDANG', t0: 60.55 }, { x: 720, sk: K.skinDk, skD: K.skinDkD, hh: 96, name: 'BESAR', t0: 61.15 }];
  for (const d of defs) {
    const k = eob(clamp((t - d.t0) / 0.5)) * a, grow = sm((t - d.t0 - 0.2) / 0.8), w = 320, h = 520, x = d.x, y = 600 + (1 - k) * 60, bh = d.hh * grow, cx = x + w / 2, sy = y + 250;
    s += `<g opacity="${f1(clamp(k))}"><rect x="${x + 5}" y="${y + 12}" width="${w}" height="${h}" rx="38" fill="rgba(0,0,0,.22)"/><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="38" fill="#fff"/>`
      + `<clipPath id="rc${x}"><rect x="${x + 20}" y="${y + 24}" width="${w - 40}" height="${h - 120}" rx="24"/></clipPath><g clip-path="url(#rc${x})"><rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${K.air}"/>`
      + `<path d="M${x} ${sy + 2}L${cx - 120} ${sy + 2}C${cx - 70} ${sy + 2} ${cx - 56} ${f1(sy - bh)} ${cx} ${f1(sy - bh)}S${cx + 70} ${sy + 2} ${cx + 120} ${sy + 2}L${x + w} ${sy + 2}L${x + w} ${y + h}L${x} ${y + h}Z" fill="${d.sk}"/>`
      + `<path d="M${x} ${sy + 2}L${cx - 120} ${sy + 2}C${cx - 70} ${sy + 2} ${cx - 56} ${f1(sy - bh)} ${cx} ${f1(sy - bh)}S${cx + 70} ${sy + 2} ${cx + 120} ${sy + 2}L${x + w} ${sy + 2}" fill="none" stroke="${d.skD}" stroke-width="12" stroke-linecap="round"/>`
      + `<ellipse cx="${cx}" cy="${f1(sy + 18)}" rx="${f1(40 + 0.9 * d.hh * grow)}" ry="22" fill="${K.warn}" opacity=".32"/></g>`
      + T(d.name, cx, y + h - 38, { size: 44, fill: FOREST }) + `</g>`;
  }
  return s;
}
// ---------------- rangkaian penutup: saliva -> imun -> pembuluh + saraf -> bentol + gatal
const ICON = {
  sal: (x, y) => `<circle cx="${x}" cy="${y}" r="42" fill="${K.sal}" stroke="${K.salD}" stroke-width="6"/>${protein(x, y + 2, 17)}`,
  imun: (x, y) => `<circle cx="${x}" cy="${y}" r="46" fill="${K.mast}" stroke="${K.mastD}" stroke-width="6"/>` + [[-16, -12], [14, -16], [-4, 12], [20, 10], [-22, 14]].map(([a, b]) => `<circle cx="${x + a}" cy="${y + b}" r="7.5" fill="${K.hist}" stroke="${K.histD}" stroke-width="2.6"/>`).join(''),
  vsn: (x, y) => `<path d="M${x - 50} ${y + 14}L${x - 14} ${y + 14}C${x + 6} ${y + 14} ${x + 8} ${y - 6} ${x + 8} ${y - 6}" fill="none" stroke="${K.vessD}" stroke-width="30" stroke-linecap="round"/><path d="M${x - 50} ${y + 14}L${x - 14} ${y + 14}C${x + 6} ${y + 14} ${x + 8} ${y - 6} ${x + 8} ${y - 6}" fill="none" stroke="${K.lumenHot}" stroke-width="18" stroke-linecap="round"/><path d="M${x + 30} ${y + 40}C${x + 24} ${y + 4} ${x + 44} ${y - 20} ${x + 40} ${y - 46}" fill="none" stroke="${K.nerveD}" stroke-width="16" stroke-linecap="round"/><path d="M${x + 30} ${y + 40}C${x + 24} ${y + 4} ${x + 44} ${y - 20} ${x + 40} ${y - 46}" fill="none" stroke="${K.nerve}" stroke-width="9" stroke-linecap="round"/>`,
  bentol: (x, y) => `<path d="M${x - 56} ${y + 22}C${x - 30} ${y + 22} ${x - 26} ${y - 34} ${x} ${y - 34}S${x + 30} ${y + 22} ${x + 56} ${y + 22}Z" fill="${K.skin}" stroke="${K.skinD}" stroke-width="5"/><ellipse cx="${x}" cy="${y + 10}" rx="34" ry="12" fill="${K.warn}" opacity=".35"/><path d="M${x + 44} ${y - 40}l12 -12l-12 -12l12 -12" fill="none" stroke="${K.hist}" stroke-width="7" stroke-linecap="round" stroke-linejoin="round"/>`,
};
export function chain(t) {
  const nodes = [{ ic: 'sal', l: ['AIR LIUR', 'NYAMUK'], t0: 73.1 }, { ic: 'imun', l: ['RESPONS', 'IMUN'], t0: 74.2 }, { ic: 'vsn', l: ['PEMBULUH', '+ SARAF'], t0: 75.4 }, { ic: 'bentol', l: ['BENTOL', '+ GATAL'], t0: 76.55 }];
  let s = ''; const x = 602, w = 440, h = 150, gap = 36, y0 = 440;
  nodes.forEach((n, i) => {
    const k = eob(clamp((t - n.t0) / 0.45)); if (k <= 0.01) return; const y = y0 + i * (h + gap), slide = (1 - k) * 90, last = i === 3, hl = sm((t - n.t0) / 0.3) * (1 - sm((t - n.t0 - 1.0) / 0.4) * (last ? 0 : 1));
    if (i > 0) { const k0 = clamp((t - nodes[i].t0 + 0.25) / 0.25); s += `<path d="M${x + w / 2} ${y - gap + 3}L${x + w / 2} ${f1(y - gap + 3 + (gap - 9) * k0)}" stroke="${FOREST}" stroke-width="8" stroke-linecap="round" opacity="${f1(k)}"/><path d="M${x + w / 2 - 14} ${y - 15}L${x + w / 2} ${y - 3}L${x + w / 2 + 14} ${y - 15}" fill="none" stroke="${FOREST}" stroke-width="8" stroke-linecap="round" stroke-linejoin="round" opacity="${f1(k * k0)}"/>`; }
    s += `<g opacity="${f1(clamp(k))}" transform="translate(${f1(slide)} 0)">${rect(x + 4, y + 10, w, h, 'rgba(0,0,0,.22)', 40)}${rect(x, y, w, h, '#fff', 40)}${last ? rect(x, y, w, h, 'none', 40, `stroke="${K.warn}" stroke-width="7"`) : rect(x, y, w, h, 'none', 40, `stroke="${hl > 0.5 ? K.gold : '#E8E2D0'}" stroke-width="${hl > 0.5 ? 7 : 4}"`)}${ICON[n.ic](x + 84, y + h / 2)}${T(n.l[0], x + 160 + (w - 180) / 2, y + 66, { size: 46, fill: FOREST })}${T(n.l[1], x + 160 + (w - 180) / 2, y + 114, { size: 46, fill: last ? K.warn : FOREST })}</g>`;
  });
  return s;
}
