// Elemen UI bersama: label dengan panah naik/turun (digambar, bukan karakter), legenda panah arteri/vena, panah gravitasi.
import { f1, clamp, lerp, sm, eo, K, T, tw, op, pill, ka } from './common.js';
export const arrowG = (x, y, dir, col, s = 1) => `<g transform="translate(${f1(x)} ${f1(y)}) scale(1 ${dir})"><path d="M0 ${f1(-14 * s)}V${f1(12 * s)}M${f1(-12 * s)} ${f1(2 * s)}L0 ${f1(16 * s)}L${f1(12 * s)} ${f1(2 * s)}Z" stroke="${col}" stroke-width="${f1(7 * s)}" fill="${col}" stroke-linejoin="round" stroke-linecap="round"/></g>`;   // dir = 1: panah turun, -1: panah naik
/** pil label dengan panah: x, y = tengah; dir 1 turun / -1 naik / 0 tanpa panah */
export function tagA(txt, x, y, a, dir, o = {}) {
  if (a <= 0.01) return ''; const size = o.size ?? 32, ar = dir ? 40 : 0, w = tw(txt, size) + 46 + ar, h = size + 26, col = dir === 1 ? K.warn : K.sym;
  return `<g opacity="${f1(a * 100) / 100}"><rect x="${f1(x - w / 2 + 3)}" y="${f1(y - h / 2 + 6)}" width="${f1(w)}" height="${h}" rx="${h / 2}" fill="rgba(0,0,0,.25)"/><rect x="${f1(x - w / 2)}" y="${f1(y - h / 2)}" width="${f1(w)}" height="${h}" rx="${h / 2}" fill="${o.bg ?? '#fff'}"/>${T(txt, x - ar / 2, y + size * 0.36, { size, fill: o.fg ?? K.forest })}${dir ? arrowG(x + w / 2 - 34, y, dir, o.arrow ?? col, 0.9) : ''}</g>`;
}
/** chip judul dengan panah di ujung (satu baris) */
export function chipA(txt, t, t0, t1, dir, o = {}) {
  const k = ka(t, t0, t1, 0.3); if (k <= 0.01) return ''; const size = o.size ?? 54, w = Math.min(980, tw(txt, size) + 70 + (dir ? 54 : 0)), h = size + 34, y = (o.y ?? 250) + (1 - eo(clamp((t - t0) / 0.35))) * -40, x = 540 - w / 2;
  return `<g opacity="${f1(k * 100) / 100}"><rect x="${f1(x)}" y="${f1(y + 8)}" width="${f1(w)}" height="${h}" rx="${h / 2}" fill="rgba(0,0,0,.28)"/><rect x="${f1(x)}" y="${f1(y)}" width="${f1(w)}" height="${h}" rx="${h / 2}" fill="${o.bg ?? '#fff'}"/>${T(txt, 540 - (dir ? 27 : 0), y + 17 + size * 0.86, { size, fill: o.fg ?? K.forest })}${dir ? arrowG(x + w - 50, y + h / 2, dir, o.arrow ?? K.warn, 1.15) : ''}</g>`;
}
/** legenda bentuk panah: arteri (merah, segitiga penuh) vs vena (biru, chevron berongga) */
export function legendAV(a, x = 650, y = 460) {
  if (a <= 0.01) return '';
  return `<g opacity="${f1(a * 100) / 100}"><rect x="${x}" y="${y}" width="390" height="214" rx="30" fill="#fff" opacity=".95"/>`
    + `<path d="M${x + 28} ${y + 52}H${x + 108}" stroke="${K.art}" stroke-width="12" stroke-linecap="round"/><path d="M${x + 100} ${y + 34}L${x + 134} ${y + 52}L${x + 100} ${y + 70}Z" fill="${K.art}" stroke="${K.artD}" stroke-width="3" stroke-linejoin="round"/>${T('ARTERI (keluar)', x + 150, y + 62, { size: 28, fill: K.artD, anchor: 'start' })}`
    + `<path d="M${x + 28} ${y + 112}H${x + 108}" stroke="${K.veinFill}" stroke-width="12" stroke-linecap="round"/><path d="M${x + 28} ${y + 112}H${x + 108}" stroke="${K.veinD}" stroke-width="3" stroke-dasharray="1 0"/><path d="M${x + 102} ${y + 94}L${x + 130} ${y + 112}L${x + 102} ${y + 130}" fill="none" stroke="${K.veinD}" stroke-width="6" stroke-linecap="round" stroke-linejoin="round"/>${T('VENA (kembali)', x + 150, y + 122, { size: 28, fill: K.veinD, anchor: 'start' })}`
    + `${T('biru = kode vena,', x + 195, y + 172, { size: 24, fill: '#5b6b6a', w: 700 })}${T('bukan warna darah sebenarnya', x + 195, y + 198, { size: 24, fill: '#5b6b6a', w: 700 })}</g>`;
}
export function gravityArrow(a, x = 700, y0 = 520, y1 = 1130) {
  if (a <= 0.01) return '';
  return `<g opacity="${f1(a * 100) / 100}"><path d="M${x} ${y0}V${y1 - 40}" stroke="#7B8794" stroke-width="22" stroke-linecap="round"/><path d="M${x - 40} ${y1 - 50}L${x} ${y1 + 10}L${x + 40} ${y1 - 50}Z" fill="#7B8794" stroke="#5B6672" stroke-width="4" stroke-linejoin="round"/>${T('GRAVITASI', x, y0 - 22, { size: 30, fill: '#4a5560' })}</g>`;
}
