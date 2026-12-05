import assert from 'node:assert/strict';
import test from 'node:test';
import fs from 'node:fs';
import vm from 'node:vm';
import path from 'node:path';
import { createRequire } from 'node:module';
const require = createRequire(import.meta.url);
const pb = path.resolve(import.meta.dirname, '..');
const core = require('../pb_hooks/lib/catatanPaCore.js');
const packets = [['pa', 'semua', 460], ['pk', 'semua', 852], ['fk', 'utb', 591], ['fk', 'uab', 409]];
const read = (mk, p) => JSON.parse(fs.readFileSync(path.join(pb, 'content', `catatan-${mk}`, 'skimming', `${p}.json`), 'utf8'));

test('all supplied HTML questions and all 883 PDF entries are accounted for', () => {
  const ids = new Set();
  for (const [mk, packet, count] of packets) {
    const d = read(mk, packet);assert.equal(d.questions.length, count);
    for (const q of d.questions) {
      assert.ok(!ids.has(q.id), `duplicate ID ${q.id}`);ids.add(q.id);
      assert.ok(q.stem.trim().length > 0);assert.ok(q.explanation.trim().split(/\s+/).length >= 25, `context missing ${q.id}`);
      assert.ok(!q.explanation.includes('\n'), `not one paragraph ${q.id}`);
      assert.ok(q.sources.length > 0);
      if (!['meragukan', 'belum-dipastikan'].includes(q.status)) assert.ok(q.options.some((o) => o.label === q.answer), `invalid key ${q.id}`);
      if (mk === 'fk') assert.equal(q.exam, packet.toUpperCase());
    }
  }
  const pk = read('pk', 'semua');const pkIds = new Set(pk.questions.map((q) => q.id));
  assert.equal(pk.originalHtmlCount, 427);assert.equal(pk.pdfQuestionCount, 883);assert.equal(pk.pdfCoverage.length, 883);
  assert.equal(new Set(pk.pdfCoverage.map((p) => `${p.col}:${p.number}`)).size, 883);
  pk.pdfCoverage.forEach((r) => assert.ok(pkIds.has(r.questionId)));
  assert.deepEqual(pk.questions.slice(0, 427).map((q) => q.number), Array.from({ length: 427 }, (_, i) => i + 1));
  const utb = read('fk', 'utb').questions;const uab = read('fk', 'uab').questions;
  assert.equal(utb.length + uab.length, 1000);
  assert.ok(utb.every((q) => /^[A-L]\d+$/.test(q.code)));assert.ok(uab.every((q) => /^[M-V]\d+$/.test(q.code)));
  assert.ok(uab.find((q) => q.code === 'N85'), 'missing-image duplicate must not disappear');
});

class NotFoundError extends Error { status = 404; }
class ForbiddenError extends Error { status = 403; }
function runtime() {
  const reads = [];
  const context = {
    __hooks: path.join(pb, 'pb_hooks'), module: { exports: {} }, NotFoundError, ForbiddenError,
    toString: (b) => b.toString('utf8'),
    $os: { readFile: (p) => { reads.push(p); return fs.readFileSync(p); } },
    require: (p) => p.endsWith('catatanPaCore.js') ? core : {
      requireUser: (e) => { if (!e.auth) { const err = new Error('Login required');err.status = 401;throw err; } return e.auth; },
      roleOf: (u) => u.role || 'user', env: () => '',
    },
  };
  vm.runInNewContext(fs.readFileSync(path.join(pb, 'pb_hooks/lib/catatanPa.js'), 'utf8'), context);
  return { pa: context.module.exports, reads };
}
function event({ role = 'user', campus = 'unair', loggedIn = true } = {}) {
  const headers = new Map();
  return { auth: loggedIn ? { role, getString: () => campus } : null,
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
  assert.equal(out.body.questions.length, 409);assert.equal(out.headers.get('Cache-Control'), 'private, max-age=300');assert.equal(out.headers.get('Vary'), 'Authorization');
});
test('packet allowlist rejects traversal and cross-subject packet names before filesystem access', () => {
  const { pa, reads } = runtime();
  for (const [mk, p] of [['pa', 'uab'], ['pk', '../semua'], ['fk', 'semua'], ['constructor', 'utb'], ['pa', '__proto__']]) assert.throws(() => pa.skimming(mk, p), (e) => e.status === 404);
  assert.equal(reads.length, 0);
});
