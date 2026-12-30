import assert from 'node:assert/strict';
import test from 'node:test';
import { calendar, paceOf, verdict, weakest, weekLabel, weeksOf } from './summary.js';

// 30 hari sampai Rabu, 30 Des 2026.
const make = (f) => Array.from({ length: 30 }, (_, i) => ({ date: new Date(Date.UTC(2026, 11, 1 + i)).toISOString().slice(0, 10), ...f(i + 1) }));
const zero = { answered: 0, correct: 0 };

test('perbandingan hanya sampai hari yang sama', () => {
  const d = make((n) => (n >= 28 ? { answered: 10, correct: 8 } : n >= 21 && n <= 27 ? { answered: 6, correct: 3 } : zero));
  const p = paceOf(d);
  assert.deepEqual([p.now.answered, p.before.answered, p.lastWeek.answered], [30, 18, 42]);
  assert.match(verdict(d).text, /^12 soal lebih banyak/);
});
test('kesimpulan untuk keadaan kosong', () => {
  assert.equal(verdict(make(() => zero)).title, 'Belum ada yang tercatat');
  assert.equal(verdict(make((n) => (n === 3 ? { answered: 4, correct: 1 } : zero))).title, 'Sudah lebih dari seminggu berhenti');
  assert.equal(verdict(make((n) => (n === 25 ? { answered: 4, correct: 1 } : zero))).title, 'Minggu ini belum mulai');
  assert.equal(verdict(make((n) => (n === 29 ? { answered: 4, correct: 1 } : zero))).title, 'Kamu mulai jalan lagi');
});
test('server lama: hanya minggu utuh yang dihitung', () => {
  const w = weeksOf({ daily: make(() => ({ answered: 1, correct: 1 })) });
  assert.deepEqual(w.map((x) => [x.start, x.answered]), [['2026-12-07', 7], ['2026-12-14', 7], ['2026-12-21', 7], ['2026-12-28', 3]]);
});
test('kalender empat minggu, Senin dulu', () => {
  const c = calendar(make(() => zero));
  assert.equal(c.length, 4); assert.ok(c.every((r) => r.length === 7));
  assert.equal(c[0][0].date, '2026-12-07'); assert.equal(c[3][2].date, '2026-12-30'); assert.equal(c[3][3], null);
});
test('label minggu dan mata kuliah terlemah', () => {
  assert.equal(weekLabel('2026-12-28'), '28 Des – 3 Jan'); assert.equal(weekLabel('2026-12-07'), '7–13 Des');
  assert.equal(weakest([{ answered: 3, correctPct: 0 }, { answered: 20, correctPct: 55 }, { answered: 20, correctPct: 90 }]).correctPct, 55);
  assert.equal(weakest([{ answered: 20, correctPct: 90 }]), null);
});
