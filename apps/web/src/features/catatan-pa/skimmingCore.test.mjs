import assert from 'node:assert/strict';
import test from 'node:test';
import { canGrade, cleanSaved, filterQuestions, packetById, packetStats, storageKey } from './skimmingCore.js';

const questions = [
  { id: 'q1', number: 1, code: 'A1', topic: 'Ginjal', stem: 'Mekanisme ion trapping', options: [{ label: 'A', text: 'Alkalinisasi urin' }, { label: 'B', text: 'Absorpsi' }], answer: 'A', status: 'disimpulkan', sources: [{ kind: 'html' }] },
  { id: 'q2', number: 2, code: 'A2', topic: 'Hati', stem: 'Enzim', options: [{ label: 'A', text: 'ALT' }, { label: 'B', text: 'AST' }], answer: 'B', status: 'meragukan', sources: [{ kind: 'pdf' }] },
  { id: 'q3', number: 3, topic: 'Ginjal', stem: 'Filtrasi', options: [{ label: 'A', text: 'Inulin' }], answer: 'A', status: 'dari-pengguna', sources: [{ kind: 'html' }, { kind: 'pdf' }] },
];

test('uncertain and unavailable keys never enter right/wrong scoring', () => {
  assert.equal(canGrade(questions[0]), true);
  assert.equal(canGrade(questions[1]), false);
  assert.equal(canGrade({ ...questions[0], answer: 'E' }), false);
  assert.deepEqual(packetStats(questions, { answers: { q1: 'B', q2: 'B', q3: 'A' } }), { total: 3, answered: 3, right: 1, wrong: 1, ungraded: 1 });
});
test('all matching questions are returned without pagination, including sources', () => {
  const many = Array.from({ length: 1400 }, (_, i) => ({ ...questions[0], id: `q${i}` }));
  assert.equal(filterQuestions(many).length, 1400);
  assert.deepEqual(filterQuestions(questions, { source: 'pdf' }).map((q) => q.id), ['q2', 'q3']);
  assert.deepEqual(filterQuestions(questions, { search: 'ALKALINISASI' }).map((q) => q.id), ['q1']);
  assert.deepEqual(filterQuestions(questions, { topic: 'Ginjal' }).map((q) => q.id), ['q1', 'q3']);
});
test('wrong, unanswered, marked, and review filters retain their semantics', () => {
  const saved = { answers: { q1: 'B', q2: 'A' }, marked: { q3: true } };
  assert.deepEqual(filterQuestions(questions, { filter: 'salah' }, saved).map((q) => q.id), ['q1']);
  assert.deepEqual(filterQuestions(questions, { filter: 'belum' }, saved).map((q) => q.id), ['q3']);
  assert.deepEqual(filterQuestions(questions, { filter: 'tandai' }, saved).map((q) => q.id), ['q3']);
  assert.deepEqual(filterQuestions(questions, { filter: 'tinjau' }, saved).map((q) => q.id), ['q2']);
});
test('saved answers are checked against actual options; each account and exam has its own key', () => {
  assert.deepEqual(cleanSaved({ answers: { q1: 'E', q2: 'A', missing: 'A' }, marked: { q1: true, unknown: true } }, questions), { answers: { q2: 'A' }, marked: { q1: true } });
  assert.notEqual(storageKey('user-a', 'fk-utb'), storageKey('user-a', 'fk-uab'));
  assert.notEqual(storageKey('user-a', 'fk-utb'), storageKey('user-b', 'fk-utb'));
  assert.equal(packetById('fk-uab').slug, 'uab');
  assert.equal(packetById('constructor'), null);
});
test('shuffle keeps every question/option, is deterministic, and spares letter-referencing options', async () => {
  const { shuffleQuestions, displayOptions, canShuffleOptions } = await import('./skimmingCore.js');
  const many = Array.from({ length: 30 }, (_, i) => ({ ...questions[0], id: `q${i}` }));
  assert.equal(shuffleQuestions(many, 0), many);
  const a = shuffleQuestions(many, 7); const b = shuffleQuestions(many, 7);
  assert.deepEqual(a.map((q) => q.id), b.map((q) => q.id));
  assert.deepEqual([...a.map((q) => q.id)].sort(), many.map((q) => q.id).sort());
  const q = { id: 'x', answer: 'C', options: ['A', 'B', 'C', 'D', 'E'].map((l) => ({ label: l, text: `teks ${l}` })) };
  const d = displayOptions(q, 12345);
  assert.deepEqual(d.map((o) => o.shown), ['A', 'B', 'C', 'D', 'E']);
  assert.deepEqual(d.map((o) => o.label).sort(), ['A', 'B', 'C', 'D', 'E']);
  assert.equal(d.find((o) => o.label === 'C').text, 'teks C');
  assert.deepEqual(displayOptions(q, 0).map((o) => o.label), ['A', 'B', 'C', 'D', 'E']);
  assert.equal(canShuffleOptions({ options: [{ label: 'A', text: 'x' }, { label: 'B', text: 'A dan B benar' }] }), false);
  assert.equal(canShuffleOptions({ options: [{ label: 'A', text: 'x' }, { label: 'B', text: 'Semua jawaban benar' }] }), false);
});
