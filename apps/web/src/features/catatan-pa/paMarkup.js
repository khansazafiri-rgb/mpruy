// Pengurai markdown ringan + token Catatan Patologi Anatomi. Murni (tanpa React) supaya mudah dites.
// Markdown ringan: **tebal**, *miring*, daftar "-", sub-judul "###"; {{ed:catatan editor}}; {{g:kunci|teks}} (istilah glosarium).

/**
 * Teks satu baris -> potongan {t:'text'|'b'|'i'|'ed'|'g', ...}.
 * Penanda tebal/miring boleh bersarang ("**potong beku / *frozen section***"); penanda yang tidak berpasangan
 * ditampilkan apa adanya.
 */
export function inline(text) {
  const src = String(text ?? '');
  const root = { kids: [] };
  const stack = [root];
  const top = () => stack[stack.length - 1];
  const push = (n) => {
    const k = top().kids;
    if (n.t === 'text' && k.length && k[k.length - 1].t === 'text') k[k.length - 1].v += n.v;
    else k.push(n);
  };
  const open = (t, lit) => stack.push({ t, kids: [], lit });
  const close = () => { const f = stack.pop(); push({ t: f.t, kids: f.kids }); };
  const spaced = (c) => c === undefined || /\s/.test(c);
  let i = 0;
  while (i < src.length) {
    const special = /^\{\{(ed|g):([^}]*)\}\}/.exec(src.slice(i));
    if (src[i] === '{' && special) {
      if (special[1] === 'ed') push({ t: 'ed', v: special[2].trim() });
      else { const [k, v = ''] = special[2].split('|'); push({ t: 'g', k, v }); }
      i += special[0].length;
      continue;
    }
    if (src[i] !== '*') { push({ t: 'text', v: src[i] }); i++; continue; }
    let n = 0;
    while (src[i + n] === '*') n++;
    const prev = src[i - 1];
    const next = src[i + n];
    const t = top().t;
    const canClose = !spaced(prev);
    const canOpen = !spaced(next);
    if (n >= 3) {
      if (t === 'i' && canClose) { close(); if (top().t === 'b') close(); else { open('b', '**'); } i += 3; continue; }
      if (t === 'b' && canClose) { close(); if (top().t === 'i') close(); else { open('i', '*'); } i += 3; continue; }
      if (canOpen) { open('b', '**'); open('i', '*'); i += 3; continue; }
    } else if (n === 2) {
      if (t === 'b' && canClose) { close(); i += 2; continue; }
      if (canOpen) { open('b', '**'); i += 2; continue; }
    } else if (n === 1) {
      if (t === 'i' && canClose) { close(); i += 1; continue; }
      if (canOpen) { open('i', '*'); i += 1; continue; }
    }
    push({ t: 'text', v: src.slice(i, i + n) });
    i += n;
  }
  // penanda yang tidak pernah ditutup menjadi teks biasa
  while (stack.length > 1) {
    const f = stack.pop();
    const parent = top();
    parent.kids.push({ t: 'text', v: f.lit });
    f.kids.forEach((k) => {
      const last = parent.kids[parent.kids.length - 1];
      if (k.t === 'text' && last && last.t === 'text') last.v += k.v; else parent.kids.push(k);
    });
  }
  return root.kids;
}

/** Markdown ringan -> blok {type:'p'|'h3'|'ul'|'ol', ...}. */
export function blocks(md) {
  const out = [];
  let cur = null;
  const flush = () => { if (cur) out.push(cur); cur = null; };
  String(md ?? '').split('\n').forEach((raw) => {
    const line = raw.replace(/\s+$/, '');
    if (!line.trim()) { flush(); return; }
    let m;
    if ((m = /^#{3,4}\s+(.*)$/.exec(line))) { flush(); out.push({ type: 'h3', text: m[1] }); return; }
    if ((m = /^\s*[-•]\s+(.*)$/.exec(line))) {
      if (!cur || cur.type !== 'ul') { flush(); cur = { type: 'ul', items: [] }; }
      cur.items.push(m[1]);
      return;
    }
    if ((m = /^\s*\d+[.)]\s+(.*)$/.exec(line))) {
      if (!cur || cur.type !== 'ol') { flush(); cur = { type: 'ol', items: [] }; }
      cur.items.push(m[1]);
      return;
    }
    if (cur && (cur.type === 'ul' || cur.type === 'ol') && /^\s+\S/.test(raw)) { cur.items[cur.items.length - 1] += ` ${line.trim()}`; return; }
    if (cur && cur.type === 'p') cur.text += ` ${line.trim()}`;
    else { flush(); cur = { type: 'p', text: line.trim() }; }
  });
  flush();
  return out;
}

/** Isi "standar" -> urutan {kind:'md', text} dan {kind:'img'|'tabel'|'kotak'|'rantai'|'viz', arg}. */
export function splitStandar(standar) {
  const out = [];
  let buf = [];
  const flush = () => { const text = buf.join('\n').trim(); if (text) out.push({ kind: 'md', text }); buf = []; };
  String(standar ?? '').split('\n').forEach((line) => {
    const m = /^\{\{(img|tabel|kotak|rantai|viz):([A-Za-z0-9-]+)\}\}\s*$/.exec(line.trim());
    if (m) { flush(); out.push({ kind: m[1], arg: m[2] }); } else buf.push(line);
  });
  flush();
  return out;
}

/**
 * Penjelasan singkat untuk mode Ringkas: paragraf pembuka `standar` (dipotong di akhir kalimat bila panjang),
 * atau tiga butir pertama bila bagian itu dibuka dengan daftar. Isi tidak diubah, hanya dipilih. '' bila tidak ada.
 */
export function ringkasIntro(standar, max = 380) {
  for (const item of splitStandar(standar)) {
    if (item.kind !== 'md') continue;
    // buang judul (###) di awal, lalu ambil blok pertama yang berisi teks
    const lines = item.text.split('\n');
    while (lines.length && (/^#{1,6}\s/.test(lines[0].trim()) || !lines[0].trim())) lines.shift();
    if (!lines.length) continue;
    const text = lines.join('\n');
    const b = text.split(/\n\s*\n/)[0].trim();
    if (!b) continue;
    if (/^([-*]|\d+\.)\s/.test(b)) {
      // daftar: tiga butir teratas (beserta butir bersarangnya), paling banyak 8 baris
      const out = []; let top = 0;
      for (const l of b.split('\n')) {
        if (/^([-*]|\d+\.)\s/.test(l)) { top += 1; if (top > 3) break; }
        if (out.length < 8) out.push(l);
      }
      return out.join('\n');
    }
    if (b.length <= max) return b;
    const cut = b.slice(0, max); const i = Math.max(cut.lastIndexOf('. '), cut.lastIndexOf('? '), cut.lastIndexOf('! '));
    return i > 60 ? cut.slice(0, i + 1) : b;
  }
  return '';
}

const esc = (s) => s.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/**
 * Tandai kemunculan PERTAMA tiap istilah glosarium (di seluruh `strings`, berurutan) dengan {{g:kunci|teks}}.
 * entries: [{k, cari[]}] hanya untuk istilah bagian ini. Tidak menandai di dalam {{...}} lain.
 */
export function markGlossary(strings, entries) {
  const done = new Set();
  const out = strings.slice();
  (entries || []).forEach((g) => {
    const alts = (g.cari && g.cari.length ? g.cari : [g.t]).filter(Boolean).sort((a, b) => b.length - a.length);
    if (!alts.length) return;
    const rx = new RegExp(`(^|[^\\p{L}\\p{N}])(${alts.map(esc).join('|')})(?=$|[^\\p{L}\\p{N}])`, 'iu');
    for (let i = 0; i < out.length && !done.has(g.k); i++) {
      // pisahkan di sekitar token {{...}} agar tidak ditandai di dalamnya
      const parts = out[i].split(/(\{\{[^}]*\}\})/);
      for (let j = 0; j < parts.length; j++) {
        if (parts[j].startsWith('{{')) continue;
        const m = rx.exec(parts[j]);
        if (m) {
          const at = m.index + m[1].length;
          parts[j] = `${parts[j].slice(0, at)}{{g:${g.k}|${m[2]}}}${parts[j].slice(at + m[2].length)}`;
          done.add(g.k);
          break;
        }
      }
      out[i] = parts.join('');
    }
  });
  return out;
}

/** Bagian bab -> daftar potongan menurut kedalaman baca. `dariNol` berisi penjelasan dasar lalu isi standar. */
export function sectionFlow(part, depth) {
  if (depth === 'ringkas') return (part.ringkas || []).map((text) => ({ kind: 'li', text }));
  const std = splitStandar(part.standar);
  const used = new Set(std.filter((x) => x.kind !== 'md').map((x) => `${x.kind}:${x.arg}`));
  const flow = [];
  if (depth === 'dari-nol' && part.dariNol) flow.push({ kind: 'md', text: part.dariNol, dasar: true });
  flow.push(...std);
  // elemen yang tidak dipanggil token ditampilkan di akhir bagian
  (part.tabel || []).forEach((_, i) => { if (!used.has(`tabel:${i}`)) flow.push({ kind: 'tabel', arg: String(i) }); });
  (part.kotak || []).forEach((_, i) => { if (!used.has(`kotak:${i}`)) flow.push({ kind: 'kotak', arg: String(i) }); });
  if ((part.rantai || []).length && !used.has('rantai:0')) flow.push({ kind: 'rantai', arg: '0' });
  return flow;
}

export const EMPHASIS = {
  sering: { emoji: '🔴', label: 'Sering keluar', chip: 'chip-danger' },
  penting: { emoji: '🟡', label: 'Penting', chip: 'chip-warn' },
  dasar: { emoji: '🟢', label: 'Dasar', chip: 'chip-brand' },
};
/** t = [ambang sering, ambang penting] mata kuliah; bawaan PA (≥4 / 2–3). */
export const emphasisOf = (n, t = [4, 2]) => (n >= t[0] ? 'sering' : n >= t[1] ? 'penting' : 'dasar');

export const KOTAK = {
  intuisi: { icon: '💡', label: 'Intuisi', tone: 'info' },
  mikroskop: { icon: '🔬', label: 'Yang tampak di mikroskop', tone: 'progress' },
  klinis: { icon: '🩺', label: 'Klinis', tone: 'brand' },
  ujian: { icon: '⭐', label: 'Poin ujian', tone: 'gold' },
  cek: { icon: '⚠️', label: 'Perlu dicek', tone: 'warn' },
};
