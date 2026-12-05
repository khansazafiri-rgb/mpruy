// Halaman satu bab: bagian berurutan, daftar isi lengket, tiga kedalaman baca, chip penekanan, "sudah paham".
import clsx from 'clsx';
import { ArrowLeft, ArrowRight, Check, ListTree } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useLocation, useParams } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';
import { ErrorState, Modal, PageLoader, ProgressBar, Segmented } from '@/components/ui';
import { CekDiri, DataTable, Figure, Kotak, PartCards, Rantai, Rich } from './Blocks';
import { useProgress, usePaChapter, usePaIndex, useSubject } from './paApi';
import { EMPHASIS, emphasisOf, markGlossary, ringkasIntro, sectionFlow } from './paMarkup';
import Visual from './Visuals';
import { tt } from './paText';

const refToIn = (base) => (ref) => { const [b, p] = String(ref).split('#'); return `${base}/bab/${b}${p ? `#${p}` : ''}`; };

const depths = () => [
  { value: 'dari-nol', label: tt('Dari nol') },
  { value: 'standar', label: tt('Standar') },
  { value: 'ringkas', label: tt('Ringkas') },
];

// Bagian -> daftar potongan siap tampil, dengan istilah glosarium pertama sudah ditandai.
function useFlow(part, depth, glosList, visual, peta) {
  return useMemo(() => {
    const flow = sectionFlow(part, depth);
    // visual yang tidak dipanggil token, menurut peta bab, ditampilkan di akhir bagian (selain Ringkas)
    if (depth !== 'ringkas') {
      const called = new Set(flow.filter((x) => x.kind === 'viz').map((x) => x.arg));
      (peta?.[part.id] || []).forEach((v) => { if (!called.has(v) && visual[v]) flow.push({ kind: 'viz', arg: v }); });
    }
    const entries = (part.istilah || []).map((k) => glosList.find((g) => g.k === k)).filter(Boolean);
    const idx = flow.map((x, i) => (x.kind === 'md' || x.kind === 'li' ? i : -1)).filter((i) => i >= 0);
    const marked = markGlossary(idx.map((i) => flow[i].text), entries);
    idx.forEach((i, n) => { flow[i] = { ...flow[i], text: marked[n] }; });
    return flow;
  }, [part, depth, glosList, visual, peta]);
}

function PartBody({ bab, part, depth, data, glos, glosList }) {
  const flow = useFlow(part, depth, glosList, data.visual, data.petaVisual);
  const lis = flow.filter((x) => x.kind === 'li');
  // Mode Ringkas tetap memberi pegangan belajar: penjelasan pembuka, tabel analisis, kotak poin ujian/klinis, dan istilah kunci.
  const intro = depth === 'ringkas' ? ringkasIntro(part.standar) : '';
  const terms = depth === 'ringkas' ? (part.istilah || []).map((k) => glosList.find((g) => g.k === k)).filter((g) => g && g.a) : [];
  return (
    <div className="pa-part-body">
      {depth === 'ringkas' && (
        <>
          <ul className="pa-sum">{lis.map((x, i) => <li key={i}><Rich inlineOnly text={x.text} glos={glos} /></li>)}</ul>
          {intro && <div className="pa-intro"><p className="pa-intro-h">{tt('Penjelasan singkat')}</p><Rich text={intro} glos={glos} /></div>}
          {(part.tabel || []).map((t, i) => (
            <details key={`rt${i}`} className="pa-ring-tabel" open={(t.baris || []).length <= 5}>
              <summary><span className="pa-ring-tabel-t">Tabel: {t.judul || `analisis ${i + 1}`}</span><span className="meta">{(t.baris || []).length} baris</span></summary>
              <DataTable t={t} glos={glos} />
            </details>
          ))}
          {(part.kotak || []).filter((k) => ['ujian', 'klinis', 'cek'].includes(k.jenis)).map((k, i) => <Kotak key={`rk${i}`} k={k} glos={glos} />)}
          {terms.length > 0 && (
            <div className="pa-terms">
              <p className="pa-intro-h">{tt('Istilah kunci')}</p>
              <dl>{terms.map((g) => <div key={g.k}><dt>{g.t}</dt><dd><Rich inlineOnly text={g.a} /></dd></div>)}</dl>
            </div>
          )}
        </>
      )}
      {depth !== 'ringkas' && flow.map((x, i) => {
        if (x.kind === 'md') return <Rich key={i} text={x.text} glos={glos} className={x.dasar ? 'pa-basic' : ''} />;
        if (x.kind === 'img') return <Figure key={i} bab={bab} id={x.arg} meta={data.gambar[x.arg]} size={data.ukuran[x.arg]} glos={glos} />;
        if (x.kind === 'tabel') return part.tabel?.[+x.arg] ? <DataTable key={i} t={part.tabel[+x.arg]} glos={glos} /> : null;
        if (x.kind === 'kotak') return part.kotak?.[+x.arg] ? <Kotak key={i} k={part.kotak[+x.arg]} glos={glos} /> : null;
        if (x.kind === 'rantai') return part.rantai?.length ? <Rantai key={i} steps={part.rantai} glos={glos} /> : null;
        if (x.kind === 'viz') return data.visual[x.arg] ? <Visual key={i} spec={data.visual[x.arg]} glos={glos} /> : null;
        return null;
      })}
      {(part.perluDicek || []).map((t, i) => <Kotak key={`c${i}`} k={{ jenis: 'cek', isi: typeof t === 'string' ? t : JSON.stringify(t) }} glos={glos} />)}
      <CekDiri items={part.cekDiri} glos={glos} />
      <PartCards bab={bab} part={part} />
    </div>
  );
}

function Toc({ parts, active, onPick, prog, bab }) {
  return (
    <ol className="pa-toc-list">
      {parts.map((p, i) => (
        <li key={p.id}>
          <a href={`#${p.id}`} className={clsx(active === p.id && 'is-on')} aria-current={active === p.id ? 'location' : undefined} onClick={() => onPick?.(p.id)}>
            <span className="pa-toc-n">{prog.isPaham(bab, p.id) ? <Check size={14} aria-label={tt('sudah paham')} /> : i + 1}</span>
            <span>{p.judul}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

export default function ChapterPage() {
  const S = useSubject();
  const base = S.base;
  const refTo = refToIn(base);
  const { id } = useParams();
  const { hash, state } = useLocation();
  const back = state && typeof state.kembali === 'string' && state.kembali.startsWith('/catatan-pa/') ? state : null;
  const { data, error, loading, reload } = usePaChapter(id);
  const idx = usePaIndex().data;
  const prog = useProgress();
  const [active, setActive] = useState('');
  const [tocOpen, setTocOpen] = useState(false);
  const depth = prog.data.kedalaman;
  const glosList = data?.glosarium;
  const glos = useMemo(() => Object.fromEntries((glosList || []).map((g) => [g.k, g])), [glosList]);
  const parts = data?.bagian;

  useEffect(() => {
    if (!parts) return undefined;
    if (hash) requestAnimationFrame(() => document.getElementById(hash.slice(1))?.scrollIntoView({ block: 'start' }));
    if (!('IntersectionObserver' in window)) return undefined;
    const io = new IntersectionObserver((es) => {
      const vis = es.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top)[0];
      if (vis) setActive(vis.target.id);
    }, { rootMargin: '-96px 0px -65% 0px' });
    parts.forEach((p) => { const el = document.getElementById(p.id); if (el) io.observe(el); });
    return () => io.disconnect();
  }, [parts, hash]);

  if (loading) return <PageLoader />;
  if (error || !data) return <ErrorState onRetry={reload}>{error?.message || tt('Bab belum bisa dimuat.')}</ErrorState>;

  const bab = data.bab;
  const babs = idx?.bab || [];
  const at = babs.findIndex((b) => b.id === bab.id);
  const prev = babs[at - 1];
  const next = babs[at + 1];
  const done = prog.countPaham(bab.id);
  const stats = Object.fromEntries((babs[at]?.bagian || []).map((b) => [b.id, b]));
  const titleOf = (ref) => { const [b] = String(ref).split('#'); return babs.find((x) => x.id === b)?.judul || b; };

  return (
    <article className="pa-chapter">
      {back && <div className="pa-return"><Link to={back.kembali} className="btn-primary"><ArrowLeft size={18} aria-hidden /> {back.label || tt('Kembali ke soal')}</Link></div>}
      <header className="pa-chap-head">
        <Link to={base} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt('Semua bab')}</Link>
        <p className="eyebrow mt-3">Bab {bab.no}</p>
        <h1 className="page-title">{bab.judul}</h1>
        {bab.judulId && <p className="page-lead mt-2">{bab.judulId}</p>}
        <div className="pa-chap-meta">
          <ProgressBar value={done} max={parts.length} label={`${done} dari ${parts.length} bagian sudah dipahami`} className="flex-1" />
          <span className="meta">{done} dari {parts.length} bagian paham</span>
        </div>
        <div className="pa-depth">
          <p className="meta" id="pa-depth-l">{tt('Kedalaman baca')}</p>
          <Segmented items={depths()} value={depth} onChange={prog.setDepth} label={tt('Kedalaman baca')} />
        </div>
        {bab.pembuka?.pertanyaan && (
          <aside className="card-callout pa-open">
            <p className="font-semibold">{tt('Pertanyaan pembuka')}</p>
            <p>{bab.pembuka.pertanyaan}</p>
            {bab.pembuka.jawabanDiBagian && <a href={`#${bab.pembuka.jawabanDiBagian}`} className="pa-link">{tt('Jawabannya ada di bagian ini')} <ArrowRight size={14} aria-hidden /></a>}
          </aside>
        )}
      </header>

      <div className="pa-mtoc">
        <button type="button" className="btn-secondary btn-sm" onClick={() => setTocOpen(true)}><ListTree size={16} aria-hidden /> {tt('Daftar isi')}</button>
        <span className="meta pa-mtoc-now">{parts.find((p) => p.id === active)?.judul || parts[0].judul}</span>
      </div>
      {tocOpen && <Modal open size="md" title={tt('Daftar isi')} onClose={() => setTocOpen(false)}><Toc parts={parts} active={active} onPick={() => setTocOpen(false)} prog={prog} bab={bab.id} /></Modal>}

      <div className="pa-layout">
        <nav className="pa-toc" aria-label={tt('Daftar isi bab')}>
          <p className="pa-toc-h">{tt('Daftar isi')}</p>
          <Toc parts={parts} active={active} prog={prog} bab={bab.id} />
        </nav>
        <div className="pa-parts">
          {parts.map((p, i) => {
            const n = stats[p.id]?.soal ?? (p.soal || []).length;
            const em = EMPHASIS[stats[p.id]?.penekanan || emphasisOf(n, Array.isArray(S.emphasis) ? S.emphasis : undefined)];
            const paham = prog.isPaham(bab.id, p.id);
            return (
              <section key={p.id} id={p.id} className="pa-part" aria-labelledby={`h-${p.id}`}>
                <header className="pa-part-head">
                  <div className="pa-part-title">
                    <span className="pa-part-n" aria-hidden>{i + 1}</span>
                    <h2 id={`h-${p.id}`} className="section-title">{p.judul}</h2>
                  </div>
                  <div className="pa-part-chips">
                    <span className={clsx('chip', em.chip)} title={tt('{0} soal latihan di bagian ini', n)}><span aria-hidden>{em.emoji}</span> {tt(em.label)}</span>
                    {n > 0 ? <Link to={`${base}/soal?mulai=1&bab=${bab.id}&bagian=${p.id}`} className="pa-link pa-practice">{tt('Latihan {0} soal', n)} <ArrowRight size={14} aria-hidden /></Link> : <span className="meta">{tt('0 soal')}</span>}
                  </div>
                </header>
                {p.pemicu && depth !== 'ringkas' && <p className="pa-pemicu">{p.pemicu}</p>}
                <PartBody bab={bab.id} part={p} depth={depth} data={data} glos={glos} glosList={glosList} />
                {(p.tautan || []).length > 0 && (
                  <p className="pa-see">Lihat juga: {p.tautan.map((t, k) => <span key={t}>{k > 0 && ', '}<Link to={refTo(t)} className="pa-link">{titleOf(t)}</Link></span>)}</p>
                )}
                <footer className="pa-part-foot">
                  <button type="button" className={clsx('btn-sm', paham ? 'btn-primary' : 'btn-secondary')} aria-pressed={paham} onClick={() => prog.togglePaham(bab.id, p.id)}>
                    <Check size={16} aria-hidden /> {paham ? tt('Sudah paham') : tt('Tandai sudah paham')}
                  </button>
                </footer>
              </section>
            );
          })}
          <section className="pa-end" aria-label={tt('Langkah berikutnya')}>
            {done === parts.length
              ? <MascotTip mascot="nilo" mood="cheer" size={72}>{tt('Semua bagian bab ini sudah kamu pahami. Mantap! Kunci ingatanmu dengan latihan soal dan flashcard.')}</MascotTip>
              : <MascotTip mascot="kila" mood="happy" size={72}>{tt('Sudah selesai membaca? Uji pemahamanmu dengan latihan soal bab ini, pembahasannya muncul per soal.')}</MascotTip>}
            <div className="pa-soal-actions">
              <Link to={`${base}/soal?mulai=1&bab=${bab.id}`} className="btn-primary">{tt('Latihan soal bab ini')}</Link>
              {parts.some((p) => (p.flashcard || []).length) && <Link to={`${base}/flashcard/${bab.id}`} className="btn-secondary">{tt('Flashcard bab ini')}</Link>}
            </div>
          </section>
          <nav className="pa-pager" aria-label={tt('Bab lain')}>
            {prev ? <Link to={`${base}/bab/${prev.id}`} className="card-link"><span className="meta">{tt('Sebelumnya')}</span><b>{prev.judul}</b></Link> : <span />}
            {next ? <Link to={`${base}/bab/${next.id}`} className="card-link is-next"><span className="meta">{tt('Berikutnya')}</span><b>{next.judul}</b></Link> : <span />}
          </nav>
        </div>
      </div>
    </article>
  );
}
