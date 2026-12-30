import assert from 'node:assert/strict';
import test from 'node:test';
import { FACULTIES, facultyByProgram, setupSteps, subjectsFor } from './faculties.js';

const subjects = [{ slug: 'anatomi' }, { slug: 'ilmu-bedah' }, { slug: 'farmakologi' }];

test('kedokteran melihat semua, fakultas lain hanya ilmu dasarnya', () => {
  assert.equal(subjectsFor(facultyByProgram('Kedokteran'), subjects).length, 3);
  assert.deepEqual(subjectsFor(facultyByProgram('Farmasi'), subjects).map((s) => s.slug), ['anatomi', 'farmakologi']);
  assert.equal(subjectsFor(null, subjects).length, 3);
  assert.equal(FACULTIES.length, 3);
});

test('penyiapan hanya menanyakan yang belum ada di akun', () => {
  assert.deepEqual(setupSteps(null), []);
  assert.deepEqual(setupSteps({ role: 'admin', studyingSubjects: [] }), []);
  assert.deepEqual(setupSteps({ role: 'user', studyingSubjects: [] }), ['fakultas', 'fokus']);
  assert.deepEqual(setupSteps({ role: 'user', programName: 'Farmasi', studyingSubjects: [] }), ['fokus']);
  assert.deepEqual(setupSteps({ role: 'user', studyingSubjects: ['x'] }, { key: 'farmasi' }), []);
  assert.deepEqual(setupSteps({ role: 'user', programName: 'Farmasi', studyingSubjects: ['x'] }), []);
});
