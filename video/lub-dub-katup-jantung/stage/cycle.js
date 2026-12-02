// SATU fase siklus bersama: Phi(t) (detik-siklus; 1 siklus = 0,80 dtk) dari cues.json (dibuat tools/build_cues.py; rumus sama). S1 saat Phi = 0,8 n; S2 saat Phi = 0,8 n + 0,33.
// Semua katup, tekanan, aliran, getaran, dan SEMUA bunyi S1/S2 (audio_mix.py) memakai fase ini. Nilai tekanan ilustratif (mmHg kira-kira), bukan data pasien.
import { CUES, clamp, lerp, sm } from './common.js';
export const CYC = CUES.cyc, TS2 = CUES.ts2, EVENTS = CUES.events.filter((e) => !e.mute);
export function phi(t) {
  const K = CUES.keys; let base = null;
  for (let i = 0; i < K.length - 1; i++) { const [t0, p0] = K[i], [t1, p1] = K[i + 1]; if (t1 > t0 && t >= t0 && t <= t1) { base = p0 + (p1 - p0) * (t - t0) / (t1 - t0); break; } }
  if (base === null) base = t > K[K.length - 1][0] ? K[K.length - 1][1] : K[0][1];
  for (const [r0, r1, a, per] of CUES.rsa) if (t >= r0 && t <= r1) { const u = (t - r0) / (r1 - r0); base += a * Math.sin(2 * Math.PI * (t - r0) / per) * Math.pow(Math.sin(Math.PI * u), 0.5); break; }
  return base;
}
export const pOf = (f) => f - CYC * Math.floor(f / CYC);                   // fase dalam siklus (0 = S1)
export const pAt = (t) => pOf(phi(t));
const S = (x, a, b) => sm((x - a) / (b - a));
// ---- keadaan katup (0 tertutup .. 1 terbuka)
export const aAV = (p) => (p < 0.43 ? 0 : p < 0.775 ? S(p, 0.43, 0.47) : 1 - S(p, 0.775, 0.8));
export const aSL = (p) => (p < 0.09 ? 0 : p < 0.315 ? S(p, 0.09, 0.115) : 1 - S(p, 0.315, 0.33));
// ---- tekanan (mmHg kira-kira; mode: 'normal' | 'AS' | 'MR')
export function pressures(p, mode = 'normal') {
  let pv;
  if (p < 0.09) pv = lerp(16, 81, Math.pow(S(p, 0, 0.088), 0.9)); else if (p < 0.19) pv = lerp(81, 124, S(p, 0.09, 0.19)); else if (p < 0.30) pv = lerp(124, 98, S(p, 0.19, 0.30)); else if (p < 0.33) pv = lerp(98, 92, S(p, 0.30, 0.33));
  else if (p < 0.43) pv = lerp(92, 4, S(p, 0.33, 0.43)); else if (p < 0.7) pv = lerp(4, 9, S(p, 0.43, 0.7)); else if (p < 0.775) pv = lerp(9, 12, S(p, 0.7, 0.775)); else pv = lerp(12, 16, S(p, 0.775, 0.8));
  let pao; if (p < 0.09) pao = 80; else if (p < 0.19) pao = lerp(80, 120, S(p, 0.09, 0.19)); else if (p < 0.30) pao = lerp(120, 100, S(p, 0.19, 0.30)); else if (p < 0.33) pao = lerp(100, 96, S(p, 0.30, 0.33)); else pao = 80 + 16 * Math.exp(-(p - 0.33) / 0.2) * (1 - 0.0);
  let pla = p < 0.40 ? lerp(11, 15, S(p, 0, 0.40)) : p < 0.43 ? 15 : p < 0.5 ? lerp(15, 11, S(p, 0.43, 0.5)) : p < 0.7 ? 11 : p < 0.78 ? lerp(11, 13, Math.sin(Math.PI * (p - 0.7) / 0.08)) : 11;
  if (mode === 'AS') { pv = p >= 0.09 && p < 0.33 ? pv * 1.32 - (p < 0.09 ? 0 : 0) : pv; if (p >= 0.09 && p < 0.33) { pao = 80 + (pao - 80) * 0.7; } }
  if (mode === 'MR') { pla = p < 0.40 ? lerp(12, 30, S(p, 0, 0.12)) * (p < 0.33 ? 1 : lerp(1, 0.9, S(p, 0.33, 0.4))) : p < 0.43 ? 27 : p < 0.5 ? lerp(27, 12, S(p, 0.43, 0.5)) : 12; pv = p >= 0.09 && p < 0.33 ? pv * 0.92 : pv; }
  return { pv, pao, pla };
}
// ---- volume bilik kiri relatif (0,38 = akhir sistol .. 1,0 = akhir diastol) dan laju aliran (normal: -1..1)
export function volume(p) { if (p < 0.09) return 1; if (p < 0.33) return lerp(1, 0.38, S(p, 0.09, 0.30)); if (p < 0.43) return 0.38; if (p < 0.6) return lerp(0.38, 0.80, Math.sin(Math.PI / 2 * (p - 0.43) / 0.17)); if (p < 0.7) return lerp(0.80, 0.86, (p - 0.6) / 0.1); return lerp(0.86, 1, S(p, 0.7, 0.78)); }
export const qIn = (p) => (p >= 0.43 && p < 0.60 ? Math.sin(Math.PI * (p - 0.43) / 0.17) : p >= 0.60 && p < 0.70 ? 0.15 : p >= 0.70 && p < 0.78 ? 0.55 * Math.sin(Math.PI * (p - 0.70) / 0.08) : 0);
export const qEj = (p) => (p >= 0.09 && p < 0.29 ? Math.sin(Math.PI * (p - 0.09) / 0.20) : p >= 0.29 && p < 0.33 ? -0.18 * Math.sin(Math.PI * (p - 0.29) / 0.04) : 0);
export const qLeak = (p) => (p >= 0.0 && p < 0.33 ? Math.min(1, p / 0.05) * (p < 0.30 ? 1 : 1 - S(p, 0.30, 0.34)) : 0);   // regurgitasi mitral: sepanjang sistol (holosistolik)
// ---- integral aliran terhadap Phi (posisi partikel)
const DPH = 0.002, NPH = Math.round(40 / DPH);
const cum = { in: new Float32Array(NPH + 2), ej: new Float32Array(NPH + 2), lk: new Float32Array(NPH + 2) };
{ let a = 0, b = 0, c = 0; for (let i = 0; i <= NPH + 1; i++) { const f = -0.4 + i * DPH, p = pOf(f); cum.in[i] = a; cum.ej[i] = b; cum.lk[i] = c; a += Math.max(0, qIn(p)) * DPH; b += qEj(p) * DPH; c += qLeak(p) * DPH; } }
export const cumFlow = (kind, f) => { const x = clamp((f + 0.4) / DPH, 0, NPH), i = Math.floor(x); return lerp(cum[kind][i], cum[kind][i + 1], x - i); };
/** peristiwa bunyi (S1/S2) terdekat sebelum t dalam jendela w detik: { kind, age, level } atau null */
export function recentEvent(t, w = 0.9, kinds = ['S1', 'S2']) { let best = null; for (const e of EVENTS) { if (e.t > t) break; const age = t - e.t; if (age <= w && kinds.includes(e.kind)) best = { kind: e.kind, age, level: e.level, t: e.t, slow: !!e.slow }; } return best; }
