// Urutan adegan (t = detik video = detik narasi). Satu titik gigitan (x = 540, permukaan y = 600 pada penampang; lengan bawah kanan-layar Raka di dunia luar) di seluruh video.
// 0 - 6,1 hook (Raka) -> lensa -> 5,55 - 40,9 penampang (kulit normal, gigitan, respons cepat, pembuluh) -> lensa -> 40,6 - 42,5 bentol di lengan Raka -> lensa ->
// 42 - 48,9 jalur gatal (penampang + inset tubuh) -> lensa -> 48,4 - 51,8 Raka ingin menggaruk -> WAKTU BERLALU -> 51,8 - 70,9 respons lambat, perbedaan antarorang, komplikasi (penampang) -> lensa -> 70,4 - 78,0 penutup.
import { clamp, lerp, sm, eo, eio, caption, op, iris, chip, tag, callout, camG, pchip, K, ka, f1, mixc, T, tw, rect } from './common.js';
import { sceneHook, sceneWorld, camBentol, camUrge, camEnd, BITE_SCREEN } from './world.js';
import { skinWorld, SK, salPos, granPos, rotP, IGE_A, medPos, MEDS, bacPos, surfY } from './skin.js';
import { insetBody } from './inset.js';
import { phaseBadge, legend, scaleBadge, rewindBadge, timeWash, reactionCards, chain } from './ui.js';
const q = new URLSearchParams(location.search);
// ------------------------------------------------------------------ kamera penampang
const camS = (() => {
  const k = [[5.5, 540, 612, 2.6], [7.2, 540, 850, 1], [19.6, 540, 850, 1], [21.6, 540, 820, 1.4], [24.2, 520, 820, 1.4], [27.3, 380, 855, 1.75], [28.7, 330, 873, 2.3], [35.1, 330, 873, 2.3], [36.4, 440, 840, 1.15], [41.0, 440, 840, 1.15],
    [42.0, 700, 880, 1.12], [43.2, 860, 900, 1.1], [48.9, 860, 900, 1.1], [51.8, 540, 800, 1.2], [59.8, 540, 800, 1.2], [62.2, 540, 820, 1.1], [66.0, 540, 820, 1.1], [66.9, 548, 740, 1.45], [71, 548, 740, 1.45]];
  const f = pchip(k.map((a) => [a[0], a[1]])), g = pchip(k.map((a) => [a[0], a[2]])), h = pchip(k.map((a) => [a[0], Math.log(a[3])]));
  return (t) => [f(t), g(t), Math.exp(h(t))];
})();
// ------------------------------------------------------------------ penampang: gambar + label
function sceneSection(t) {
  const [cx, cy, z] = camS(t), sc = (x, y) => [540 + (x - cx) * z, 960 + (y - cy) * z], A = (a, b, f = 0.25) => ka(t, a, b, f);
  const act = clamp((t - 43.9) / 0.5) * (1 - clamp((t - 47.4) / 0.9) * 0.6) * (t < 55 ? 1 : 0), dim = 1 - 0.5 * sm((t - 51.4) / 0.8);
  const sk = skinWorld(t, z, { act, dim }), s = sk.s; let a = sk.svg;
  // sorot sawar kulit (6,8 - 11,3)
  const sw = A(8.1, 11.3, 0.3); if (sw > 0.01) a += `<path d="M-300 ${SK.ys + 9}L1400 ${SK.ys + 9}" stroke="#fff" stroke-width="${f1(15 + 4 * Math.sin(t * 8))}" stroke-linecap="round" opacity="${f1(0.85 * sw)}"/><path d="M-300 ${SK.ys + 9}L1400 ${SK.ys + 9}" stroke="${K.ok}" stroke-width="6" opacity="${f1(sw)}"/>`;
  // cincin "dikenali sebagai zat asing" di sekitar saliva (20,2 - 23,9)
  const fr = A(20.3, 24.0, 0.4); if (fr > 0.01) for (let i = 0; i < 2; i++) { const ph = ((t * 0.8 + i * 0.5) % 1), p0 = salPos(0, t); a += `<circle cx="540" cy="800" r="${f1(70 + ph * 70)}" fill="none" stroke="${K.warn}" stroke-width="${f1(8 * (1 - ph) + 2)}" opacity="${f1(fr * (1 - ph) * 0.9)}"/>`; }
  // panah perluasan (62,4 - 66,3): bengkak dan kemerahan meluas
  const sp = A(64.1, 66.4, 0.3); if (sp > 0.01) { const x0 = 540 - s.bw * 1.05, x1 = 540 + s.bw * 1.05, y = surfY(540, s) - 22; a += `<g opacity="${f1(sp)}" stroke="${K.warn}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none"><path d="M${f1(x0)} ${f1(y)}L${f1(x1)} ${f1(y)}M${f1(x0 + 26)} ${f1(y - 20)}L${f1(x0)} ${f1(y)}L${f1(x0 + 26)} ${f1(y + 20)}M${f1(x1 - 26)} ${f1(y - 20)}L${f1(x1)} ${f1(y)}L${f1(x1 - 26)} ${f1(y + 20)}"/></g>`; }
  let u = '';
  // --- penanda skala, fase, legenda
  u += scaleBadge('PERBESARAN EDUKATIF', t, 5.4, 8.5) + scaleBadge('PERBESARAN LAGI: SATU SEL MAST', t, 27.4, 29.8);
  u += phaseBadge(t, 'cepat', A(25.9, 42.0, 0.3)) + phaseBadge(t, 'lambat', A(52.4, 59.8, 0.3));
  u += legend(A(34.1, 45.2, 0.3));
  // --- 2. sawar kulit normal
  u += chip(['SAWAR KULIT NORMAL'], t, 6.85, 10.95, { size: 58 });
  { const p = sc(250, SK.ys + 8); u += callout('SAWAR KULIT', 250, 470, p[0], p[1], A(8.3, 11.3), { size: 40, col: K.ok, k: sm((t - 8.3) / 0.3) }); }
  { const p = sc(800, SK.ys - 60); u += callout('LINGKUNGAN LUAR', 780, 430, p[0], p[1], A(9.2, 11.3), { size: 38, col: K.gold, k: sm((t - 9.2) / 0.3) }); }
  { const p = sc(850, 760); u += callout('JARINGAN DI BAWAHNYA', 700, 800, p[0], p[1], A(9.95, 11.3), { size: 34, col: K.dermD, k: sm((t - 9.95) / 0.3) }); }
  // --- gigitan
  u += rewindBadge(t, 10.9, 12.5);
  u += chip(['NYAMUK BETINA', 'MENGAMBIL DARAH'], t, 11.6, 13.5, { size: 54 });
  u += chip(['ALAT MULUT', 'MENEMBUS KULIT'], t, 13.5, 15.05, { size: 54 });
  u += chip(['SALIVA MASUK'], t, 15.05, 16.8, { size: 72, bg: K.sal, fg: '#244F0B' });
  u += chip(['DUA SALURAN BERBEDA'], t, 16.85, 19.8, { size: 56 });
  { const p = sc(526, 760); u += callout('SALIVA TURUN', 250, 760, p[0], p[1], A(17.0, 19.8), { size: 38, col: K.sal, k: sm((t - 17.0) / 0.3) }); }
  { const p = sc(554, 870); u += callout('DARAH NAIK', 830, 960, p[0], p[1], A(18.3, 19.8), { size: 38, col: K.vess, k: sm((t - 18.3) / 0.3) }); }
  u += chip(['DIKENALI SEBAGAI', 'ZAT ASING'], t, 20.2, 23.95, { size: 58, bg: K.warn, fg: '#fff' });
  { const p = sc(560, 800); u += callout('KOMPONEN SALIVA', 800, 1090, p[0], p[1], A(20.0, 22.3), { size: 36, col: K.sal, k: sm((t - 20.0) / 0.3) }); }
  // --- 3. respons cepat
  u += chip(['KULIT YANG PERNAH', 'TERPAPAR'], t, 23.95, 25.9, { size: 54 });
  u += chip(['RESPONS CEPAT'], t, 25.9, 29.4, { size: 62, bg: K.hist, fg: '#fff' });
  { const p = salPos(0, t), pp = sc(p[0], p[1]); u += callout('PROTEIN SALIVA', 820, 1150, pp[0], pp[1], A(28.2, 30.2), { size: 36, col: K.sal, k: sm((t - 28.2) / 0.3) }); }
  u += chip(['SALAH SATU JALUR:', 'IgE–SEL MAST'], t, 29.4, 35.5, { size: 56 });
  { const c = SK.mast, p = sc(c.x - 10, c.y + 10); u += callout('SEL MAST', 190, 560, p[0] - 20, p[1] - 30, A(29.75, 31.3), { size: 40, col: K.mastD, k: sm((t - 29.75) / 0.3) }); }
  { const c = SK.mast, [ix, iy] = rotP(c.x, c.y, c.r + 38, IGE_A[1]), p = sc(ix, iy); u += callout('IgE', 880, 590, p[0], p[1], A(31.3, 33.2), { size: 42, col: K.ige, k: sm((t - 31.3) / 0.3) }); }
  { const g = granPos(7), p = sc(g[0], g[1]); u += callout('GRANULA', 200, 1050, p[0], p[1], A(32.75, 34.2), { size: 36, col: K.hist, k: sm((t - 32.75) / 0.3) }); }
  { const m = MEDS.find((x) => !x.diamond && x.i > 3), p0 = medPos(m, t), p = sc(p0[0], p0[1]); u += callout('HISTAMIN', 830, 1000, p[0], p[1], A(34.15, 35.4), { size: 36, col: K.hist, k: sm((t - 34.15) / 0.3) }); }
  { const m = MEDS.find((x) => x.diamond && x.i > 3), p0 = medPos(m, t), p = sc(p0[0], p0[1]); u += callout('MEDIATOR LAIN', 760, 1130, p[0], p[1], A(34.7, 35.9), { size: 34, col: K.mediD, k: sm((t - 34.7) / 0.3) }); }
  // --- 4. pembuluh
  u += chip(['PEMBULUH MELEBAR'], t, 36.3, 37.95, { size: 60 });
  { const p = sc(470, 930 - 52); u += callout('PEMBULUH KECIL', 220, 1120, p[0], p[1], A(35.95, 37.4), { size: 36, col: K.vess, k: sm((t - 35.95) / 0.3) }); }
  u += chip(['CAIRAN KELUAR', 'KE RUANG ANTARSEL'], t, 37.95, 39.85, { size: 54 });
  { const p = sc(500, 880); u += callout('CELAH DINDING', 190, 1010, p[0], p[1], A(38.0, 39.4), { size: 34, col: K.vessD, k: sm((t - 38.0) / 0.3) }); }
  { const p = sc(620, 800); u += callout('CAIRAN', 850, 1000, p[0], p[1], A(38.8, 40.4), { size: 36, col: K.fluidD, k: sm((t - 38.8) / 0.3) }); }
  u += tag('SEL DARAH TETAP DI PEMBULUH', 540, 1170, A(39.0, 40.5), { size: 32 });
  u += chip(['JARINGAN TERANGKAT'], t, 39.85, 40.7, { size: 58 });
  // --- 5. jalur gatal
  u += chip(['MEDIATOR MERANGSANG', 'UJUNG SARAF'], t, 42.1, 44.3, { size: 54 });
  { const p = sc(722, 744); u += callout('UJUNG SARAF GATAL', 330, 600, p[0], p[1], A(44.1, 46.05), { size: 38, col: K.nerve, k: sm((t - 44.1) / 0.3) }); }
  u += chip(['SINYAL GATAL'], t, 46.0, 48.5, { size: 70, bg: K.gold, fg: K.ink });
  // --- 6. respons lambat
  u += chip(['RESPONS LAMBAT'], t, 52.4, 53.5, { size: 62, bg: K.imm, fg: '#fff' });
  u += chip(['SEL IMUN', 'BERKUMPUL'], t, 53.5, 56.6, { size: 58, bg: K.imm, fg: '#fff' });
  { const p = sc(SK.mast.x, SK.mast.y + 62); u += callout('GRANULA SUDAH KOSONG', 360, 1100, p[0], p[1], A(52.7, 54.3), { size: 32, col: K.mastD, k: sm((t - 52.7) / 0.3) }); }
  { const p = sc(570, 770); u += callout('SEL IMUN', 820, 1060, p[0], p[1], A(54.3, 56.5), { size: 40, col: K.imm, k: sm((t - 54.3) / 0.3) }); }
  u += chip(['BENJOLAN + GATAL', 'BERTAHAN'], t, 56.6, 59.7, { size: 56 });
  // --- 7. patologi
  u += chip(['A · RESPONS LOKAL', 'BERLEBIHAN'], t, 62.5, 66.3, { size: 56 });
  { const p = sc(540 + s.bw * 0.9, SK.ys - 40); u += callout('BENGKAK MELUAS', 800, 520, p[0], p[1], A(64.25, 66.3), { size: 38, col: K.fluidD, k: sm((t - 64.25) / 0.3) }); }
  { const p = sc(540 - s.bw * 0.75, SK.ys + 40); u += callout('KEMERAHAN MELUAS', 270, 520, p[0], p[1], A(64.75, 66.3), { size: 36, col: K.warn, k: sm((t - 64.75) / 0.3) }); }
  u += chip(['B · GARUKAN MERUSAK', 'SAWAR KULIT'], t, 66.35, 70.8, { size: 56, bg: K.warn, fg: '#fff' });
  { const p = sc(548, SK.ys + 40); u += callout('LECET', 250, 560, p[0] - 40, p[1], A(67.15, 68.8), { size: 40, col: '#EE6F66', k: sm((t - 67.15) / 0.3) }); }
  { const b = bacPos(t, s, sk.L), p = sc(b[0], b[1]); u += callout('RISIKO INFEKSI SEKUNDER', 540, 520, p[0], p[1], A(68.85, 70.9), { size: 40, col: K.bac, bg: K.warn, fg: '#fff', k: sm((t - 68.85) / 0.35) }); }
  u += tag('TIDAK SEMUA BENTOL TERINFEKSI', 540, 1236, A(69.7, 70.9), { size: 32, bg: K.navy, fg: '#fff' });
  u += reactionCards(t) + chip(['BESARNYA REAKSI', 'BERBEDA ANTARORANG'], t, 59.8, 62.5, { size: 54 });
  return { A: camG(a, z, cx, cy), U: u };
}
const mixU = (a, b, p) => (p < 0.5 ? op(1 - p * 2, a) : '') + (p >= 0.5 ? op((p - 0.5) * 2, b) : '');
function tran(a, b, p, c, id) { return { A: iris(a.A, b.A, c[0], c[1], p, id), U: mixU(a.U, b.U, clamp(p)) }; }
const ctr = BITE_SCREEN;
export async function frame(t) {
  if (q.has('z')) { const out = { A: '', U: '' }; const sk = skinWorld(t, +q.get('z'), { act: +(q.get('act') || 0) }); out.A = camG(sk.svg, +q.get('z'), +(q.get('cx') || 540), +(q.get('cy') || 960)); return out; }
  const hk = { A: '', U: '' }, E = {}, mk = (id, f) => (E[id] ??= f());
  const hook = () => { const o = { A: '', U: '' }; sceneHook(t, o); o.U += chip(['NYAMUKNYA PERGI,', 'KOK MASIH GATAL?'], t, -0.3, 5.7, { size: 66, bg: K.warn, fg: '#fff' }); return o; };
  const sec = () => sceneSection(t), wb = () => { const o = sceneWorld(t, 'bentol', camBentol); o.U += chip(['KEMERAHAN', 'DAN BENTOL'], t, 40.95, 42.0, { size: 64, bg: K.warn, fg: '#fff' }); return o; };
  const wu = () => { const o = sceneWorld(t, 'urge', camUrge); o.U += chip(['DORONGAN', 'MENGGARUK'], t, 48.75, 51.4, { size: 70, bg: K.warn, fg: '#fff' }); return o; };
  const we = () => { const o = sceneWorld(t, 'end', camEnd); o.A += chain(t); o.U += chip(['HASIL INTERAKSI'], t, 70.95, 73.1, { size: 60 }); return o; };
  let r;
  if (t < 5.55) r = mk('h', hook);
  else if (t < 6.15) r = tran(mk('h', hook), mk('s', sec), (t - 5.55) / 0.6, [540, 960], 'i1');
  else if (t < 40.6) r = mk('s', sec);
  else if (t < 41.2) r = tran(mk('s', sec), mk('wb', wb), (t - 40.6) / 0.6, [540, 960], 'i2');
  else if (t < 41.95) r = mk('wb', wb);
  else if (t < 42.55) r = tran(mk('wb', wb), mk('s', sec), (t - 41.95) / 0.6, [540, 960], 'i3');
  else if (t < 48.4) r = mk('s', sec);
  else if (t < 49.0) r = tran(mk('s', sec), mk('wu', wu), (t - 48.4) / 0.6, ctr, 'i4');
  else if (t < 51.7) r = mk('wu', wu);
  else if (t < 70.4) r = mk('s', sec);
  else if (t < 71.0) r = tran(mk('s', sec), mk('we', we), (t - 70.4) / 0.6, ctr, 'i5');
  else r = mk('we', we);
  const out = { A: r.A, U: r.U };
  if (t >= 45.5 && t < 48.6) out.U += insetBody(t);
  if (t >= 51.2 && t < 52.5) out.U += timeWash(t);
  out.U += caption(t);
  return out;
}
