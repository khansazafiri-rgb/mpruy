// Catatan Dokter Muda: path aman + keutuhan paket data (tanpa server).
import assert from 'node:assert/strict';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { test } from 'node:test';

const require = createRequire(import.meta.url);
const core = require('../pb_hooks/lib/catatanDmCore.js');
const BASE = new URL('../content/catatan-dm/', import.meta.url).pathname;
const J = (p) => JSON.parse(readFileSync(BASE + p, 'utf8'));

test('jalur gambar: hanya <bab>/<nnn>.webp', () => {
  assert.equal(core.safeAsset('ipd-12/001.webp'), 'ipd-12/001.webp');
  for (const bad of ['../x.webp', '/ipd-12/001.webp', 'ipd-12/../001.webp', 'ipd-12/001.png', 'ipd-12/1.webp', 'ipd-12/001.webp/x', '', 'a/b/c.webp', 'IPD-12/001.webp']) assert.equal(core.safeAsset(bad), null, bad);
});

test('id bab dan butir', () => {
  assert.equal(core.isBab('bed-10'), true);
  for (const bad of ['bed-1', '../bed-10', 'bed-10.json', 'BED-10', '']) assert.equal(core.isBab(bad), false, bad);
  assert.equal(core.isId('p26-hem-t06'), true);
  assert.equal(core.isId('P26'), false);
});

test('paket data utuh: tiap bab ada, gambar ada, id unik, tiap butir punya bagian', () => {
  const idx = J('index.json');
  const babIds = idx.stase.flatMap((s) => s.bab.map((b) => b.id));
  assert.ok(babIds.length >= 38, 'minimal 38 bab');
  const files = readdirSync(BASE + 'bab').filter((f) => f.endsWith('.json')).map((f) => f.replace('.json', ''));
  assert.deepEqual([...babIds].sort(), [...files].sort());
  const seen = new Set();
  for (const id of babIds) {
    const b = J(`bab/${id}.json`);
    assert.ok(core.isBab(b.id));
    for (const e of b.butir) {
      assert.ok(core.isId(e.id), `id butir ${e.id}`);
      assert.ok(!seen.has(`${b.id}/${e.id}`), `duplikat ${e.id}`);
      seen.add(`${b.id}/${e.id}`);
      assert.ok(e.bagian.length > 0 || (e.catatan || []).length > 0, `${e.id} kosong`);
      for (const s of e.bagian) for (const x of s.blok || []) if (x.t === 'img') assert.ok(existsSync(BASE + 'aset/' + x.src), `gambar ${x.src}`);
    }
  }
  const cari = J('cari.json');
  for (const c of cari) assert.ok(seen.has(`${c.b}/${c.e}`));
  const cak = J('cakupan.json');
  assert.ok(cak.baris.length > 1500);
  for (const r of cak.baris) if (r.c) assert.ok(seen.has(r.c), `cakupan ${r.c}`);
  const glos = J('glosarium.json');
  assert.ok(glos.length > 500);
  for (const g of glos) {
    assert.ok(g.t && g.d, `glosarium ${g.t}`);
    if (g.b) assert.ok(seen.has(`${g.b}/${g.e}`), `glosarium ${g.t} -> ${g.b}/${g.e}`);
  }
});
