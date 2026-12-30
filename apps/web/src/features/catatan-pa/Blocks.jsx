// Komponen isi bab: teks kaya + glosarium, gambar (zoom), tabel, kotak, rantai sebab-akibat, cek diri, flashcard.
import clsx from 'clsx';
import { Eye, EyeOff, Info, Minus, Plus, RotateCcw, ZoomIn } from 'lucide-react';
import { useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import FlashcardDeck from '@/components/FlashcardDeck';
import MascotTip from '@/components/MascotTip';
import { Modal } from '@/components/ui';
import { PaImage } from './paApi';
import { blocks, inline, KOTAK } from './paMarkup';
import { tt } from './paText';

// ---- Istilah glosarium: tooltip yang bisa dibuka dengan ketuk, fokus, atau kursor ----
function Term({ entry, children }) {
  const [open, setOpen] = useState(false);
  const btn = useRef(null);
  const pop = useRef(null);
  const id = useId();
  useLayoutEffect(() => {
    if (!open || !btn.current || !pop.current) return;
    const r = btn.current.getBoundingClientRect();
    const w = pop.current.offsetWidth;
    const left = Math.max(8, Math.min(window.innerWidth - w - 8, r.left + r.width / 2 - w / 2)) - r.left;
    pop.current.style.left = `${left}px`;
    const below = r.bottom + pop.current.offsetHeight + 12 < window.innerHeight;
    pop.current.style.top = below ? '100%' : 'auto';
    pop.current.style.bottom = below ? 'auto' : '100%';
  }, [open]);
  useEffect(() => {
    if (!open) return undefined;
    const away = (e) => { if (!btn.current?.parentNode.contains(e.target)) setOpen(false); };
    const esc = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('pointerdown', away);
    document.addEventListener('keydown', esc);
    return () => { document.removeEventListener('pointerdown', away); document.removeEventListener('keydown', esc); };
  }, [open]);
  if (!entry) return children;
  return (
    <span className="pa-term-wrap">
      <button ref={btn} type="button" className="pa-term" aria-expanded={open} aria-describedby={open ? id : undefined} onClick={() => setOpen((o) => !o)}>{children}</button>
      {open && <span ref={pop} id={id} role="tooltip" className="pa-term-pop"><b>{entry.t}</b>{entry.a}</span>}
    </span>
  );
}

function EdNote({ text }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <button type="button" className="pa-ed" aria-expanded={open} aria-label={tt('Catatan editor')} onClick={() => setOpen((o) => !o)}><Info size={14} aria-hidden /></button>
      {open && <span className="pa-ed-note" role="note">{text}</span>}
    </>
  );
}

function Inline({ nodes, glos }) {
  return nodes.map((n, i) => {
    if (n.t === 'text') return n.v;
    if (n.t === 'b') return <strong key={i}><Inline nodes={n.kids} glos={glos} /></strong>;
    if (n.t === 'i') return <em key={i}><Inline nodes={n.kids} glos={glos} /></em>;
    if (n.t === 'ed') return <EdNote key={i} text={n.v} />;
    return <Term key={i} entry={glos?.[n.k]}>{n.v}</Term>;
  });
}

/** Teks kaya. inlineOnly = tanpa pembungkus paragraf (sel tabel, butir). */
export function Rich({ text, glos, inlineOnly = false, className }) {
  if (inlineOnly) return <span className={className}><Inline nodes={inline(text)} glos={glos} /></span>;
  return (
    <div className={clsx('pa-rich', className)}>
      {blocks(text).map((b, i) => {
        if (b.type === 'h3') return <h4 key={i} className="pa-h3"><Inline nodes={inline(b.text)} glos={glos} /></h4>;
        if (b.type === 'p') return <p key={i}><Inline nodes={inline(b.text)} glos={glos} /></p>;
        const L = b.type === 'ul' ? 'ul' : 'ol';
        return <L key={i}>{b.items.map((it, j) => <li key={j}><Inline nodes={inline(it)} glos={glos} /></li>)}</L>;
      })}
    </div>
  );
}

// ---- Gambar dengan caption, "Yang perlu kamu lihat", dan zoom ----
export function Figure({ bab, id, meta, size, glos, src }) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(1);
  if (!meta) return null;
  const path = src || `${bab}/${id}.webp`;
  const w = size?.w;
  const h = size?.h;
  return (
    <figure className="pa-fig">
      <button type="button" className="pa-fig-btn" onClick={() => { setZoom(1); setOpen(true); }} aria-label={`Perbesar gambar: ${meta.alt || meta.caption}`}>
        <PaImage path={path} alt={meta.alt || meta.caption} w={w} h={h} />
        <span className="pa-fig-zoom"><ZoomIn size={15} aria-hidden /> {tt('Perbesar')}</span>
      </button>
      <figcaption>
        <span className="pa-fig-cap"><Rich inlineOnly text={meta.caption} glos={glos} /></span>
        {meta.lihat && <span className="pa-fig-see"><b>{tt('Yang perlu kamu lihat:')}</b> <Rich inlineOnly text={meta.lihat} glos={glos} /></span>}
      </figcaption>
      {open && (
        <Modal open size="xl" title={tt('Gambar')} onClose={() => setOpen(false)}
          footer={<>
            <button type="button" className="btn-secondary btn-sm" onClick={() => setZoom((z) => Math.max(1, +(z - 0.5).toFixed(1)))} disabled={zoom <= 1} aria-label={tt('Perkecil')}><Minus size={15} aria-hidden /> {tt('Perkecil')}</button>
            <button type="button" className="btn-secondary btn-sm" onClick={() => setZoom((z) => Math.min(4, +(z + 0.5).toFixed(1)))} disabled={zoom >= 4} aria-label={tt('Perbesar lagi')}><Plus size={15} aria-hidden /> {tt('Perbesar')}</button>
            <button type="button" className="btn-ghost btn-sm" onClick={() => setZoom(1)} disabled={zoom === 1}><RotateCcw size={15} aria-hidden /> {tt('Atur ulang')}</button>
          </>}>
          <div className="pa-zoom" tabIndex={0} role="group" aria-label={tt('Gambar yang bisa digeser saat diperbesar')}>
            <div style={{ width: `${zoom * 100}%` }}><PaImage path={path} alt={meta.alt || meta.caption} w={w} h={h} eager /></div>
          </div>
          <p className="pa-fig-cap mt-3"><Rich inlineOnly text={meta.caption} glos={glos} /></p>
          {meta.lihat && <p className="pa-fig-see mt-1"><b>{tt('Yang perlu kamu lihat:')}</b> <Rich inlineOnly text={meta.lihat} glos={glos} /></p>}
        </Modal>
      )}
    </figure>
  );
}

// ---- Tabel: bisa digeser di layar sempit; mode tebak menutup isi sel ----
export function DataTable({ t, glos }) {
  const [guess, setGuess] = useState(false);
  const [shown, setShown] = useState({});
  const head = t.kolom || [];
  return (
    <div className="pa-tbl">
      {t.judul && <p className="pa-tbl-title">{t.judul}</p>}
      <div className="pa-tbl-scroll" tabIndex={0} role="region" aria-label={`Tabel: ${t.judul || ''}. Geser ke samping bila terpotong.`}>
        <table>
          <thead><tr>{head.map((c, j) => <th key={j} scope="col"><Rich inlineOnly text={c} glos={glos} /></th>)}</tr></thead>
          <tbody>
            {t.baris.map((row, i) => (
              <tr key={i}>{row.map((cell, j) => {
                const covered = guess && j > 0 && cell && !shown[`${i}.${j}`];
                return (
                  <td key={j} className={clsx(covered && 'is-covered')}>
                    {covered
                      ? <button type="button" onClick={() => setShown((s) => ({ ...s, [`${i}.${j}`]: 1 }))} aria-label={tt('Buka jawaban sel ini')}>{tt('Ketuk untuk membuka')}</button>
                      : <Rich inlineOnly text={cell} glos={glos} />}
                  </td>
                );
              })}</tr>
            ))}
          </tbody>
        </table>
      </div>
      <div className="pa-tools">
        <button type="button" className="btn-secondary btn-sm" aria-pressed={guess} onClick={() => { setGuess((g) => !g); setShown({}); }}>
          {guess ? <><Eye size={15} aria-hidden /> {tt('Tampilkan semua')}</> : <><EyeOff size={15} aria-hidden /> {tt('Tutup isi lalu tebak')}</>}
        </button>
      </div>
    </div>
  );
}

// ---- Kotak: intuisi, mikroskop, klinis, ujian, cek ----
export function Kotak({ k, glos }) {
  if (k.jenis === 'cek') return null; // catatan "perlu dicek" tidak ditampilkan; isi bab sudah final
  const m = KOTAK[k.jenis] || { icon: '•', label: k.jenis, tone: 'info' };
  return (
    <aside className={clsx('pa-box', `pa-box-${m.tone}`)} aria-label={m.label}>
      <p className="pa-box-h"><span aria-hidden>{m.icon}</span> {m.label}</p>
      <Rich text={k.isi} glos={glos} />
    </aside>
  );
}

// ---- Rantai sebab-akibat: tebak dulu, lalu buka jawaban ----
export function Rantai({ steps, glos }) {
  const [n, setN] = useState(1);
  const total = steps.length;
  return (
    <section className="pa-chain" aria-label={tt('Rantai sebab-akibat')}>
      <p className="pa-chain-h">{tt('Rantai sebab-akibat')} <span>{tt('Pikirkan dulu, lalu buka')}</span></p>
      <ol>
        {steps.slice(0, n).map((s, i) => (
          <li key={i}>
            <span className="pa-chain-n" aria-hidden>{i + 1}</span>
            <div>
              <p><Rich inlineOnly text={s.langkah} glos={glos} /></p>
              {s.kenapa && <p className="pa-chain-why"><b>{tt('Kenapa:')}</b> <Rich inlineOnly text={s.kenapa} glos={glos} /></p>}
            </div>
          </li>
        ))}
        {n < total && (
          <li className="pa-chain-guess">
            <span className="pa-chain-n" aria-hidden>?</span>
            <div>
              <p><Rich inlineOnly text={steps[n].tanya || tt('Menurutmu, apa langkah berikutnya?')} glos={glos} /></p>
              <button type="button" className="btn-primary btn-sm" onClick={() => setN(n + 1)}>{tt('Tampilkan jawabannya')}</button>
            </div>
          </li>
        )}
      </ol>
      <div className="pa-tools">
        {n < total ? <button type="button" className="btn-ghost btn-sm" onClick={() => setN(total)}>{tt('Buka semua langkah')}</button>
          : total > 1 && <button type="button" className="btn-ghost btn-sm" onClick={() => setN(1)}><RotateCcw size={15} aria-hidden /> {tt('Ulangi dari awal')}</button>}
      </div>
    </section>
  );
}

// ---- Cek diri: jawaban tersembunyi ----
export function CekDiri({ items, glos }) {
  const [open, setOpen] = useState({});
  if (!items?.length) return null;
  return (
    <section className="pa-self" aria-label={tt('Cek diri')}>
      <h3 className="pa-sub">{tt('Cek diri')}</h3>
      <ol>
        {items.map((q, i) => (
          <li key={i}>
            <p className="pa-self-q"><Rich inlineOnly text={q.tanya} glos={glos} /></p>
            <button type="button" className="btn-secondary btn-sm" aria-expanded={!!open[i]} onClick={() => setOpen((o) => ({ ...o, [i]: !o[i] }))}>
              {open[i] ? tt('Sembunyikan jawaban') : tt('Lihat jawaban')}
            </button>
            {open[i] && <div className="pa-self-a"><Rich text={q.jawab} glos={glos} /></div>}
          </li>
        ))}
      </ol>
    </section>
  );
}

// ---- Flashcard bagian (memakai FlashcardDeck MEDCOEL) ----
export function PartCards({ bab, part }) {
  const [open, setOpen] = useState(false);
  const cards = (part.flashcard || []).map((c, i) => ({ id: `${bab}#${part.id}#${i}`, front: c.depan, back: c.belakang }));
  if (!cards.length) return null;
  return (
    <section className="pa-cards" aria-label={tt('Flashcard bagian ini')}>
      <button type="button" className="btn-secondary" aria-expanded={open} onClick={() => setOpen((o) => !o)}>
        {open ? tt('Tutup flashcard') : `${tt('Flashcard bagian ini')} (${cards.length})`}
      </button>
      {open && (
        <div className="mt-3">
          <FlashcardDeck cards={cards} chapterKey={`pa.${bab}.${part.id}`}
            finish={({ restart, total }) => (
              <div className="card-quiet p-4 text-center">
                <MascotTip mascot="kila" mood="cheer" size={64} layout="stack">Semua {total} kartu sudah hafal. Hebat!</MascotTip>
                <button type="button" className="btn-secondary btn-sm mt-3" onClick={restart}><RotateCcw size={15} aria-hidden /> {tt('Ulangi')}</button>
              </div>
            )} />
        </div>
      )}
    </section>
  );
}
