// Pencarian lintas bab, bagian, glosarium, dan lesi praktikum; bisa satu mata kuliah atau semua mata kuliah.
import { ArrowLeft, Search as SearchIcon } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { EmptyState, ErrorState, PageLoader } from '@/components/ui';
import { useApi } from '@/lib/useApi';
import { useContentLang, withLang } from './paLang';
import { search } from './paSearch';
import { SUBJECT_LIST } from './paBase';
import { useSubject } from './paApi';
import { tt } from './paText';
import { SHOW_PRAKTIKUM } from '@/lib/visibility';

// Tanpa halaman praktikum, hasil lesi tidak punya tujuan: jangan ikut dicari.
const find = (index, q, opt) => search(SHOW_PRAKTIKUM || !index ? index : { ...index, lesi: [] }, q, opt);

const sections = () => [
  ['bab', tt('Bab')],
  ['bagian', tt('Bagian bab')],
  ['glosarium', tt('Istilah (glosarium)')],
  ['lesi', tt('Lesi praktikum')],
];

export default function Cari() {
  const S = useSubject();
  const [sp, setSp] = useSearchParams();
  const urlQ = sp.get('q') || '';
  const semua = sp.get('lingkup') === 'semua';
  const [q, setQ] = useState(urlQ);
  // satu pemanggilan per mata kuliah (jumlah tetap); yang tidak diperlukan diberi path null supaya tidak diambil
  const [lang] = useContentLang();
  const want = (mk) => (semua || S.mk === mk ? withLang(`catatan/${mk}/cari-indeks`, lang) : null);
  const idx = { pa: useApi(want('pa')), pk: useApi(want('pk')), fk: useApi(want('fk')) };
  const active = SUBJECT_LIST.filter((x) => semua || x.mk === S.mk);
  const loading = active.some((x) => idx[x.mk].loading);
  const error = active.map((x) => idx[x.mk].error).find(Boolean) || null;
  const reload = () => active.forEach((x) => idx[x.mk].reload());
  const setParams = (next) => setSp(next, { replace: true });
  const params = (extra = {}) => ({ ...(q ? { q } : {}), ...(semua ? { lingkup: 'semua' } : {}), ...extra });
  useEffect(() => { setQ(urlQ); }, [urlQ]);
  useEffect(() => {
    const t = setTimeout(() => { if (q !== urlQ) setSp({ ...(q ? { q } : {}), ...(semua ? { lingkup: 'semua' } : {}) }, { replace: true }); }, 250);
    return () => clearTimeout(t);
  }, [q, urlQ, semua, setSp]);
  const res = useMemo(() => {
    const own = find(idx[S.mk].data, q, { limit: 8, base: S.base });
    if (!semua) return own;
    const out = { total: 0 };
    sections().forEach(([k]) => {
      out[k] = SUBJECT_LIST.flatMap((x) => (x.mk === S.mk ? own : find(idx[x.mk].data, q, { limit: 8, base: x.base }))[k].map((r) => ({ ...r, mk: x })))
        .sort((p, r) => r.score - p.score).slice(0, 12);
      out.total += out[k].length;
    });
    return out;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [idx.pa.data, idx.pk.data, idx.fk.data, q, semua, S]);
  const searching = q.trim().length > 0;
  return (
    <div className="pa-cari">
      <header className="page-head">
        <Link to={S.base} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt(S.nama)}</Link>
        <h1 className="page-title mt-2">{tt('Cari')}</h1>
        <p className="page-lead mt-2">Cari bab, bagian, istilah{SHOW_PRAKTIKUM && (S.praktikum || semua) ? ', atau lesi praktikum' : ''}.</p>
      </header>
      <div className="pa-scope" role="group" aria-label={tt('Lingkup pencarian')}>
        <button type="button" className={`pa-tab ${!semua ? 'is-on' : ''}`} aria-pressed={!semua} onClick={() => setParams(params({ lingkup: undefined }))}>{tt(S.nama)}</button>
        <button type="button" className={`pa-tab ${semua ? 'is-on' : ''}`} aria-pressed={semua} onClick={() => setParams(params({ lingkup: 'semua' }))}>{tt('Semua mata kuliah')}</button>
      </div>
      <form role="search" className="pa-searchbox" onSubmit={(e) => { e.preventDefault(); setParams(params()); }}>
        <label htmlFor="pa-q" className="sr-only">{tt('Kata kunci')}</label>
        <SearchIcon size={18} aria-hidden className="pa-searchbox-ic" />
        <input id="pa-q" type="search" className="input" placeholder={S.mk === 'pk' ? 'mis. anemia, koagulasi, urinalisis' : 'mis. nekrosis, granuloma, hepar'} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search" />
      </form>
      {loading && <PageLoader />}
      {error && <ErrorState onRetry={reload}>{error.message}</ErrorState>}
      {!loading && !error && searching && res.total === 0 && (
        <EmptyState title={tt('Tidak ada hasil')}>{tt('Coba kata lain atau ejaan yang lebih pendek, mis. “radang” bukan “peradangan”.')}</EmptyState>
      )}
      {!loading && !error && res.total > 0 && (
        <div className="pa-results" aria-live="polite">
          <p className="meta">{res.total} hasil untuk “{q.trim()}”</p>
          {sections().filter(([k]) => res[k].length).map(([k, label]) => (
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
