import assert from 'node:assert/strict';
import { test } from 'node:test';
import { cueAt, parseThumbVtt, parseVttTime, previewCenter, seekTarget, thumbStyle, timeFromX } from './seekPreview.js';

const VTT = `WEBVTT

00:00:00.000 --> 00:00:05.000
thumbs.jpg#xywh=0,0,256,144

00:00:05.000 --> 00:00:10.000
thumbs.jpg#xywh=256,0,256,144

00:00:10.000 --> 00:00:12.500
thumbs.jpg#xywh=0,144,256,144
`;

test('parseVttTime', () => {
  assert.deepEqual(['00:00:05.000', '01:05.500', '1:05', '01:02:03.4', '00:61:00.000', 'x', ''].map(parseVttTime), [5, 65.5, 65, 3723.4, null, null, null]);
});
test('parseThumbVtt: cue, ukuran sprite, CRLF, BOM, ID cue', () => {
  const r = parseThumbVtt(VTT);
  assert.equal(r.cues.length, 3);
  assert.deepEqual(r.cues[1], { start: 5, end: 10, x: 256, y: 0, w: 256, h: 144 });
  assert.deepEqual([r.width, r.height], [512, 288]);
  const r2 = parseThumbVtt('\uFEFF' + VTT.replace(/\n/g, '\r\n').replace('00:00:05.000 -->', 'satu\r\n00:00:05.000 -->'));
  assert.equal(r2.cues.length, 3);
});
test('parseThumbVtt: cue rusak dilewati, semua rusak/kosong/terlalu besar -> null', () => {
  const r = parseThumbVtt(`WEBVTT\n\n00:00:00.000 --> 00:00:05.000\nthumbs.jpg#xywh=0,0,0,0\n\n00:00:05.000 --> 00:00:03.000\nthumbs.jpg#xywh=0,0,10,10\n\nnganu --> 00:00:06.000\nthumbs.jpg#xywh=0,0,10,10\n\n00:00:06.000 --> 00:00:09.000\nthumbs.jpg#xywh=10,20,30,40\n`);
  assert.equal(r.cues.length, 1);
  assert.equal(r.cues[0].x, 10);
  assert.equal(parseThumbVtt('WEBVTT\n\n00:00:00.000 --> 00:00:05.000\nteks biasa'), null);
  assert.equal(parseThumbVtt(''), null);
  assert.equal(parseThumbVtt(null), null);
  assert.equal(parseThumbVtt('x'.repeat(500_000)), null);
});
test('cueAt: batas, sebelum awal, sesudah akhir', () => {
  const { cues } = parseThumbVtt(VTT);
  assert.deepEqual([0, 4.99, 5, 9.99, 10, 12.5, 99].map((t) => cueAt(cues, t).x), [0, 0, 256, 256, 0, 0, 0]);
  assert.equal(cueAt(cues, -3), cues[0]);
  assert.equal(cueAt(cues, 10).y, 144);
  assert.equal(cueAt([], 3), null);
  assert.equal(cueAt(null, 3), null);
});
test('timeFromX: dibatasi 0..durasi', () => {
  assert.equal(timeFromX(150, 100, 200, 120), 30);
  assert.equal(timeFromX(50, 100, 200, 120), 0);
  assert.equal(timeFromX(999, 100, 200, 120), 120);
  assert.equal(timeFromX(150, 100, 0, 120), 0);
  assert.equal(timeFromX(150, 100, 200, 0), 0);
});
test('previewCenter: tidak keluar dari pemutar di awal dan akhir', () => {
  assert.equal(previewCenter(0, 160, 600), 84); // 80 + pad 4
  assert.equal(previewCenter(600, 160, 600), 516); // 600 - 80 - 4
  assert.equal(previewCenter(300, 160, 600), 300);
  assert.equal(previewCenter(10, 160, 150), 75); // pembungkus lebih sempit dari kotak: tengah
  assert.equal(previewCenter(-50, 160, 600), 84);
  assert.equal(previewCenter(9999, 160, 600), 516);
});
test('thumbStyle: skala sprite', () => {
  const sheet = { width: 2560, height: 432 };
  assert.deepEqual(thumbStyle({ x: 256, y: 144, w: 256, h: 144 }, sheet, 160), { width: 160, height: 90, backgroundSize: '1600px 270px', backgroundPosition: '-160px -90px' });
});
test('seekTarget: tombol keyboard', () => {
  assert.deepEqual(['ArrowLeft', 'ArrowRight', 'ArrowDown', 'ArrowUp', 'PageDown', 'PageUp', 'Home', 'End', 'a'].map((k) => seekTarget(k, 20, 100)), [15, 25, 15, 25, 10, 30, 0, 100, null]);
  assert.equal(seekTarget('ArrowLeft', 2, 100), 0);
  assert.equal(seekTarget('ArrowRight', 98, 100), 100);
  assert.equal(seekTarget('End', 0, 0), 0);
});
