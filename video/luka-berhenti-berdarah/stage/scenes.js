// Urutan adegan (t = detik video = detik narasi). Satu luka (jari -> lorong goresan -> celah pada dinding ATAS pembuluh di x = 640), pembuluh horizontal, darah kiri -> kanan di SEMUA adegan.
// 0 - 6,2 hook (Raka) -> lensa -> 5,55 - 62,9 penampang normal (utuh, cedera, primer, sekunder, pemulihan, fibrinolisis) -> lensa -> 62,3 - 64,5 jari pulih -> lensa ->
// 64,3 - 88,3 penampang yang sama: kartu POLA UMUM, A trombosit, B faktor pembekuan, C trombosis -> lensa -> 88,0 - 91,5 Raka + rangkuman (tanpa narasi; hanya musik).
import { clamp, lerp, sm, eo, eio, caption, op, iris, chip, tag, callout, camG, pchip, K, ka, f1, T, tw, rect, pill } from './common.js';
import { sceneWorld, SCR_SCREEN } from './world.js';
import { model, stN, stA, stB, stC, V, yTop, VWF_X, ADH, plugState, MOUND } from './vessel.js';
import { coagLens, bridgeLens, bridgePt, lensFin, lensFg, lensPt, lensR } from './mol.js';
import { scaleBadge, legend, IC, timeWash, patCard, patIcon, chain } from './ui.js';
import { chip as chipX } from './common.js';
const q = new URLSearchParams(location.search);
const camS = (() => {
  const k = [[5.5, 640, 640, 3.0], [7.6, 640, 880, 1.6], [14.2, 640, 880, 1.6], [16.2, 640, 850, 1.7], [22.0, 640, 850, 1.7], [24.0, 640, 850, 1.6], [25.4, 645, 850, 3.4], [29.0, 645, 850, 3.4], [31.5, 640, 840, 2.4], [33.0, 640, 840, 2.2], [48.4, 640, 840, 2.2], [50.0, 640, 840, 2.0], [54.0, 640, 840, 2.0], [55.6, 640, 850, 1.8], [64.0, 640, 850, 1.8], [64.6, 640, 870, 1.5], [90, 640, 870, 1.5]];
  const f = pchip(k.map((a) => [a[0], a[1]])), g = pchip(k.map((a) => [a[0], a[2]])), h = pchip(k.map((a) => [a[0], Math.log(a[3])])); return (t) => [f(t), g(t), Math.exp(h(t))];
})();
const modeOf = (t) => (t < 67.4 ? 'N' : t < 74.0 ? 'A' : t < 81.5 ? 'B' : 'C');
const stOf = (t) => (t < 64.5 ? stN(t) : t < 67.4 ? (() => { const s = stN(52.6); Object.assign(s, { detach: null, lyse: null, fibL0: null, plugGone: null, arrowA: 0 }); return s; })() : t < 74.0 ? stA(t) : t < 81.5 ? stB(t) : stC(t));
function sceneSection(t) {
  const [cx, cy, z] = camS(t), sc = (x, y) => [540 + (x - cx) * z, 960 + (y - cy) * z], A = (a, b, f = 0.25) => ka(t, a, b, f), md = modeOf(t), st = stOf(t);
  const lens = coagLens(t), br = bridgeLens(t, 34.3, 36.0);
  let a = model(t, st, md);
  const yt = (x) => yTop(x, st.con);
  let u = lens.svg || '';
  // --- perbesaran, legenda
  u += scaleBadge('PERBESARAN EDUKATIF', t, 5.4, 8.5) + scaleBadge('PERBESARAN: RESEPTOR DAN PROTEIN', t, 24.5, 29.2) + scaleBadge('PERBESARAN: RESEPTOR', t, 34.4, 36.0) + scaleBadge('PERBESARAN MOLEKUL: PERMUKAAN TROMBOSIT', t, 41.5, 48.3);
  u += legend([[IC.rbc, 'ERITROSIT'], [IC.plt, 'TROMBOSIT']], A(8.6, 24.4, 0.3)) + legend([[IC.fgn, 'FIBRINOGEN (LARUT)'], [IC.fib, 'FIBRIN (BENANG)']], A(36.1, 41.3, 0.3) + A(48.6, 54.2, 0.3));
  // --- 2. pembuluh utuh
  u += chip(['PEMBULUH UTUH'], t, 7.7, 14.4, { size: 60 }) + tag('SEBELUM LUKA', 540, 400, A(7.9, 14.3), { size: 34 });
  { const p = sc(520, V.y - 72 + 6); u += callout('ENDOTEL UTUH', 230, 560, p[0], p[1], A(8.7, 12.4), { size: 42, col: K.endoD, k: sm((t - 8.7) / 0.3) }); }
  { const p = sc(250, V.y + 12); u += callout('ALIRAN KIRI → KANAN', 420, 1130, p[0] + 60, p[1], A(10.9, 14.3), { size: 34, col: K.forest, k: sm((t - 10.9) / 0.3) }); }
  u += tag('TANPA BEKUAN SEMBARANGAN', 540, 470, A(12.6, 14.3), { size: 32 });
  // --- cedera, penyempitan
  u += chip(['DINDING TERLUKA'], t, 14.5, 16.3, { size: 62 });
  { const p = sc(640, yt(640) + 6); u += callout('SUBENDOTEL TERBUKA', 810, 640, p[0] + 20, p[1], A(16.3, 18.4), { size: 38, col: K.collD, k: sm((t - 16.3) / 0.3) }); }
  { const p = sc(640, V.surf + 120); u += callout('DARAH KELUAR', 250, 640, p[0] - 14, p[1], A(15.3, 18.3), { size: 40, col: K.blood, k: sm((t - 15.3) / 0.3) }); }
  u += chip(['PEMBULUH MENYEMPIT'], t, 18.5, 21.9, { size: 58 }) + tag('KEBOCORAN BERKURANG', 540, 1130, A(20.2, 22.2), { size: 34 }) + tag('BELUM BERHENTI', 540, 1130, A(22.2, 24.4), { size: 34, bg: K.warn, fg: '#fff' });
  // --- hemostasis primer: adhesi, aktivasi, agregasi
  u += chip(['HEMOSTASIS PRIMER'], t, 22.3, 24.7, { size: 60 }) + chip(['ADHESI → AKTIVASI'], t, 24.7, 32.9, { size: 62 }) + chip(['HEMOSTASIS PRIMER'], t, 32.9, 38.95, { size: 60 });
  { const p = sc(VWF_X[2] + 14, yt(660) + 30); u += callout('vWF', 880, 800, p[0], p[1], A(25.0, 26.9), { size: 46, col: K.vwfD, k: sm((t - 25.0) / 0.3) }); }
  { const p = sc(608, yt(608) + 6); u += callout('KOLAGEN', 200, 800, p[0], p[1], A(24.8, 26.2), { size: 40, col: K.collD, k: sm((t - 24.8) / 0.3) }); }
  { const p = sc(ADH[2].x, yt(ADH[2].x) + 26); u += callout('GPIb', 850, 1010, p[0], p[1], A(26.6, 28.5), { size: 46, col: K.gpD, k: sm((t - 26.6) / 0.3) }); }
  { const p = sc(ADH[3].x + 4, yt(ADH[3].x) + 10); u += callout('TONJOLAN', 880, 640, p[0], p[1], A(29.4, 31.8), { size: 40, col: K.pltD, k: sm((t - 29.4) / 0.3) }); }
  u += tag('AGREGASI', 540, 400, A(33.0, 35.6), { size: 46, bg: K.pltA, fg: '#fff' });
  { const p = sc(640, yt(640) + 4); u += callout('SUMBATAN AWAL', 250, 640, p[0] - 20, p[1] - 10, A(34.6, 36.3), { size: 40, col: K.pltD, k: sm((t - 34.6) / 0.3) }); }
  { const p = sc(830, V.y + 12); u += callout('LUMEN LAIN MASIH MENGALIR', 540, 1120, p[0], p[1], A(33.6, 36.2), { size: 32, col: K.forest, k: sm((t - 33.6) / 0.3) }); }
  u += tag('BELUM STABIL', 540, 400, A(36.0, 38.9), { size: 46, bg: K.warn, fg: '#fff' });
  if (br) { u += br; const p = bridgePt(0, 6), p2 = bridgePt(60, 6); u += callout('FIBRINOGEN', 820, 910, p[0], p[1] + 14, A(34.8, 36.0), { size: 34, col: K.fgnD, k: sm((t - 34.8) / 0.25) }) + callout('GPIIb/IIIa', 800, 460, p2[0] + 8, p2[1] - 20, A(35.1, 36.0), { size: 34, col: K.gpD, k: sm((t - 35.1) / 0.25) }); }
  // --- hemostasis sekunder
  u += chip(['HEMOSTASIS SEKUNDER'], t, 38.96, 54.5, { size: 60 });
  if (lens.svg) {
    u += callout('AKTIVASI FAKTOR', 330, 520, ...lensPt(-200, -205), A(41.9, 43.0), { size: 34, col: K.xa, k: sm((t - 41.9) / 0.3), ex: 330 + 130 });
    u += callout('Xa / Va', 800, 1000, ...lensPt(0, 128), A(42.9, 44.2), { size: 40, col: K.xa, k: sm((t - 42.9) / 0.3) });
    u += callout('TROMBIN', 200, 760, ...lensPt(-40, 40), A(43.5, 45.0), { size: 40, col: K.thr, k: sm((t - 43.5) / 0.3) });
    u += callout('FIBRINOGEN (LARUT)', 760, 540, ...lensFg(5), A(45.3, 47.2), { size: 34, col: K.fgnD, k: sm((t - 45.3) / 0.3) });
    u += callout('FIBRIN (BENANG)', 250, 800, ...lensFin(1), A(47.3, 48.5), { size: 36, col: K.fibD, k: sm((t - 47.3) / 0.25) });
    u += tag('JALUR DISEDERHANAKAN', 540, 1170, A(41.9, 48.3), { size: 30 });
  }
  { const p = sc(640, yt(640) + 16); u += callout('JARING FIBRIN', 250, 640, p[0] - 30, p[1] - 6, A(49.6, 51.7), { size: 40, col: K.fibD, k: sm((t - 49.6) / 0.3) }); }
  { const p = sc(640 + 8, yt(640) + 24); u += callout('SEL DARAH TERTAHAN', 800, 1010, p[0], p[1], A(51.7, 54.0), { size: 36, col: K.rbcD, k: sm((t - 51.7) / 0.3) }); }
  u += tag('PRIMER + SEKUNDER SALING MENDUKUNG', 540, 400, A(49.7, 53.6), { size: 30 });
  // --- pemulihan, fibrinolisis
  u += chip(['PEMBULUH DIPERBAIKI'], t, 55.5, 59.3, { size: 58 });
  { const p = sc(640, yt(640) + 6); u += callout('ENDOTEL BARU', 250, 640, p[0] - 30, p[1], A(56.9, 59.2), { size: 40, col: K.endoD, k: sm((t - 56.9) / 0.3) }); }
  u += chip(['FIBRINOLISIS'], t, 59.4, 62.4, { size: 62 });
  { const p = sc(656, yt(656) + 14); u += callout('PLASMIN', 820, 640, p[0], p[1], A(60.3, 62.4), { size: 44, col: K.plas, k: sm((t - 60.3) / 0.3) }); }
  // --- pola umum
  if (t >= 64.4 && t < 67.4) {
    u += `<rect x="0" y="0" width="1080" height="1920" fill="#F7F2E4" opacity="${f1(0.9 * ka(t, 64.4, 67.4, 0.4))}"/>`;
    u += chip(['POLA GANGGUAN', 'PERDARAHAN'], t, 64.5, 67.4, { size: 62 }) + tag('POLA UMUM, BUKAN DIAGNOSIS PASTI', 540, 470, A(64.9, 67.4), { size: 32, bg: K.navy, fg: '#fff' });
    const cards = [['A', ['TROMBOSIT', 'BERMASALAH']], ['B', ['FAKTOR PEMBEKUAN', 'BERMASALAH']], ['C', ['TROMBOSIS', '']]];
    cards.forEach(([k, ls], i) => { u += patCard(k, ls.filter(Boolean), 22 + i * 354, 640, A(65.0 + i * 0.45, 67.4, 0.2) * 1, false); });
  }
  if (t >= 67.4 && t < 88.3) {
    const ph = t < 74.0 ? 'A' : t < 81.5 ? 'B' : 'C', t0 = ph === 'A' ? 67.4 : ph === 'B' ? 74.0 : 81.5, t1 = ph === 'A' ? 74.0 : ph === 'B' ? 81.5 : 88.3;
    const ttl = { A: ['A · TROMBOSIT', 'BERMASALAH'], B: ['B · FAKTOR PEMBEKUAN', 'BERMASALAH'], C: ['C · TROMBOSIS', ''] }[ph].filter(Boolean);
    u += chip(ttl, t, t0, t1, { size: 56, bg: ph === 'C' ? K.warn : K.navy, fg: '#fff' }) + tag('POLA UMUM, BUKAN DIAGNOSIS PASTI', 540, ttl.length === 2 ? 440 : 360, A(t0 + 0.2, t1, 0.3), { size: 30 });
    // kartu ikon pola di bawah penampang (kiri bawah)
    const pc = { A: ['KULIT / SELAPUT', 'LENDIR'], B: ['JARINGAN', 'LEBIH DALAM'], C: ['ALIRAN', 'TERHAMBAT'] }[ph], ia = A(t0 + 2.6, t1, 0.3);
    if (ia > 0.01) u += `<g opacity="${f1(ia)}">${rect(40 + 4, 1110 + 8, 520, 170, 'rgba(0,0,0,.22)', 34)}${rect(40, 1110, 520, 170, '#fff', 34)}<g transform="translate(${f1(40 + 110)} ${f1(1110 + 86)}) scale(0.6)">${patIcon[ph](0, 0)}</g>${T(pc[0], 40 + 370, 1110 + 82, { size: 32, fill: K.forest })}${T(pc[1], 40 + 370, 1110 + 124, { size: 32, fill: K.forest })}</g>`;
    if (ph === 'A') { { const p = sc(640, yt(640) + 8); u += callout('SUMBATAN AWAL GAGAL', 300, 700, p[0] - 20, p[1], A(69.0, 70.4), { size: 36, col: K.pltD, k: sm((t - 69.0) / 0.3) }); } { const p = sc(640, V.surf + 100); u += callout('DARAH TERUS KELUAR', 830, 640, p[0] + 14, p[1], A(70.5, 74.0), { size: 36, col: K.blood, k: sm((t - 70.5) / 0.3) }); } }
    if (ph === 'B') { { const p = sc(640, yt(640) + 4); u += callout('SUMBATAN ADA', 250, 700, p[0] - 20, p[1], A(74.6, 76.0), { size: 38, col: K.pltD, k: sm((t - 74.6) / 0.3) }); } { const p = sc(670, yt(670) + 12); u += callout('FIBRIN KURANG', 830, 880, p[0] + 10, p[1] + 20, A(76.0, 78.0), { size: 38, col: K.fibD, k: sm((t - 76.0) / 0.3) }); } { const p = sc(640, V.surf + 200); u += callout('PERDARAHAN MERESAP DALAM', 540, 660, p[0], p[1] + 20, A(78.2, 81.5), { size: 32, col: K.bloodD, k: sm((t - 78.2) / 0.3) }); } }
    if (ph === 'C') { { const p = sc(640, V.surf + 8); u += tag('TANPA LUKA', 280, 600, A(82.0, 84.0), { size: 40, bg: K.ok, fg: '#fff' }); } { const p = sc(640, yt(640) + 60); u += callout('BEKUAN DI DALAM PEMBULUH', 540, 560, p[0], p[1], A(83.4, 86.1), { size: 34, col: K.pltD, k: sm((t - 83.4) / 0.3) }); } u += tag('BUKAN SUMBATAN PENUTUP LUKA', 540, 1072, A(85.0, 88.3), { size: 30, bg: K.navy, fg: '#fff' }); }
    // kilatan pergantian model
    for (const tb of [74.0, 81.5]) { const f = Math.max(0, 1 - Math.abs(t - tb - 0.05) / 0.2); if (f > 0.01) u += `<rect x="0" y="0" width="1080" height="1920" fill="#fff" opacity="${f1(0.7 * f)}"/>`; }
  }
  return { A: camG(a, z, cx, cy), U: u };
}
const mixU = (a, b, p) => (p < 0.5 ? op(1 - p * 2, a) : '') + (p >= 0.5 ? op((p - 0.5) * 2, b) : '');
function tran(a, b, p, c, id) { return { A: iris(a.A, b.A, c[0], c[1], p, id), U: mixU(a.U, b.U, clamp(p)) }; }
export async function frame(t) {
  if (q.has('z')) { const m = q.get('m') || 'N', st = { N: stN, A: stA, B: stB, C: stC }[m](t); return { A: camG(model(t, st, m), +q.get('z'), +(q.get('cx') || 640), +(q.get('cy') || 880)), U: '' }; }
  const E = {}, mk = (id, f) => (E[id] ??= f());
  const hook = () => { const o = sceneWorld(t, 'hook'); o.U += chip(['KENAPA DARAHNYA', 'BISA BERHENTI?'], t, -0.3, 5.7, { size: 66, bg: K.warn, fg: '#fff' }); return o; };
  const sec = () => sceneSection(t);
  const heal = () => { const o = sceneWorld(t, 'heal'); o.U += chip(['PULIH BERTAHAP'], t, 62.8, 64.4, { size: 66 }); return o; };
  const end = () => { const o = sceneWorld(t, 'end'); o.A += chain(t, 88.65); o.U += chip(['SATU GORESAN,', 'EMPAT LANGKAH'], t, 88.55, 91.5, { size: 58 }); return o; };
  let r;
  if (t < 5.55) r = mk('h', hook);
  else if (t < 6.2) r = tran(mk('h', hook), mk('s', sec), (t - 5.55) / 0.65, [540, 960], 'i1');
  else if (t < 62.3) r = mk('s', sec);
  else if (t < 62.9) r = tran(mk('s', sec), mk('w', heal), (t - 62.3) / 0.6, [540, 960], 'i2');
  else if (t < 64.0) r = mk('w', heal);
  else if (t < 64.6) r = tran(mk('w', heal), mk('s', sec), (t - 64.0) / 0.6, [540, 960], 'i3');
  else if (t < 88.0) r = mk('s', sec);
  else if (t < 88.6) r = tran(mk('s', sec), mk('e', end), (t - 88.0) / 0.6, [540, 960], 'i4');
  else r = mk('e', end);
  const out = { A: r.A, U: r.U };
  if (t >= 54.2 && t < 55.5) out.U += timeWash(t);
  out.U += caption(t);
  return out;
}
