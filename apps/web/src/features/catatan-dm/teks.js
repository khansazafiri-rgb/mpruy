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
