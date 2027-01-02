// Bagian murni (tanpa PocketBase) dari soalDm.js supaya bisa dites dengan Node.
'use strict';

const slugStase = (babId) => 'dm-' + String(babId).split('-')[0].toLowerCase();

function milikBab(items, bab) {
  const ids = {};
  (bab.butir || []).forEach((b) => { ids[b.id] = true; });
  return items.filter((x) => ids[x.setTitle] === true);
}

function hitung(items) {
  const butir = {};
  items.forEach((x) => { butir[x.setTitle] = (butir[x.setTitle] || 0) + 1; });
  return { total: items.length, butir: butir };
}

// Bawaan 20, maksimal 100, tidak lebih dari yang tersedia.
const jumlah = (minta, ada) => Math.max(1, Math.min(100, parseInt(minta, 10) || 20, ada));

function judul(bab, butirId) {
  const b = butirId && (bab.butir || []).filter((x) => x.id === butirId)[0];
  return b ? b.judul : bab.judul;
}

module.exports = { slugStase, milikBab, hitung, jumlah, judul };
