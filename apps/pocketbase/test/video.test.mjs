// Video pembelajaran: aturan tautan (server = web), progres menonton, dan baris impor. Tanpa server.
import assert from 'node:assert/strict';
import { createRequire } from 'node:module';
import { test } from 'node:test';
import { parseVideo as web } from '../../web/src/features/video/videoLink.js';

const core = createRequire(import.meta.url)('../pb_hooks/lib/videoCore.js');

test('server dan web menerima/menolak tautan yang sama, dengan alamat baku yang sama', () => {
  const ok = {
    'https://www.youtube.com/watch?v=abcdefghijk&t=3': 'youtube', 'https://youtube.com/watch?t=3&v=abcdefghijk': 'youtube', 'https://youtu.be/abcdefghijk?si=x': 'youtube',
    'https://m.youtube.com/shorts/abcdefghijk': 'youtube', 'https://cdn.contoh.id/a.mp4?x=1#t=3': 'file', ' https://CDN.contoh.id:8443/folder/B.WEBM ': 'file',
    'https://cdn.contoh.id/v/master.m3u8': 'hls', 'https://cdn.contoh.id/v/a%20b.m4v': 'file',
  };
  for (const [u, type] of Object.entries(ok)) { assert.equal(core.parseVideo(u)?.type, type, u); assert.equal(web(u)?.type, type, u); assert.equal(web(u).url, core.parseVideo(u).url, u); }
  for (const u of ['', 'halo', null, 'http://cdn.contoh.id/a.mp4', 'javascript:alert(1)//a.mp4', 'https://user:rahasia@contoh.id/a.mp4', 'https://youtube.com.jahat.id/watch?v=abcdefghijk', 'https://youtube.com/watch?v=pendek', 'https://contoh.id/halaman', 'https://contoh.id/x?f=a.mp4', 'https://contoh.id/a b.mp4', 'https:///a.mp4']) {
    assert.equal(core.parseVideo(u), null, String(u)); assert.equal(web(u), null, String(u));
  }
});

test('selesai perlu sampai 90% dan benar-benar memutar separuhnya', () => {
  assert.deepEqual(core.mergeProgress(null, { position: 30, duration: 600, played: 30 }, 0), { position: 30, duration: 600, watched: 30, done: false });
  // digeser ke akhir: posisi tersimpan, belum selesai
  assert.equal(core.mergeProgress({ watched: 30 }, { position: 599, duration: 600, played: 2 }, 15).done, false);
  assert.equal(core.mergeProgress({ watched: 300 }, { position: 560, duration: 600, played: 20 }, 15).done, true);
  // klaim lebih banyak daripada waktu nyata dipotong
  assert.equal(core.mergeProgress({ watched: 30 }, { position: 599, duration: 600, played: 600 }, 10).watched, 70);
  // sekali selesai tetap selesai walau ditonton ulang dari awal
  assert.deepEqual(core.mergeProgress({ watched: 600, done: true }, { position: 3, duration: 600, played: 3 }, 15), { position: 3, duration: 600, watched: 600, done: true });
  for (const bad of [null, {}, { duration: 0 }, { duration: NaN }, { duration: 'x' }, { duration: -4 }]) assert.equal(core.mergeProgress(null, bad, 0), null);
});

test('baris impor dibersihkan; yang rusak diberi alasan', () => {
  assert.deepEqual(core.cleanRow({ ref: ' p26-kvs-t02 ', url: 'https://c.id/a.mp4', title: ' Hipertensi  esensial ', duration: '512.4' }), { ref: 'p26-kvs-t02', url: 'https://c.id/a.mp4', title: 'Hipertensi esensial', poster: '', duration: 512, extra: false, code: '', suggestion: '' });
  assert.ok(core.cleanRow({ url: 'x', title: 'a' }).error);
  assert.ok(core.cleanRow({ url: 'https://c.id/a.mp4' }).error);
  assert.ok(core.cleanRow({ url: 'https://c.id/a.mp4', title: 'a', poster: 'javascript:1' }).error);
});
