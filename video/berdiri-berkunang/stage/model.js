// Model hemodinamik ILUSTRATIF bersama (satu sumber untuk semua adegan; nilai relatif 0..1, tanpa angka pasien). Detik video = detik narasi.
// Rantai sebab-akibat (urutan waktu): berdiri (11,2) -> darah bergeser ke vena tungkai/perut (12,5 - 15,4) -> venous return turun (14,6 - 17,6)
// -> pengisian bilik turun (17,6 - 20,6) -> stroke volume turun -> tekanan turun (22 - 25,6) -> aliran otak relatif turun (26 - 34)
// -> impuls aferen baroreseptor TURUN (mengikuti tekanan) -> keluaran simpatik naik + vagal turun (46 - 52) -> denyut/kontraksi naik, pembuluh menyempit
// -> tekanan dan aliran otak pulih (50 - 56). Penurunan tidak pernah mendekati nol.
import { pchip, clamp, lerp, sm } from './common.js';
const tr = (k) => pchip(k);
export const POOL = tr([[0, 0], [12.4, 0], [15.6, 1], [100, 1]]);                       // darah menumpuk di vena tungkai dan perut
export const VR = tr([[0, 1], [14.6, 1], [17.6, 0.6], [49.5, 0.58], [55.5, 0.9], [100, 0.92]]);     // venous return
export const EDV = tr([[0, 1], [17.8, 1], [20.8, 0.84], [49.5, 0.83], [55.5, 0.97], [100, 0.97]]);  // pengisian bilik
export const ESV = 0.40;
export const SVf = (t) => EDV(t) - ESV;                                                  // stroke volume (relatif; baseline 0,60)
export const P = tr([[0, 1], [22.0, 1], [25.6, 0.8], [30, 0.74], [47, 0.74], [52.5, 0.9], [55.8, 0.98], [100, 0.98]]);   // tekanan darah relatif
export const F = tr([[0, 1], [26.0, 1], [30.5, 0.83], [34, 0.79], [47, 0.79], [53, 0.91], [55.8, 0.98], [100, 0.98]]);   // aliran otak relatif
export const VIGN = (t) => clamp((0.93 - F(t)) / 0.13);                                   // vignette ringan (pandangan subjektif) mengikuti aliran otak
export const AFF = (t) => clamp(0.18 + 0.82 * (P(t) - 0.62) / 0.38, 0.4, 1);              // frekuensi impuls aferen: turun saat tekanan turun
export const SYM = tr([[0, 1], [45.6, 1], [48.5, 1.55], [52, 1.8], [56, 1.25], [60, 1], [100, 1]]);
export const VAG = tr([[0, 1], [45.6, 1], [48.5, 0.68], [52, 0.55], [56, 0.85], [60, 1], [100, 1]]);
export const HRP = tr([[0, 0.95], [46, 0.95], [50, 0.83], [55, 0.84], [60, 0.92], [100, 0.95]]);   // periode denyut (dtk); sedikit lebih cepat, bukan ekstrem
export const CON = tr([[0, 1], [46, 1], [50, 1.22], [55, 1.18], [60, 1.04], [100, 1]]);           // kekuatan kontraksi
export const VC = tr([[0, 0], [46.6, 0], [51.6, 0.7], [56, 0.55], [100, 0.5]]);                    // penyempitan pembuluh (arteriol/vena)
// ---- jam jantung (fase denyut 0..1) dan integral aliran (posisi partikel)
const DT = 1 / 60, N = 60 * 104;
const PH = new Float32Array(N + 2), FV = new Float32Array(N + 2), FA = new Float32Array(N + 2);
{ let ph = 0, fv = 0, fa = 0; for (let i = 0; i <= N + 1; i++) { const t = i * DT; PH[i] = ph; FV[i] = fv; FA[i] = fa; ph += DT / HRP(t); fv += 70 * VR(t) * DT; fa += 95 * (0.95 / HRP(t)) * DT; } }
const at = (a, t) => { const x = clamp(t / DT, 0, N), i = Math.floor(x); return lerp(a[i], a[i + 1], x - i); };
export const beatPhase = (t) => at(PH, t) % 1;
export const venPos = (t) => at(FV, t);      // px sepanjang vena (kecepatan mengikuti venous return)
export const artPos = (t) => at(FA, t);
// ---- skenario patologis (56,9 - 74): satu model yang sama, satu gangguan per langkah; kurva tekanan setelah berdiri (x = 0..1 waktu relatif)
const dipC = (depth, resid, rec) => (x) => { if (x < 0.06) return 1; const g = x < 0.2 ? Math.sin((x - 0.06) / 0.14 * Math.PI / 2) : lerp(1, resid, sm((x - 0.2) / rec)); return 1 - depth * g; };
export const CURVES = { normal: dipC(0.26, 0, 0.25), A: dipC(0.30, 0.5, 0.3), B: dipC(0.28, 0.6, 0.3), C: dipC(0.32, 0.92, 0.3) };
export const SCEN = [{ id: 'A', t0: 60.86, t1: 63.6, label: 'VOLUME CAIRAN BERKURANG', short: 'A', pool: 1, bv: 0.78, vc: 0.55, sym: 1.7, vag: 0.6, edv: 0.72 },
  { id: 'B', t0: 63.6, t1: 65.22, label: 'PENGARUH OBAT TERTENTU', short: 'B', pool: 1, bv: 1, vc: 0.12, sym: 1.7, vag: 0.6, edv: 0.82 },
  { id: 'C', t0: 65.22, t1: 67.62, label: 'GANGGUAN SISTEM OTONOM', short: 'C', pool: 1, bv: 1, vc: 0.08, sym: 1.0, vag: 1.0, edv: 0.8 }];
