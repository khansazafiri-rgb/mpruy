// Catatan Patologi Anatomi: logika akses/path/progres + keutuhan paket data (tanpa server).
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const core = require('../pb_hooks/lib/catatanPaCore.js');
const BASE = new URL('../content/catatan-pa/', import.meta.url).pathname;
const J = (p) => JSON.parse(readFileSync(BASE + p, 'utf8'));
const JENIS = ['alur', 'banding', 'tahap', 'kurva', 'pohon', 'hierarki', 'zona'];

test('akses: hanya FK Universitas Airlangga resmi (atau admin)', () => {
  assert.equal(core.canAccess('user', { name: 'FK Universitas Airlangga', unverified: false }), true);
  assert.equal(core.canAccess('user', { name: '  fk  universitas AIRLANGGA ', unverified: false }), true);
  assert.equal(core.canAccess('user', { name: 'FK Universitas Airlangga', unverified: true }), false);
  assert.equal(core.canAccess('user', { name: 'FIKKIA Universitas Airlangga', unverified: false }), false);
  assert.equal(core.canAccess('user', { name: 'Keperawatan Universitas Airlangga', unverified: false }), false);
  assert.equal(core.canAccess('user', { name: 'FK Universitas Indonesia', unverified: false }), false);
  assert.equal(core.canAccess('user', null), false);
  assert.equal(core.canAccess('admin', null), true);
  assert.equal(core.canAccess('agent', null), false);
  assert.equal(core.canAccess('user', { name: 'FK X', unverified: false }, 'FK X, FK Y'), true);
});

test('path gambar dibatasi', () => {
  for (const ok of ['inflammation/s5.webp', 'cell-injury/s10b.webp', 'praktikum/p2/a-1.webp', 'soal/q015.webp']) assert.equal(core.safeAsset(ok), ok, ok);
  for (const bad of ['', '../x.webp', 'a/../b.webp', '/etc/passwd', 'inflammation/_meta.json', 'inflammation/.webp', 'inflammation/x.png', 'a//b.webp', 'inflammation/p2/x.webp', 'a/b/c/d.webp', 'x'.repeat(200) + '.webp'])
    assert.equal(core.safeAsset(bad), null, bad);
});

test('penekanan 🔴🟡🟢 dari jumlah soal', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 9].map(core.emphasis), ['dasar', 'dasar', 'penting', 'penting', 'sering', 'sering']);
});

test('progres dibersihkan', () => {
  assert.deepEqual(core.cleanProgress(null), { kedalaman: 'standar', paham: {}, kartu: {}, salah: {}, jawab: {} });
  const p = core.cleanProgress({ kedalaman: 'x', paham: { 'a#b': 1, 'bad key': 1 }, kartu: { 'a#b#3': 1, 'a#b': 1 }, jawab: { 'q-1': 'C', 'q-2': 'Z' }, lain: 1 });
  assert.deepEqual(p, { kedalaman: 'standar', paham: { 'a#b': 1 }, kartu: { 'a#b#3': 1 }, salah: {}, jawab: { 'q-1': 'C' } });
});

const dirs = readdirSync(BASE + 'content').filter((d) => /^bab-\d\d-/.test(d)).sort();
const peta = J('content/visual/_peta.json');

test('paket: 24 bab, nomor 1..24 tanpa lubang', () => {
  assert.equal(dirs.length, 24);
  assert.deepEqual(dirs.map((d) => J(`content/${d}/bab.json`).no).sort((a, b) => a - b), Array.from({ length: 24 }, (_, i) => i + 1));
});

for (const d of dirs) {
  test(`paket: ${d} utuh (gambar, token, visual, soal)`, () => {
    const bab = J(`content/${d}/bab.json`);
    const gambar = J(`content/${d}/gambar.json`);
    const ukuran = existsSync(`${BASE}assets/${bab.id}/_meta.json`) ? J(`assets/${bab.id}/_meta.json`) : {};
    const soalFile = readdirSync(BASE + 'content/soal').find((n) => n.endsWith(`-${bab.id}.json`));
    const soal = soalFile ? J(`content/soal/${soalFile}`) : { soal: [] };
    const ids = new Set(bab.urutan);
    const lost = [];
    for (const pid of bab.urutan) {
      const p = J(`content/${d}/${pid}.json`);
      assert.equal(p.id, pid);
      const tok = [...String(p.standar || '').matchAll(/\{\{(img|tabel|kotak|rantai|viz):([A-Za-z0-9-]+)\}\}/g)];
      for (const [, kind, arg] of tok) {
        if (kind === 'img') {
          if (!gambar[arg]) lost.push(`${pid}: gambar ${arg} tidak ada di gambar.json`);
          else if (!existsSync(`${BASE}assets/${bab.id}/${arg}.webp`)) lost.push(`${pid}: berkas ${arg}.webp tidak ada`);
          else if (!ukuran[arg]) lost.push(`${pid}: ukuran ${arg} tidak ada`);
        } else if (kind === 'viz') {
          // Dua visual Cell Injury berupa berkas .html (tipe "html"), bukan spesifikasi JSON; diperlakukan terpisah (lihat PR).
          if (!existsSync(`${BASE}content/visual/${arg}.json`) && !existsSync(`${BASE}content/visual/${arg}.html`)) lost.push(`${pid}: visual ${arg} tidak ada`);
        } else {
          const arr = { tabel: p.tabel, kotak: p.kotak, rantai: p.rantai }[kind] || [];
          if (kind === 'rantai' ? !arr.length : Number(arg) >= arr.length) lost.push(`${pid}: token ${kind}:${arg} di luar jangkauan`);
        }
      }
      for (const t of p.tautan || []) if (!/^[a-z0-9-]+(#[a-z0-9-]+)?$/.test(t)) lost.push(`${pid}: tautan ${t} tidak valid`);
    }
    for (const [pid, vs] of Object.entries(peta[bab.id] || {})) {
      if (!ids.has(pid)) lost.push(`peta visual: bagian ${pid} tidak ada`);
      for (const v of vs) {
        const f = `${BASE}content/visual/${v}.json`;
        if (!existsSync(f)) lost.push(`peta visual: ${v} tidak ada`);
        else if (!JENIS.includes(JSON.parse(readFileSync(f, 'utf8')).jenis)) lost.push(`visual ${v}: jenis tidak dikenal`);
      }
    }
    for (const q of soal.soal) {
      if (!q.opsi[q.kunci]) lost.push(`soal ${q.id}: kunci ${q.kunci} tidak ada di opsi`);
      if (q.subtopik && !ids.has(q.subtopik)) lost.push(`soal ${q.id}: subtopik ${q.subtopik} tidak ada`);
      const [tb, tp] = String(q.tautanBagian || '').split('#');
      if (q.tautanBagian && (!dirs.some((x) => J(`content/${x}/bab.json`).id === tb) || (tp && !J(`content/${dirs.find((x) => J(`content/${x}/bab.json`).id === tb)}/bab.json`).urutan.includes(tp)))) lost.push(`soal ${q.id}: tautanBagian ${q.tautanBagian} tidak ada`);
      for (const g of [].concat(q.gambar || [])) { const f = typeof g === 'string' ? g : g.file; if (f && !existsSync(`${BASE}assets/soal/${f.replace(/^.*\//, '')}`)) lost.push(`soal ${q.id}: gambar ${f} tidak ada`); }
    }
    assert.deepEqual(lost, []);
  });
}

test('paket: id soal unik dan aman dipakai sebagai kunci progres', () => {
  const seen = new Set(); const bad = [];
  for (const f of readdirSync(BASE + 'content/soal').filter((x) => /^\d\d-.*\.json$/.test(x))) for (const q of J(`content/soal/${f}`).soal) {
    if (seen.has(q.id)) bad.push(`dobel ${q.id}`); seen.add(q.id);
    if (!/^[a-z0-9-]{1,64}$/.test(q.id)) bad.push(`id tidak valid ${q.id}`);
    if (Object.keys(q.opsi).join('') !== 'ABCDE') bad.push(`opsi ${q.id}`);
  }
  assert.equal(seen.size, 460); assert.deepEqual(bad, []);
});

test('paket: semua jalur gambar praktikum dan soal lolos penjaga path server', () => {
  const bad = [];
  const chk = (ref, where) => { const rel = String(ref).replace(/^assets\//, ''); if (core.safeAsset(rel) !== rel) bad.push(`${where}: ${ref}`); };
  for (const n of ['p2', 'p3', 'p4', 'p5', 'p6']) for (const l of J(`content/praktikum-${n}.json`).lesi) {
    for (const g of l.gambar || []) chk(g.file, `${n}/${l.id}/gambar`);
    if (l.pembanding) { chk(l.pembanding.normal, `${n}/${l.id}/normal`); chk(l.pembanding.patologis, `${n}/${l.id}/patologis`); }
    if (l.spot) chk(l.spot.gambar, `${n}/${l.id}/spot`);
  }
  for (const f of readdirSync(BASE + 'content/soal').filter((x) => /^\d\d-.*\.json$/.test(x))) for (const q of J(`content/soal/${f}`).soal) if (q.gambar) chk(q.gambar, q.id);
  assert.deepEqual(bad, []);
});

test('paket: praktikum P2-P6, foto ada, spot test lengkap', () => {
  for (const n of ['p2', 'p3', 'p4', 'p5', 'p6']) {
    const p = J(`content/praktikum-${n}.json`);
    const lost = [];
    for (const l of p.lesi) {
      for (const g of l.gambar || []) if (!existsSync(`${BASE}assets/praktikum/${n}/${String(g.file).replace(/^.*\//, '')}`)) lost.push(`${l.id}: ${g.file}`);
      if (!l.spot || !l.spot.gambar) lost.push(`${l.id}: spot test tanpa gambar`);
    }
    assert.deepEqual(lost, [], n);
  }
});
