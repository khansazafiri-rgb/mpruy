import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import vm from 'node:vm';

const pocketbase = new URL('../', import.meta.url);
const baca = (p) => readFileSync(new URL(p, pocketbase), 'utf8');
const katalog = JSON.parse(baca('content/materi/katalog-fakultas.json'));

class Record {
  constructor(collection) { this.collection = collection; this.values = {}; this.id = ''; }
  getString(key) { return String(this.values[key] ?? ''); }
  getBool(key) { return !!this.values[key]; }
  set(key, value) { this.values[key] = value; }
}

// Database tiruan yang hanya memahami filter yang dipakai materiSync.
function fixture() {
  let seq = 0;
  const rows = { subjects: [], chapters: [], chapter_notes: [] };
  const app = {
    findCollectionByNameOrId: (name) => ({ name }),
    findFirstRecordByFilter(name, _filter, p) {
      const hit = rows[name].find((r) => (name === 'subjects' ? (p.s ? r.getString('slug') === p.s : r.getString('name') === p.n && !r.getString('faculty'))
        : name === 'chapters' ? r.getString('subject') === p.s && r.getString('title') === p.t && !r.getBool('drilling')
          : r.getString('chapter') === p.c));
      if (!hit) throw new Error('sql: no rows');
      return hit;
    },
    save(r) { if (!r.id) { r.id = `rec${++seq}`; rows[r.collection.name].push(r); } },
  };
  return { app, rows };
}

function muat(app) {
  const module = { exports: {} };
  vm.runInNewContext(baca('pb_hooks/lib/materiSync.js'), {
    module, Record,
    __hooks: fileURLToPath(new URL('pb_hooks', pocketbase)),
    $os: { readFile: (p) => readFileSync(p) },
    $security: { sha256: (s) => `h${s.length}:${s.slice(-40)}` },
    toString: (b) => b.toString('utf8'),
    console, JSON,
  });
  return () => module.exports.sync(app);
}

test('slug dan nama mata kuliah fakultas unik, judul BAB unik per mata kuliah', () => {
  assert.equal(new Set(katalog.map((s) => s.slug)).size, katalog.length);
  assert.equal(new Set(katalog.map((s) => s.name)).size, katalog.length);
  for (const s of katalog) {
    assert.ok(['kedokteran-gigi', 'farmasi'].includes(s.faculty), s.slug);
    assert.match(s.slug, /^[a-z0-9-]+$/);
    assert.ok(s.name.length <= 120 && s.slug.length <= 120, s.slug);
    assert.equal(new Set(s.chapters.map((c) => c.title)).size, s.chapters.length, s.slug);
    for (const c of s.chapters) assert.ok(c.title.length <= 200 && baca(`content/materi/${c.file}`).length <= 200000, c.file);
  }
});

test('sinkronisasi membuat mata kuliah, BAB, dan catatan FKG/Farmasi; aman diulang', () => {
  const { app, rows } = fixture();
  const sync = muat(app);
  const total = katalog.reduce((n, s) => n + s.chapters.length, 0);
  const pertama = sync();
  assert.equal(rows.subjects.length, katalog.length);
  assert.equal(rows.chapters.length, total);
  assert.equal(pertama.made, total);
  const kedua = sync();
  assert.equal(rows.subjects.length, katalog.length);
  assert.equal(rows.chapters.length, total);
  assert.equal(kedua.made, 0);
  assert.equal(kedua.updated, 0);
});
