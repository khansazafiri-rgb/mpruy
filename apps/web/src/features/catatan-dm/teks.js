// Olah teks bertanda Catatan DM tanpa React (dipakai komponen, generator latihan, dan tes).

/** Teks polos tanpa penanda (untuk pencarian/ringkasan). */
export const polos = (s) => String(s || '').replace(/\*\*|__/g, '').replace(/\[\d+(?:\s*[,–-]\s*\d+)*\]/g, '').replace(/\s+/g, ' ').trim();

/** Pecah paragraf berlabel: "**Label:** isi **Label2.** isi" -> [{label, isi}]. null bila tidak berlabel. */
export function pecahLabel(text) {
  const s = String(text || '');
  const re = /\*\*([^*]{1,70}?[:.])\*\*\s*/g;
  const marks = [];
  let m;
  while ((m = re.exec(s))) marks.push({ at: m.index, end: re.lastIndex, label: m[1].replace(/[:.]\s*$/, '') });
  if (!marks.length) return null;
  const rows = [];
  const lead = s.slice(0, marks[0].at).trim();
  marks.forEach((mk, i) => rows.push({ label: mk.label, isi: s.slice(mk.end, i + 1 < marks.length ? marks[i + 1].at : s.length).trim() }));
  return { lead, rows };
}

// ---------------------------------------------------------------------------
// Tebalkan poin baru: istilah yang didefinisikan, nama yang diperkenalkan ("disebut X"), dan frasa pembuka paragraf.
// Hanya untuk paragraf yang belum punya teks tebal sama sekali (penulis yang sudah menebalkan tetap dihormati).
// ---------------------------------------------------------------------------
const SAMBUNG = new Set(('yang dan atau agar supaya untuk sehingga karena bila jika apabila saat ketika tanpa dengan sebelum setelah lalu serta ' +
  'pada di ke dari oleh adalah merupakan ialah akibat terhadap dalam menjadi dapat bisa akan tidak sebagai harus perlu juga sering biasanya ' +
  'terutama hanya masih sudah belum mulai hingga sampai melalui antara atas bukan kini kemudian tetapi namun sedangkan bahwa berarti ' +
  'terjadi muncul timbul tampak tetap selalu biasa memang jarang sering').split(' '));
const LEWATI = new Set(('pada bila jika apabila untuk dengan namun selain oleh hal ini itu karena sebagian dalam saat setelah sebelum di ke dari ' +
  'meskipun walaupun walau akan kemudian lalu sementara sedangkan secara seperti ketika agar sehingga maka kamu anda tetapi tapi juga ' +
  'yang dan atau semua beberapa banyak sebaliknya misalnya contohnya umumnya biasanya kadang tidak bukan ada lebih kurang sangat jadi').split(' '));
const KALIMAT = /(?<=[.!?](?:\s?\[[\d,\s–-]+\])?)\s+(?=[A-Z(])/;
const TEBAL = (s) => `**${s}**`;
const bersih = (s) => !/[*_[\]()]/.test(s);

function disebut(kal) {
  return kal.replace(/\b((?:disebut|dinamakan|dikenal)(?:\s+juga)?(?:\s+(?:sebagai|dengan))?\s+)([^\s,.;:()[\]*_]+(?:\s+[^\s,.;:()[\]*_]+){0,3})(?=[\s,.;:)([])/u, (all, a, b) => {
    const kata = b.split(/\s+/);
    while (kata.length > 1 && SAMBUNG.has(kata[kata.length - 1].toLowerCase())) kata.pop();
    if (SAMBUNG.has(kata[0].toLowerCase()) || kerja(kata[0]) || UMUM.has(kata[0].toLowerCase())) return all;
    const frasa = kata.join(' ');
    return a + TEBAL(frasa) + b.slice(frasa.length);
  });
}

// Kata pembuka yang terlalu umum untuk ditebalkan sendirian / sebagai kepala frasa.
const UMUM = new Set(('gambar tabel sumber entri dokter pasien keluarga alat bahan komplikasi penyebab diagnosis gangguan berbeda rujuk ' +
  'pemeriksaan tatalaksana terapi pengobatan gejala tanda kondisi keadaan hasil temuan kasus penyakit kelainan prognosis edukasi ' +
  'pencegahan faktor risiko langkah tahap prinsip tujuan catatan contoh kedua ketiga pertama terakhir sisanya bagian jenis tipe ' +
  'kriteria indikasi kontraindikasi data nilai angka bentuk cara proses mekanisme peran fungsi lokasi keluhan subtipe orang pakaian ' +
  'tanpa seiring menurut belum hasil langkah sebab perbedaan persamaan isi rekapitulasi protokol sering jarang istilah').split(' '));
// Kata kerja berimbuhan (me-/ber-/ter-/di-) di tengah frasa = batas subjek; istilah medis (-is, -um, -us, -ia, ...) bukan.
const KERJA = /^(?:me(?:m|n|ng|ny)?|be(?:r|l)?|te(?:r)?|di|pe(?:r)?)[a-z]{3,}$/;
const ISTILAH = /(?:is|um|us|ia|ik|al|ema|oma|osis|itis|emia|ae|ii|um)$/;
const kerja = (w) => KERJA.test(w) && !ISTILAH.test(w) && w === w.toLowerCase();

function pembuka(kal) {
  const stop = kal.search(/[,;:—–([]|\s-\s/);
  const kepala = stop < 0 ? '' : kal.slice(0, stop);
  const kata = kepala.trim().split(/\s+/);
  const cut = kata.findIndex((w, i) => i > 0 && (SAMBUNG.has(w.toLowerCase()) || w === 'bahwa' || kerja(w)));
  const pilih = cut < 0 ? kata : kata.slice(0, cut);
  const ambil = pilih.join(' ');
  const n = pilih.length;
  const kepalaKata = (kata[0] || '').toLowerCase();
  // 1-5 kata, berhenti sebelum kalimat selesai, bukan kata sambung, bukan kata umum seperti "Gambar 1" atau "Komplikasi"
  if (!ambil || n > 5 || ambil.length < 4 || !bersih(ambil) || LEWATI.has(kepalaKata) || UMUM.has(kepalaKata) || ambil.length >= kal.length - 3) return null;
  if (/\d/.test(ambil) && !/[A-Za-z]{2,}\d|\d[A-Za-z]/.test(ambil)) return null;
  if (n === 1 && (ambil.length < 5 || !/^[A-Z]/.test(ambil) || /kan$/.test(ambil))) return null;
  return TEBAL(ambil) + kal.slice(ambil.length);
}

function definisi(kal) {
  const m = kal.match(/^(\S+(?:\s+\S+){0,3}?)\s+(adalah|merupakan|ialah|didefinisikan sebagai)\s/);
  if (!m || !bersih(m[1]) || /[,;:\d]/.test(m[1])) return null;
  const kata = m[1].split(/\s+/);
  const k0 = kata[0].toLowerCase();
  if (LEWATI.has(k0) || UMUM.has(k0) || kata.some((w, i) => i > 0 && (SAMBUNG.has(w.toLowerCase()) || kerja(w)))) return null;
  return TEBAL(m[1]) + kal.slice(m[1].length);
}

/** Tebalkan poin baru pada satu potong paragraf. `pembukaan`: tebalkan juga frasa pembuka bila tidak ada definisi. */
export function tebalkanPoin(text, { pembukaan = true } = {}) {
  const s = String(text || '');
  if (!s || s.includes('**')) return s;
  const kal = s.split(KALIMAT);
  let ada = false;
  const out = kal.map((k) => {
    let t = definisi(k);
    if (t) ada = true; else t = k;
    const t2 = disebut(t);
    if (t2 !== t) ada = true;
    return t2;
  });
  if (!ada && pembukaan) { const p = pembuka(out[0]); if (p) out[0] = p; }
  return out.join(' ');
}

/** Butir daftar "Istilah: penjelasan" -> istilah ditebalkan. */
export function tebalkanButir(text) {
  const s = String(text || '');
  if (s.includes('**')) return s;
  const m = s.match(/^([^:]{2,60}?):\s/);
  if (m && bersih(m[1]) && m[1].split(/\s+/).length <= 7) return `${TEBAL(m[1])}:${s.slice(m[1].length + 1)}`;
  return tebalkanPoin(s, { pembukaan: false });
}
