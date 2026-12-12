import assert from 'node:assert/strict';
import { test } from 'node:test';
import { firstUnanswered, formatDetik, formatDurasi, modulImagePath, postTestStats, skorLabel } from './praktikumVideo.js';

test('formatDetik', () => {
  assert.deepEqual([0, 5, 95, 600, 3725, -3, 'x'].map(formatDetik), ['0:00', '0:05', '1:35', '10:00', '1:02:05', '0:00', '0:00']);
});
test('formatDurasi membulatkan ke atas', () => {
  assert.deepEqual([1, 60, 61, 300, 4000, 3600, 0].map(formatDurasi), ['1 menit', '1 menit', '2 menit', '5 menit', '1 jam 7 menit', '1 jam', '1 menit']);
});
const soal = [{ id: 'm-q1', kunci: 'A' }, { id: 'm-q2', kunci: 'C' }, { id: 'm-q3', kunci: 'B' }];
test('postTestStats: belum, sebagian, selesai', () => {
  assert.deepEqual(postTestStats(soal, {}), { total: 3, done: 0, benar: 0, salah: 0, skor: 0, selesai: false });
  assert.deepEqual(postTestStats(soal, { 'm-q1': 'A', 'm-q2': 'D' }), { total: 3, done: 2, benar: 1, salah: 1, skor: 33, selesai: false });
  assert.deepEqual(postTestStats(soal, { 'm-q1': 'A', 'm-q2': 'C', 'm-q3': 'B', 'lain-q': 'E' }), { total: 3, done: 3, benar: 3, salah: 0, skor: 100, selesai: true });
  assert.deepEqual(postTestStats([], {}), { total: 0, done: 0, benar: 0, salah: 0, skor: 0, selesai: false });
});
test('firstUnanswered', () => {
  assert.equal(firstUnanswered(soal, {}), 0);
  assert.equal(firstUnanswered(soal, { 'm-q1': 'A' }), 1);
  assert.equal(firstUnanswered(soal, { 'm-q1': 'A', 'm-q2': 'B', 'm-q3': 'B' }), 0);
  assert.equal(firstUnanswered([], {}), 0);
});
test('jalur gambar dan label skor', () => {
  assert.equal(modulImagePath('hitung-leukosit', 'a.webp'), 'praktikum-video/hitung-leukosit/a.webp');
  assert.deepEqual([100, 80, 79, 60, 59, 0].map(skorLabel), ['tinggi', 'tinggi', 'cukup', 'cukup', 'rendah', 'rendah']);
});
