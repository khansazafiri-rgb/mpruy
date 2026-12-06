// Urutan adegan (t = detik video = detik narasi). Peta ruang: warung -> sisi lidah yang menyentuh sambal -> penampang mukosa -> membran ujung saraf (LUAR sel di ATAS, DALAM sel di BAWAH).
import { f1, clamp, lerp, sm, eo, K, T, tw, op, chip, tag, callout, caption, iris, camG, ka, raka, lerpState, rIdle, rk, armTo, rndf, pathPt } from './common.js';
import { membraneSvg, capsaicin, ionSvg, ionCount, heatSvg } from './membrane.js';
const mixU = (a, b, p) => (p < 0.5 ? op(1 - p * 2, a) : '') + (p >= 0.5 ? op((p - 0.5) * 2, b) : '');
const frameTag = (txt, a = 1) => tag(txt, 540, 400, a, { size: 28, bg: '#FFF1C2' });
const bgW = `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F7F2E4"/>`;
// ------------------------------------------------------------------ warung + Raka + sendok
const RK = { cx: 540, ty: 395, k: 1.15 };
function warung(t, out, o = {}) {
  const sp = o.eat ?? 0;                                    // 0..1 sendok di mulut
  const hx = lerp(252, 224, sp), hy = lerp(520, 336, sp);
  const ex = o.expr ?? 'netral';
  let st = raka(ex, 'netral', { yaw: 0, gazeY: 0.3, armR: armTo('R', hx, hy, { front: 1, ex: 322, ey: 560 }), sweat: o.sweat ?? 0, wide: o.wide ?? 0 });
  st = rIdle(st, t);
  const r = rk(st, RK.cx, RK.ty, RK.k, 'rW');
  const spoon = `<g transform="translate(${f1(RK.cx - 200 * RK.k)} ${f1(RK.ty)}) scale(${RK.k})"><path d="M${hx + 12} ${hy + 16}L${hx - 16} ${hy - 12}" stroke="#C9D3DB" stroke-width="9" stroke-linecap="round"/><ellipse cx="${hx - 24}" cy="${hy - 20}" rx="19" ry="12" transform="rotate(-40 ${hx - 24} ${hy - 20})" fill="#C9D3DB" stroke="#8E9CA8" stroke-width="4"/>${sp < 0.9 ? `<ellipse cx="${hx - 24}" cy="${hy - 22}" rx="13" ry="7" transform="rotate(-40 ${hx - 24} ${hy - 22})" fill="#D9382F"/>` : ''}</g>`;
  const wall = `<rect x="-200" y="0" width="1500" height="1300" fill="#E9D9BC"/><rect x="-200" y="880" width="1500" height="30" fill="#C9B796"/><rect x="80" y="520" width="300" height="16" rx="6" fill="${K.woodD}"/><rect x="110" y="440" width="46" height="80" rx="8" fill="#D9382F"/><rect x="190" y="460" width="60" height="60" rx="8" fill="#4E8F3A"/><circle cx="880" cy="440" r="70" fill="#F4C95D"/><path d="M880 330V300" stroke="#8E6A43" stroke-width="8"/>`;
  const table = `<rect x="-200" y="1150" width="1500" height="800" fill="${K.wood}"/><rect x="-200" y="1150" width="1500" height="22" fill="#CDA070"/>${bowl(300, 1148, 0.8)}<rect x="800" y="1090" width="90" height="62" rx="10" fill="#CDE6F2" stroke="#9BB9C9" stroke-width="4"/>`;
  out.A += wall + r.svg + spoon + table;
}
function bowl(cx, cy, s) { return `<g transform="translate(${cx} ${cy}) scale(${s})"><ellipse cx="0" cy="14" rx="150" ry="26" fill="#10212B" opacity=".15"/><path d="M-140 -10C-130 70 -70 96 0 96C70 96 130 70 140 -10Z" fill="#F4EBD8" stroke="#C9B796" stroke-width="5"/><ellipse cx="0" cy="-10" rx="140" ry="34" fill="#F4EBD8" stroke="#C9B796" stroke-width="5"/><ellipse cx="0" cy="-8" rx="118" ry="26" fill="#C9302C"/><ellipse cx="-34" cy="-14" rx="40" ry="8" fill="#E8574F" opacity=".7"/><circle cx="44" cy="-6" r="7" fill="#F2A33A"/><circle cx="-60" cy="0" r="6" fill="#4E8F3A"/><circle cx="20" cy="-18" r="5" fill="#7A1E1A"/></g>`; }
// ------------------------------------------------------------------ cabai
function chiliScene(t, out) {
  const a = clamp((t - 6.2) / 0.4);
  let s = bgW + `<g transform="translate(540 ${f1(820 + 10 * Math.sin(t * 2.2))}) rotate(${f1(-18 + 3 * Math.sin(t * 1.7))})"><path d="M-260 -40C-240 -150 -60 -170 90 -110C190 -70 250 40 330 120C200 150 40 120 -90 70C-190 40 -250 10 -260 -40Z" fill="${K.chili}" stroke="#8E1F1A" stroke-width="8" stroke-linejoin="round"/><path d="M-260 -40C-290 -60 -320 -100 -300 -140" fill="none" stroke="${K.chiliG}" stroke-width="22" stroke-linecap="round"/><path d="M-120 -80C-20 -110 90 -70 160 -10" fill="none" stroke="#F3837D" stroke-width="12" stroke-linecap="round" opacity=".7"/>`;
  const sd = clamp((t - 7.7) / 0.6);
  for (let i = 0; i < 6; i++) s += `<ellipse cx="${-80 + i * 38}" cy="${-10 + 14 * Math.sin(i)}" rx="12" ry="8" fill="#FFE9A8" opacity="${f1(sd)}"/>`;
  s += `</g>`;
  for (let i = 0; i < 5; i++) { const u = clamp((t - 8.0 - i * 0.18) / 1.2); if (u > 0) s += capsaicin(lerp(480, 250 + i * 130, eo(u)), lerp(820, 560 - 20 * i, eo(u)), 20 + i * 50, 0.8, clamp(u * 3));  }
  out.A += `<g opacity="${f1(a)}">${s}</g>`;
  out.U += callout('KAPSAISIN', 800, 520, 560, 640, ka(t, 8.3, 9.5, 0.25), { size: 38, col: K.capD });
  out.U += tag('ZAT DI CABAI', 540, 470, ka(t, 6.3, 8.3, 0.25), { size: 32 });
}
// ------------------------------------------------------------------ sisi lidah (titik kontak)
function tongueScene(t, out) {
  let s = bgW;
  s += `<path d="M120 1000C140 800 300 700 560 700C800 700 950 800 960 980C940 1120 760 1160 540 1160C320 1160 150 1120 120 1000Z" fill="#F08B8B" stroke="#B85454" stroke-width="8"/><path d="M200 1000C260 1040 460 1060 560 1060" fill="none" stroke="#D96E6E" stroke-width="8" stroke-linecap="round"/>`;
  s += `<path d="M360 720C340 620 470 560 560 600C640 560 760 600 740 720Z" fill="#C9302C" stroke="#8E1F1A" stroke-width="6"/><ellipse cx="520" cy="610" rx="60" ry="14" fill="#E8574F" opacity=".7"/>`;
  const pul = 0.5 + 0.5 * Math.sin(t * 6);
  s += `<circle cx="560" cy="714" r="${f1(54 + 6 * pul)}" fill="none" stroke="#fff" stroke-width="12"/><circle cx="560" cy="714" r="${f1(54 + 6 * pul)}" fill="none" stroke="${K.gold}" stroke-width="7" stroke-dasharray="14 10"/>`;
  for (let i = 0; i < 4; i++) s += capsaicin(470 + i * 70 + 8 * Math.sin(t * 2 + i), 690 + 8 * Math.cos(t * 2 + i), 90 + i * 30, 0.5, 0.9);
  out.A += `<g opacity="${f1(clamp((t - 9.5) / 0.4))}">${s}</g>`;
  out.U += frameTag('SKEMA · SISI LIDAH', ka(t, 9.7, 12, 0.3));
  out.U += callout('TITIK KONTAK', 800, 560, 590, 700, ka(t, 10.4, 12, 0.25), { size: 36, col: K.gold });
  out.U += tag('SAMBAL', 280, 650, ka(t, 9.6, 12, 0.25), { size: 32 });
}
// ------------------------------------------------------------------ penampang mukosa
function mucosaScene(t, out) {
  let s = bgW + `<rect x="0" y="470" width="1080" height="130" fill="#C9302C"/><ellipse cx="400" cy="520" rx="110" ry="14" fill="#E8574F" opacity=".7"/>`;
  s += `<rect x="0" y="600" width="1080" height="360" fill="${K.epi}"/>`;
  for (let r = 0; r < 4; r++) for (let c = 0; c < 9; c++) s += `<rect x="${c * 126 + (r % 2) * 60 - 20}" y="${606 + r * 88}" width="118" height="80" rx="26" fill="none" stroke="${K.mucosD}" stroke-width="3" opacity=".55"/>`;
  s += `<rect x="0" y="960" width="1080" height="330" fill="${K.mucos}"/>`;
  // kuncup pengecap (kiri) dan ujung saraf (kanan): terpisah
  s += `<ellipse cx="220" cy="780" rx="74" ry="130" fill="#F6E7C9" stroke="#B89A5A" stroke-width="6"/><path d="M180 700C200 760 200 820 190 860M260 700C240 760 240 820 250 860" stroke="#B89A5A" stroke-width="5" fill="none"/><path d="M220 910V1000" stroke="${K.nerveD}" stroke-width="10"/>`;
  s += `<path d="M640 1290V1000C640 920 620 880 640 840" fill="none" stroke="${K.nerveD}" stroke-width="40" stroke-linecap="round"/><path d="M640 1290V1000C640 920 620 880 640 840" fill="none" stroke="${K.nerve}" stroke-width="30" stroke-linecap="round"/><circle cx="640" cy="826" r="30" fill="${K.nerve}" stroke="${K.nerveD}" stroke-width="8"/>`;
  for (const [dx, dy] of [[-26, -8], [26, -6], [0, -34], [-18, 22]]) s += `<circle cx="${640 + dx}" cy="${826 + dy}" r="7" fill="${K.chan}" stroke="${K.chanD}" stroke-width="3"/>`;
  const dr = clamp((t - 12.0) / 1.8);
  for (let i = 0; i < 6; i++) { const u = clamp(dr * 1.4 - i * 0.1); s += capsaicin(lerp(300 + i * 90, 640 + (i - 3) * 14, eo(u)), lerp(520, 790, eo(u)), 90, 0.5, clamp(u * 4) * (u < 1 ? 1 : 0.9)); }
  out.A += `<g opacity="${f1(clamp((t - 12.0) / 0.4))}">${s}</g>`;
  out.U += frameTag('SKEMA · PENAMPANG MUKOSA', ka(t, 12.2, 14.4, 0.3));
  out.U += tag('PERMUKAAN MUKOSA', 300, 440, ka(t, 12.2, 14.4, 0.3), { size: 30 });
  out.U += callout('UJUNG SARAF SENSORIK', 760, 1110, 664, 850, ka(t, 12.6, 14.4, 0.25), { size: 32, col: K.nerveD });
  out.U += callout('KANAL TRPV1', 840, 700, 672, 812, ka(t, 13.4, 14.4, 0.25), { size: 34, col: K.chanD });
  out.U += callout('KUNCUP PENGECAP', 250, 1110, 220, 880, ka(t, 13.4, 14.4, 0.25), { size: 28, col: '#9B7A2E' });
}
// ------------------------------------------------------------------ membran utama (14,4 - 26,4)
const TO = 19.3, TSIG = 25.95;
function membraneScene(t, out) {
  const open = sm((t - TO) / 1.0), dock = sm((t - 14.4) / 0.6), n = ionCount(t, TO), level = clamp(n / 10);
  out.A += bgW + membraneSvg({ x: 470, y: 820, s: 1, open, capDock: dock, capFree: 0, heat: clamp(ka(t, 16.0, 18.6, 0.4)) * 0.9, t, tOpen: TO, w: 560 });
  // indikator muatan dalam sel (kanan)
  const gx = 930, gy = 760, gh = 400, th = 0.8;
  const gauge = `<rect x="${gx - 44}" y="${gy - 56}" width="118" height="${gh + 100}" rx="30" fill="#fff" opacity=".94"/><rect x="${gx - 22}" y="${gy}" width="74" height="${gh}" rx="20" fill="#EEF1F2"/><clipPath id="gq"><rect x="${gx - 22}" y="${gy}" width="74" height="${gh}" rx="20"/></clipPath><g clip-path="url(#gq)"><rect x="${gx - 22}" y="${f1(gy + gh * (1 - level))}" width="74" height="${f1(gh * level + 2)}" fill="${K.ion}"/></g><path d="M${gx - 30} ${f1(gy + gh * (1 - th))}H${gx + 60}" stroke="${K.ink}" stroke-width="5" stroke-dasharray="10 7"/>`;
  const gOn = ka(t, 22.4, 26.4, 0.4);
  out.A += `<g opacity="${f1(gOn)}">${gauge}</g>`;
  out.U += tag('MUATAN', gx + 15, gy - 28, gOn, { size: 24 }) + tag('AMBANG', gx - 8, gy + gh * (1 - th) - 30, gOn, { size: 24, bg: '#FFF1C2' });
  out.U += frameTag('SKEMA · MEMBRAN UJUNG SARAF');
  out.U += tag('LUAR SEL', 150, 520, 1, { size: 30, bg: '#DCEBF7' }) + tag('DALAM SEL', 160, 1120, 1, { size: 30, bg: '#F9D9D2' });
  out.U += callout('TRPV1', 880, 560, 560, 760, ka(t, 14.5, 19.3, 0.25), { size: 38, col: K.chanD });
  out.U += callout('KAPSAISIN', 150, 700, 340, 760, ka(t, 14.9, 19.3, 0.25), { size: 36, col: K.capD });
  out.U += tag('PANAS TINGGI JUGA BISA', 540, 470, ka(t, 16.0, 18.7, 0.3), { size: 30, bg: '#FDE4E1', fg: K.heat });
  out.U += tag('KANAL TERBUKA', 840, 560, ka(t, 19.6, 22, 0.3), { size: 34, bg: K.sig, fg: K.navy });
  out.U += tag('ION POSITIF MASUK ↓', 540, 470, ka(t, 21.0, 24.2, 0.3), { size: 32, bg: '#EFE9FF', fg: K.ionD });
  out.U += tag('MUATAN DALAM SEL BERUBAH', 520, 1220, ka(t, 23.4, 26.4, 0.3), { size: 32, bg: '#EFE9FF', fg: K.ionD });
  out.U += tag('AMBANG TERLAMPAUI → SINYAL MULAI', 520, 470, ka(t, TSIG, 26.5, 0.15), { size: 32, bg: K.sig, fg: K.navy });
  const sg = clamp((t - TSIG) / 0.7); if (sg > 0 && sg < 1.3) out.A += `<circle cx="470" cy="1000" r="${f1(30 + 150 * sg)}" fill="none" stroke="${K.sig}" stroke-width="10" opacity="${f1(clamp(1.3 - sg))}"/>`;
}
// ------------------------------------------------------------------ jalur sinyal ke otak
const NP = 'M200 1130C200 940 420 960 520 820S800 640 840 560';
function overview(t, out) {
  let s = bgW + `<path d="${NP}" fill="none" stroke="${K.nerveD}" stroke-width="34" stroke-linecap="round"/><path d="${NP}" fill="none" stroke="${K.nerve}" stroke-width="24" stroke-linecap="round"/>`;
  s += `<path d="M90 1180C110 1060 300 1040 340 1130C300 1220 120 1230 90 1180Z" fill="#F08B8B" stroke="#B85454" stroke-width="6"/><circle cx="200" cy="1128" r="22" fill="none" stroke="${K.gold}" stroke-width="8" stroke-dasharray="10 7"/>`;
  const arr = 28.7, glow = clamp((t - arr) / 0.6);
  s += `<g transform="translate(840 520)"><circle r="${f1(120 + 20 * glow)}" fill="#FF8A5C" opacity="${f1(0.28 * glow)}"/><path d="M-90 20C-110 -30 -60 -80 -10 -64C10 -92 70 -84 80 -44C112 -34 112 20 84 40C74 70 24 78 8 54C-14 78 -70 70 -90 20Z" fill="${K.brain}" stroke="${K.brainD}" stroke-width="7" stroke-linejoin="round"/></g>`;
  const P = pathPt(NP, 0), L = P.L;
  for (let i = 0; i < 4; i++) { const u = (t - 26.5 - i * 0.7) / 2.2; if (u < 0 || u > 1) continue; const q = pathPt(NP, u); s += `<circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="26" fill="${K.sig}" opacity=".35"/><circle cx="${f1(q.x)}" cy="${f1(q.y)}" r="15" fill="${K.sig}" stroke="#fff" stroke-width="4"/>`; }
  out.A += `<g opacity="${f1(clamp((t - 26.4) / 0.4))}">${s}</g>`;
  out.U += frameTag('SKEMA · JALUR SARAF', ka(t, 26.6, 31, 0.3));
  out.U += tag('MULUT', 215, 1250, ka(t, 26.6, 31, 0.3), { size: 30 }) + tag('OTAK', 840, 400, ka(t, 26.6, 31, 0.3), { size: 32 });
  out.U += tag('SINYAL SARAF (BUKAN KAPSAISIN)', 540, 1000, ka(t, 27, 30, 0.3), { size: 28, bg: '#E3FBF7', fg: K.sigD });
  out.U += tag('SENSASI TERBAKAR', 840, 700, ka(t, 29.0, 31, 0.3), { size: 36, bg: '#FFE0D2', fg: '#8E2A0E' });
}
// ------------------------------------------------------------------ split screen
function splitScene(t, out) {
  const a = clamp((t - 33.9) / 0.4);
  const panel = (px, label, kind) => {
    const tO = kind === 'cap' ? 36.3 : 36.5, open = sm((t - tO) / 0.9), dock = kind === 'cap' ? sm((t - 35.4) / 0.8) : 0, free = kind === 'cap' ? clamp((t - 34.6) / 1.2) : 0, heat = kind === 'heat' ? sm((t - 34.4) / 1.6) : 0;
    return `<rect x="${px - 250}" y="480" width="500" height="690" rx="30" fill="#fff"/>` + membraneSvg({ x: px, y: 840, s: 0.52, open, capDock: dock, capFree: free, heat, t, tOpen: tO, nIons: 7, w: 480, H: 660, uid: kind }) + `<rect x="${px - 250}" y="480" width="500" height="690" rx="30" fill="none" stroke="#fff" stroke-width="8"/>`;
  };
  out.A += `<g opacity="${f1(a)}">${bgW}${panel(280, '', 'cap')}${panel(800, '', 'heat')}</g>`;
  out.U += tag('KAPSAISIN', 280, 440, ka(t, 33.9, 39.2, 0.3), { size: 36, bg: '#FFE3CC', fg: K.capD }) + tag('PANAS TINGGI', 800, 440, ka(t, 33.9, 39.2, 0.3), { size: 36, bg: '#FDE4E1', fg: K.heat });
  out.U += tag('LUAR SEL', 120, 530, ka(t, 33.9, 39.2, 0.3), { size: 24, bg: '#DCEBF7' }) + tag('DALAM SEL', 130, 1110, ka(t, 33.9, 39.2, 0.3), { size: 24, bg: '#F9D9D2' });
  out.U += tag('LUAR SEL', 640, 530, ka(t, 33.9, 39.2, 0.3), { size: 24, bg: '#DCEBF7' }) + tag('DALAM SEL', 650, 1110, ka(t, 33.9, 39.2, 0.3), { size: 24, bg: '#F9D9D2' });
  out.U += tag('KANAL SAMA: TRPV1', 540, 1225, ka(t, 37.2, 39.2, 0.3), { size: 40, bg: K.chanHi, fg: K.navy });
  out.U += chip(['DUA PEMICU BERBEDA,', 'SATU KANAL'], t, 33.9, 39.2, { size: 50 });
  out.U += tag('SKEMA · SUDUT PANDANG SAMA', 540, 1268, ka(t, 33.9, 39.2, 0.3), { size: 26, bg: '#FFF1C2' });
}
// ------------------------------------------------------------------ kartu identitas
function endCard(t, out) {
  const a = sm((t - 43.1) / 0.7);
  out.A += `<g opacity="${f1(a)}">${bgW}<g transform="translate(540 870) scale(${f1(1 + 0.05 * (t - 43.1))}) translate(-540 -870)"><image href="logo-full.webp" x="270" y="760" width="540" height="${f1(540 * 0.38)}" preserveAspectRatio="xMidYMid meet"/></g></g>`;
}
export async function frame(t) {
  const out = { A: '', U: '' };
  const S = {};
  const mk = (id, fn) => { S[id] = { A: '', U: '' }; fn(S[id]); };
  let r = { A: '', U: '' };
  const eatT = t < 1.4 ? 1 : 1 - sm((t - 1.4) / 0.7);
  const expr = t < 2.3 ? 'netral' : t < 3.9 ? 'kaget' : 'khawatir', sweat = clamp((t - 3.2) / 1.2);
  const W1 = { A: '', U: '' }, W2 = { A: '', U: '' };
  if (t < 4.7) { warung(t, W1, { eat: eatT, expr, sweat, wide: clamp((t - 2.4) / 0.5) * 0.6 }); W1.U += chip(['MULUTMU RASANYA', 'KAYAK KEBAKAR'], t, 2.8, 4.7, { size: 52, bg: K.red, fg: '#fff' }); }
  if (t >= 39.0 && t < 43.3) { warung(t, W2, { eat: 0, expr: 'khawatir', sweat: 0.7, wide: 0.2 }); W2.U += chip(['TERASA PANAS ≠', 'SUHU NAIK'], t, 40.0, 43.1, { size: 60, bg: K.gold, fg: K.navy }); }
  const B = { A: '', U: '' };
  if ((t >= 4.5 && t < 6.5) || (t >= 30.8 && t < 34.2)) { B.A += bgW + bowl(540, 900, 2.0 + 0.07 * (t < 10 ? t - 4.5 : t - 31.0)); B.A += `<rect x="0" y="0" width="1080" height="0"/>`; if (t < 6.5) B.U += chip(['DINGIN, KOK', 'TERASA PANAS?'], t, 4.8, 6.4, { size: 62 }); else B.U += chip(['TERASA PANAS ≠', 'SUHU NAIK'], t, 31.9, 33.9, { size: 56, bg: K.gold, fg: K.navy }); B.U += tag('SAMBAL: DINGIN, TANPA UAP', 540, 1160, 1, { size: 30, bg: '#E6F3FA' }); }
  const C = { A: '', U: '' }, Tg = { A: '', U: '' }, M = { A: '', U: '' }, Me = { A: '', U: '' }, O = { A: '', U: '' }, Sp = { A: '', U: '' }, E = { A: '', U: '' };
  if (t >= 6.0 && t < 9.7) chiliScene(t, C);
  if (t >= 9.3 && t < 12.3) tongueScene(t, Tg);
  if (t >= 11.8 && t < 14.7) mucosaScene(t, M);
  if (t >= 14.2 && t < 26.7) membraneScene(t, Me);
  if (t >= 26.3 && t < 31.1) overview(t, O);
  if (t >= 33.7 && t < 39.5) splitScene(t, Sp);
  if (t >= 43.0) endCard(t, E);
  const seq = [[0, 4.5, W1], [4.5, 6.1, B], [6.1, 9.5, C], [9.5, 12.0, Tg], [12.0, 14.4, M], [14.4, 26.4, Me], [26.4, 31.0, O], [31.0, 33.9, B], [33.9, 39.2, Sp], [39.2, 43.0, W2], [43.0, 99, E]];
  const cuts = [[4.5, 'k1', 0.2], [6.1, 'k2', 0.25], [9.5, 'i1', 0.5, 560, 714], [12.0, 'i2', 0.5, 640, 826], [14.4, 'i3', 0.6, 640, 826], [26.4, 'k3', 0.4], [31.0, 'k4', 0.3], [33.9, 'k5', 0.3], [39.2, 'k6', 0.3], [43.0, 'k7', 0.4]];
  let idx = seq.findIndex(([a, b]) => t >= a && t < b); if (idx < 0) idx = seq.length - 1;
  r = seq[idx][2];
  const c = cuts.find((q) => t >= q[0] && t < q[0] + q[2]);
  if (c && idx > 0) { const p = (t - c[0]) / c[2], prev = seq[idx - 1][2]; if (c[1].startsWith('i')) r = { A: iris(prev.A, r.A, c[3], c[4], p, c[1]), U: mixU(prev.U, r.U, p) }; else r = { A: `${prev.A}<g opacity="${f1(sm(p))}">${r.A}</g>`, U: mixU(prev.U, r.U, p) }; }
  out.A = r.A; out.U = r.U + (t < 43 ? caption(t) : '');
  return out;
}
