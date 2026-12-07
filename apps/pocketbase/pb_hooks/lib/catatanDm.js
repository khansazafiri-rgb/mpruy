// Catatan Dokter Muda (DM): baca konten dari content/catatan-dm (di luar folder publik) dan layani lewat endpoint
// yang mewajibkan login. Isi: index (stase -> bab -> butir), cari, cakupan SKDI, satu bab utuh, dan gambar webp.
'use strict';
const root = typeof __hooks !== 'undefined' ? __hooks : __dirname + '/..';
const util = require(root + '/lib/util.js');
const core = require(root + '/lib/catatanDmCore.js');

const BASE = root + '/../content/catatan-dm';

function readJson(path) { return JSON.parse(toString($os.readFile(path))); }

function noStore(e, maxAge) {
  const h = e.response.header();
  h.set('Cache-Control', maxAge ? 'private, max-age=' + maxAge : 'private, no-store');
  h.set('Vary', 'Authorization');
  h.set('X-Content-Type-Options', 'nosniff');
}

function file(name) {
  try { return readJson(BASE + '/' + name); } catch (_) { throw new NotFoundError('Catatan Dokter Muda belum tersedia di server.'); }
}

const index = () => file('index.json');
const cari = () => file('cari.json');
const cakupan = () => file('cakupan.json');
const glosarium = () => file('glosarium.json');
function bab(id) {
  if (!core.isBab(id)) throw new NotFoundError('Bab tidak ditemukan.');
  return file('bab/' + id + '.json');
}

function asset(e, path) {
  const p = core.safeAsset(path);
  if (!p) throw new NotFoundError('Gambar tidak ditemukan.');
  let bytes;
  try { bytes = $os.readFile(BASE + '/aset/' + p); } catch (_) { throw new NotFoundError('Gambar tidak ditemukan.'); }
  noStore(e, 86400);
  return e.blob(200, 'image/webp', bytes);
}

/** Pembungkus: wajib login, jalankan fn, kirim JSON dengan cache privat. */
function handle(e, fn, maxAge) {
  util.requireUser(e);
  const out = fn();
  noStore(e, maxAge || 0);
  return e.json(200, out);
}

module.exports = { handle, index, cari, cakupan, glosarium, bab, asset, noStore };
