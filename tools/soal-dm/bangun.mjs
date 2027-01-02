// Menyalin soal UKMPPD dari folder produksi ke apps/pocketbase/content/soal-dm, lengkap dengan butir tiap soal.
//
//   node tools/soal-dm/bangun.mjs "E:\bisnis\Medcoel Soal DM UKMPPD"
//
// Butir diambil dari _kerja/sumber/<bab>*.jsonl (field "b"). Soal tambahan yang tidak ada di sana (tools/tambah.mjs)
// mengikuti butir soal lain berawalan kode sama. Gagal bila ada soal tanpa butir di Catatan DM.
import { createHash } from 'node:crypto';
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const folder = process.argv[2];
const akar = folder && join(folder, '1-latihan-per-butir-SKDI');
if (!akar || !existsSync(akar)) { console.error('Beri path folder "Medcoel Soal DM UKMPPD".'); process.exit(1); }
const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');
const tujuan = join(repo, 'apps/pocketbase/content/soal-dm');

const index = JSON.parse(readFileSync(join(repo, 'apps/pocketbase/content/catatan-dm/index.json'), 'utf8'));
const butirBab = {};
index.stase.forEach((s) => s.bab.forEach((b) => { butirBab[b.id] = new Set(b.butir.map((x) => x.id)); }));

const dirSumber = join(folder, '_kerja', 'sumber');
function petaButir(bab) {
  const peta = {};
  const pola = new RegExp(`^${bab}(\\.p\\d+)?\\.jsonl$`);
  for (const f of readdirSync(dirSumber).filter((n) => pola.test(n)).sort()) {
    for (const baris of readFileSync(join(dirSumber, f), 'utf8').split('\n')) {
      if (!baris.trim()) continue;
      const s = JSON.parse(baris);
      peta[`DM-${bab.toUpperCase()}-${s.id}`] = s.b;
    }
  }
  return peta;
}

const daftar = [];
const masalah = [];
let total = 0;
const sidik = createHash('sha256');
mkdirSync(tujuan, { recursive: true });
for (const stase of readdirSync(akar).sort()) {
  for (const f of readdirSync(join(akar, stase)).filter((n) => n.endsWith('.json')).sort()) {
    const bab = f.replace(/\.json$/, '');
    if (!butirBab[bab]) { masalah.push(`${bab}: bab tidak ada di Catatan DM`); continue; }
    const isi = JSON.parse(readFileSync(join(akar, stase, f), 'utf8'));
    const peta = petaButir(bab);
    const awalan = (code) => code.slice(0, code.lastIndexOf('-'));
    const perAwalan = {};
    for (const [code, b] of Object.entries(peta)) (perAwalan[awalan(code)] ||= new Set()).add(b);
    for (const q of isi.questions) {
      const calon = perAwalan[awalan(q.code)];
      if (!peta[q.code] && calon?.size === 1) peta[q.code] = [...calon][0];
    }
    const butirByCode = {};
    const tanpa = [];
    for (const q of isi.questions) {
      if (butirBab[bab].has(peta[q.code])) butirByCode[q.code] = peta[q.code];
      else tanpa.push(`${q.code} -> ${peta[q.code]}`);
    }
    if (tanpa.length) masalah.push(`${bab}: ${tanpa.length} soal tanpa butir yang cocok (mis. ${tanpa[0]})`);
    const subject = `dm-${bab.split('-')[0]}`;
    const teks = `${JSON.stringify({ subject, schemaVersion: isi.schemaVersion, chapter: isi.chapter, butirByCode, questions: isi.questions })}\n`;
    writeFileSync(join(tujuan, `${bab}.json`), teks);
    sidik.update(teks);
    daftar.push(bab);
    total += isi.questions.length;
  }
}
writeFileSync(join(tujuan, 'index.json'), `${JSON.stringify({ versi: sidik.digest('hex'), total, bab: daftar })}\n`);
console.log(`${daftar.length} bab, ${total} soal ditulis ke ${tujuan}`);
if (masalah.length) { console.error(masalah.join('\n')); process.exit(1); }
