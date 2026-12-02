// Pencarian lintas bab, bagian, glosarium, dan lesi praktikum.
import { ArrowLeft, Search as SearchIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState, ErrorState, PageLoader } from '@/components/ui';
import { useApi } from '@/lib/useApi';
import { search } from './paSearch';
import { PA_BASE } from './paBase';

const SECTIONS = [
  ['bab', 'Bab'],
  ['bagian', 'Bagian bab'],
  ['glosarium', 'Istilah (glosarium)'],
  ['lesi', 'Lesi praktikum'],
];

export default function Cari() {
  const [sp, setSp] = useSearchParams();
  const urlQ = sp.get('q') || '';
  const [q, setQ] = useState(urlQ);
  const { data, error, loading, reload } = useApi('catatan-pa/cari-indeks');
  useEffect(() => { setQ(urlQ); }, [urlQ]);
  useEffect(() => {
    const t = setTimeout(() => { if (q !== urlQ) setSp(q ? { q } : {}, { replace: true }); }, 250);
    return () => clearTimeout(t);
  }, [q, urlQ, setSp]);
  const res = useMemo(() => search(data, q, { limit: 8 }), [data, q]);
  const searching = q.trim().length > 0;
  return (
    <div className="pa-cari">
      <header className="page-head">
        <Link to={PA_BASE} className="pa-back"><ArrowLeft size={16} aria-hidden /> Patologi Anatomi</Link>
        <h1 className="page-title mt-2">Cari</h1>
        <p className="page-lead mt-2">Cari bab, bagian, istilah, atau lesi praktikum.</p>
      </header>
      <form role="search" className="pa-searchbox" onSubmit={(e) => { e.preventDefault(); setSp(q ? { q } : {}, { replace: true }); }}>
        <label htmlFor="pa-q" className="sr-only">Kata kunci</label>
        <SearchIcon size={18} aria-hidden className="pa-searchbox-ic" />
        <input id="pa-q" type="search" className="input" placeholder="mis. nekrosis, granuloma, hepar" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search" />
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
                      <b className="card-title block">{r.no ? `${r.no}. ` : ''}{r.title}{r.modul ? <span className="chip ml-2">{r.modul}</span> : null}</b>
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
