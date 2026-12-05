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
  for (const f of readdirSync(BASE + 'content/soal').filter((x) => /^\d\d-.*(?<!\.en)\.json$/.test(x))) for (const q of J(`content/soal/${f}`).soal) {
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
  for (const f of readdirSync(BASE + 'content/soal').filter((x) => /^\d\d-.*(?<!\.en)\.json$/.test(x))) for (const q of J(`content/soal/${f}`).soal) if (q.gambar) chk(q.gambar, q.id);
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

// ---------------- Patologi Klinik (pk) dan pemisahan mata kuliah ----------------
const PK = new URL('../content/catatan-pk/', import.meta.url).pathname;
const JK = (p) => JSON.parse(readFileSync(PK + p, 'utf8'));
const pkBab = readdirSync(PK + 'content').filter((n) => /^bab-\d{2}-/.test(n)).sort();

test('mata kuliah: hanya pa, pk, dan fk dikenal; asing dan nama prototipe ditolak', () => {
  assert.deepEqual(Object.keys(core.SUBJECTS), ['pa', 'pk', 'fk']);
  assert.equal(core.subjectOf('pk').folder, 'catatan-pk');
  for (const bad of ['xx', 'constructor', '__proto__', 'toString', '', undefined]) assert.equal(core.subjectOf(bad) === null || bad === undefined, true, String(bad));
});

test('penekanan per mata kuliah: PA >=4/2-3, PK >=3/2', () => {
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => core.emphasis(n, 'pa')), ['dasar', 'dasar', 'penting', 'penting', 'sering', 'sering']);
  assert.deepEqual([0, 1, 2, 3, 4, 5].map((n) => core.emphasis(n, 'pk')), ['dasar', 'dasar', 'penting', 'sering', 'sering', 'sering']);
  assert.equal(core.emphasis(3), 'penting'); // tanpa mata kuliah = PA, perilaku lama
});

test('path gambar: PK tanpa sub-folder praktikum; PA tetap boleh', () => {
  assert.equal(core.safeAsset('anemia/s106c.webp', 'pk'), 'anemia/s106c.webp');
  assert.equal(core.safeAsset('praktikum/p2/x.webp', 'pk'), null);
  assert.equal(core.safeAsset('anemia/p2/x.webp', 'pk'), null);
  assert.equal(core.safeAsset('praktikum/p2/x.webp', 'pa'), 'praktikum/p2/x.webp');
  assert.equal(core.safeAsset('inflammation/s5.webp'), 'inflammation/s5.webp');
  assert.equal(core.safeAsset('anemia/s1.webp', 'zz'), null);
});

test('progres: PA datar dan PK di kunci "pk" tidak saling menimpa', () => {
  const a = core.mergeProgress({}, 'pa', { kedalaman: 'ringkas', jawab: { 'inflammation-1': 'A' } });
  const b = core.mergeProgress(a, 'pk', { jawab: { 'anemia-1': 'C' }, paham: { 'anemia#x': 1 } });
  assert.deepEqual(core.readProgress(b, 'pa').jawab, { 'inflammation-1': 'A' });
  assert.deepEqual(core.readProgress(b, 'pk').jawab, { 'anemia-1': 'C' });
  const c = core.mergeProgress(b, 'pa', { kedalaman: 'standar' }); // PA menulis ulang
  assert.deepEqual(core.readProgress(c, 'pk').paham, { 'anemia#x': 1 });
  assert.equal(core.readProgress(c, 'pa').pk, undefined);
  assert.deepEqual(core.readProgress(undefined, 'pk'), core.cleanProgress({}));
  const big = {}; for (let i = 0; i < 3000; i += 1) big[`${'a'.repeat(50)}${i % 90}#${'b'.repeat(50)}${i}#${i % 900}`] = 1;
  assert.throws(() => core.mergeProgress({}, 'pk', { kartu: big }), /terlalu besar/); // satu mata kuliah dibatasi 120 KB
});

test('paket PK: 34 bab (nomor 1..34), 427 soal, 66 visual', () => {
  assert.equal(pkBab.length, 34);
  const ids = pkBab.map((d) => JK(`content/${d}/bab.json`));
  assert.deepEqual(ids.map((b) => b.no), Array.from({ length: 34 }, (_, i) => i + 1));
  assert.equal(new Set(ids.map((b) => b.id)).size, 34);
  const soalFiles = readdirSync(PK + 'content/soal').filter((n) => /^\d\d-.*(?<!\.en)\.json$/.test(n));
  assert.equal(soalFiles.length, 34);
  assert.equal(soalFiles.reduce((n, f) => n + JK('content/soal/' + f).soal.length, 0), 427);
  assert.equal(readdirSync(PK + 'content/visual').filter((n) => n.endsWith('.json') && !n.endsWith('.en.json') && n !== '_peta.json').length, 66);
});

test('paket PK: id bab/soal tidak bentrok dengan PA, id soal unik dan aman sebagai kunci progres', () => {
  const paIds = new Set(readdirSync(BASE + 'content').filter((n) => /^bab-/.test(n)).map((d) => J(`content/${d}/bab.json`).id));
  const pkIds = pkBab.map((d) => JK(`content/${d}/bab.json`).id);
  for (const id of pkIds) { assert.ok(core.isId(id), id); assert.equal(paIds.has(id), false, 'bentrok dengan PA: ' + id); }
  const paSoal = new Set(); readdirSync(BASE + 'content/soal').filter((n) => n.endsWith('.json') && !n.endsWith('.en.json')).forEach((f) => J('content/soal/' + f).soal.forEach((q) => paSoal.add(q.id)));
  const seen = new Set();
  readdirSync(PK + 'content/soal').filter((n) => n.endsWith('.json') && !n.endsWith('.en.json')).forEach((f) => JK('content/soal/' + f).soal.forEach((q) => {
    assert.ok(/^[a-z0-9-]{1,64}$/.test(q.id), q.id); assert.equal(seen.has(q.id), false, 'ganda: ' + q.id); seen.add(q.id);
    assert.equal(paSoal.has(q.id), false, 'bentrok dengan soal PA: ' + q.id);
    assert.ok(['mcq', '1234', 'sebab_akibat', 'short'].includes(q.tipe), q.id + ' ' + q.tipe);
    assert.ok(['dari-pengguna', 'terverifikasi-sumber', 'disimpulkan', 'meragukan'].includes(q.status_kunci), q.id);
    if (q.opsi && Object.keys(q.opsi).length) assert.ok(q.opsi[q.kunci], 'kunci ada di opsi: ' + q.id);
  }));
  assert.equal(seen.size, 427);
});

test('paket PK: semua gambar yang dirujuk ada, lolos penjaga path, dan punya ukuran', () => {
  let n = 0;
  for (const d of pkBab) {
    const b = JK(`content/${d}/bab.json`);
    const gambar = JK(`content/${d}/gambar.json`);
    const meta = JK(`assets/${b.id}/_meta.json`);
    for (const k of Object.keys(gambar)) {
      const rel = `${b.id}/${k}.webp`;
      assert.equal(core.safeAsset(rel, 'pk'), rel, rel);
      assert.ok(existsSync(PK + 'assets/' + rel), 'berkas ada: ' + rel);
      assert.ok(meta[k] && meta[k].w > 0 && meta[k].h > 0, 'ukuran: ' + rel); n += 1;
    }
    for (const pid of b.urutan) {
      const p = JK(`content/${d}/${pid}.json`);
      for (const t of String(p.standar || '').match(/\{\{img:([^}]+)\}\}/g) || []) assert.ok(gambar[t.slice(6, -2)], `token gambar ${t} di ${b.id}/${pid}`);
    }
  }
  assert.ok(n >= 150, 'jumlah gambar ' + n);
});

test('paket PK: tiap visual yang dirujuk bagian ada dan berjenis dikenal', () => {
  const peta = JK('content/visual/_peta.json');
  for (const d of pkBab) {
    const b = JK(`content/${d}/bab.json`);
    for (const pid of b.urutan) for (const v of JK(`content/${d}/${pid}.json`).visual || []) {
      assert.ok(existsSync(PK + `content/visual/${v.id}.json`), 'visual ada: ' + v.id);
      assert.ok(JENIS.includes(JK(`content/visual/${v.id}.json`).jenis), v.id);
    }
  }
  assert.ok(Object.keys(peta).length > 10);
});

// ---------------- Farmakologi (fk) ----------------
const FK = new URL('../content/catatan-fk/', import.meta.url).pathname;
const JF = (p) => JSON.parse(readFileSync(FK + p, 'utf8'));
const fkBab = readdirSync(FK + 'content').filter((n) => /^bab-\d{2}-/.test(n)).sort();
const VIZ_FK = [...JENIS, 'pasangan', 'skema', 'kalkulator', 'simulasi'];

test('penekanan relatif (FK): bab banyak soal dan bab sedikit soal sama-sama punya 🔴🟡🟢', () => {
  assert.deepEqual([1, 2, 3, 4, 6, 9].map((n) => core.emphasis(n, 'fk', 3)), ['dasar', 'dasar', 'penting', 'penting', 'sering', 'sering']);
  assert.equal(core.emphasis(3, 'fk', 20), 'dasar'); assert.equal(core.emphasis(30, 'fk', 20), 'sering'); assert.equal(core.emphasis(15, 'fk', 20), 'penting');
  assert.equal(core.emphasis(2, 'fk', 0), 'penting'); // rata-rata 0 dianggap 1
  assert.equal(core.emphasis(3, 'pk', 99), 'sering'); // PA/PK tidak terpengaruh avg
});

test('path gambar: PNG hanya untuk soal/ dan hanya FK', () => {
  assert.equal(core.safeAsset('soal/farmakologi-umum-011.png', 'fk'), 'soal/farmakologi-umum-011.png');
  for (const [p, mk] of [['soal/x.png', 'pa'], ['soal/x.png', 'pk'], ['obat-cns/s3.png', 'fk'], ['soal/a/b.png', 'fk'], ['soal/../x.png', 'fk'], ['x.png', 'fk']]) assert.equal(core.safeAsset(p, mk), null, `${mk} ${p}`);
  assert.equal(core.safeAsset('obat-cns/s3.webp', 'fk'), 'obat-cns/s3.webp');
});

test('progres tiga mata kuliah: PA datar, pk dan fk di kunci sendiri, tidak saling menimpa', () => {
  let s = core.mergeProgress({}, 'pa', { jawab: { 'inflammation-1': 'A' } });
  s = core.mergeProgress(s, 'pk', { jawab: { 'anemia-1': 'B' } });
  s = core.mergeProgress(s, 'fk', { jawab: { 'dosis-1': 'C' }, salah: { 'dosis-1': 1 } });
  assert.deepEqual([core.readProgress(s, 'pa').jawab, core.readProgress(s, 'pk').jawab, core.readProgress(s, 'fk').jawab], [{ 'inflammation-1': 'A' }, { 'anemia-1': 'B' }, { 'dosis-1': 'C' }]);
  s = core.mergeProgress(s, 'pa', {}); s = core.mergeProgress(s, 'pk', {});
  assert.deepEqual(core.readProgress(s, 'fk').jawab, { 'dosis-1': 'C' }); assert.equal(core.readProgress(s, 'pa').fk, undefined);
});

test('paket FK: 22 bab (UTB 1-12, UAB 13-22), 850 soal, 119 visual', () => {
  assert.equal(fkBab.length, 22);
  const babs = fkBab.map((d) => JF(`content/${d}/bab.json`));
  assert.deepEqual(babs.map((b) => b.no), Array.from({ length: 22 }, (_, i) => i + 1));
  assert.equal(new Set(babs.map((b) => b.id)).size, 22);
  const files = readdirSync(FK + 'content/soal').filter((n) => /^\d\d-.*(?<!\.en)\.json$/.test(n));
  assert.equal(files.length, 22);
  let n = 0; for (const f of files) { const d = JF('content/soal/' + f); n += d.soal.length; assert.ok(['UTB', 'UAB'].includes(d.ujian), f); }
  assert.equal(n, 850);
  assert.equal(readdirSync(FK + 'content/visual').filter((x) => x.endsWith('.json') && !x.endsWith('.en.json') && x !== '_peta.json').length, 119);
});

test('paket FK: id tidak bentrok dengan PA/PK; soal aman sebagai kunci progres; tipe dan status dikenal', () => {
  const paIds = new Set(readdirSync(BASE + 'content').filter((x) => /^bab-/.test(x)).map((d) => J(`content/${d}/bab.json`).id));
  const pkIds = new Set(readdirSync(PK + 'content').filter((x) => /^bab-/.test(x)).map((d) => JK(`content/${d}/bab.json`).id));
  const soalOther = new Set();
  readdirSync(BASE + 'content/soal').filter((x) => x.endsWith('.json') && !x.endsWith('.en.json')).forEach((f) => J('content/soal/' + f).soal.forEach((q) => soalOther.add(q.id)));
  readdirSync(PK + 'content/soal').filter((x) => x.endsWith('.json') && !x.endsWith('.en.json')).forEach((f) => JK('content/soal/' + f).soal.forEach((q) => soalOther.add(q.id)));
  for (const d of fkBab) { const id = JF(`content/${d}/bab.json`).id; assert.ok(core.isId(id), id); assert.equal(paIds.has(id) || pkIds.has(id), false, 'bentrok bab ' + id); }
  const seen = new Set();
  for (const f of readdirSync(FK + 'content/soal').filter((x) => x.endsWith('.json') && !x.endsWith('.en.json'))) for (const q of JF('content/soal/' + f).soal) {
    assert.ok(/^[a-z0-9-]{1,64}$/.test(q.id), q.id); assert.equal(seen.has(q.id), false, 'ganda ' + q.id); seen.add(q.id); assert.equal(soalOther.has(q.id), false, 'bentrok soal ' + q.id);
    assert.ok(['mcq', '1234', 'short'].includes(q.tipe), q.id); assert.ok(['dari-pengguna', 'terverifikasi-sumber', 'disimpulkan', 'meragukan'].includes(q.status_kunci), q.id);
    if (q.opsi && Object.keys(q.opsi).length) assert.ok(q.opsi[q.kunci], 'kunci ada di opsi: ' + q.id); else assert.equal(q.tipe, 'short', q.id);
  }
  assert.equal(seen.size, 850);
});

test('paket FK: gambar bab ada + berukuran + lolos penjaga path; gambar soal PNG ada', () => {
  let n = 0;
  for (const d of fkBab) {
    const b = JF(`content/${d}/bab.json`); const gambar = JF(`content/${d}/gambar.json`); const metaFile = FK + `assets/${b.id}/_meta.json`;
    const meta = existsSync(metaFile) ? JSON.parse(readFileSync(metaFile, 'utf8')) : {};
    for (const k of Object.keys(gambar)) { const rel = `${b.id}/${k}.webp`; assert.equal(core.safeAsset(rel, 'fk'), rel); assert.ok(existsSync(FK + 'assets/' + rel), rel); assert.ok(meta[k] && meta[k].w > 0 && meta[k].h > 0, 'ukuran ' + rel); n += 1; }
  }
  assert.equal(n, 62); // 63 berkas WebP; satu tidak dirujuk gambar.json
  for (const f of readdirSync(FK + 'content/soal').filter((x) => x.endsWith('.json') && !x.endsWith('.en.json'))) for (const q of JF('content/soal/' + f).soal) if (q.gambar) {
    const rel = q.gambar.replace(/^assets\//, ''); assert.equal(core.safeAsset(rel, 'fk'), rel); assert.ok(existsSync(FK + 'assets/' + rel), rel);
  }
});

test('paket FK: visual dikenal; skema aman (tanpa script/handler/tautan luar); kalkulator memakai ekspresi sederhana', () => {
  const kinds = {};
  for (const f of readdirSync(FK + 'content/visual').filter((x) => x.endsWith('.json') && !x.endsWith('.en.json') && x !== '_peta.json')) {
    const v = JF('content/visual/' + f); kinds[v.jenis] = (kinds[v.jenis] || 0) + 1; assert.ok(VIZ_FK.includes(v.jenis), f);
    if (v.jenis === 'skema') for (const p of v.panel) { assert.ok(/^<svg[\s>]/.test(p.svg), f); assert.ok(!/<script|on[a-z]+\s*=|javascript:|<foreignObject|<iframe|<style|href\s*=|<image/i.test(p.svg), 'svg tidak aman: ' + f); }
    if (v.jenis === 'kalkulator') for (const s of [...v.langkah, v.hasil]) assert.ok(/^[A-Za-z0-9_+\-*/().,?:<>=!' %]*$/.test(s.f.replace(/Math\.(ceil|pow|floor|round)/g, 'M')), 'ekspresi: ' + s.f);
    if (v.jenis === 'simulasi') assert.ok(['infus', 'peluruhan', 'multidosis', 'ionisasi', 'ordenol', 'dosisrespons', 'indeksterapi'].includes(v.model), f);
  }
  assert.deepEqual(kinds, { banding: 21, alur: 19, pasangan: 18, pohon: 13, skema: 12, kalkulator: 11, simulasi: 7, tahap: 6, zona: 6, kurva: 3, hierarki: 3 });
});

// ---------------- Laporan praktikum PA (foto dan penjelasan tambahan per lesi) ----------------
const LAP = new URL('../content/catatan-pa-laporan/', import.meta.url).pathname;
const LJ = () => JSON.parse(readFileSync(LAP + 'laporan.json', 'utf8'));

test('laporan praktikum: tiap lesi merujuk lesi PA yang ada; 32 lesi', () => {
  const lap = LJ();
  const ids = new Set(); for (const n of ['p2', 'p3', 'p4', 'p5', 'p6']) J(`content/praktikum-${n}.json`).lesi.forEach((l) => ids.add(l.id));
  const keys = Object.keys(lap.lesi);
  assert.equal(keys.length, 32); for (const k of keys) assert.ok(ids.has(k), 'lesi tidak dikenal: ' + k);
  for (const id of ids) assert.ok(lap.lesi[id], 'lesi PA tanpa laporan: ' + id); // 32 lesi PA, semuanya terisi
  assert.equal(lap.p1, undefined);
  for (const k of keys) { const l = lap.lesi[k]; for (const f of ['klinis', 'makro', 'mikro']) assert.ok(l[f] && l[f].length > 30, `${k}.${f}`); assert.ok(l.kunci.length >= 2 && l.gambar.length >= 1, k); }
});

test('laporan praktikum: foto ada, lolos penjaga path, punya ukuran, tanpa EXIF, tanpa nama/NIM', () => {
  const lap = LJ(); const meta = JSON.parse(readFileSync(LAP + 'assets/_meta.json', 'utf8'));
  const fotos = Object.values(lap.lesi).flatMap((l) => l.gambar);
  assert.equal(fotos.length, 96); assert.equal(new Set(fotos.map((g) => g.file)).size, 96);
  for (const g of fotos) {
    assert.equal(core.safeAsset(g.file, 'pa'), g.file, g.file); assert.equal(core.safeAsset(g.file, 'pk'), g.file); // aturan path sama; endpoint hanya melayani dari folder laporan untuk PA
    const name = g.file.replace(/^laporan-praktikum\//, '').replace(/\.webp$/, '');
    assert.ok(existsSync(LAP + 'assets/' + name + '.webp'), g.file); assert.ok(meta[name] && meta[name].w === g.w && meta[name].h === g.h, 'ukuran ' + g.file);
    assert.ok(g.caption && g.caption.length > 10, g.file);
    const buf = readFileSync(LAP + 'assets/' + name + '.webp'); assert.equal(buf.slice(0, 4).toString(), 'RIFF'); const chunks = []; for (let o = 12; o + 8 <= buf.length;) { chunks.push(buf.slice(o, o + 4).toString()); o += 8 + buf.readUInt32LE(o + 4) + (buf.readUInt32LE(o + 4) % 2); }
    assert.ok(!chunks.includes('EXIF') && !chunks.includes('XMP '), 'metadata ' + g.file);
  }
  const txt = readFileSync(LAP + 'laporan.json', 'utf8');
  assert.equal(/1112410\d\d/.test(txt), false, 'NIM'); for (const n of ['NADHIFA', 'NABILAH', 'MULKI', 'ANNISA', 'KEISHA', 'CHAMELIA', 'ADEL DEMISA', 'AULIA PUTRI', 'MIKEL', 'MARSHA', 'KHALILA', 'ATHALLAH', 'NINIES']) assert.equal(txt.toUpperCase().includes(n), false, n);
});
