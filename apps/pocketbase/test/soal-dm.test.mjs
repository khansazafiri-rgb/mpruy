import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';

const require = createRequire(import.meta.url);
const core = require('../pb_hooks/lib/soalDmCore.js');
const format = require('../pb_hooks/lib/format.js');
const content = join(dirname(fileURLToPath(import.meta.url)), '..', 'content');
const json = (p) => JSON.parse(readFileSync(join(content, p), 'utf8'));

const bab = { judul: 'Bab A', butir: [{ id: 'x1', judul: 'Satu' }, { id: 'x2', judul: 'Dua' }] };
const items = [{ setTitle: 'x1' }, { setTitle: 'x1' }, { setTitle: 'x2' }, { setTitle: 'y9' }, { setTitle: '' }];

test('hanya soal butir milik bab yang dihitung', () => {
  assert.deepEqual(core.hitung(core.milikBab(items, bab)), { total: 3, butir: { x1: 2, x2: 1 } });
});

test('slug stase, jumlah soal, dan judul latihan', () => {
  assert.equal(core.slugStase('ipd-03'), 'dm-ipd');
  assert.equal(core.jumlah(undefined, 150), 20);
  assert.equal(core.jumlah(500, 150), 100);
  assert.equal(core.jumlah(10, 7), 7);
  assert.equal(core.judul(bab, 'x2'), 'Dua');
  assert.equal(core.judul(bab, ''), 'Bab A');
});

test('isi soal: semua lolos pengurai, kode unik, butir ada di catatan', () => {
  const index = json('soal-dm/index.json');
  const butirBab = {};
  json('catatan-dm/index.json').stase.forEach((s) => s.bab.forEach((b) => { butirBab[b.id] = new Set(b.butir.map((x) => x.id)); }));
  const kode = new Set();
  let total = 0;
  for (const id of index.bab) {
    const d = json(`soal-dm/${id}.json`);
    assert.equal(d.subject, core.slugStase(id));
    const hasil = format.parseImport({ schemaVersion: d.schemaVersion, chapter: d.chapter, questions: d.questions }, {});
    assert.deepEqual(hasil.items.filter((x) => !x.question).map((x) => x.errors), [], id);
    for (const q of d.questions) {
      assert.ok(!kode.has(q.code), `kode dobel ${q.code}`);
      kode.add(q.code);
      assert.ok(butirBab[id].has(d.butirByCode[q.code]), `butir ${q.code}`);
    }
    total += d.questions.length;
  }
  assert.equal(total, index.total);
});
