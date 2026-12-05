// Konsistensi overlay terjemahan Inggris (content/catatan-*/**/*.en.json) terhadap sumber Indonesia.
import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
const root = path.resolve(import.meta.dirname, '..', 'content');
function* walk(dir) {
  for (const e of fs.readdirSync(dir, { withFileTypes: true })) {
    const p = path.join(dir, e.name);
    if (e.isDirectory()) { if (e.name !== 'assets' && e.name !== 'referensi') yield* walk(p); } else if (p.endsWith('.en.json')) yield p;
  }
}
const overlays = ['catatan-pa', 'catatan-pk', 'catatan-fk'].flatMap((d) => [...walk(path.join(root, d))]);
const at = (obj, ptr) => ptr.split('/').slice(1).reduce((c, k) => (c == null ? undefined : c[k]), obj);
const tokens = (s) => (s.match(/\{\{[a-z]+:[^}]*\}\}/g) || []).sort().join('|');

test('every overlay entry points at an existing source string, unchanged since translation', () => {
  for (const f of overlays) {
    const ov = JSON.parse(fs.readFileSync(f, 'utf8'));
    const src = JSON.parse(fs.readFileSync(f.replace(/\.en\.json$/, '.json'), 'utf8'));
    assert.equal(ov.v, 1, f);
    for (const [ptr, en] of Object.entries(ov.s)) {
      const s = at(src, ptr);
      assert.equal(typeof s, 'string', `${path.relative(root, f)} ${ptr}: source is not a string`);
      assert.equal(typeof en, 'string');
      if (ov.h?.[ptr]) assert.equal(crypto.createHash('sha1').update(s).digest('hex').slice(0, 8), ov.h[ptr], `${path.relative(root, f)} ${ptr}: source changed after translation, re-run translate.py`);
    }
  }
});
test('translations keep markup tokens, never contain unknown-character markers, and are not empty', () => {
  for (const f of overlays) {
    const ov = JSON.parse(fs.readFileSync(f, 'utf8'));
    const src = JSON.parse(fs.readFileSync(f.replace(/\.en\.json$/, '.json'), 'utf8'));
    for (const [ptr, en] of Object.entries(ov.s)) {
      const where = `${path.relative(root, f)} ${ptr}`;
      assert.ok(en.trim().length > 0, where);
      assert.ok(!en.includes('⁇'), `${where}: unknown-character marker`);
      assert.equal(tokens(en), tokens(at(src, ptr)), `${where}: {{…}} tokens changed`);
    }
  }
});
