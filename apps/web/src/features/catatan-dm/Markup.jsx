// Teks inline catatan DM: **tebal**, __miring__, rujukan [1,2] (klik = lihat sumber), label [SUMBER BERBEDA],
// dan istilah glosarium (judul catatan lain dan singkatan) yang bisa diketuk untuk melihat artinya.
import { createContext, useContext, useEffect, useId, useLayoutEffect, useMemo, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { DM } from './dmApi';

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

// ---------------------------------------------------------------------------
// Glosarium
// ---------------------------------------------------------------------------
const GlosCtx = createContext(null);
const esc = (x) => x.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');

/** Siapkan pencari istilah dari glosarium.json; `kecuali` = "bab/butir" yang sedang dibaca (judulnya tidak ditandai). */
export function useGlosarium(list, kecuali) {
  return useMemo(() => {
    if (!list?.length) return null;
    const judul = list.filter((g) => !g.s && `${g.b}/${g.e}` !== kecuali).sort((a, b) => b.t.length - a.t.length);
    const singkat = list.filter((g) => g.s).sort((a, b) => b.t.length - a.t.length);
    const map = new Map();
    judul.forEach((g) => map.set(g.t.toLowerCase(), g));
    singkat.forEach((g) => map.set(g.t, g));
    const batas = (alt) => `(?<![\\p{L}\\p{N}])(${alt})(?![\\p{L}\\p{N}])`;
    return {
      reJ: judul.length ? new RegExp(batas(judul.map((g) => esc(g.t)).join('|')), 'giu') : null,
      reS: singkat.length ? new RegExp(batas(singkat.map((g) => esc(g.t)).join('|')), 'gu') : null,
      map,
    };
  }, [list, kecuali]);
}
export const GlosProvider = GlosCtx.Provider;

function Istilah({ g, children }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const pop = useRef(null);
  const id = useId();
  useLayoutEffect(() => {
    if (!open || !btn.current || !pop.current) return;
    const r = btn.current.getBoundingClientRect();
    const w = pop.current.offsetWidth;
    pop.current.style.left = `${Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) - r.left}px`;
    const below = r.bottom + pop.current.offsetHeight + 12 < window.innerHeight;
    pop.current.style.top = below ? '100%' : 'auto';
    pop.current.style.bottom = below ? 'auto' : '100%';
  }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!btn.current?.parentNode.contains(e.target)) setOpen(false); };
    const esc_ = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc_);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc_); };
  }, [open]);
  return (
    <span className="pa-term-wrap">
      <button ref={btn} type="button" className="pa-term" aria-expanded={open} aria-describedby={open ? id : undefined} onClick={(e) => { e.stopPropagation(); setOpen((o) => !o); }}>{children}</button>
      {open && (
        <span ref={pop} id={id} role="tooltip" className="pa-term-pop dm-term-pop">
          <b>{g.t}</b>{g.s ? `Singkatan dari: ${g.d}` : g.d}
          {g.b && <Link to={`${DM}/${g.b}/${g.e}`} className="dm-term-go" onClick={() => setOpen(false)}>Buka catatannya →</Link>}
        </span>
      )}
    </span>
  );
}

/** Tandai istilah glosarium pada potongan teks polos; tiap istilah hanya sekali per paragraf. */
function tandai(text, glos, seen, key) {
  if (!glos) return text;
  const pecah = (str, re, ci, k0) => {
    if (!re) return [str];
    const out = [];
    let last = 0;
    re.lastIndex = 0;
    for (let m = re.exec(str); m; m = re.exec(str)) {
      const k = ci ? m[1].toLowerCase() : m[1];
      const g = glos.map.get(k);
      if (!g || seen.has(g.t)) continue;
      seen.add(g.t);
      if (m.index > last) out.push(str.slice(last, m.index));
      out.push(<Istilah key={`${k0}-${m.index}`} g={g}>{m[1]}</Istilah>);
      last = m.index + m[1].length;
    }
    if (last < str.length) out.push(str.slice(last));
    return out;
  };
  return pecah(text, glos.reJ, true, `${key}j`).flatMap((x, n) => (typeof x === 'string' ? pecah(x, glos.reS, false, `${key}s${n}`) : [x]));
}

/** Teks bertanda -> simpul React. Aman: tidak ada HTML mentah. */
export function Teks({ text, seen }) {
  const glos = useContext(GlosCtx);
  const s = String(text ?? '');
  const parts = s.split(TOKEN);
  const lihat = seen || new Set();
  return parts.map((p, i) => {
    if (!p) return null;
    if (i % 2 === 0) return tandai(p, glos, lihat, i);
    if (p === '[SUMBER BERBEDA]') return <span key={i} className="dm-flag" title="Sumber-sumber berbeda pendapat; catatan ini memilih salah satu">Sumber berbeda</span>;
    if (p.startsWith('**')) return <strong key={i}><Teks text={p.slice(2, -2)} seen={lihat} /></strong>;
    if (p.startsWith('__')) return <em key={i}><Teks text={p.slice(2, -2)} seen={lihat} /></em>;
    return <Ref key={i} nums={parseRef(p)} />;
  });
}

export { pecahLabel, polos } from './teks';
