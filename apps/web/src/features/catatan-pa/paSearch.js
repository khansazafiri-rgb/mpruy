// Pencarian lintas bab, bagian, glosarium, dan lesi praktikum (indeks ringkas dari server). Murni, tanpa React.

import { PA_BASE } from './paBase.js';

/** Huruf kecil tanpa tanda aksen, supaya "Nekrosis", "nekrósis", dan "NEKROSIS" sama. */
export const fold = (s) => String(s || '').normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
export const tokensOf = (q) => fold(q).split(/[^a-z0-9]+/).filter(Boolean);

/** Semua kata kueri harus muncul di salah satu bidang; skor = bobot bidang + bonus awal kata/judul. 0 = tidak cocok. */
export function score(fields, toks) {
  if (!toks.length) return 0;
  let total = 0;
  for (const t of toks) {
    let best = 0;
    for (const f of fields) {
      const text = fold(f.text);
      const at = text.indexOf(t);
      if (at < 0) continue;
      const wordStart = at === 0 || /[^a-z0-9]/.test(text[at - 1]);
      best = Math.max(best, f.w * (wordStart ? 2 : 1) + (text === t ? f.w : 0));
    }
    if (!best) return 0;
    total += best;
  }
  return total;
}

const top = (rows, limit) => rows.filter((r) => r.score > 0).sort((a, b) => b.score - a.score || String(a.title).localeCompare(String(b.title), 'id')).slice(0, limit);

/** index = { bab:[{id,no,judul,judulId,bagian:[{id,judul}]}], glosarium:[{b,k,t,a}], lesi:[{p,id,nama,organ,kelompok,ciri}] } */
export function search(index, query, { limit = 8, base = PA_BASE } = {}) {
  const toks = tokensOf(query);
  const empty = { bab: [], bagian: [], glosarium: [], lesi: [], total: 0 };
  if (!index || !toks.length || toks.join('').length < 2) return empty;
  const babTitle = Object.fromEntries((index.bab || []).map((b) => [b.id, b.judul]));
  const bab = [];
  const bagian = [];
  (index.bab || []).forEach((b) => {
    bab.push({ score: score([{ text: b.judul, w: 3 }, { text: b.judulId, w: 2 }], toks), title: b.judul, sub: b.judulId, to: `${base}/bab/${b.id}`, no: b.no });
    (b.bagian || []).forEach((x) => bagian.push({ score: score([{ text: x.judul, w: 3 }], toks), title: x.judul, sub: `Bab ${b.no}: ${b.judul}`, to: `${base}/bab/${b.id}#${x.id}` }));
  });
  const glosarium = (index.glosarium || []).map((g) => ({ score: score([{ text: g.t, w: 3 }, { text: g.a, w: 1 }], toks), title: g.t, sub: g.a, bab: babTitle[g.b] || g.b, to: `${base}/bab/${g.b}` }));
  const lesi = (index.lesi || []).map((l) => ({ score: score([{ text: l.nama, w: 3 }, { text: l.organ, w: 2 }, { text: l.kelompok, w: 1 }, { text: l.ciri, w: 1 }], toks), title: l.nama, sub: [l.organ, l.kelompok].filter(Boolean).join(' · '), to: `${base}/praktikum/${l.p}#lesi-${l.id}`, modul: l.p.toUpperCase() }));
  const out = { bab: top(bab, limit), bagian: top(bagian, limit), glosarium: top(glosarium, limit), lesi: top(lesi, limit) };
  out.total = out.bab.length + out.bagian.length + out.glosarium.length + out.lesi.length;
  return out;
}
