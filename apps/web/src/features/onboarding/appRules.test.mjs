import assert from 'node:assert/strict';
import test from 'node:test';
import { tutorialMode } from './appRules.js';

const me = { id: 'a', loginId: 'Budi', tutorials: {} };
test('daftar di aplikasi: wajib sampai satu tutorial selesai', () => {
  assert.equal(tutorialMode({ app: true, me, signupId: 'budi', offered: false }), 'required');
  assert.equal(tutorialMode({ app: true, me, signupId: 'budi', offered: true }), 'required');
  assert.equal(tutorialMode({ app: true, me: { ...me, tutorials: { fk: 'skipped' } }, signupId: 'budi' }), 'required');
  assert.equal(tutorialMode({ app: true, me: { ...me, tutorials: { fk: 'done' } }, signupId: 'budi', offered: true }), 'none');
});
test('akun lama: ditawari sekali per perangkat, tidak pernah wajib', () => {
  assert.equal(tutorialMode({ app: true, me, signupId: '', offered: false }), 'offer');
  assert.equal(tutorialMode({ app: true, me, signupId: 'orang-lain', offered: false }), 'offer');
  assert.equal(tutorialMode({ app: true, me: { ...me, tutorials: { fk: 'done' } }, signupId: '', offered: false }), 'offer');
  assert.equal(tutorialMode({ app: true, me, signupId: '', offered: true }), 'none');
});
test('website dan tamu tidak terpengaruh', () => {
  assert.equal(tutorialMode({ app: false, me, signupId: 'budi' }), 'none');
  assert.equal(tutorialMode({ app: true, me: null }), 'none');
});
