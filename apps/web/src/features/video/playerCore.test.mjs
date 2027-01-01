import assert from 'node:assert/strict';
import test from 'node:test';
import { errorKind, newest, playedBetween, railFraction, rateLabel, RATES, resumeAt, tapSide } from './playerCore.js';

test('kecepatan 0,5 sampai 2', () => { assert.equal(RATES[0], 0.5); assert.equal(RATES.at(-1), 2); assert.equal(rateLabel(1.25), '1,25×'); });
test('melanjutkan: di tengah saja, bukan di awal atau saat hampir habis', () => {
  assert.equal(resumeAt({ position: 200.7, duration: 600 }), 200);
  for (const p of [null, {}, { position: 5, duration: 600 }, { position: 590, duration: 600 }, { position: 30, duration: 0 }]) assert.equal(resumeAt(p), 0);
});
test('progres terbaru menang, selesai tidak pernah hilang', () => {
  const a = { position: 10, duration: 60, at: 5, done: true }; const b = { position: 40, duration: 60, at: 9, done: false };
  assert.deepEqual(newest(a, b), { ...b, done: true }); assert.equal(newest(b, a).position, 40);
  assert.equal(newest(null, b), b); assert.equal(newest(a, null), a); assert.equal(newest(null, null), null);
});
test('lompatan tidak dihitung menonton', () => {
  assert.equal(playedBetween(10, 10.25), 0.25); assert.equal(playedBetween(10, 20), 0); assert.equal(playedBetween(20, 10), 0); assert.equal(playedBetween(10, 13, 2), 3);
});
test('garis waktu, biasa dan diputar 90°', () => {
  assert.equal(railFraction(150, 0, { left: 100, width: 200 }), 0.25);
  assert.equal(railFraction(0, 150, { top: 100, height: 200 }, true), 0.25);
  assert.equal(railFraction(-5, 0, { left: 0, width: 10 }), 0); assert.equal(railFraction(5, 0, { left: 0, width: 0 }), 0);
});
test('sisi ketukan dan jenis galat', () => {
  assert.deepEqual([0.1, 0.5, 0.9].map(tapSide), [-1, 0, 1]);
  assert.equal(errorKind(2), 'jaringan'); assert.equal(errorKind(4), 'berkas'); assert.equal(errorKind(4, false), 'offline');
});
