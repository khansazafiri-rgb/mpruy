import assert from 'node:assert/strict';
import test from 'node:test';
import { parseVideo } from './videoLink.js';

test('semua bentuk tautan YouTube menjadi id yang sama', () => {
  for (const u of ['https://www.youtube.com/watch?v=abcdefghijk&t=3', 'https://youtu.be/abcdefghijk?si=x', 'https://m.youtube.com/shorts/abcdefghijk', 'https://youtube.com/live/abcdefghijk']) assert.equal(parseVideo(u)?.id, 'abcdefghijk', u);
});
test('berkas video https diterima', () => assert.equal(parseVideo('https://cdn.contoh.id/a.mp4?x=1').type, 'file'));
test('tautan lain ditolak', () => {
  for (const u of ['', 'halo', 'http://youtu.be/abcdefghijk', 'javascript:alert(1)', 'https://youtube.com.jahat.id/watch?v=abcdefghijk', 'https://youtube.com/watch?v=pendek', 'https://contoh.id/halaman']) assert.equal(parseVideo(u), null, u);
});
