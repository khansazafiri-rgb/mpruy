import assert from 'node:assert/strict';
import test from 'node:test';
import { homeLine } from './homeLine.js';

const none = { answered: 0, correct: 0 };
test('sapaan mengikuti keadaan pengguna', () => {
  assert.match(homeLine({ streak: 4, today: none, examDays: 1, examName: 'UTB Anatomi' }).text, /UTB Anatomi besok/);
  assert.match(homeLine({ streak: 4, today: none, examDays: 30 }).text, /4 hari beruntun/);
  assert.match(homeLine({ streak: 4, today: { answered: 7, correct: 5 }, examDays: null }).text, /7 soal, 5 benar/);
  assert.match(homeLine({ streak: 0, today: none, examDays: null }).text, /memulai/);
});
test('data belum termuat: tidak menyebut angka', () => {
  assert.doesNotMatch(homeLine({ streak: undefined, today: undefined, examDays: null }).text, /\d/);
});
