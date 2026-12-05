// Praktikum P2-P6: kartu lesi (5 tab, foto + zoom, slider normal vs patologis) dan Spot Test (foto tanpa nama + 3 petunjuk bertahap).
import clsx from 'clsx';
import { ArrowLeft, ArrowRight, CheckCircle2, Eye, FileText, Lightbulb, Microscope, MousePointerClick, NotebookPen, RotateCcw, Scale, Stethoscope, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useParams, useSearchParams } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';
import { OptionList } from '@/components/QuestionView';
import { EmptyState, ErrorState, PageLoader, Segmented } from '@/components/ui';
import { useApi } from '@/lib/useApi';
import { useContentLang, withLang } from './paLang';
import { DataTable, Figure, Kotak, Rich } from './Blocks';
import { PaImage, usePaIndex } from './paApi';
import { PA_BASE } from './paBase';
import { tt } from './paText';

const rel = (f) => String(f).replace(/^assets\//, '');
const tabs = () => [
  { value: 'deskripsi', label: tt('Deskripsi'), icon: FileText },
  { value: 'klinis', label: 'Klinis', icon: Stethoscope },
  { value: 'makro', label: tt('Makroskopis'), icon: Eye },
  { value: 'mikro', label: tt('Mikroskopis'), icon: Microscope },
  { value: 'normal', label: tt('Bentukan normal'), icon: Scale },
];
const PHOTO_TAB = { makro: 'makro', mikro: 'mikro', normal: 'normal' }; // tab -> jenis foto
const shuffled = (arr) => { const a = arr.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };

// ---- Daftar modul ----
export function PraktikumList() {
  const { data, error, loading, reload } = usePaIndex();
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  return (
    <div className="pa-home">
      <header className="page-head">
        <Link to={PA_BASE} className="pa-back"><ArrowLeft size={16} aria-hidden /> Patologi Anatomi</Link>
        <h1 className="page-title mt-2">Praktikum</h1>
        
      </header>
      <MascotTip mascot="nilo" mood="think" size={72}>{tt('Pilih satu praktikum.')}</MascotTip>
      <ol className="pa-chap-grid">
        {data.praktikum.map((m) => (
          <li key={m.id}>
            <Link to={`${PA_BASE}/praktikum/${m.id}`} className="card-link pa-chap-card">
              <span className="pa-chap-no" aria-hidden>{m.id.toUpperCase()}</span>
              <span className="min-w-0 flex-1"><b className="card-title block">{m.judul}</b><span className="pa-chap-stats meta">{m.jumlahLesi} lesi · Spot Test</span></span>
            </Link>
          </li>
        ))}
      </ol>
    </div>
  );
}

// ---- Slider normal vs patologis ----
function Pembanding({ p }) {
  const [v, setV] = useState(50);
  return (
    <div className="pa-compare">
      <p className="pa-sub">{tt('Geser: normal vs patologis')}</p>
      <div className="pa-compare-stage">
        <PaImage path={rel(p.patologis)} alt={tt('Foto patologis: {0}', p.catPato || '')} />
        <div className="pa-compare-top" style={{ clipPath: `inset(0 ${100 - v}% 0 0)` }}><PaImage path={rel(p.normal)} alt={`Foto normal: ${p.catNormal || ''}`} /></div>
        <span className="pa-compare-line" style={{ left: `${v}%` }} aria-hidden />
        <span className="pa-compare-tag is-left">{p.catNormal || 'Normal'}</span>
        <span className="pa-compare-tag is-right">{p.catPato || tt('Patologis')}</span>
      </div>
      <input type="range" min={0} max={100} value={v} onChange={(e) => setV(+e.target.value)} aria-label={tt('Geser untuk membandingkan foto normal (kiri) dan patologis (kanan)')} aria-valuetext={`${v}% foto normal terlihat`} />
    </div>
  );
}

// ---- Satu lesi: langsung terbuka (tanpa dropdown); tab berupa tombol yang jelas bisa diketuk ----
// Penjelasan dan foto dari laporan praktikum mahasiswa (tambahan di bawah materi paket), ditandai jelas supaya tidak tertukar.
const LAP_TAB = { klinis: 'klinis', makro: 'makro', mikro: 'mikro' };
function LaporanBlok({ lap, tab }) {
  const text = lap[LAP_TAB[tab]];
  const fotos = (lap.gambar || []).filter((g) => g.jenis === PHOTO_TAB[tab]);
  if (!text && !fotos.length) return null;
  return (
    <section className="pa-lap" aria-label={tt('Dari laporan praktikum')}>
      <p className="pa-lap-h"><span className="chip chip-brand"><NotebookPen size={13} aria-hidden /> {tt('Dari laporan praktikum')}</span></p>
      {text && <Rich text={text} />}
      {fotos.map((g) => <Figure key={g.file} src={rel(g.file)} size={{ w: g.w, h: g.h }} meta={{ alt: g.caption, caption: g.caption, lihat: g.lihat }} />)}
    </section>
  );
}

function Lesi({ lesi }) {
  const [tab, setTab] = useState('deskripsi');
  const jenis = PHOTO_TAB[tab];
  const lap = lesi.laporan || null;
  const fotos = (lesi.gambar || []).filter((g) => g.jenis === jenis);
  const lapFotos = lap ? (lap.gambar || []).filter((g) => g.jenis === jenis) : [];
  const count = (k) => (lesi.gambar || []).filter((g) => g.jenis === PHOTO_TAB[k]).length + (lap ? (lap.gambar || []).filter((g) => g.jenis === PHOTO_TAB[k]).length : 0) + (k === 'normal' && lesi.pembanding ? 1 : 0);
  const onKey = (e) => {
    const i = tabs().findIndex((t) => t.value === tab);
    const n = e.key === 'ArrowRight' ? i + 1 : e.key === 'ArrowLeft' ? i - 1 : null;
    if (n === null) return;
    e.preventDefault();
    const t = tabs()[(n + tabs().length) % tabs().length];
    setTab(t.value);
    document.getElementById(`lesi-tab-${lesi.id}-${t.value}`)?.focus();
  };
  return (
    <article id={`lesi-${lesi.id}`} className="card pa-lesi">
      <header className="pa-lesi-head">
        <b className="card-title block">{lesi.nama}</b>
        <span className="meta block">{lesi.organ}</span>
        <span className="chip mt-2">{lesi.kelompok}</span>
      </header>
      <div className="pa-lesi-body">
        {lesi.ciriKunci && <p className="pa-ciri"><b>{tt('Ciri kunci:')}</b> <Rich inlineOnly text={lesi.ciriKunci} /></p>}
        {lap?.kunci?.length > 0 && (
          <div className="pa-kunci"><b><NotebookPen size={14} aria-hidden /> {tt('Kata kunci dari laporan')}</b><ul>{lap.kunci.map((k) => <li key={k}>{k}</li>)}</ul></div>
        )}
        <div>
          <p className="pa-tabs-hint"><MousePointerClick size={14} aria-hidden /> {tt('Ketuk tab untuk melihat foto dan penjelasannya')}</p>
          <div role="tablist" aria-label={`Bagian catatan ${lesi.nama}`} className="pa-tabs" onKeyDown={onKey}>
            {tabs().map((t) => {
              const Icon = t.icon; const n = count(t.value); const on = tab === t.value;
              return (
                <button key={t.value} id={`lesi-tab-${lesi.id}-${t.value}`} type="button" role="tab" aria-selected={on} aria-controls={`lesi-panel-${lesi.id}`} tabIndex={on ? 0 : -1} className={clsx('pa-tab', on && 'is-on')} onClick={() => setTab(t.value)}>
                  <Icon size={16} aria-hidden /><span>{t.label}</span>{n > 0 && <span className="pa-tab-n" aria-label={`${n} foto`}>{n}</span>}
                </button>
              );
            })}
          </div>
        </div>
        <div id={`lesi-panel-${lesi.id}`} className="pa-lesi-tab" role="tabpanel" aria-labelledby={`lesi-tab-${lesi.id}-${tab}`}>
          <Rich text={lesi.tab?.[tab] || ''} />
          {fotos.map((g, i) => <Figure key={`${g.file}-${i}`} src={rel(g.file)} meta={{ alt: g.caption, caption: g.caption, lihat: g.lihat }} />)}
          {tab === 'normal' && lesi.pembanding && <Pembanding p={lesi.pembanding} />}
          {tab !== 'deskripsi' && tab !== 'klinis' && !fotos.length && !lapFotos.length && !(tab === 'normal' && lesi.pembanding) && <p className="meta">{tt('Belum ada foto untuk tab ini.')}</p>}
          {lap && LAP_TAB[tab] && <LaporanBlok lap={lap} tab={tab} />}
        </div>
        {lesi.pembeda && <aside className="pa-box pa-box-progress" aria-label={tt('Pembeda')}><p className="pa-box-h"><span aria-hidden>↔️</span> {tt('Pembeda')}</p><Rich text={lesi.pembeda} /></aside>}
        {(lesi.perluDicek || []).map((t, i) => <Kotak key={i} k={{ jenis: 'cek', isi: t }} />)}
        {(lap?.perluDicek || []).map((t, i) => <Kotak key={`lap-${i}`} k={{ jenis: 'cek', isi: t }} />)}
      </div>
    </article>
  );
}

// ---- Spot Test ----
const hintList = () => [['hintKlinis', tt('Petunjuk klinis')], ['hintMakro', tt('Petunjuk makroskopis')], ['hintMikro', tt('Petunjuk mikroskopis')]];

function SpotTest({ modul, onOpenLesi }) {
  const items = useMemo(() => modul.lesi.filter((l) => l.spot && l.spot.gambar), [modul]);
  const [run, setRun] = useState(0);
  const order = useMemo(() => shuffled(items.map((l) => l.id)), [items, run]); // eslint-disable-line react-hooks/exhaustive-deps
  const [i, setI] = useState(0);
  const [hints, setHints] = useState(0);
  const [pick, setPick] = useState('');
  const [checked, setChecked] = useState(false);
  const [results, setResults] = useState([]); // {id, ok, hints}
  const lesi = items.find((l) => l.id === order[i]);
  const options = useMemo(() => modul.lesi.map((l) => l.nama).sort((a, b) => a.localeCompare(b, 'id')), [modul]);
  const q = useMemo(() => (lesi ? { id: lesi.id, qtype: 'A', options: options.map((nama, k) => ({ label: String.fromCharCode(65 + k), text: nama })), answer: String.fromCharCode(65 + options.indexOf(lesi.nama)) } : null), [lesi, options]);
  const done = i >= order.length;
  const restart = () => { setRun((r) => r + 1); setI(0); setHints(0); setPick(''); setChecked(false); setResults([]); };
  if (!items.length) return <EmptyState title={tt('Belum ada Spot Test')}>{tt('Modul ini belum punya foto untuk Spot Test.')}</EmptyState>;
  if (done) {
    const ok = results.filter((r) => r.ok).length;
    const missed = results.filter((r) => !r.ok).map((r) => modul.lesi.find((l) => l.id === r.id)).filter(Boolean);
    return (
      <section className="card pa-spot" aria-live="polite">
        <h2 className="section-title">{tt('Hasil Spot Test')}</h2>
        <p className="pa-spot-score"><b>{ok}</b> dari {results.length} benar</p>
        <MascotTip mascot={ok * 2 >= results.length ? 'kila' : 'nilo'} mood={ok * 2 >= results.length ? 'cheer' : 'think'} size={64}>
          {ok === results.length ? tt('Sempurna! Matamu sudah terlatih mengenali lesi.') : ok * 2 >= results.length ? tt('Bagus! Ulangi lesi yang masih salah supaya makin mantap.') : tt('Tidak apa-apa, ini latihan. Pelajari lesi yang salah lalu coba Spot Test lagi.')}
        </MascotTip>
        {missed.length > 0 ? (
          <><p className="mt-2">{tt('Lesi yang perlu kamu ulang:')}</p><ul className="pa-spot-missed">{missed.map((l) => <li key={l.id}><button type="button" className="pa-link" onClick={() => onOpenLesi(l.id)}>{l.nama}</button></li>)}</ul></>
        ) : <p className="mt-2">{tt('Semua benar. Mantap!')}</p>}
        <div className="pa-soal-actions"><button type="button" className="btn-primary" onClick={restart}><RotateCcw size={16} aria-hidden /> {tt('Ulangi Spot Test')}</button></div>
      </section>
    );
  }
  const correct = checked && pick === q.answer;
  const submit = () => { setChecked(true); setResults((r) => [...r, { id: lesi.id, ok: pick === q.answer, hints }]); };
  const next = () => { setI((n) => n + 1); setHints(0); setPick(''); setChecked(false); };
  return (
    <section className="card pa-spot" aria-labelledby="spot-h">
      <div className="pa-spot-head">
        <h2 id="spot-h" className="section-title">Spot Test</h2>
        <span className="chip">Foto {i + 1} dari {order.length}</span>
      </div>
      <p className="meta">{tt('Kenali lesi pada foto. Nama disembunyikan; buka petunjuk satu per satu bila perlu.')}</p>
      <Figure key={lesi.id} src={rel(lesi.spot.gambar)} meta={{ alt: tt('Foto preparat untuk Spot Test (nama lesi disembunyikan)'), caption: tt('Foto Spot Test') }} />
      <div className="pa-hints">
        {hintList().slice(0, hints).map(([k, label]) => lesi.spot[k] && (
          <p key={k} className="pa-hint"><b><Lightbulb size={14} aria-hidden className="mr-1 inline" />{label}:</b> <Rich inlineOnly text={lesi.spot[k]} /></p>
        ))}
        {!checked && hints < 3 && <button type="button" className="btn-ghost btn-sm" onClick={() => setHints((h) => h + 1)}><Lightbulb size={15} aria-hidden /> {hintList()[hints][1]} ({tt('{0} dari 3', hints + 1)})</button>}
      </div>
      <div className="mt-4"><OptionList q={q} value={pick} onChange={setPick} revealed={checked} disabled={checked} /></div>
      {!checked && <div className="pa-soal-actions"><button type="button" className="btn-primary" disabled={!pick} onClick={submit}>{tt('Periksa jawaban')}</button>{!pick && <span className="meta">{tt('Pilih satu jawaban dulu.')}</span>}</div>}
      {checked && (
        <>
          <p className={clsx('answer-status mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold', correct ? 'bg-brand-soft text-brand-dark' : 'bg-coral-soft text-coral')} role="status">
            {correct ? <CheckCircle2 size={20} aria-hidden /> : <XCircle size={20} aria-hidden />}
            {correct ? tt('Benar.') : tt('Belum tepat.')} {tt('Ini')} <b className="ml-1">{lesi.nama}</b>{hints ? tt(', kamu memakai {0} petunjuk', hints) : ''}.
          </p>
          {lesi.spot.penjelasan && <section className="question-explanation"><h3 className="mb-2 font-display text-base font-semibold">Penjelasan</h3><Rich text={lesi.spot.penjelasan} /></section>}
          <div className="pa-soal-actions">
            <button type="button" className="btn-primary" onClick={next}>{i + 1 < order.length ? tt('Foto berikutnya') : tt('Lihat hasil')} <ArrowRight size={16} aria-hidden /></button>
            <button type="button" className="btn-ghost btn-sm" onClick={() => onOpenLesi(lesi.id)}>{tt('Buka catatan lesi ini')}</button>
          </div>
        </>
      )}
    </section>
  );
}

// ---- Satu modul ----
export function PraktikumModul() {
  const { n } = useParams();
  const { hash } = useLocation();
  const [sp, setSp] = useSearchParams();
  const mode = sp.get('mode') === 'spot' ? 'spot' : 'belajar';
  const [lang] = useContentLang();
  const { data, error, loading, reload } = useApi(withLang(`catatan-pa/praktikum/${n}`, lang));
  const pending = useRef(hash.startsWith('#lesi-') ? hash.slice(1) : '');
  useEffect(() => {
    if (!data || !pending.current) return;
    const id = pending.current; pending.current = '';
    requestAnimationFrame(() => document.getElementById(id)?.scrollIntoView({ block: 'start' }));
  }, [data, mode]);
  useEffect(() => { if (hash.startsWith('#lesi-')) pending.current = hash.slice(1); }, [hash]);
  if (loading) return <PageLoader />;
  if (error || !data) return <ErrorState onRetry={reload}>{error?.message || tt('Modul belum bisa dimuat.')}</ErrorState>;
  const setMode = (m) => setSp(m === 'spot' ? { mode: 'spot' } : {}, { replace: true });
  const openLesi = (id) => { pending.current = `lesi-${id}`; setSp({}, { replace: true }); };
  const tables = Object.keys(data).filter((k) => k.startsWith('pembedaTabel')).map((k) => data[k]).filter(Boolean);
  return (
    <div className="pa-praktikum">
      <header className="page-head">
        <Link to={`${PA_BASE}/praktikum`} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt('Semua praktikum')}</Link>
        <p className="eyebrow mt-3">{data.id.toUpperCase()}</p>
        <h1 className="page-title">{data.judul.replace(/^P\d:\s*/, '')}</h1>
        <div className="pa-depth mt-4"><Segmented items={[{ value: 'belajar', label: tt('Pelajari lesi') }, { value: 'spot', label: 'Spot Test' }]} value={mode} onChange={setMode} label={tt('Mode praktikum')} /></div>
      </header>
      {mode === 'belajar' ? (
        <>
          <MascotTip mascot="kori" mood="think" size={72}>{tt('Ketuk tab')} <b>{tt('Makroskopis')}</b> {tt('atau')} <b>{tt('Mikroskopis')}</b> {tt('untuk melihat foto, lalu coba')} <b>Spot Test</b>.</MascotTip>
          <section className="card p-5" aria-label={tt('Pengantar')}><Rich text={data.pengantar} /></section>
          <nav className="pa-lesi-jump" aria-label={tt('Lompat ke lesi')}>
            <p className="label">{tt('Lompat ke lesi')}</p>
            <ul>{data.lesi.map((l) => <li key={l.id}><a href={`#lesi-${l.id}`} className="chip pa-jump-chip" onClick={(e) => { e.preventDefault(); document.getElementById(`lesi-${l.id}`)?.scrollIntoView({ block: 'start', behavior: 'smooth' }); }}>{l.nama}</a></li>)}</ul>
          </nav>
          <section aria-label={tt('Daftar lesi')} className="pa-lesi-list">
            {data.lesi.map((l) => <Lesi key={l.id} lesi={l} />)}
          </section>
          {tables.length > 0 && <section className="pa-parts" aria-label={tt('Tabel pembeda')}>{tables.map((t, i) => <div key={i} className="card p-4"><DataTable t={t} /></div>)}</section>}
          {data.sumber && <details className="card-source"><summary className="cursor-pointer font-semibold">{tt('Sumber materi')}</summary><p className="mt-2"><Rich inlineOnly text={data.sumber} /></p>{data.laporanSumber && <p className="mt-2">Bagian bertanda tt('Dari laporan praktikum'): {data.laporanSumber}. {data.laporanCatatan}</p>}</details>}
        </>
      ) : <SpotTest modul={data} onOpenLesi={(id) => { setMode('belajar'); openLesi(id); }} />}
    </div>
  );
}
