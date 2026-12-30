import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowUp, Bookmark, Check, ChevronRight, Eye, RotateCcw, Search, X } from 'lucide-react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import RichContent from '@/components/RichContent';
import { ErrorState, PageLoader } from '@/components/ui';
import pb from '@/lib/pb';
import { useApi } from '@/lib/useApi';
import { SUBJECTS } from './paBase';
import { PaImage, useSubject } from './paApi';
import { getContentLang, useContentLang, withLang } from './paLang';
import { SHOW_PRAKTIKUM } from '@/lib/visibility';
import { FREQ_MIN, PACKETS, bySeringDesc, canGrade, cleanSaved, displayOptions, filterQuestions, freqOf, isSering, packetStats, shuffleQuestions, storageKey } from './skimmingCore.js';
import '@/styles/skimming.css';
import { tt } from './paText';

const EMPTY = { answers: {}, marked: {} };

function Choice({ to, eyebrow, name, description, tone }) {
  return <Link className={`skim-choice skim-${tone}`} to={to}>
    <span className="skim-choice-kicker">{eyebrow}</span><h2>{name}</h2><p>{description}</p>
    <span className="skim-choice-action">{tt('Buka paket')} <ChevronRight size={17} aria-hidden="true" /></span>
  </Link>;
}

// Hanya Farmakologi yang punya dua paket (UTB dan UAB, terpisah); PA dan PK langsung membuka paketnya.
function ExamPicker({ subject }) {
  const root = `${subject.base}/skimming`;
  return <div className="skim-root">
    <Link className="skim-back" to={subject.base}><ArrowLeft size={16} aria-hidden="true" /> {tt(subject.nama)}</Link>
    <header className="skim-intro"><span className="skim-kicker">SKIMMING · {tt(subject.nama).toUpperCase()}</span>
      <h1>{tt('Pilih ujiannya')}</h1>
      <p>{tt('UTB dan UAB memiliki daftar soal dan progres masing-masing. Coba jawab sambil belajar, atau buka semua kunci dan alasannya untuk skimming dari awal sampai akhir.')}</p>
    </header>
    <div className="skim-choices">
      {PACKETS.filter((p) => p.mk === subject.mk).map((p) => <Choice key={p.id} to={`${root}/${p.slug}`} eyebrow={p.short} name={tt(p.name)} description={tt(p.description)} tone={p.tone} />)}
    </div>
    <p className="skim-footnote">{tt('Mode Coba jawab memberi umpan balik langsung di nomor yang kamu jawab. Mode Skimming membuka kunci dan alasannya sekaligus.')}</p>
  </div>;
}

const Question = memo(function Question({ q, pick, marked, mode, showExplanation, compact, optSeed, onAnswer, onMark, onClear }) {
  const [opened, setOpened] = useState(false);
  const [imageFailed, setImageFailed] = useState(false);
  const visible = mode === 'skimming' || !!pick || opened;
  const graded = canGrade(q);
  const correct = !!pick && graded && pick === q.answer;
  const heading = `skim-question-${q.id}`;
  const opts = useMemo(() => displayOptions(q, optSeed), [q, optSeed]);
  const keyOpt = opts.find((o) => o.label === q.answer);
  return <article className={`skim-question ${compact ? 'skim-compact' : ''}`} id={`q-${q.id}`} aria-labelledby={heading}>
    <div className="skim-q-meta"><span className="skim-number">{q.code || String(q.number).padStart(3, '0')}</span><span>{q.topic}</span>
      {isSering(q) && <span className="skim-freq" title={tt('Berapa kali soal ini muncul di tabulasi')}>{tt('Muncul {0}×', freqOf(q))}</span>}
      <button className={`skim-mark ${marked ? 'is-marked' : ''}`} type="button" aria-label={`${marked ? tt('Hapus penanda') : tt('Tandai')} ${tt('soal {0}', q.code || q.number)}`} aria-pressed={marked} onClick={() => onMark(q.id)}><Bookmark size={17} aria-hidden="true" /></button>
    </div>
    <h2 id={heading} className="skim-stem"><RichContent value={q.stem} /></h2>
    {(q.images?.length ? q.images : q.image ? [q.image] : []).map((src) => (src.startsWith('data:image/')
      ? <div className="skim-figure" key={src}>{imageFailed ? <p>{tt('Gambar belum bisa ditampilkan.')}</p> : <img src={src} alt={tt('Gambar pendamping soal {0}', q.number)} loading="lazy" onError={() => setImageFailed(true)} />}</div>
      : <PaImage key={src} path={src.replace(/^assets\//, '')} alt={tt('Gambar pendamping soal {0}', q.number)} />))}
    {q.imageNote && <p className="skim-note">{q.imageNote}</p>}
    {!(compact && mode === 'skimming') && <fieldset className="skim-options"><legend className="sr-only">{tt('Pilihan jawaban soal {0}', q.code || q.number)}</legend>
      {opts.map((o) => {
        const isKey = visible && graded && o.label === q.answer;
        const isWrong = !!pick && graded && pick === o.label && !isKey;
        const isSelected = pick === o.label;
        return <button type="button" key={o.label} className={`skim-option ${isKey ? 'is-key' : ''} ${isWrong ? 'is-wrong' : ''} ${isSelected ? 'is-selected' : ''}`}
          aria-pressed={isSelected} disabled={mode === 'skimming'} onClick={() => onAnswer(q.id, o.label)}>
          <span className="skim-letter">{o.shown}</span><RichContent value={o.text} />
          {isKey && <span className="skim-option-state"><Check size={16} aria-hidden="true" /> {tt('Kunci')}</span>}
          {isWrong && <span className="skim-option-state"><X size={16} aria-hidden="true" /> {tt('Pilihanmu')}</span>}
          {isSelected && !graded && <span className="skim-option-state">{tt('Pilihanmu')}</span>}
        </button>;
      })}
    </fieldset>}
    <div aria-live="polite" aria-atomic="true" className="skim-result">
      {visible && (graded ? <p className={pick ? (correct ? 'skim-right' : 'skim-wrong') : 'skim-key'}><b>{pick ? (correct ? tt('Benar.') : tt('Belum tepat.')) : tt('Jawaban:')}</b> {keyOpt?.shown}. {keyOpt?.text}</p>
        : q.answerText && <p className="skim-key"><b>{tt('Jawaban:')}</b> <RichContent value={q.answerText} /></p>)}
    </div>
    {visible && (mode === 'practice' || showExplanation || opened) && <div className="skim-explanation"><span className="skim-kicker">{tt('PAHAMI KONTEKSNYA')}</span><div><RichContent value={q.explanation} /></div>
      <div className="skim-q-links">{q.material && <Link to={`${SUBJECTS[q.mk].base}/bab/${q.material.replace('#', '#')}`}>{tt('Baca materi terkait')} <ChevronRight size={13} aria-hidden="true" /></Link>}
        {q.references?.map((r) => <a key={r.url} href={r.url} target="_blank" rel="noreferrer">{r.label}</a>)}
      </div>
      <details className="skim-source"><summary>{tt('Asal soal dan kunci')}</summary><p>{q.keySource || tt('Kunci dari bahan pengguna; bukan kunci resmi baru.')}</p><ul>{q.sources.map((s, i) => <li key={i}>{s.label}</li>)}</ul></details>
    </div>}
    <div className="skim-q-actions">{!visible && <button type="button" onClick={() => setOpened(true)}><Eye size={15} aria-hidden="true" /> {tt('Lihat pembahasan')}</button>}
      {visible && mode === 'skimming' && !showExplanation && <button type="button" onClick={() => setOpened(!opened)}>{opened ? tt('Tutup pembahasan') : tt('Buka pembahasan')}</button>}
      {pick && <button type="button" onClick={() => onClear(q.id)}><RotateCcw size={14} aria-hidden="true" /> {tt('Ulangi nomor ini')}</button>}
    </div>
  </article>;
});

function Package({ packet, subject }) {
  const [lang] = useContentLang();
  const { data, error, loading, reload } = useApi(withLang(`catatan/${packet.mk}/skimming/${packet.slug}`, lang));
  if (loading) return <PageLoader />;
  if (error || !data?.questions) return <ErrorState onRetry={reload}>{error?.message || tt('Paket belum bisa dimuat.')}</ErrorState>;
  return <LoadedPackage key={packet.id} packet={packet} data={data} subject={subject} />;
}

function LoadedPackage({ packet, data, subject }) {
  const back = packet.mk === 'fk' ? `${subject.base}/skimming` : subject.base;
  const [params, setParams] = useSearchParams();
  const [mode, setMode] = useState(params.get('mode') === 'skimming' ? 'skimming' : 'practice');
  const [search, setSearch] = useState('');
  const [topic, setTopic] = useState('');
  const [filter, setFilter] = useState('semua');
  const [source, setSource] = useState('');
  const [sering, setSering] = useState(params.get('sering') === '1');
  const [showExplanation, setShowExplanation] = useState(true);
  const [compact, setCompact] = useState(false);
  const [orderSeed, setOrderSeed] = useState(0);
  const [optSeed, setOptSeed] = useState(0);
  const [resetting, setResetting] = useState(false);
  const [storageFailed, setStorageFailed] = useState(false);
  const questions = data.questions;
  const key = storageKey(pb.authStore.record?.id, packet.id);
  const [saved, setSaved] = useState(() => { try { return cleanSaved(JSON.parse(localStorage.getItem(key) || '{}'), questions); } catch { return EMPTY; } });
  useEffect(() => { try { localStorage.setItem(key, JSON.stringify(saved)); } catch { setStorageFailed(true); } }, [key, saved]);
  const topics = useMemo(() => [...new Set(questions.map((q) => q.topic))], [questions]);
  const seringCount = useMemo(() => questions.filter(isSering).length, [questions]);
  const filtered = useMemo(() => filterQuestions(questions, { search, topic, filter, source, sering: sering && seringCount > 0 }, saved), [questions, search, topic, filter, source, sering, seringCount, saved]);
  // Urutan acak hanya mengikuti seed dan daftar id, bukan jawaban, supaya soal tidak melompat saat dijawab.
  const idsKey = filtered.map((q) => q.id).join('|');
  // eslint-disable-next-line react-hooks/exhaustive-deps
  const shown = useMemo(() => shuffleQuestions(sering && seringCount > 0 && !orderSeed ? bySeringDesc(filtered) : filtered, orderSeed), [idsKey, orderSeed, sering]);
  const newSeed = () => (Math.floor(Math.random() * 2147483646) + 1);
  const stats = useMemo(() => packetStats(questions, saved), [questions, saved]);
  const answer = useCallback((id, letter) => setSaved((s) => ({ ...s, answers: { ...s.answers, [id]: letter } })), []);
  const mark = useCallback((id) => setSaved((s) => ({ ...s, marked: { ...s.marked, [id]: !s.marked[id] } })), []);
  const clear = useCallback((id) => setSaved((s) => { const answers = { ...s.answers }; delete answers[id]; return { ...s, answers }; }), []);
  const switchMode = (next) => { setMode(next); setParams((p) => { const n = new URLSearchParams(p); n.set('mode', next); return n; }, { replace: true }); };
  const toggleSering = (on) => { setSering(on); setParams((p) => { const n = new URLSearchParams(p); if (on) n.set('sering', '1'); else n.delete('sering'); return n; }, { replace: true }); };
  const clearFilters = () => { setSearch(''); setTopic(''); setFilter('semua'); setSource(''); toggleSering(false); };
  return <div className={`skim-root skim-${packet.tone}`}>
    <Link className="skim-back" to={back}><ArrowLeft size={16} aria-hidden="true" /> {packet.mk === 'fk' ? tt('Pilih UTB / UAB') : subject.nama}</Link>
    <header className="skim-package-head"><div><span className="skim-kicker">{tt('SATU HALAMAN')} · {packet.short}</span><h1>{tt(packet.name)}</h1>
      <p>{tt('{0} soal · coba jawab untuk langsung melihat kunci dan alasannya, atau skimming dari awal sampai akhir.', stats.total.toLocaleString(getContentLang() === 'en' ? 'en-US' : 'id-ID'))}</p></div>
      <div className="skim-mode" role="group" aria-label={tt('Mode belajar')}><button type="button" aria-pressed={mode === 'practice'} onClick={() => switchMode('practice')}>{tt('Coba jawab')}</button><button type="button" aria-pressed={mode === 'skimming'} onClick={() => switchMode('skimming')}>Skimming</button></div>
    </header>
    <div className="skim-summary"><div><b>{stats.answered}</b><span>{tt('Dijawab')}</span></div><div><b>{stats.right}</b><span>{tt('Benar')}</span></div><div><b>{stats.wrong}</b><span>{tt('Perlu diulang')}</span></div></div>
    <div className="skim-progress" role="progressbar" aria-label={tt('Progres menjawab')} aria-valuenow={stats.answered} aria-valuemin={0} aria-valuemax={stats.total}><span style={{ width: `${100 * stats.answered / Math.max(1, stats.total)}%` }} /></div>
    <p className="skim-persistence" role="status">{storageFailed ? tt('Penyimpanan perangkat tidak tersedia. Jawaban tetap tersimpan selama halaman ini terbuka.') : tt('Jawaban tersimpan di perangkat ini, terpisah untuk setiap paket dan akun.')}</p>
    <div className="skim-toolbar"><div className="skim-search"><Search size={17} aria-hidden="true" /><label className="sr-only" htmlFor="skim-search">{tt('Cari soal')}</label><input id="skim-search" type="search" placeholder={tt('Cari kata, obat, kasus, atau nomor…')} value={search} onChange={(e) => setSearch(e.target.value)} /></div>
      <label className="skim-select"><span>{tt('Bab')}</span><select value={topic} onChange={(e) => setTopic(e.target.value)}><option value="">{tt('Semua bab')}</option>{topics.map((t) => <option key={t} value={t}>{t}</option>)}</select></label>
      {packet.mk === 'pk' && <label className="skim-select"><span>{tt('Sumber')}</span><select value={source} onChange={(e) => setSource(e.target.value)}><option value="">{tt('Semua sumber')}</option><option value="html">{tt('HTML awal')}</option><option value="pdf">{tt('Tabulasi PDF')}</option></select></label>}
      <label className="skim-select"><span>{tt('Tampilkan')}</span><select value={filter} onChange={(e) => setFilter(e.target.value)}><option value="semua">{tt('Semua soal')}</option><option value="belum">{tt('Belum dijawab')}</option><option value="salah">{tt('Jawaban salah')}</option><option value="tandai">{tt('Ditandai')}</option></select></label>
      {seringCount > 0 && <div className="skim-toggles skim-sering"><label><input type="checkbox" checked={sering} onChange={(e) => toggleSering(e.target.checked)} /> {tt('Hanya soal yang sering keluar (≥{0}× di tabulasi) · {1} soal', FREQ_MIN, seringCount)}</label></div>}
      <div className="skim-toggles"><label><input type="checkbox" checked={!!orderSeed} onChange={(e) => setOrderSeed(e.target.checked ? newSeed() : 0)} /> {tt('Acak urutan soal')}</label>{!!orderSeed && <button type="button" onClick={() => setOrderSeed(newSeed())}>{tt('Acak ulang')}</button>}<label><input type="checkbox" checked={!!optSeed} onChange={(e) => setOptSeed(e.target.checked ? newSeed() : 0)} /> {tt('Acak pilihan jawaban')}</label>{!!optSeed && <button type="button" onClick={() => setOptSeed(newSeed())}>{tt('Acak ulang')}</button>}</div>
      {mode === 'skimming' && <div className="skim-toggles"><label><input type="checkbox" checked={showExplanation} onChange={(e) => setShowExplanation(e.target.checked)} /> {tt('Semua pembahasan')}</label><label><input type="checkbox" checked={compact} onChange={(e) => setCompact(e.target.checked)} /> {tt('Tampilan ringkas')}</label></div>}
    </div>
    <div className="skim-list-meta"><p aria-live="polite">{tt('Menampilkan {0} dari {1} soal · seluruh hasil ada di halaman ini.', shown.length, questions.length)}</p><button type="button" onClick={() => setResetting(true)}>{tt('Ulangi paket')}</button></div>
    {resetting && <div className="skim-reset" role="alert"><p>{tt('Hapus semua jawaban dan penanda pada paket {0}?', tt(packet.name))}</p><button type="button" onClick={() => { setSaved(EMPTY); setResetting(false); }}>{tt('Ya, ulangi paket ini')}</button><button type="button" onClick={() => setResetting(false)}>{tt('Batal')}</button></div>}
    {!shown.length && <div className="skim-empty"><h2>{tt('Tidak ada soal yang cocok.')}</h2><p>{tt('Coba kata lain atau hapus filter untuk melihat seluruh paket.')}</p><button type="button" onClick={clearFilters}>{tt('Hapus filter')}</button></div>}
    <div className="skim-list">{shown.map((q) => <Question key={q.id} q={q} pick={saved.answers[q.id] || ''} marked={!!saved.marked[q.id]} mode={mode} showExplanation={showExplanation} compact={compact} optSeed={optSeed} onAnswer={answer} onMark={mark} onClear={clear} />)}</div>
    <footer className="skim-footer"><p>{data.note}</p><Link to={back}>{packet.mk === 'fk' ? tt('Pilih paket lain') : tt('Kembali ke {0}', tt(subject.nama))}</Link></footer>
    <button type="button" className="skim-top" aria-label={tt('Kembali ke atas')} onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}><ArrowUp size={19} aria-hidden="true" /></button>
  </div>;
}

// Dipasang di dalam rute tiap mata kuliah: /<mata-kuliah>/skimming (Farmakologi: /skimming/utb atau /skimming/uab).
export default function Skimming() {
  const subject = useSubject();
  const { ujian } = useParams();
  const packets = PACKETS.filter((p) => p.mk === subject.mk && (SHOW_PRAKTIKUM || p.slug !== 'praktikum'));
  if (subject.mk === 'fk') {
    if (!ujian) return <ExamPicker subject={subject} />;
    const packet = packets.find((p) => p.slug === ujian);
    if (!packet) return <Navigate to={`${subject.base}/skimming`} replace />;
    return <Package key={packet.id} packet={packet} subject={subject} />;
  }
  // PA punya dua paket: "semua" di /skimming (alamat lama tetap) dan "praktikum" di /skimming/praktikum.
  const packet = ujian ? packets.find((p) => p.slug === ujian && p.slug !== 'semua') : packets.find((p) => p.slug === 'semua');
  if (!packet) return <Navigate to={`${subject.base}/skimming`} replace />;
  return <Package key={packet.id} packet={packet} subject={subject} />;
}
