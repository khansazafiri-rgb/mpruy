import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pb = path.resolve(import.meta.dirname, '..');
const core = require('../pb_hooks/lib/catatanPaCore.js');
const packets = [['pa', 'semua', 460], ['pa', 'praktikum', 156], ['pk', 'semua', 529], ['fk', 'utb', 591], ['fk', 'uab', 545]];
const read = (mk, p) => JSON.parse(fs.readFileSync(path.join(pb, 'content', `catatan-${mk}`, 'skimming', `${p}.json`), 'utf8'));

test('all supplied HTML questions and all 883 PDF entries are accounted for', () => {
  const ids = new Set();
  for (const [mk, packet, count] of packets) {
    const d = read(mk, packet);assert.equal(d.questions.length, count);
    for (const q of d.questions) {
      assert.ok(!ids.has(q.id), `duplicate ID ${q.id}`);ids.add(q.id);
      assert.ok(q.stem.trim().length > 0);assert.ok(q.explanation.trim().split(/\s+/).length >= 25, `context missing ${q.id}`);
      assert.ok(q.explanation.trim().split('\n').length <= 3 && q.explanation.trim().split(/\s+/).length <= 180, `explanation too long or too many lines ${q.id}`);
      assert.ok(q.sources.length > 0);
      assert.ok(q.options.some((o) => o.label === q.answer) || !!q.answerText, `invalid key ${q.id}`);assert.ok(!['meragukan', 'belum-dipastikan'].includes(q.status) && !q.note, `uncertain label ${q.id}`);
      if (mk === 'fk') assert.equal(q.exam, packet.toUpperCase());
    }
  }
  const pk = read('pk', 'semua');const pkIds = new Set(pk.questions.map((q) => q.id));
  assert.equal(pk.originalHtmlCount, 427);assert.equal(pk.pdfQuestionCount, 883);assert.equal(pk.pdfCoverage.length, 883);
  assert.equal(new Set(pk.pdfCoverage.map((p) => `${p.col}:${p.number}`)).size, 883);
  pk.pdfCoverage.forEach((r) => assert.ok(r.questionId === null || pkIds.has(r.questionId)));
  assert.deepEqual(pk.questions.slice(0, 427).map((q) => q.number), Array.from({ length: 427 }, (_, i) => i + 1));
  const utb = read('fk', 'utb').questions;const uab = read('fk', 'uab').questions;
  assert.equal(utb.length + uab.length, 1136);
  assert.ok(utb.every((q) => /^[A-L]\d+$/.test(q.code)));assert.ok(uab.every((q) => /^[M-Z]\d+$/.test(q.code)));
  assert.ok(!uab.find((q) => q.code === 'N85'), 'question that needs a missing figure is not served');
});

class NotFoundError extends Error { status = 404; }
class ForbiddenError extends Error { status = 403; }
function runtime(overlays = {}) {
  const reads = [];
  const context = {
    __hooks: path.join(pb, 'pb_hooks'), module: { exports: {} }, NotFoundError, ForbiddenError,
    toString: (b) => b.toString('utf8'),
    $os: { readFile: (p) => { reads.push(p); const k = Object.keys(overlays).find((x) => p.endsWith(x)); if (k) return Buffer.from(JSON.stringify(overlays[k])); if (/\.en\.json$/.test(p)) throw new Error('no overlay'); return fs.readFileSync(p); } },
    require: (p) => p.endsWith('catatanPaCore.js') ? core : {
      requireUser: (e) => { if (!e.auth) { const err = new Error('Login required');err.status = 401;throw err; } return e.auth; },
      roleOf: (u) => u.role || 'user', env: () => '', query: (e, n) => (e.query && e.query[n]) || '',
    },
  };
  vm.runInNewContext(fs.readFileSync(path.join(pb, 'pb_hooks/lib/catatanPa.js'), 'utf8'), context);
  return { pa: context.module.exports, reads };
}
function event({ role = 'user', campus = 'unair', loggedIn = true, query = {} } = {}) {
  const headers = new Map();
  return { query, auth: loggedIn ? { role, getString: () => campus } : null,
    app: { findRecordById: () => ({ getString: () => campus === 'unair' ? 'FK Universitas Airlangga' : 'Other campus', getBool: () => false }) },
    response: { header: () => ({ set: (k, v) => headers.set(k, v) }) },
    json: (status, body) => ({ status, body, headers }),
  };
}
test('the real handler rejects unauthenticated and other-campus users before reading any file', () => {
  for (const setup of [{ loggedIn: false }, { campus: 'other' }]) {
    const { pa, reads } = runtime();assert.throws(() => pa.handle(event(setup), () => pa.skimming('pa', 'semua'), 300), (e) => e.status === (setup.loggedIn === false ? 401 : 403));assert.equal(reads.length, 0);
  }
  const { pa } = runtime();const out = pa.handle(event(), () => pa.skimming('fk', 'uab'), 300);
  assert.equal(out.body.questions.length, 545);assert.equal(out.headers.get('Cache-Control'), 'private, max-age=300');assert.equal(out.headers.get('Vary'), 'Authorization');
});
test('packet allowlist rejects traversal and cross-subject packet names before filesystem access', () => {
  const { pa, reads } = runtime();
  for (const [mk, p] of [['pa', 'uab'], ['pk', '../semua'], ['fk', 'semua'], ['constructor', 'utb'], ['pa', '__proto__']]) assert.throws(() => pa.skimming(mk, p), (e) => e.status === 404);
  assert.equal(reads.length, 0);
});

test('English overlay (?lang=en) replaces only existing strings and falls back to Indonesian', () => {
  const src = read('fk', 'utb');
  const q0 = src.questions[0];
  const ov = { 'utb.en.json': { v: 1, s: {
    '/questions/0/stem': 'ENGLISH STEM',
    '/questions/0/options/0/text': 'ENGLISH OPTION',
    '/questions/0/answer': 'Z-should-still-apply-because-it-is-a-string',
    '/questions/0/nonexistent': 'must not be created',
    '/questions/99999/stem': 'out of range',
    '/questions/0/options/0': 'object target must be ignored',
    '/note': 'ENGLISH NOTE',
  } } };
  const rt = runtime(ov);
  const res = rt.pa.handle(event({ query: { lang: 'en' } }), () => rt.pa.skimming('fk', 'utb'), 300);
  const out = res.body;
  assert.equal(res.headers.get('Content-Language'), 'en');
  assert.equal(out.questions[0].stem, 'ENGLISH STEM');
  assert.equal(out.questions[0].options[0].text, 'ENGLISH OPTION');
  assert.equal(out.questions[0].nonexistent, undefined);
  assert.equal(typeof out.questions[0].options[0], 'object');
  assert.equal(out.note, 'ENGLISH NOTE');
  assert.equal(out.questions[1].stem, src.questions[1].stem, 'strings without a translation stay Indonesian');
  assert.equal(out.questions.length, src.questions.length);
  assert.ok(q0.stem !== 'ENGLISH STEM');
});
test('Indonesian requests never read overlays, and language does not leak between requests', () => {
  const ov = { 'utb.en.json': { v: 1, s: { '/questions/0/stem': 'ENGLISH STEM' } } };
  const rt = runtime(ov);
  const en = rt.pa.handle(event({ query: { lang: 'en' } }), () => rt.pa.skimming('fk', 'utb'), 300).body;
  assert.equal(en.questions[0].stem, 'ENGLISH STEM');
  rt.reads.length = 0;
  const id = rt.pa.handle(event(), () => rt.pa.skimming('fk', 'utb'), 300);
  assert.notEqual(id.body.questions[0].stem, 'ENGLISH STEM');
  assert.equal(id.headers.get('Content-Language'), undefined);
  assert.ok(!rt.reads.some((p) => /\.en\.json$/.test(p)));
  const junk = rt.pa.handle(event({ query: { lang: 'fr' } }), () => rt.pa.skimming('fk', 'utb'), 300);
  assert.notEqual(junk.body.questions[0].stem, 'ENGLISH STEM');
});
test('applyOverlay ignores malformed overlays', () => {
  const { pa } = runtime();
  const d = { a: { b: ['x', 'y'] }, c: 'z' };
  for (const bad of [null, {}, { s: null }, { s: 'x' }, { s: { '/a/b/5': 'q', '/nope/deep': 'q', '': 'q', '/c/d': 'q' } }]) pa.applyOverlay(d, bad);
  assert.deepEqual(d, { a: { b: ['x', 'y'] }, c: 'z' });
  pa.applyOverlay(d, { s: { '/a/b/1': 'Y', '/c': 'Z' } });
  assert.deepEqual(d, { a: { b: ['x', 'Y'] }, c: 'Z' });
});

test('tidak ada pola "jawaban benar satu-satunya opsi berketerangan kurung" di skimming dan latihan per bab', () => {
  const ket = (s) => [...String(s || '').matchAll(/\(([^()]*)\)/g)].some((m) => (m[1].match(/\p{L}/gu) || []).length >= 2);
  const files = ['catatan-pa', 'catatan-pk', 'catatan-fk'].flatMap((mk) => ['skimming', 'content/soal'].flatMap((d) => {
    const dir = path.join(pb, 'content', mk, d);
    return fs.existsSync(dir) ? fs.readdirSync(dir).filter((f) => f.endsWith('.json') && !f.endsWith('.en.json')).map((f) => path.join(dir, f)) : [];
  }));
  assert.ok(files.length > 50);
  const bocor = [];
  for (const f of files) {
    const data = JSON.parse(fs.readFileSync(f, 'utf8'));
    for (const q of data.questions || data.soal) {
      const opsi = q.options ? q.options.map((o) => [o.label, o.text]) : Object.entries(q.opsi || {});
      const kunci = q.answer ?? q.kunci;
      const punya = opsi.filter(([, t]) => ket(t));
      if (punya.length === 1 && punya[0][0] === kunci && opsi.length > 2) bocor.push(`${path.basename(f)} ${q.id}`);
      if (/\nSEBAB\n\([A-E]\)/.test(q.stem)) bocor.push(`${path.basename(f)} ${q.id} (kunci di pertanyaan)`);
    }
  }
  assert.deepEqual(bocor, []);
});

test('PA practical-exam packet: ids, images on disk, and uncertain keys are consistent', () => {
  const d = read('pa', 'praktikum');
  const assets = path.join(pb, 'content', 'catatan-pa', 'assets');
  assert.deepEqual(d.questions.map((q) => q.number), Array.from({ length: 156 }, (_, i) => i + 1));
  assert.equal(d.questions.filter((q) => q.id.startsWith('prak-c')).length, 60);
  assert.equal(d.questions.filter((q) => q.id.startsWith('prak-n')).length, 74);
  assert.equal(d.questions.filter((q) => q.id.startsWith('prak-x')).length, 22);
  for (const q of d.questions) {
    assert.ok(q.id.startsWith('prak-'), q.id);
    assert.ok(q.options.length >= 4 && q.options.length <= 5, `options ${q.id}`);
    for (const img of q.images || (q.image ? [q.image] : [])) {
      assert.ok(core.safeAsset(img, 'pa'), `asset path not servable: ${img}`);
      assert.ok(fs.existsSync(path.join(assets, img)), `missing image ${img}`);
    }
  }
  assert.deepEqual(d.questions.filter((q) => q.status === 'meragukan' || q.note), []);
});
