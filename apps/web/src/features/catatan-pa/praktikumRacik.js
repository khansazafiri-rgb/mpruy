// Logika murni visual praktikum (tabung reaksi bertahap dan urutkan langkah). Tanpa React supaya bisa dites.
//
// Spesifikasi racik: { wadah:[{id,label,tanda?,bentuk?}], bahan:[{id,label,warna}], langkah:[{wadah,bahan,t,kenapa,jumlah?,jeda?,grup?}] }.
// Urutan = urutan di daftar `langkah`. Langkah yang memakai `grup` yang sama boleh dikerjakan dalam urutan bebas
// (mis. tiga antiserum pada tiga titik gelas objek); antar kelompok urutan tetap. Tanpa `grup`, tiap langkah kelompok sendiri.

const keyOf = (l, i) => (l.grup == null ? `#${i}` : `g${l.grup}`);

/** Indeks langkah yang boleh dikerjakan sekarang: semua langkah belum selesai dalam kelompok terdepan. */
export function pending(spec, done) {
  const L = spec.langkah;
  const seen = new Set(done);
  let first = null;
  const out = [];
  for (let i = 0; i < L.length; i++) {
    if (seen.has(i)) continue;
    const k = keyOf(L[i], i);
    if (first === null) first = k;
    if (k === first) out.push(i);
  }
  return out;
}

/** Menilai satu percobaan "tuang bahan b ke wadah w". Mengembalikan { ok, idx } atau { ok:false, kind }. */
export function judge(spec, done, wadahId, bahanId) {
  const L = spec.langkah;
  const pend = pending(spec, done);
  const hit = pend.find((i) => L[i].wadah === wadahId && L[i].bahan === bahanId);
  if (hit !== undefined) return { ok: true, idx: hit };
  if (!pend.length) return { ok: false, kind: 'selesai' };
  if (pend.some((i) => L[i].bahan === bahanId)) return { ok: false, kind: 'wadah' };      // bahan pas untuk saat ini, wadah keliru
  const doneSet = new Set(done);
  const later = L.some((l, i) => !doneSet.has(i) && !pend.includes(i) && l.bahan === bahanId);
  if (later) return { ok: false, kind: 'nanti' };                                           // bahan dipakai, tapi belum gilirannya
  const used = L.some((l, i) => doneSet.has(i) && l.bahan === bahanId && l.wadah === wadahId);
  return { ok: false, kind: used ? 'sudah' : 'bahan' };
}

/** Isi tiap wadah setelah langkah-langkah `done` (urutan pengerjaan): { wadahId: [{ idx, bahan }] }. */
export function contentsAfter(spec, done) {
  const out = {};
  spec.wadah.forEach((w) => { out[w.id] = []; });
  done.forEach((i) => { const l = spec.langkah[i]; if (out[l.wadah]) out[l.wadah].push({ idx: i, bahan: l.bahan }); });
  return out;
}

/** Urutan awal acak yang pasti tidak sama dengan urutan benar (deterministik dari jumlah dan seed). */
export function shuffled(n, seed = 1) {
  const a = Array.from({ length: n }, (_, i) => i);
  let s = (seed * 9301 + 49297) % 233280 || 1;
  for (let i = n - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; const j = s % (i + 1); [a[i], a[j]] = [a[j], a[i]]; }
  if (n > 1 && a.every((v, i) => v === i)) a.reverse();
  return a;
}

/** Warna teks yang terbaca di atas latar hex (#rrggbb). */
export function inkOn(hex) {
  const m = /^#([0-9a-f]{6})$/i.exec(String(hex || ''));
  if (!m) return '#1a1a1a';
  const n = parseInt(m[1], 16);
  const lum = (0.299 * ((n >> 16) & 255) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255;
  return lum < 0.52 ? '#ffffff' : '#1a1a1a';
}
