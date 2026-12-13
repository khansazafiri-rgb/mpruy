// Urutan adegan promo "Benar, tapi tadi nebak" (t = detik video = detik narasi). Semua kartu adalah properti fisik di meja belajar kos.
// Peta ruang (koordinat dunia, sebelum kamera): Raka duduk di balik meja (tepi jauh meja y = 900); LEMBAR LATIHAN di tengah (x 255-825, y 935-1250),
// POST-IT di kanan (pusat 905,1085), SPIDOL di kiri (pusat 140,1130). Semua tulisan menghadap penonton, tidak pernah dibalik; arah mata: kiri -> tengah -> kanan.
import { mixc as mix, f1, clamp, lerp, sm, eo, eio, K, T, R, C, P, tw, op, caption, iris, camG, ka, raka, rIdle, rk, armTo, pchip, FONT, CUES } from './common.js';
const W = CUES.w, EDGE = 900, RK = { cx: 540, ty: 270, k: 1.0 };
const INKB = '#2347C8', CORALP = '#E8554A', GREENP = '#2E9E5B', STICKY = '#FFE680', STICKYD = '#D9B83A', PAPER = '#FFFDF6', PAPERD = '#D9D2BE', GRAY = '#C9C3B3', SLEEVE = '#19726D', SKIN = '#F7BC8E';
const HW = (s, x, y, o = {}) => T(s, x, y, { font: "'Caveat', 'Plus Jakarta Sans', cursive", w: 700, ...o });
const tr = (keys) => { const fs = [1, 2, 3].map((j) => pchip(keys.map((q) => [q[0], q[j]]))); return (t) => fs.map((f) => f(t)); };
const bumpT = (t, t0, d = 0.5) => (t < t0 ? 0 : Math.sin(clamp((t - t0) / d) * Math.PI));
const a01 = (t, t0, t1) => clamp((t - t0) / (t1 - t0));
const shadow = (inner, dy = 6, a = 0.22) => `<g transform="translate(0 ${dy})" opacity="${a}" style="filter:blur(0)">${inner}</g>`;
// ------------------------------------------------------------------ kamera (z, cx, cy)
const CAM = tr([[0, 1.0, 540, 960], [2.2, 1.0, 540, 960], [3.6, 1.18, 540, 930], [6.2, 1.2, 540, 930], [6.9, 1.18, 560, 960], [7.22, 1.2, 660, 1010], [8.4, 2.3, 915, 1070], [13.3, 2.3, 915, 1072], [14.5, 1.2, 600, 1005], [26.0, 1.2, 600, 1005], [31.0, 1.25, 610, 1030]]);
// ------------------------------------------------------------------ latar + meja
function room(t) {
  const wall = `<rect x="-3000" y="-3000" width="7000" height="4100" fill="#E8DDC7"/><rect x="-3000" y="760" width="7000" height="150" fill="#DBCDB0"/>`;
  const win = `<rect x="785" y="330" width="230" height="300" rx="10" fill="#BFE0EE" stroke="#8E7A55" stroke-width="12"/><path d="M900 330V630M785 480H1015" stroke="#8E7A55" stroke-width="8"/><path d="M785 330L1015 470" stroke="#fff" stroke-opacity=".35" stroke-width="30"/><rect x="765" y="318" width="40" height="330" fill="#C98F78" opacity=".9"/>`;
  const shelf = `<rect x="40" y="520" width="250" height="14" rx="5" fill="#8E6A43"/><rect x="62" y="446" width="34" height="74" rx="4" fill="#2E7F8A"/><rect x="100" y="462" width="28" height="58" rx="4" fill="#E8B04A"/><rect x="132" y="440" width="38" height="80" rx="4" fill="#B9503F"/><rect x="176" y="470" width="30" height="50" rx="4" fill="#4B6FA8"/>`;
  return wall + win + shelf;
}
function deskTop() {
  const wood = `<rect x="-3000" y="${EDGE}" width="7000" height="3000" fill="#C99C6C"/><rect x="-3000" y="${EDGE}" width="7000" height="16" fill="#9C7348"/>`;
  let g = ''; for (let i = 0; i < 9; i++) g += `<path d="M${-200 + i * 190} ${EDGE + 40}C${-100 + i * 190} ${EDGE + 300} ${-300 + i * 190} ${EDGE + 700} ${-160 + i * 190} 2100" stroke="#B88A5A" stroke-width="3" fill="none" opacity=".5"/>`;
  const lamp = `<g><ellipse cx="110" cy="968" rx="62" ry="14" fill="#10212B" opacity=".18"/><rect x="70" y="946" width="80" height="22" rx="10" fill="#4E5E6A"/><path d="M110 950L140 770L200 650" stroke="#4E5E6A" stroke-width="12" fill="none" stroke-linecap="round" stroke-linejoin="round"/><path d="M170 640L252 600L270 668L196 690Z" fill="#F1B33C"/></g>`;
  const mug = `<g><ellipse cx="985" cy="978" rx="42" ry="10" fill="#10212B" opacity=".18"/><rect x="950" y="925" width="70" height="56" rx="8" fill="#F4EBD8"/><path d="M1020 940C1046 940 1046 972 1020 972" stroke="#F4EBD8" stroke-width="9" fill="none"/><rect x="950" y="925" width="70" height="12" fill="#2E7F8A"/></g>`;
  const front = `<rect x="-3000" y="1590" width="7000" height="60" fill="#A8794A"/><rect x="-3000" y="1650" width="7000" height="1000" fill="#5B4636"/><rect x="-3000" y="1590" width="7000" height="10" fill="#DDB483"/>`;
  return wood + g + front + lamp + mug;
}
// ------------------------------------------------------------------ tangan (overlay di atas meja). tip = ujung alat; ang = arah dari ujung ke genggaman (derajat)
function hand(tipX, tipY, ang, kind, base, o = {}) {
  const a = (o.a ?? 1); if (a <= 0.01) return '';
  const col = o.sleeve ?? SLEEVE, skin = o.skin ?? SKIN, L = kind === 'grab' ? 0 : 92, r = ang * Math.PI / 180;
  const gx = tipX + Math.cos(r) * L, gy = tipY + Math.sin(r) * L;
  const tool = kind === 'pen' ? `<g transform="translate(${f1(tipX)} ${f1(tipY)}) rotate(${f1(ang + 90)})"><path d="M0 0L-7 -22H7Z" fill="#E7D6B8"/><path d="M0 0L-2 -8H2Z" fill="${INKB}"/><rect x="-8" y="-150" width="16" height="130" rx="6" fill="#1F2D55"/><rect x="-8" y="-150" width="16" height="30" rx="6" fill="#F2C94C"/></g>`
    : kind === 'marker' ? `<g transform="translate(${f1(tipX)} ${f1(tipY)}) rotate(${f1(ang + 90)})"><path d="M0 0L-9 -20H9Z" fill="${CORALP}"/><rect x="-13" y="-150" width="26" height="132" rx="8" fill="#F4F0E4" stroke="#CFC8B4" stroke-width="3"/><rect x="-13" y="-62" width="26" height="44" fill="${CORALP}" opacity=".9"/><rect x="-14" y="-150" width="28" height="34" rx="8" fill="${CORALP}"/></g>` : '';
  const dx = gx - base[0], dy = gy - base[1], len = Math.hypot(dx, dy) || 1, nx = -dy / len, ny = dx / len, w0 = (o.w ?? 56) / 2, w1 = w0 * 0.62, bend = Math.min(40, len * 0.1), mx = (base[0] + gx) / 2 + nx * bend, my = (base[1] + gy) / 2 + ny * bend;
  const sl = `<path d="M${f1(base[0] + nx * w0)} ${f1(base[1] + ny * w0)}Q${f1(mx + nx * (w0 + w1) / 2)} ${f1(my + ny * (w0 + w1) / 2)} ${f1(gx + nx * w1)} ${f1(gy + ny * w1)}L${f1(gx - nx * w1)} ${f1(gy - ny * w1)}Q${f1(mx - nx * (w0 + w1) / 2)} ${f1(my - ny * (w0 + w1) / 2)} ${f1(base[0] - nx * w0)} ${f1(base[1] - ny * w0)}Z" fill="${col}" stroke="${col}" stroke-width="6" stroke-linejoin="round"/>`;
  const hd = `<circle cx="${f1(gx)}" cy="${f1(gy)}" r="27" fill="${skin}"/><ellipse cx="${f1(gx + Math.cos(r - 1.1) * 18)}" cy="${f1(gy + Math.sin(r - 1.1) * 18)}" rx="10" ry="16" fill="${skin}" transform="rotate(${f1(ang - 60)} ${f1(gx + Math.cos(r - 1.1) * 18)} ${f1(gy + Math.sin(r - 1.1) * 18)})"/>`;
  return `<g opacity="${f1(a * 100) / 100}">${shadow(sl + hd, 8, 0.18)}${sl}${tool}${hd}</g>`;
}
// ------------------------------------------------------------------ lembar latihan + kartu
const BUB = { A: 330, B: 430, C: 530, D: 630, E: 730 }, BY = 1032;
function sheet(t) {
  const lines = ['A', 'B', 'C', 'D', 'E'].map((l) => `${C(BUB[l], BY, 28, '#fff', `stroke="${GRAY}" stroke-width="4"`)}${T(l, BUB[l], BY + 11, { size: 30, fill: '#6B6657' })}`).join('');
  const noteOn = t < 17.0 || t > 23.2; const note = !noteOn ? '' : `${T('CATATANKU', 290, 1135, { size: 20, fill: '#9A937E', anchor: 'start', ls: 3 })}` + [1165, 1196, 1227].map((y) => `<path d="M290 ${y}H790" stroke="#E0D9C4" stroke-width="3"/>`).join('');
  const tickP = a01(t, -1, 0.001) || 1; const tickPath = 'M408 1034L425 1052L460 1008';
  const tick = `<path d="${tickPath}" stroke="${INKB}" stroke-width="9" stroke-linecap="round" stroke-linejoin="round" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1((1 - (t < 0.45 ? 0.8 + 0.2 * eo(t / 0.45) : 1)) * 100) / 100}"/>`;
  const circle = `<circle cx="430" cy="${BY}" r="36" fill="none" stroke="${INKB}" stroke-width="5" opacity="${f1(a01(t, 0, 0.1))}"/>`;
  const benar = t > 14.0 ? op(a01(t, 14.0, 14.5), HW('benar ✓', 806, 1096, { size: 38, fill: GREENP, anchor: 'end', e: `transform="rotate(-4 806 1096)"` })) : '';
  const body = `<rect x="255" y="935" width="570" height="315" rx="10" fill="${PAPER}" stroke="${PAPERD}" stroke-width="3"/><rect x="255" y="935" width="570" height="44" rx="10" fill="#F0EBDA"/>${T('LEMBAR LATIHAN', 290, 965, { size: 22, fill: '#8A8470', anchor: 'start', ls: 3 })}${T('JAWABANKU', 290, 1002, { size: 18, fill: '#9A937E', anchor: 'start', ls: 3 })}${lines}${note}`;
  return `<g transform="rotate(-1 540 1090)">${shadow(`<rect x="255" y="935" width="570" height="315" rx="10" fill="#000"/>`, 10, 0.2)}${body}${circle}${tick}${benar}</g>`;
}
function cardB(t) {
  const s = a01(t, 14.9, 15.25); if (s <= 0) return ''; const pp = eo(s);
  const wob = bumpT(t, 27.3, 0.8) * Math.sin((t - 27.3) * 26) * 6, dim = a01(t, 25.7, 26.2);
  const strike = t > 25.8 ? `<path d="M330 1038L470 986" stroke="${CORALP}" stroke-width="7" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1(1 - a01(t, 25.8, 26.1))}"/>` : '';
  const lift = 1 + 0.06 * bumpT(t, 20.5, 1.4);
  const q = t > 27.5 ? [[330, 940, 0.0], [472, 934, 0.12], [262, 1010, 0.22]].map(([x, y, d]) => op(a01(t, 27.5 + d, 27.8 + d) * (1 - a01(t, 28.0, 28.3)), HW('?', x, y, { size: 56, fill: '#9A937E' }))).join('') : '';
  return `<g transform="translate(400 1012) rotate(${f1(-2 + wob)}) scale(${f1(lift * pp * 100) / 100}) translate(-400 -1012)" opacity="1">${shadow(`<rect x="305" y="964" width="190" height="96" rx="12" fill="#000"/>`, 8, 0.25)}<rect x="305" y="964" width="190" height="96" rx="12" fill="${mix('#FFFFFF', '#EFEBDD', dim)}" stroke="${PAPERD}" stroke-width="3"/>${T('B', 400, 1037, { size: 74, fill: mix('#1B2A3A', '#B3AE9C', dim) })}${strike}</g>${q}`;
}
function cardOther(t) {
  const s = a01(t, 15.0, 15.35); if (s <= 0) return ''; const dim = a01(t, 21.9, 22.4);
  return `<g transform="translate(655 1012) rotate(2) scale(${f1(eo(s) * 100) / 100}) translate(-655 -1012)" opacity="1">${shadow(`<rect x="540" y="964" width="230" height="96" rx="12" fill="#000"/>`, 8, 0.25)}<rect x="540" y="964" width="230" height="96" rx="12" fill="${mix('#FFFFFF', '#EFEBDD', dim)}" stroke="${PAPERD}" stroke-width="3"/>${T('Pilihan lain', 655, 1024, { size: 36, fill: mix('#1B2A3A', '#A8A390', dim) })}</g>`;
}
// pembahasan: lembar kecil dengan batang abu (tanpa isi karangan); satu batang disorot
function pembahasan(t) {
  const inn = a01(t, 17.2, 17.8), out = a01(t, 22.9, 23.4); if (inn <= 0 || out >= 1) return '';
  const y = lerp(1330, 0, eo(inn)) + out * 150; const hl = a01(t, 18.62, 19.4);
  const bars = [[1172, 400], [1194, 440], [1216, 330]].map(([yy, w], i) => R(300, yy - 7, w, 12, i === 1 ? `rgba(255,214,64,${f1(0.2 + 0.8 * hl)})` : '#DDD7C4', 6)).join('');
  const barsTop = R(300, 1187, 440 * hl, 12, '#FFD640', 6);
  return `<g opacity="${f1(1 - out)}" transform="translate(0 ${f1(y)})">${shadow(R(290, 1140, 500, 100, '#000', 10), 8, 0.22)}${R(290, 1140, 500, 100, '#FFFFFF', 10, `stroke="${PAPERD}" stroke-width="3"`)}${T('PEMBAHASAN', 308, 1163, { size: 18, fill: '#8A8470', anchor: 'start', ls: 3 })}${bars}</g>`;
}
// kartu PETUNJUK KUNCI: muncul dari pembahasan, diseret ke bawah B, digarisbawahi
const CLUE0 = [640, 1150], CLUE1 = [400, 1100];
const cluePos = (t) => { const u = eio(a01(t, 19.1, 20.1)); const arc = Math.sin(u * Math.PI) * -26; return [lerp(CLUE0[0], CLUE1[0], u), lerp(CLUE0[1], CLUE1[1], u) + arc, u]; };
function clueCard(t) {
  const s = a01(t, 18.7, 19.05); if (s <= 0) return ''; const [x, y, u] = cluePos(t); const rot = lerp(3, -1.5, u) + 4 * Math.sin(u * Math.PI);
  const ul = a01(t, 20.2, 21.2), pulse = t > 29 ? 1 + 0.35 * Math.sin((t - 29) * 3.2) ** 2 : 1;
  const card = `<g transform="translate(${f1(x)} ${f1(y)}) rotate(${f1(rot)}) scale(${f1(eo(s) * 100) / 100})">${shadow(R(-132, -30, 264, 60, '#000', 10), 6, 0.25)}${R(-132, -30, 264, 60, '#CFEFD9', 10, `stroke="#8CCBA2" stroke-width="3"`)}${T('PETUNJUK KUNCI', 0, 10, { size: 28, fill: '#0A3830' })}</g>`;
  const underline = ul > 0 ? `<path d="M${f1(CLUE1[0] - 125)} ${f1(CLUE1[1] + 42)}Q${f1(CLUE1[0] - 20)} ${f1(CLUE1[1] + 34)} ${f1(CLUE1[0] + 125)} ${f1(CLUE1[1] + 42)}" stroke="${CORALP}" stroke-width="${f1(8 * pulse)}" stroke-linecap="round" fill="none" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1((1 - ul) * 100) / 100}"/>` : '';
  return card + underline;
}
// catatan tulisan tangan (coretan, tanpa isi)
function notes(t) {
  const p = a01(t, 23.9, 25.5); if (p <= 0) return '';
  let d = 'M296 1163'; for (let i = 1; i <= 26; i++) d += `L${f1(296 + i * 11.5)} ${f1(1163 + (i % 2 ? -9 : 7) * (0.8 + 0.2 * Math.sin(i)))}`;
  let d2 = 'M296 1194'; for (let i = 1; i <= 14; i++) d2 += `L${f1(296 + i * 11.5)} ${f1(1194 + (i % 2 ? -8 : 6))}`;
  return `<path d="${d}" stroke="${INKB}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1((1 - eio(a01(p, 0, 0.7))) * 100) / 100}"/><path d="${d2}" stroke="${INKB}" stroke-width="4.5" fill="none" stroke-linecap="round" stroke-linejoin="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1((1 - eio(a01(p, 0.65, 1))) * 100) / 100}"/>`;
}
// ------------------------------------------------------------------ post-it kanan (YAKIN / RAGU) dan spidol kiri
function sticky(t) {
  const wy = a01(t, 8.9, 9.8), wr = a01(t, 9.9, 10.6), circ = a01(t, 12.7, 13.45), tap = bumpT(t, 11.44, 0.5);
  const body = `${shadow(R(795, 985, 230, 215, '#000', 6), 9, 0.25)}${R(795, 985, 230, 215, STICKY, 6)}${R(795, 985, 230, 26, STICKYD, 6, 'opacity=".5"')}`;
  const boxes = `${R(812, 1036, 28, 28, 'none', 5, `stroke="${INKB}" stroke-width="4"`)}${R(812, 1110, 28, 28, 'none', 5, `stroke="${INKB}" stroke-width="4"`)}`;
  const wipe = (txt, x, y, p, id) => `<clipPath id="${id}"><rect x="${x - 4}" y="${y - 70}" width="${f1(210 * p)}" height="110"/></clipPath><g clip-path="url(#${id})">${HW(txt, x, y, { size: 66, fill: '#1B2A3A', anchor: 'start' })}</g>`;
  const tapDot = tap > 0 ? `<circle cx="826" cy="1050" r="${f1(10 + 18 * tap)}" fill="none" stroke="${CORALP}" stroke-width="5" opacity="${f1(1 - tap * 0.4)}"/>` : '';
  const ring = circ > 0 ? `<ellipse cx="926" cy="1118" rx="104" ry="44" transform="rotate(-3 926 1118)" fill="none" stroke="${CORALP}" stroke-width="8" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="${f1((1 - eio(circ)) * 100) / 100}"/>` : '';
  return `<g transform="rotate(3 905 1085)">${body}${wy > 0 ? boxes : ''}${wy > 0 ? wipe('YAKIN', 854, 1066, wy, 'wy') : ''}${wr > 0 ? wipe('RAGU', 854, 1140, wr, 'wr') : ''}${tapDot}${ring}</g>`;
}
function markerLeft(t) { if (t > 8.2 && t < 14.0) return ''; return `<g transform="translate(150 1130) rotate(-24)">${shadow(R(-90, -12, 180, 26, '#000', 12), 8, 0.22)}${R(-90, -13, 180, 26, '#F4F0E4', 12, 'stroke="#CFC8B4" stroke-width="3"')}${R(-90, -13, 46, 26, CORALP, 12)}${R(-2, -13, 52, 26, CORALP, 2, 'opacity=".9"')}</g>`; }
// post-it kosong yang menutup huruf B
function stickyB(t) {
  const u = a01(t, 28.0, 28.4); if (u <= 0) return ''; const fall = eo(u), y = lerp(880, 1010, fall), s = lerp(1.15, 1, fall), sx = 400 + (1 - fall) * 160;
  return `<g transform="translate(${f1(sx)} ${f1(y)}) rotate(-3) scale(${f1(s * 100) / 100})">${shadow(R(-105, -52, 210, 104, '#000', 4), 6 + 6 * fall, 0.25)}${R(-105, -52, 210, 104, '#CFE88A', 4)}${R(-105, -52, 210, 20, '#B5CF6A', 4, 'opacity=".55"')}</g>`;
}
// ------------------------------------------------------------------ Raka + tangan
const rkCx = RK.cx - 200 * RK.k;
function rakaBlock(t) {
  const L = lhand(t), Rr = rhand(t);
  const exL = L ? clamp(L.base[0] - rkCx, 60, 200) : 130, exR = Rr ? clamp(Rr.base[0] - rkCx, 200, 340) : 260;
  const expr = t < 2.3 ? 'senang' : t < 4.2 ? 'kaget' : t < 7 ? 'khawatir' : t < 13.8 ? 'netral' : t < 18.3 ? 'berpikir' : t < 27.5 ? 'menunjuk' : t < 28.4 ? 'netral' : 'senang';
  const look = t < 2.4 ? 0.9 : 0.8;
  let st = raka(expr, 'netral', { yaw: 0, gazeY: look, gazeX: t > 4.2 && t < 7 ? 0.15 : 0, armL: armTo('L', exL, 598, { front: 1, ex: 70, ey: 520 }), armR: armTo('R', exR, 598, { front: 1, ex: 330, ey: 520 }), sweat: t > 4.5 && t < 7 ? 1 : 0 });
  st = rIdle(st, t);
  const r = rk(st, RK.cx, RK.ty, RK.k, 'rW');
  return `<clipPath id="rkclip"><rect x="-500" y="-500" width="2200" height="${EDGE + 520}"/></clipPath><g clip-path="url(#rkclip)">${r.svg}</g>`;
}
// kunci posisi ujung alat tangan kiri (pena / spidol). Mengembalikan {kind, tip:[x,y], ang, a, base} atau null
const LB = [452, EDGE - 12], RB = [630, EDGE - 12];
const penTrk = tr([[0, 462, 1000], [0.5, 478, 975], [1.4, 575, 985], [2.7, 540, 990], [3.8, 490, 978], [4.3, 470, 962], [5.6, 470, 960], [6.1, 330, 1070]]);
const mkTrk = tr([[8.1, 330, 1150], [8.8, 790, 1060], [9.0, 856, 1062], [9.9, 976, 1064], [10.05, 856, 1138], [10.7, 968, 1138], [11.2, 905, 1100], [11.44, 830, 1054], [11.9, 900, 1090], [12.7, 1030, 1118], [13.45, 1030, 1116], [13.85, 760, 1160]]);
function lhand(t) {
  const fade = (a, b, f = 0.25) => ka(t, a, b, f);
  if (t < 6.3) { const [x, y] = penTrk(t); const tremble = t > 4.3 ? 2.2 * Math.sin(t * 40) : 0; return { kind: 'pen', tip: [x + tremble, y + (t < 0.5 ? 0 : 0)], ang: -68, a: fade(-1, 6.3, 0.3), base: LB }; }
  if (t >= 8.1 && t < 13.95) {
    let [x, y] = mkTrk(t); if (t > 12.7 && t < 13.45) { const u = eio(a01(t, 12.7, 13.45)) * Math.PI * 2 + 0.2; x = 926 + 104 * Math.cos(u + 3.4); y = 1118 + 44 * Math.sin(u + 3.4); }
    return { kind: 'marker', tip: [x, y], ang: -70, a: fade(8.1, 13.95, 0.12), base: [LB[0], LB[1] - 0] };
  }
  if (t >= 15.55 && t < 17.4) { const u = a01(t, 15.7, 16.15), v = a01(t, 16.3, 16.9); const x = lerp(470, 770, eo(u)) - 300 * eo(v) * 0.6, y = 985; return { kind: 'pen', tip: [x, y], ang: -68, a: fade(15.55, 17.4, 0.25), base: LB }; }
  if (t >= 20.0 && t < 21.7) { const p = a01(t, 20.2, 21.2); const x = lerp(CLUE1[0] - 125, CLUE1[0] + 125, eio(p)), y = CLUE1[1] + 41 + (p < 1 ? Math.sin(p * 40) * 1.5 : 0); return { kind: 'pen', tip: [x, y], ang: -68, a: fade(20.0, 21.7, 0.25), base: LB }; }
  if (t >= 23.6 && t < 26.4) {
    const p = a01(t, 23.9, 25.5); let x, y;
    if (t < 25.55) { const pp = p < 0.65 ? [eio(p / 0.65), 0] : [eio((p - 0.65) / 0.35), 1]; x = 296 + (pp[1] ? 14 * 11.5 : 26 * 11.5) * pp[0]; y = pp[1] ? 1194 + (Math.round(x / 6) % 2 ? -8 : 6) : 1163 + (Math.round(x / 6) % 2 ? -9 : 7); }
    else if (t < 25.8) { x = lerp(457, 330, a01(t, 25.55, 25.8)); y = lerp(1190, 1038, a01(t, 25.55, 25.8)); }
    else { const u = a01(t, 25.8, 26.1); x = lerp(330, 470, u); y = lerp(1038, 986, u); }
    return { kind: 'pen', tip: [x, y], ang: -68, a: fade(23.6, 26.4, 0.25), base: LB };
  }
  return null;
}
function rhand(t) {
  const fade = (a, b, f = 0.25) => ka(t, a, b, f);
  if (t >= 17.1 && t < 18.0) { const inn = eo(a01(t, 17.2, 17.8)); return { kind: 'grab', tip: [lerp(790, 780, inn), lerp(1400, 1190, inn)], ang: 0, a: fade(17.1, 18.0, 0.2), base: [RB[0] + 100, RB[1]] }; }
  if (t >= 18.95 && t < 20.3) { const [x, y] = cluePos(t); return { kind: 'grab', tip: [x + 120, y + 6], ang: 0, a: fade(18.95, 20.3, 0.2), base: RB }; }
  if (t >= 22.8 && t < 23.5) { const out = eo(a01(t, 22.9, 23.4)); return { kind: 'grab', tip: [780, lerp(1190, 1340, out)], ang: 0, a: fade(22.8, 23.5, 0.15), base: [RB[0] + 100, RB[1]] }; }
  if (t >= 27.9 && t < 29.1) { const u = a01(t, 28.0, 28.4), x = 400 + (1 - eo(u)) * 160 + 104, y = lerp(880, 1010, eo(u)) - 20; return { kind: 'grab', tip: [x + 20 * (1 - u), y], ang: 0, a: t < 28.45 ? fade(27.9, 99, 0.2) : 1 - a01(t, 28.5, 28.7), base: RB }; }
  return null;
}
// tangan kedua (teman) menyodorkan kertas KENAPA B?
function slip(t) {
  const inn = eio(a01(t, 2.2, 3.15)), out = eio(a01(t, 6.2, 6.9)); if (inn <= 0 || out >= 1) return '';
  const cx = lerp(1250, 640, inn) + out * 650, cy = 1150 - 6 * inn;
  const card = `<g transform="translate(${f1(cx)} ${f1(cy)}) rotate(${f1(-3 + 3 * (1 - inn))})">${shadow(R(-170, -62, 340, 124, '#000', 10), 8, 0.25)}${R(-170, -62, 340, 124, '#FFF4F2', 10, `stroke="#EFC6C0" stroke-width="3"`)}${T('KENAPA B?', 0, 24, { size: 62, fill: CORALP })}</g>`;
  const hx = cx + 190, hy = cy + 12;
  return `<g opacity="${f1(1 - a01(t, 6.6, 6.9) * 0)}">${card}${hand(hx, hy, 0, 'grab', [1260, 1120], { sleeve: '#5C6B8C', skin: '#D99E74', w: 56 })}</g>`;
}
// ------------------------------------------------------------------ kartu logo (akhir)
function endCard(t) {
  const a = clamp((t - 32.3) / 0.7), br = a01(t, 32.5, 33.4), dr = a01(t, 33.0, 40), zoom = 1 + 0.05 * sm(dr), sh = a01(t, 33.9, 40);
  const w = 700, h = w * 160 / 794, wob = Math.sin(t * 1.3);
  const grp = (inner) => `<g transform="translate(540 960) scale(${f1(zoom * 1000) / 1000}) translate(-540 -960)">${inner}</g>`;
  return `<rect x="-9000" y="-9000" width="18000" height="18000" fill="#F7F2E4"/><circle cx="${f1(110 + 18 * wob)}" cy="${f1(480 + 10 * Math.cos(t * 0.9))}" r="190" fill="#EADFC4"/><circle cx="${f1(980 - 16 * wob)}" cy="${f1(1360 + 12 * Math.sin(t * 0.8))}" r="230" fill="#EADFC4" opacity=".7"/>`
    + grp(`<g opacity="${f1(a * 100) / 100}" transform="translate(540 ${f1(860 + (1 - eo(br)) * 24)})"><image href="logo-full.webp" x="${-w / 2}" y="${-h / 2}" width="${w}" height="${f1(h)}"/></g>`
    + `<g opacity="${f1(a01(t, 33.0, 33.9) * 100) / 100}">${T('medcoel.com', 540, 1060, { size: 84, fill: '#0A3830' })}${R(300, 1090, 480, 8, '#FFC53D', 4)}${R(300 + 480 * ((t * 0.35) % 1) - 40, 1090, 80, 8, '#FFF1B8', 4, `opacity="${f1(0.9 * sh)}"`)}</g>`);
}
// ------------------------------------------------------------------ bingkai
export async function frame(t) {
  const [z, cx, cy] = CAM(t);
  let world = room(t) + rakaBlock(t) + deskTop() + markerLeft(t) + sheet(t) + sticky(t) + cardB(t) + cardOther(t) + pembahasan(t) + notes(t) + clueCard(t) + stickyB(t) + slip(t);
  const Lh = lhand(t), Rh = rhand(t);
  if (Lh) world += hand(Lh.tip[0], Lh.tip[1], Lh.ang, Lh.kind, Lh.base, { a: Lh.a });
  if (Rh) world += hand(Rh.tip[0], Rh.tip[1], Rh.ang, Rh.kind, Rh.base, { a: Rh.a });
  const desk = camG(world, z, cx, cy);
  let A = desk;
  if (t >= 31.55) A = iris(desk, endCard(t), 540, 1050, a01(t, 31.55, 32.5), 'irisE', '#FFC53D');
  let U = '';
  if (t > 8.3 && t < 10.9) U += `<g opacity="${f1(ka(t, 8.3, 10.9, 0.3) * 100) / 100}">${T('di MEDCOEL', 540, 330, { size: 44, fill: '#fff', e: 'stroke="rgba(10,40,36,.75)" stroke-width="9" paint-order="stroke" stroke-linejoin="round"' })}</g>`;
  U += caption(t);
  return { A, U };
}
