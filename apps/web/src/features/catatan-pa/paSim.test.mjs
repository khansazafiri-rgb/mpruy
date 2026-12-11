// Penghitung ekspresi aman + model simulasi Farmakologi (murni, tanpa DOM).
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';
import { evalExpr, fmt, MODELS } from './paSim.js';

const VIS = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../../../pocketbase/content/catatan-fk/content/visual');

test('evalExpr: aritmetika, kurung, unary, Math.ceil/pow, ternary string', () => {
  assert.equal(evalExpr('d*bb', { d: 3.6, bb: 50 }), 180);
  assert.equal(evalExpr('(a+b)/2*-1', { a: 1, b: 3 }), -2);
  assert.equal(evalExpr('Math.ceil(tot/hp)', { tot: 7, hp: 2 }), 4);
  assert.equal(evalExpr('t0/Math.pow(2,n)', { t0: 80, n: 3 }), 10);
  assert.equal(evalExpr("a>b ? 'YA' : 'Tidak'", { a: 3, b: 2 }), 'YA');
  assert.equal(evalExpr("a>b ? 'YA' : 'Tidak'", { a: 1, b: 2 }), 'Tidak');
  assert.equal(evalExpr('2+3*4'), 14); assert.equal(evalExpr('-(2+3)'), -5);
});

test('evalExpr: apa pun yang bukan ekspresi hitung ditolak (NaN), tanpa efek samping', () => {
  globalThis.__bocor = 0;
  for (const bad of ['process.exit(1)', 'constructor', '__proto__', 'a.b', 'alert(1)', 'globalThis.__bocor=1', '(()=>1)()', 'Math.random()', 'eval("1")', '1 +', '(1', "'x", 'x y', 'toString()', 'a;b', '[1]', '{}', 'a&&b'])
    assert.ok(Number.isNaN(evalExpr(bad, { a: 1, b: 2 })), bad);
  assert.equal(globalThis.__bocor, 0);
  assert.ok(Number.isNaN(evalExpr('zzz', {})));
});

test('fmt: format Indonesia dan tanda hubung untuk nilai tak hingga', () => {
  assert.equal(fmt(0.4234), '0,423'); assert.equal(fmt(1234.5), '1235'); assert.equal(fmt(Infinity), '–'); assert.equal(fmt(NaN), '–'); assert.equal(fmt(12.34), '12,3');
});

test('semua model simulasi punya nilai awal dalam rentang dan menghasilkan grafik berhingga', () => {
  assert.deepEqual(Object.keys(MODELS).sort(), ['dosisrespons', 'indeksterapi', 'infus', 'ionisasi', 'multidosis', 'ordenol', 'peluruhan']);
  for (const [k, M] of Object.entries(MODELS)) {
    const v = {}; M.params.forEach((p) => { assert.ok(p.v >= p.min && p.v <= p.max, `${k}.${p.k}`); v[p.k] = p.v; });
    const r = M.run(v); assert.ok(r.series.length >= 1 && r.out.length >= 1, k);
    for (let i = 0; i <= 20; i += 1) { const x = M.xr[0] + ((M.xr[1] - M.xr[0]) * i) / 20; r.series.forEach((s) => assert.ok(Number.isFinite(s.fn(x)), `${k} x=${x}`)); }
    // nilai ekstrem penggeser tidak membuat grafik tak hingga
    M.params.forEach((p) => { [p.min, p.max].forEach((e) => { const w = { ...v, [p.k]: e }; const rr = M.run(w); rr.series.forEach((s) => assert.ok(Number.isFinite(s.fn((M.xr[0] + M.xr[1]) / 2)), `${k} ${p.k}=${e}`)); }); });
  }
});

test('semua spesifikasi simulasi dan kalkulator paket Farmakologi dapat dihitung', () => {
  let sim = 0; let kal = 0;
  for (const f of fs.readdirSync(VIS).filter((x) => x.endsWith('.json') && !x.endsWith('.en.json') && x !== '_peta.json')) {
    const s = JSON.parse(fs.readFileSync(path.join(VIS, f), 'utf8'));
    if (s.jenis === 'simulasi') { assert.ok(MODELS[s.model], f); sim += 1; }
    if (s.jenis === 'kalkulator') {
      kal += 1;
      const run = (vals) => { const env = { ...vals }; s.langkah.forEach((st, i) => { const v = evalExpr(st.f, env); assert.ok(typeof v === 'string' || Number.isFinite(v), `${f} langkah ${st.k}`); env[st.k || `s${i}`] = v; }); const r = evalExpr(s.hasil.f, env); assert.ok(typeof r === 'string' || Number.isFinite(r), `${f} hasil`); };
      run(Object.fromEntries(s.input.map((x) => [x.k, x.v])));
      (s.contoh || []).forEach((c) => run({ ...Object.fromEntries(s.input.map((x) => [x.k, x.v])), ...c.nilai }));
    }
  }
  assert.equal(sim, 8); assert.equal(kal, 12);
});
