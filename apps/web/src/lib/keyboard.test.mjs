import assert from 'node:assert/strict';
import test from 'node:test';
import { keyboardState } from './keyboard.js';

const base = { typing: true, layoutHeight: 844, fullHeight: 844, visualHeight: 844 };

test('iOS: keyboard menutupi halaman, tingginya menjadi inset', () => {
  assert.deepEqual(keyboardState({ ...base, visualHeight: 508 }), { open: true, inset: 336 });
});
test('iOS: halaman digeser ke atas, inset dikurangi offsetTop tetapi keyboard tetap terbuka', () => {
  assert.deepEqual(keyboardState({ ...base, visualHeight: 508, offsetTop: 336 }), { open: true, inset: 0 });
});
test('Android: WebView mengecil, tidak ada inset tambahan', () => {
  assert.deepEqual(keyboardState({ ...base, layoutHeight: 540, visualHeight: 540 }), { open: true, inset: 0 });
});
test('Keyboard fisik iPad (hanya toolbar) dan fokus hilang tidak dianggap keyboard terbuka', () => {
  assert.equal(keyboardState({ ...base, visualHeight: 789 }).open, false);
  assert.equal(keyboardState({ ...base, typing: false, visualHeight: 508 }).open, false);
});
test('Halaman yang diperbesar tidak dibaca sebagai keyboard', () => {
  assert.deepEqual(keyboardState({ ...base, visualHeight: 422, scale: 2 }), { open: false, inset: 0 });
});
