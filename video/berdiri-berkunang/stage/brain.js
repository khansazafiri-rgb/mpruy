// D. OTAK DAN GEJALA (25,8 - 35,1): aliran ke otak turun RELATIF (bukan berhenti); vignette ringan pada "pandangan Raka" (inset).
import { f1, clamp, lerp, sm, eo, K, T, tw, op, tag, rndf } from './common.js';
import { F, VIGN, artPos, beatPhase } from './model.js';
import { mkPl, plAt } from './vasc.js';
export const HD = [440, 790];
export function brainSvg(t, a = 1) {
  const fv = F(t);
  let s = `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F7F2E4"/>`;
  const bob = 7 * Math.sin(t * 2.2) * clamp((t - 29.5) / 1.5), pu = 1 + 0.025 * Math.max(0, Math.sin(beatPhase(t) * Math.PI * 2)) ** 2;
  s += `<g transform="translate(0 ${f1(bob)})">`;
  // kepala tampak samping (menghadap kanan, seperti Raka): kulit, rambut gelap, mata
  s += `<g transform="translate(${HD[0]} ${HD[1]})"><path d="M-110 400C-120 300 -150 250 -200 190C-250 110 -230 -60 -130 -150C-40 -230 100 -220 180 -140C230 -90 260 -30 262 30L300 90L262 118C264 170 240 230 190 258C160 276 150 300 150 400Z" fill="${K.skin}" stroke="${K.skinD}" stroke-width="6" stroke-linejoin="round"/><path d="M-210 150C-250 40 -230 -100 -120 -180C-30 -240 100 -220 182 -140C210 -112 232 -80 246 -44C170 -74 60 -80 -10 -50C-80 -20 -150 40 -210 150Z" fill="#212739"/><circle cx="190" cy="50" r="12" fill="#212739"/></g>`;
  // otak (merah muda) dengan perfusi: warna dan kilau mengikuti aliran (relatif)
  const bc = `<path transform="translate(${HD[0] - 30} ${HD[1] - 40}) scale(${f1(pu * 1000) / 1000})" d="M-150 30C-190 -60 -120 -140 -30 -120C20 -170 130 -150 150 -80C210 -60 220 30 160 70C150 130 80 150 40 110C0 160 -100 150 -120 90C-150 90 -160 60 -150 30Z"`;
  s += `${bc} fill="${K.brain}" stroke="${K.brainD}" stroke-width="7" stroke-linejoin="round" opacity="${f1(0.55 + 0.45 * fv)}"/>`;
  s += `<path transform="translate(${HD[0] - 30} ${HD[1] - 40})" d="M-100 -40C-60 -70 -30 -40 0 -70M-90 40C-50 10 -20 50 30 10M30 -90C60 -60 90 -90 120 -60M60 60C90 30 110 60 140 30" fill="none" stroke="${K.brainD}" stroke-width="6" stroke-linecap="round" opacity=".7"/>`;
  // arteri karotis dari leher ke dasar otak; lebar dan kecepatan mengikuti aliran relatif
  const art = mkPl([[470, 1290], [455, 1150], [440, 1030], [425, 930]]);
  const w = 10 + 30 * fv;
  s += `<path d="M${art.pts.map((p) => p.join(' ')).join('L')}" stroke="${K.artD}" stroke-width="${f1(w + 6)}" fill="none" stroke-linecap="round"/><path d="M${art.pts.map((p) => p.join(' ')).join('L')}" stroke="${K.art}" stroke-width="${f1(w)}" fill="none" stroke-linecap="round"/>`;
  { const sp = 22 + 20 * (1 - fv) * 2, off = (artPos(t) * (0.5 + 0.5 * fv)) % sp; for (let d = off; d < art.len; d += sp) { const q = plAt(art, d); s += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="${f1(4 + 2.5 * fv)}" fill="${K.artHi}" stroke="${K.artD}" stroke-width="1.8"/>`; } }
  s += `<path d="M425 930C400 880 380 850 350 820M425 930C440 880 470 850 500 820M425 930C425 870 420 840 410 800" stroke="${K.art}" stroke-width="${f1(4 + 5 * fv)}" fill="none" stroke-linecap="round" opacity=".9"/></g>`;
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
/** inset "PANDANGAN RAKA": adegan sederhana dengan vignette ringan dan bintik; tidak berputar */
export function viewInset(t, a, x = 60, y = 1010) {
  if (a <= 0.01) return ''; const r = 124, cx = x + r, cy = y + r, v = VIGN(t), g = clamp(v * 1.15);
  let s = `<defs><clipPath id="vw"><circle cx="${cx}" cy="${cy}" r="${r}"/></clipPath><radialGradient id="vwg" cx="50%" cy="50%" r="55%"><stop offset="40%" stop-color="#101A3A" stop-opacity="0"/><stop offset="100%" stop-color="#101A3A" stop-opacity="${f1(0.85 * g * 100) / 100}"/></radialGradient></defs>`;
  s += `<circle cx="${cx}" cy="${cy}" r="${r + 8}" fill="#fff"/><g clip-path="url(#vw)"><rect x="${x}" y="${y}" width="${2 * r}" height="${2 * r}" fill="#F2EFE6"/><rect x="${x}" y="${cy + 52}" width="${2 * r}" height="${r}" fill="#DDCDB1"/><rect x="${cx + 18}" y="${cy - 80}" width="74" height="96" rx="10" fill="#D5E6EE"/><rect x="${cx - 100}" y="${cy - 14}" width="60" height="70" rx="8" fill="#B98A5A"/>`;
  s += `<rect x="${x}" y="${y}" width="${2 * r}" height="${2 * r}" fill="url(#vwg)"/>`;
  for (let i = 0; i < 12; i++) { const ang = rndf(i * 3 + 1) * 6.283, rr = 84 + rndf(i * 7 + 2) * 34, px = cx + Math.cos(ang) * rr + 6 * Math.sin(t * 1.2 + i), py = cy + Math.sin(ang) * rr; s += `<circle cx="${f1(px)}" cy="${f1(py)}" r="${f1(3 + 4 * rndf(i + 4))}" fill="#fff" opacity="${f1(clamp(g * 1.2) * 0.8 * (0.4 + 0.6 * Math.sin(t * 2.6 + i) ** 2) * 100) / 100}"/>`; }
  s += `</g>`;
  return `<g opacity="${f1(a * 100) / 100}">${s}${T('PANDANGAN RAKA', cx, y + 2 * r + 44, { size: 28, fill: K.forest })}</g>`;
}
