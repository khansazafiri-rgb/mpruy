// Catatan Dokter Muda (DM): logika murni (tanpa PocketBase) supaya bisa dites di Node.
'use strict';

const ID = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
/** id bab/butir: huruf kecil, angka, tanda hubung; panjang terbatas. */
const isId = (s) => typeof s === 'string' && s.length <= 64 && ID.test(s);

const ASSET = /^[a-z]{2,5}-\d{2}\/\d{3}\.webp$/;
/** Jalur gambar yang boleh dilayani: <bab>/<nnn>.webp. Tanpa "..", tanpa awalan "/". Selain itu null. */
function safeAsset(path) {
  const p = String(path || '');
  if (p.length > 40 || p.indexOf('..') >= 0 || p.charAt(0) === '/') return null;
  return ASSET.test(p) ? p : null;
}

/** Nama berkas bab yang sah: stase(2-5 huruf)-nomor 2 digit, mis. ipd-12. */
const isBab = (s) => typeof s === 'string' && /^[a-z]{2,5}-\d{2}$/.test(s);

module.exports = { isId, isBab, safeAsset };
