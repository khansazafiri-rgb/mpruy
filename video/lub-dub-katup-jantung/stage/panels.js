// Panel tekanan (3 batang, SATU skala untuk semua adegan), hubungan tekanan -> katup, dan garis waktu S1 -> SISTOL -> S2 -> DIASTOL -> S1.
import { f1, clamp, lerp, sm, eo, K, T, tw, op } from './common.js';
import { phi, pOf, aAV, aSL, pressures, CYC, TS2, recentEvent } from './cycle.js';
const L = (v) => 560 * Math.sqrt(clamp(v, 0, 140) / 140);        // skala akar kuadrat (ilustratif) agar tekanan diastol tetap terlihat
/** relasi tekanan -> katup pada fase p: teks + pasangan yang menyala */
export function relation(p, mode = 'normal') {
  if (p >= 0.43 && p < 0.775) return { txt: 'SERAMBI > BILIK  →  KATUP AV TERBUKA', hi: ['pla', 'pv'] };
  if (p >= 0.775 || p < 0.0) return { txt: 'BILIK MULAI > SERAMBI  →  KATUP AV MENUTUP', hi: ['pv', 'pla'] };
  if (p < 0.09) return { txt: 'SEMUA KATUP TERTUTUP: TEKANAN BILIK NAIK', hi: ['pv'] };
  if (p < 0.30) return { txt: 'BILIK > AORTA  →  KATUP AORTA TERBUKA', hi: ['pv', 'pao'] };
  if (p < 0.33) return { txt: 'AORTA > BILIK  →  KATUP AORTA MENUTUP', hi: ['pao', 'pv'] };
  return { txt: 'SEMUA KATUP TERTUTUP: TEKANAN BILIK TURUN', hi: ['pv'] };
}
export function pressureBars(t, a, o = {}) {
  if (a <= 0.01) return ''; const p = pOf(phi(t)), pr = pressures(p, o.mode ?? 'normal'), y0 = o.y ?? 1162, rel = relation(p), x0 = 300;
  const rows = [['SERAMBI KIRI', pr.pla, K.pla, K.plaD, 'pla'], ['BILIK KIRI', pr.pv, K.plv, K.plvD, 'pv'], ['AORTA', pr.pao, K.pao, K.paoD, 'pao']];
  let s = `<rect x="40" y="${y0 - 60}" width="1000" height="${rows.length * 40 + 74}" rx="30" fill="#fff" opacity=".94"/>`;
  s += T(rel.txt, 540, y0 - 22, { size: 30, fill: K.forest });
  rows.forEach(([lab, v, col, colD, key], i) => {
    const y = y0 + i * 40, hi = rel.hi.includes(key);
    s += T(lab, 58, y + 24, { size: 30, fill: colD, anchor: 'start' }) + `<rect x="${x0}" y="${y}" width="${L(140) + 10}" height="30" rx="15" fill="#EEF1F2"/><rect x="${x0}" y="${y}" width="${f1(Math.max(14, L(v)))}" height="30" rx="15" fill="${col}" stroke="${hi ? K.ink : 'none'}" stroke-width="${hi ? 3 : 0}"/>`;
  });
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
/** garis waktu pada satu denyut (dari S1 ke S1 berikutnya). band = [p0, p1] sorot waktu bising (hanya patologi) */
export function timeline(t, a, o = {}) {
  if (a <= 0.01) return ''; const f = phi(t), p = pOf(f), frac = p / CYC, x0 = 90, W = 900, y = o.y ?? 1162, h = 48, fs = TS2 / CYC, X = (u) => x0 + W * u;
  let s = `<rect x="${x0 - 30}" y="${y - 62}" width="${W + 60}" height="${h + 96 + (o.band ? 0 : 0)}" rx="30" fill="#fff" opacity=".94"/>`;
  s += `<rect x="${X(0)}" y="${y}" width="${f1(W * fs)}" height="${h}" rx="14" fill="${K.plv}" opacity=".9"/><rect x="${f1(X(fs))}" y="${y}" width="${f1(W * (1 - fs))}" height="${h}" rx="14" fill="${K.s2}" opacity=".85"/>`;
  s += T('SISTOL', X(fs / 2), y + 37, { size: 32, fill: '#fff' }) + T('DIASTOL', X(fs + (1 - fs) / 2), y + 37, { size: 32, fill: '#fff' });
  if (o.band) s += `<rect x="${f1(X(o.band[0] / CYC))}" y="${y + h + 6}" width="${f1(W * (o.band[1] - o.band[0]) / CYC)}" height="26" rx="13" fill="${K.turb}"/>${T(o.bandTxt ?? '', X(o.band[0] / CYC) + 10, y + h + 62, { size: 26, fill: '#8a4b00', anchor: 'start' })}`;
  const node = (u, lab, kind) => { const ev = recentEvent(t, 0.4, [kind]), pulse = ev ? clamp(1 - ev.age / 0.4) * ev.level : 0, col = kind === 'S1' ? K.s1 : K.s2; return `<circle cx="${f1(X(u))}" cy="${y - 26}" r="${f1(22 + 12 * pulse)}" fill="${col}" stroke="#fff" stroke-width="5"/>${T(lab, X(u), y - 16, { size: 28, fill: '#fff' })}`; };
  s += node(0, 'S1', 'S1') + node(fs, 'S2', 'S2') + node(1, 'S1', 'S1');
  if (!o.noMark) { const ev1 = recentEvent(t, 0.5, ['S1']), ev2 = recentEvent(t, 0.5, ['S2']); if (ev1 && ev1.age < 0.5) s += tagPill('KATUP AV MENUTUP', X(0) + 150, y + h + 38, clamp(1 - ev1.age / 0.5) * 1, K.s1); if (ev2 && ev2.age < 0.5) s += tagPill('KATUP AORTA + PULMONAL MENUTUP', X(fs) + 260, y + h + 38, clamp(1 - ev2.age / 0.5), K.s2); }
  s += `<path d="M${f1(X(clamp(frac)))} ${y - 4}v${h + 8}" stroke="${K.ink}" stroke-width="7" stroke-linecap="round"/><circle cx="${f1(X(clamp(frac)))}" cy="${y + h / 2}" r="13" fill="#fff" stroke="${K.ink}" stroke-width="5"/>`;
  return `<g opacity="${f1(a * 100) / 100}">${s}</g>`;
}
function tagPill(txt, x, y, a, col) { const size = 28, w = tw(txt, size) + 40; return `<g opacity="${f1(a * 100) / 100}"><rect x="${f1(x - w / 2)}" y="${f1(y - 25)}" width="${f1(w)}" height="50" rx="25" fill="${col}"/>${T(txt, x, y + 10, { size, fill: '#fff' })}</g>`; }
