import assert from 'node:assert/strict';
import test from 'node:test';
import { backAction } from './backAction.js';

test('Back menutup dialog dulu, di halaman mana pun', () => {
  assert.equal(backAction({ dialog: true, pathname: '/beranda', canGoBack: false }), 'close-dialog');
  assert.equal(backAction({ dialog: true, pathname: '/kerjakan/1', canGoBack: true }), 'close-dialog');
});
test('Back hanya keluar dari aplikasi di halaman akar', () => {
  assert.equal(backAction({ pathname: '/beranda', canGoBack: true }), 'exit');
  assert.equal(backAction({ pathname: '/', canGoBack: true }), 'exit');
  assert.equal(backAction({ pathname: '/kerjakan/1', canGoBack: true }), 'back');
});
test('Tanpa riwayat kembali ke Beranda, dan layar masuk tidak memantul', () => {
  assert.equal(backAction({ pathname: '/mata-kuliah/anatomi', canGoBack: false }), 'home');
  assert.equal(backAction({ pathname: '/masuk', canGoBack: true }), 'landing');
});
