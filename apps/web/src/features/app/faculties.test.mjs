import assert from 'node:assert/strict';
import test from 'node:test';
import { FACULTIES, facultyByProgram, facultyOfUser, hasSkdi, setupSteps, subjectsFor } from './faculties.js';

const subjects = [{ slug: 'anatomi' }, { slug: 'ilmu-bedah' }, { slug: 'farmakologi' }];

test('kedokteran melihat semua, fakultas lain hanya ilmu dasarnya', () => {
  assert.equal(subjectsFor(facultyByProgram('Kedokteran'), subjects).length, 3);
  assert.deepEqual(subjectsFor(facultyByProgram('Farmasi'), subjects).map((s) => s.slug), ['anatomi', 'farmakologi']);
  assert.equal(subjectsFor(null, subjects).length, 3);
  assert.equal(FACULTIES.length, 3);
});

test('fakultas dengan mata kuliah sendiri melihat miliknya; kedokteran tidak tercampur', () => {
  const all = [...subjects, { slug: 'fkg-karies', faculty: 'kedokteran-gigi' }];
  assert.deepEqual(subjectsFor(facultyByProgram('Kedokteran Gigi'), all).map((s) => s.slug), ['fkg-karies']);
  assert.equal(subjectsFor(facultyByProgram('Kedokteran'), all).length, 3);
  assert.deepEqual(subjectsFor(facultyByProgram('Farmasi'), all).map((s) => s.slug), ['anatomi', 'farmakologi']);
});

test('penyiapan hanya menanyakan yang belum ada di akun', () => {
  assert.deepEqual(setupSteps(null), []);
  assert.deepEqual(setupSteps({ role: 'admin', studyingSubjects: [] }), []);
  assert.deepEqual(setupSteps({ role: 'user', studyingSubjects: [] }), ['fakultas', 'fokus']);
  assert.deepEqual(setupSteps({ role: 'user', programName: 'Farmasi', studyingSubjects: [] }), ['fokus']);
  assert.deepEqual(setupSteps({ role: 'user', studyingSubjects: ['x'] }, { key: 'farmasi' }), []);
  assert.deepEqual(setupSteps({ role: 'user', programName: 'Farmasi', studyingSubjects: ['x'] }), []);
});

test('SKDI hanya untuk kedokteran; akun tanpa fakultas dikenal tetap melihat semuanya', () => {
  assert.equal(hasSkdi(facultyOfUser({ id: 'a', programName: 'Kedokteran' })), true);
  assert.equal(hasSkdi(facultyOfUser({ id: 'a', programName: 'Farmasi' })), false);
  assert.equal(hasSkdi(facultyOfUser({ id: 'a', programName: 'Kedokteran Gigi' })), false);
  assert.equal(hasSkdi(facultyOfUser({ id: 'a', programName: '' })), true);
});
