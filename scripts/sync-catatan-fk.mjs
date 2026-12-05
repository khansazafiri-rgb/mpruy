// Menyalin isi jalan Catatan Farmakologi dari proyek sumber (Farmakologi/catatan-interaktif) ke apps/pocketbase/content/catatan-fk.
// Hanya content/ dan assets/ yang dibawa; berkas sumber dosen (PDF/PPT), buku, build/, index.html, publish/, _ekstrak/ TIDAK ikut.
// Pakai:  node scripts/sync-catatan-fk.mjs [--check]     (--check: gagal bila hasil salinan berbeda dari sumber)
import { cpSync, existsSync, mkdirSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createHash } from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const SRC = path.join(root, 'Farmakologi/catatan-interaktif');
const DST = path.join(root, 'apps/pocketbase/content/catatan-fk');
const KEEP = ['content', 'assets'];
const SKIP = (n) => n === '.DS_Store' || n === 'QC_ANGKA.md' || /^QC_.*\.md$/.test(n) || n === 'bab.md';
const check = process.argv.includes('--check');

function walk(dir, rel = '') {
  const out = [];
  for (const n of readdirSync(dir).sort()) {
    if (SKIP(n)) continue;
    const p = path.join(dir, n); const r = rel ? `${rel}/${n}` : n;
    if (statSync(p).isDirectory()) out.push(...walk(p, r)); else out.push(r);
  }
  return out;
}
const sha = (p) => createHash('sha256').update(readFileSync(p)).digest('hex');

if (!existsSync(SRC)) { console.error('Sumber tidak ada:', SRC); process.exit(2); }
const want = KEEP.flatMap((k) => walk(path.join(SRC, k), k));
if (check) {
  // terjemahan English (X.en.json) hanya ada di aplikasi, bukan di sumber penulis: jangan dihitung berlebih
  const have = new Set(KEEP.flatMap((k) => (existsSync(path.join(DST, k)) ? walk(path.join(DST, k), k) : [])).filter((f) => !f.endsWith('.en.json')));
  const bad = want.filter((f) => !have.has(f) || sha(path.join(SRC, f)) !== sha(path.join(DST, f)));
  const extra = [...have].filter((f) => !want.includes(f));
  if (bad.length || extra.length) { console.error(`Tidak sinkron: ${bad.length} berbeda/hilang, ${extra.length} berlebih`, bad.slice(0, 5), extra.slice(0, 5)); process.exit(1); }
  console.log(`Sinkron: ${want.length} berkas identik dengan sumber.`); process.exit(0);
}
// simpan terjemahan English (X.en.json) di tujuan supaya tidak hilang saat salin ulang
const overlays = KEEP.flatMap((k) => (existsSync(path.join(DST, k)) ? walk(path.join(DST, k), k) : [])).filter((f) => f.endsWith('.en.json')).map((f) => [f, readFileSync(path.join(DST, f))]);
for (const k of KEEP) rmSync(path.join(DST, k), { recursive: true, force: true });
for (const f of want) { const to = path.join(DST, f); mkdirSync(path.dirname(to), { recursive: true }); cpSync(path.join(SRC, f), to); }
for (const [f, buf] of overlays) if (want.includes(f.replace(/\.en\.json$/, '.json'))) writeFileSync(path.join(DST, f), buf);
console.log(`Disalin ${want.length} berkas ke ${path.relative(root, DST)}.`);
