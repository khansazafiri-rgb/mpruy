// Teks inline catatan DM: **tebal**, __miring__, rujukan [1,2] (klik = lihat sumber), dan label [SUMBER BERBEDA].
import { createContext, useContext, useState } from 'react';

const SumberCtx = createContext([]);
export const SumberProvider = SumberCtx.Provider;

const TOKEN = /(\*\*[\s\S]+?\*\*|__[\s\S]+?__|\[SUMBER BERBEDA\]|\[\d+(?:\s*[,–-]\s*\d+)*\])/g;
const URL_RE = /(https?:\/\/[^\s)]+)/g;

function Ref({ nums }) {
  const sumber = useContext(SumberCtx);
  const [open, setOpen] = useState(false);
  const list = nums.map((n) => sumber.find((s) => s.n === n)).filter(Boolean);
  return (
    <span className="dm-ref">
      <button type="button" className="dm-ref-btn" aria-expanded={open} aria-label={`Sumber ${nums.join(', ')}`} onClick={(e) => { e.stopPropagation(); setOpen(!open); }}>
        {nums.join(',')}
      </button>
      {open && (
        <span className="dm-ref-pop" role="note">
          {list.length ? list.map((s) => <span key={s.n} className="dm-ref-line"><b>[{s.n}]</b> <Linkify text={s.x} /></span>) : <span>Sumber tidak ditemukan.</span>}
        </span>
      )}
    </span>
  );
}

export function Linkify({ text }) {
  return String(text).split(URL_RE).map((p, i) => (i % 2 ? <a key={i} href={p} target="_blank" rel="noopener noreferrer" className="dm-link">{p}</a> : p));
}

function parseRef(tok) {
  const inner = tok.slice(1, -1);
  const range = inner.match(/^(\d+)\s*[–-]\s*(\d+)$/);
  if (range) { const a = +range[1]; const b = +range[2]; return b >= a && b - a < 12 ? Array.from({ length: b - a + 1 }, (_, i) => a + i) : [a, b]; }
  return inner.split(/\s*,\s*/).map(Number);
}

/** Teks bertanda -> simpul React. Aman: tidak ada HTML mentah. */
export function Teks({ text }) {
  const s = String(text ?? '');
  const parts = s.split(TOKEN);
  return parts.map((p, i) => {
    if (!p) return null;
    if (i % 2 === 0) return p;
    if (p === '[SUMBER BERBEDA]') return <span key={i} className="dm-flag" title="Sumber-sumber berbeda pendapat; catatan ini memilih salah satu">Sumber berbeda</span>;
    if (p.startsWith('**')) return <strong key={i}><Teks text={p.slice(2, -2)} /></strong>;
    if (p.startsWith('__')) return <em key={i}><Teks text={p.slice(2, -2)} /></em>;
    return <Ref key={i} nums={parseRef(p)} />;
  });
}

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
