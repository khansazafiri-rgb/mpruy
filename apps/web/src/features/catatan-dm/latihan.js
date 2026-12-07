// Latihan ringan yang dibangun otomatis dari isi catatan (tanpa soal karangan): pilihan ganda singkat,
// pasangkan label-isi, urutkan langkah, dan flashcard per bagian. Murni (tanpa React) supaya bisa dites.
import { KELOMPOK } from './skdi.js';
import { pecahLabel, polos } from './teks.js';

/** Acak deterministik (seed teks) supaya urutan stabil antar-render, berubah saat seed berubah. */
export function acak(arr, seed = '') {
  let h = 2166136261;
  for (let i = 0; i < seed.length; i++) h = Math.imul(h ^ seed.charCodeAt(i), 16777619) >>> 0;
  const rnd = () => { h = (Math.imul(h ^ (h >>> 15), 2246822507) + 0x9e3779b9) >>> 0; return h / 4294967296; };
  const a = arr.slice();
  for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
  return a;
}

const potong = (s, n = 200) => { const t = polos(s); return t.length <= n ? t : `${t.slice(0, n - 1).replace(/\s+\S*$/, '')}…`; };
const tabelDari = (sec) => (sec.blok || []).find((b) => b.t === 'table' && b.rows?.length >= 3 && b.head?.length >= 2);

/** Baris berlabel ("**Label:** isi") dari bagian, bila ada >= 3. */
export function barisLabel(sec) {
  for (const b of sec.blok || []) {
    if (b.t !== 'p') continue;
    const pc = pecahLabel(b.x);
    if (pc && pc.rows.length >= 3 && pc.rows.length <= 10 && pc.rows.every((r) => r.isi && r.label.length <= 40)) return pc.rows;
  }
  return null;
}

function pilihan(benar, lain, seed, n = 4) {
  const opsi = acak([...new Set(lain.filter((x) => x && x !== benar))], seed).slice(0, n - 1);
  return acak([benar, ...opsi], `${seed}#o`);
}

/** Tabel diagnosis banding -> "temuan ini paling cocok dengan ...?". */
export function soalBanding(sec, seed) {
  const t = tabelDari(sec);
  if (!t) return [];
  const col = Math.max(1, t.head.findIndex((h) => /mendukung|ciri|gambaran|khas|temuan/i.test(h)));
  const nama = t.rows.map((r) => polos(r[0]));
  return t.rows.map((r, i) => {
    if (!polos(r[col]) || !nama[i]) return null;
    const bahas = t.head.map((h, c) => (c > 0 && c !== col && polos(r[c]) ? `${polos(h)}: ${potong(r[c], 160)}` : '')).filter(Boolean).join(' · ');
    return { id: `b${i}`, jenis: 'Diagnosis banding', tanya: `Temuan: ${potong(r[col], 220)}. Paling cocok dengan apa?`, opsi: pilihan(nama[i], nama, `${seed}${i}`), benar: nama[i], bahas };
  }).filter(Boolean);
}

/** Paragraf berlabel (mis. manifestasi per sistem organ, tatalaksana bertahap) -> "isi ini termasuk ...?". */
export function soalLabel(sec, seed) {
  const rows = barisLabel(sec);
  if (!rows || sec.key === 'alur') return [];
  const label = rows.map((r) => r.label);
  return rows.map((r, i) => ({
    id: `l${sec.judul}${i}`, jenis: sec.judul, tanya: `Di bagian ${sec.judul.toLowerCase()}: “${potong(r.isi, 200)}” termasuk yang mana?`,
    opsi: pilihan(r.label, label, `${seed}${sec.judul}${i}`), benar: r.label, bahas: '',
  }));
}

/** Tingkat kompetensi SKDI butir ini. */
export function soalTingkat(judul, tingkat, jenis) {
  if (!tingkat) return [];
  const kel = KELOMPOK[jenis === 'keterampilan' ? 'keterampilan' : 'penyakit'].filter((k) => k.t);
  const nama = (k) => (jenis === 'keterampilan' ? `Miller ${k.t}` : `Tingkat ${k.t}`);
  const benar = kel.find((k) => k.t === tingkat);
  if (!benar) return [];
  return [{
    id: 'tingkat', jenis: 'SKDI', tanya: `Berapa tingkat kompetensi SKDI untuk “${judul}”?`,
    opsi: kel.slice(0, 5).map(nama), benar: nama(benar), bahas: benar.arti,
  }];
}

/** Satu set latihan singkat untuk satu butir (maks `n` soal, campuran jenis). */
export function buatLatihan(e, tingkat, seed = '', n = 8) {
  const s = `${e.id}${seed}`;
  const banding = e.bagian.filter((x) => x.key === 'banding').flatMap((x) => soalBanding(x, s));
  const label = e.bagian.filter((x) => !['banding', 'tilik', 'sumber', 'vinyet', 'faq', 'skenario'].includes(x.key)).flatMap((x) => soalLabel(x, s));
  const pool = [...acak(banding, `${s}b`).slice(0, 4), ...acak(label, `${s}l`).slice(0, 5)];
  const tk = soalTingkat(e.judul, tingkat, e.jenis);
  return [...tk, ...acak(pool, `${s}p`)].slice(0, n);
}

/** Langkah berurutan dari bagian (alur berpikir klinis atau langkah prosedur), untuk permainan "urutkan". */
export function langkahUrut(sec) {
  if (sec.key === 'langkah' && sec.langkah?.length >= 4 && sec.langkah.length <= 14) return sec.langkah.map((x) => potong(x, 180));
  if (sec.key === 'alur') {
    for (const b of sec.blok || []) {
      const pc = b.t === 'p' ? pecahLabel(b.x) : null;
      if (pc && pc.rows.length >= 4) return pc.rows.slice(1).map((r) => potong(r.isi, 180)).filter(Boolean);
    }
  }
  return null;
}

/** Flashcard dari satu bagian: tanya jawab, baris berlabel, dan sel tabel. */
export function kartuBagian(sec, judulButir) {
  const out = [];
  if (sec.key === 'faq') (sec.items || []).forEach((x, i) => out.push({ id: `f${i}`, front: polos(x.q), back: polos(x.a) }));
  if (sec.key === 'vinyet') (sec.tanya || []).forEach((x, i) => out.push({ id: `v${i}`, front: polos(x.q), back: polos(x.a) }));
  if (sec.key === 'jebakan' || sec.key === 'tilik' || sec.key === 'sumber') return out;
  const rows = barisLabel(sec);
  if (rows && sec.key !== 'alur') rows.forEach((r, i) => out.push({ id: `l${i}`, front: `${judulButir} · ${sec.judul}: ${r.label}?`, back: potong(r.isi, 420) }));
  (sec.blok || []).filter((b) => b.t === 'table').forEach((t, ti) => {
    t.rows.forEach((r, ri) => r.forEach((c, ci) => {
      if (ci > 0 && polos(c) && polos(r[0])) out.push({ id: `t${ti}.${ri}.${ci}`, front: `${polos(r[0])} · ${polos(t.head[ci] || '')}?`, back: potong(c, 420) });
    }));
  });
  return out.filter((c) => c.front && c.back).slice(0, 40);
}
