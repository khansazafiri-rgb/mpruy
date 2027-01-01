import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import test from 'node:test';
import { URL } from 'node:url';
import { buildIndex, parseDurasi, parseTable, resolveRows, suggest, toCsv, toObjects } from './importCore.js';

const idx = JSON.parse(readFileSync(new URL('../../../../../pocketbase/content/catatan-dm/index.json', import.meta.url)));
const targets = idx.stase.flatMap((s) => s.bab.flatMap((b) => b.butir.map((x) => ({ ref: x.id, code: x.skdi, title: x.judul, group: s.nama, groupId: s.kode }))));
const index = buildIndex(targets);
const run = (text) => resolveRows(toObjects(parseTable(text), index.codes), index);

test('tabel: koma, titik koma, tab, kutip, dan baris kosong', () => {
  assert.deepEqual(parseTable('\uFEFFkode;judul\r\na;"b; ""c"""\r\n\r\n'), [['kode', 'judul'], ['a', 'b; "c"']]);
  assert.deepEqual(parseTable('a\tb, c\n1\t2'), [['a', 'b, c'], ['1', '2']]);
});
test('durasi', () => { assert.equal(parseDurasi('8:24'), 504); assert.equal(parseDurasi('1:02:03'), 3723); assert.equal(parseDurasi('504'), 504); assert.equal(parseDurasi('x'), 0); });
test('kode SKDI maupun id butir langsung cocok; judul kosong memakai nama butir', () => {
  const r = run('Kode,URL,Judul,Durasi,Peran\nP26.KVS.T02,https://c.id/a.mp4,,8:24,\np26-kvs-t03,https://c.id/b.m3u8,Rujuk balik,,Tambahan');
  assert.deepEqual(r.ready.map((x) => [x.ref, x.title, x.duration, x.extra]), [['p26-kvs-t02', 'Hipertensi esensial', 504, false], ['p26-kvs-t03', 'Rujuk balik', 0, true]]);
});
test('tanpa kode tidak pernah langsung dipasang, hanya ditebak', () => {
  const r = run('judul;url\nHipertensi esensial;https://c.id/1.mp4\nVideo 7;https://c.id/P26.RES.T07_asma.mp4\nLiburan keluarga;https://c.id/3.mp4');
  assert.equal(r.ready.length, 0);
  assert.deepEqual(r.pending.map((x) => x.suggestion), ['p26-kvs-t02', 'p26-res-t07', '']);
});
test('kode salah ketik masuk pencocokan, tautan rusak dan baris kembar dilaporkan, baris kosong dilewati', () => {
  const r = run('kode;url\nP26.KVS.T99;https://c.id/1.mp4\nP26.KVS.T02;http://c.id/1.mp4\nP26.KVS.T02;https://c.id/2.mp4\nP26.KVS.T02;https://c.id/2.mp4\nP26.KVS.T03;');
  assert.equal(r.pending[0].code, 'P26.KVS.T99'); assert.deepEqual(r.bad.map((x) => x.line), [3, 5]); assert.equal(r.ready.length, 1); assert.equal(r.empty, 1);
});
test('satu URL boleh untuk banyak butir', () => assert.equal(run('kode;url\nP26.RES.T07;https://c.id/a.mp4\nP26.RES.T16;https://c.id/a.mp4').ready.length, 2));
test('tanpa baris judul: kolom ditebak dari isinya', () => assert.deepEqual(run('P26.KVS.T02\tHipertensi\thttps://c.id/a.mp4').ready.map((x) => [x.ref, x.title]), [['p26-kvs-t02', 'Hipertensi']]));
test('templat 1.351 butir bisa diisi lalu dibaca balik seluruhnya', () => {
  const csv = toCsv([['kode', 'stase', 'nama', 'url', 'judul'], ...targets.map((t) => [t.ref, t.group, t.title, `https://c.id/${t.ref}.mp4`, ''])]);
  const r = run(csv); assert.equal(r.ready.length, 1351); assert.equal(r.bad.length + r.pending.length + r.empty, 0);
});
test('stase membantu memilih di antara judul kembar', () => assert.equal(suggest(index, 'Penilaian kesadaran', 'Psikiatri').ref, 's12-psi-007'));
