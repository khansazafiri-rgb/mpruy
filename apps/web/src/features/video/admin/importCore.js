// Impor massal video: membaca tabel tempelan/CSV dan mencocokkannya ke BAB atau butir. Fungsi murni supaya bisa dites.
// Hanya KODE yang persis sama yang langsung dipasang. Judul dan kode di nama berkas hanya menghasilkan tebakan untuk diperiksa admin.
import { parseVideo } from '../videoLink.js';

const HEAD = {
  ref: ['kode', 'id', 'code', 'ref', 'kode butir', 'kode bab', 'skdi'],
  url: ['url', 'tautan', 'link', 'url video', 'tautan video', 'link video'],
  title: ['judul', 'judul video', 'title'],
  name: ['nama', 'butir', 'nama butir', 'penyakit', 'keterampilan'],
  group: ['stase', 'mata kuliah', 'mk'],
  sub: ['bab'],
  duration: ['durasi', 'duration'],
  poster: ['poster', 'thumbnail', 'sampul'],
  role: ['peran', 'role', 'jenis'],
};
const clean = (s) => String(s ?? '').replace(/^\uFEFF/, '').trim();
export const norm = (s) => clean(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
/** "P26.KVS.T02" -> "p26-kvs-t02" */
export const normCode = (s) => norm(s).replace(/ /g, '-');

/** CSV / TSV / titik koma, dengan kutip ganda. -> baris berisi sel. */
export function parseTable(text) {
  const src = String(text || '').replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n');
  const first = src.split('\n', 1)[0];
  const sep = ['\t', ';', ','].map((c) => [c, first.split(c).length]).sort((a, b) => b[1] - a[1])[0][0];
  const rows = [];
  let row = []; let cell = ''; let quoted = false;
  for (let i = 0; i < src.length; i += 1) {
    const c = src[i];
    if (quoted) { if (c !== '"') cell += c; else if (src[i + 1] === '"') { cell += '"'; i += 1; } else quoted = false; } else if (c === '"' && !cell) quoted = true;
    else if (c === sep) { row.push(cell); cell = ''; } else if (c === '\n') { row.push(cell); rows.push(row); row = []; cell = ''; } else cell += c;
  }
  row.push(cell); rows.push(row);
  return rows.map((r) => r.map(clean)).filter((r) => r.some(Boolean));
}

/** "8:24", "1:02:03", "504" -> detik; kosong/tidak jelas -> 0. */
export function parseDurasi(s) {
  const t = clean(s).replace(',', '.');
  if (/^\d+(\.\d+)?$/.test(t)) return Math.round(Number(t));
  const p = /^(?:(\d+):)?(\d{1,2}):(\d{2})$/.exec(t);
  return p ? Number(p[1] || 0) * 3600 + Number(p[2]) * 60 + Number(p[3]) : 0;
}

const isUrl = (s) => /^https?:\/\//i.test(s);
/** Baris sel -> objek menurut judul kolom; tanpa baris judul, kolom ditebak dari isinya. */
export function toObjects(table, codes) {
  if (!table.length) return [];
  const keys = table[0].map((h) => Object.keys(HEAD).find((k) => HEAD[k].includes(norm(h))) || '');
  if (keys.includes('url') && !table[0].some(isUrl)) {
    return table.slice(1).map((r, i) => ({ line: i + 2, ...Object.fromEntries(keys.map((k, j) => [k, r[j] || '']).filter(([k]) => k)) }));
  }
  return table.map((r, i) => {
    const url = r.find(isUrl) || '';
    const ref = r.find((c) => codes.has(normCode(c)) || codes.has(c)) || '';
    return { line: i + 1, url, ref, title: r.find((c) => c && c !== url && c !== ref) || '' };
  });
}

/** targets: [{ ref, code, title, group }]. Indeks untuk pencocokan cepat (ribuan baris x 1.351 butir). */
export function buildIndex(targets) {
  const codes = new Map();
  const words = new Map();
  const size = new Map();
  targets.forEach((t) => {
    codes.set(t.ref, t);
    if (t.code) codes.set(normCode(t.code), t);
    const w = new Set(norm(t.title).split(' ').filter((x) => x.length > 2));
    size.set(t, w.size);
    w.forEach((x) => { if (!words.has(x)) words.set(x, []); words.get(x).push(t); });
  });
  return { codes, words, size };
}

/** Tebakan terbaik dari teks bebas: kode yang terselip di dalamnya, atau kemiripan judul (Dice >= 0,5). */
export function suggest(index, text, group = '') {
  const t = norm(text).split(' ').filter(Boolean);
  for (let n = 5; n >= 2; n -= 1) for (let i = 0; i + n <= t.length; i += 1) { const hit = index.codes.get(t.slice(i, i + n).join('-')); if (hit) return hit; }
  const w = new Set(t.filter((x) => x.length > 2));
  const score = new Map();
  w.forEach((x) => (index.words.get(x) || []).forEach((c) => score.set(c, (score.get(c) || 0) + 1)));
  const g = norm(group);
  let best = null; let top = 0;
  score.forEach((n, c) => {
    const s = (2 * n) / (w.size + index.size.get(c)) + (g && [norm(c.group), norm(c.groupId)].includes(g) ? 0.2 : 0);
    if (s > top) { top = s; best = c; }
  });
  return top >= 0.5 ? best : null;
}

const fileName = (url) => { try { return decodeURIComponent(url.split(/[?#]/)[0].split('/').pop()).replace(/\.\w+$/, ''); } catch { return ''; } };

/** -> { ready, pending, bad, empty }: siap dipasang, perlu dicocokkan, bermasalah, dan jumlah baris tanpa tautan. */
export function resolveRows(objects, index) {
  const out = { ready: [], pending: [], bad: [], empty: 0 };
  const seen = new Set();
  objects.forEach((o) => {
    if (!o.url) { out.empty += 1; return; }
    const v = parseVideo(o.url);
    if (!v) { out.bad.push({ ...o, reason: 'Tautan belum dikenali. Pakai https dengan akhiran .mp4, .webm, atau .m3u8.' }); return; }
    const hit = o.ref ? index.codes.get(o.ref) || index.codes.get(normCode(o.ref)) : null;
    const title = o.title || o.name || hit?.title || fileName(v.url);
    const row = { line: o.line, url: v.url, title: title.slice(0, 200), duration: parseDurasi(o.duration), poster: o.poster || '', extra: /tambah|extra/i.test(o.role || '') };
    const key = `${hit?.ref || ''}|${v.url}|${hit ? '' : title}`;
    if (seen.has(key)) { out.bad.push({ ...o, reason: 'Baris ini sama dengan baris sebelumnya.' }); return; }
    seen.add(key);
    if (hit) out.ready.push({ ...row, ref: hit.ref, target: hit });
    else {
      const guess = suggest(index, o.ref, o.group) || suggest(index, o.name || o.sub || o.title, o.group) || suggest(index, fileName(v.url), o.group);
      out.pending.push({ ...row, code: o.ref || '', suggestion: guess?.ref || '', target: guess });
    }
  });
  return out;
}

const cell = (s) => { const t = String(s ?? ''); return /[";\n]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
/** Titik koma + BOM: Excel berbahasa Indonesia langsung memecahnya ke kolom. */
export const toCsv = (rows) => `\uFEFF${rows.map((r) => r.map(cell).join(';')).join('\r\n')}\r\n`;
