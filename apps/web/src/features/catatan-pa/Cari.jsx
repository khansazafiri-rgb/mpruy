// Pencarian lintas bab, bagian, glosarium, dan lesi praktikum; bisa satu mata kuliah atau semua mata kuliah.
import { ArrowLeft, Search as SearchIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState, ErrorState, PageLoader } from '@/components/ui';
import { useApi } from '@/lib/useApi';
import { search } from './paSearch';
import { SUBJECT_LIST } from './paBase';
import { useSubject } from './paApi';

const SECTIONS = [
  ['bab', 'Bab'],
  ['bagian', 'Bagian bab'],
  ['glosarium', 'Istilah (glosarium)'],
  ['lesi', 'Lesi praktikum'],
];

export default function Cari() {
  const S = useSubject();
  const other = SUBJECT_LIST.find((x) => x.mk !== S.mk);
  const [sp, setSp] = useSearchParams();
  const urlQ = sp.get('q') || '';
  const semua = sp.get('lingkup') === 'semua';
  const [q, setQ] = useState(urlQ);
  const mine = useApi(`catatan/${S.mk}/cari-indeks`);
  const theirs = useApi(semua ? `catatan/${other.mk}/cari-indeks` : null);
  const loading = mine.loading || (semua && theirs.loading);
  const error = mine.error || (semua ? theirs.error : null);
  const reload = () => { mine.reload(); if (semua) theirs.reload(); };
  const setParams = (next) => setSp(next, { replace: true });
  const params = (extra = {}) => ({ ...(q ? { q } : {}), ...(semua ? { lingkup: 'semua' } : {}), ...extra });
  useEffect(() => { setQ(urlQ); }, [urlQ]);
  useEffect(() => {
    const t = setTimeout(() => { if (q !== urlQ) setSp({ ...(q ? { q } : {}), ...(semua ? { lingkup: 'semua' } : {}) }, { replace: true }); }, 250);
    return () => clearTimeout(t);
  }, [q, urlQ, semua, setSp]);
  const res = useMemo(() => {
    const own = search(mine.data, q, { limit: 8, base: S.base });
    if (!semua) return own;
    const oth = search(theirs.data, q, { limit: 8, base: other.base });
    const out = { total: 0 };
    SECTIONS.forEach(([k]) => {
      out[k] = [...own[k].map((r) => ({ ...r, mk: S })), ...oth[k].map((r) => ({ ...r, mk: other }))].sort((x, y) => y.score - x.score).slice(0, 12);
      out.total += out[k].length;
    });
    return out;
  }, [mine.data, theirs.data, q, semua, S, other]);
  const searching = q.trim().length > 0;
  return (
    <div className="pa-cari">
      <header className="page-head">
        <Link to={S.base} className="pa-back"><ArrowLeft size={16} aria-hidden /> {S.nama}</Link>
        <h1 className="page-title mt-2">Cari</h1>
        <p className="page-lead mt-2">Cari bab, bagian, istilah{S.praktikum || semua ? ', atau lesi praktikum' : ''}.</p>
      </header>
      <div className="pa-scope" role="group" aria-label="Lingkup pencarian">
        <button type="button" className={`pa-tab ${!semua ? 'is-on' : ''}`} aria-pressed={!semua} onClick={() => setParams(params({ lingkup: undefined }))}>{S.nama}</button>
        <button type="button" className={`pa-tab ${semua ? 'is-on' : ''}`} aria-pressed={semua} onClick={() => setParams(params({ lingkup: 'semua' }))}>Semua mata kuliah</button>
      </div>
      <form role="search" className="pa-searchbox" onSubmit={(e) => { e.preventDefault(); setParams(params()); }}>
        <label htmlFor="pa-q" className="sr-only">Kata kunci</label>
        <SearchIcon size={18} aria-hidden className="pa-searchbox-ic" />
        <input id="pa-q" type="search" className="input" placeholder={S.mk === 'pk' ? 'mis. anemia, koagulasi, urinalisis' : 'mis. nekrosis, granuloma, hepar'} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search" />
      </form>
      {loading && <PageLoader />}
      {error && <ErrorState onRetry={reload}>{error.message}</ErrorState>}
      {!loading && !error && searching && res.total === 0 && (
        <EmptyState title="Tidak ada hasil">Coba kata lain atau ejaan yang lebih pendek, mis. “radang” bukan “peradangan”.</EmptyState>
      )}
      {!loading && !error && res.total > 0 && (
        <div className="pa-results" aria-live="polite">
          <p className="meta">{res.total} hasil untuk “{q.trim()}”</p>
          {SECTIONS.filter(([k]) => res[k].length).map(([k, label]) => (
            <section key={k} aria-labelledby={`r-${k}`}>
              <h2 id={`r-${k}`} className="section-title">{label} <span className="meta">({res[k].length})</span></h2>
              <ul className="pa-result-list">
                {res[k].map((r, i) => (
                  <li key={`${r.to}-${i}`}>
                    <Link to={r.to} className="card-link pa-result">
                      <b className="card-title block">{r.no ? `${r.no}. ` : ''}{r.title}{r.modul ? <span className="chip ml-2">{r.modul}</span> : null}{semua && r.mk ? <span className="chip chip-brand ml-2">{r.mk.nama}</span> : null}</b>
                      {r.sub && <span className="pa-result-sub">{r.sub}</span>}
                      {r.bab && <span className="meta block">Dijelaskan di bab {r.bab}</span>}
                    </Link>
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </div>
  );
}
