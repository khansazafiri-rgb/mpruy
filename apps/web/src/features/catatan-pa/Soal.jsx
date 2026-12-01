// Latihan soal Catatan PA: filter bab/bagian, satu soal per layar, kunci + pembahasan, penanda salah, "review yang salah".
// Memakai ulang OptionList, RichContent, dan kelas kartu soal MEDCOEL; jawaban tersimpan di progres akun FK UNAIR.
import clsx from 'clsx';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, RotateCcw, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';
import RichContent from '@/components/RichContent';
import { OptionList } from '@/components/QuestionView';
import { EmptyState, ErrorState, PageLoader, ProgressBar, Segmented } from '@/components/ui';
import { Figure } from './Blocks';
import { useProgress, usePaIndex, useSoal } from './paApi';
import { filterSoal, keyBadge, MODES, parseLink, statsOf, statusOf, toQuestion } from './paSoal';

const refTo = (ref) => { const l = parseLink(ref); return l ? `/catatan-pa/bab/${l.bab}${l.bagian ? `#${l.bagian}` : ''}` : null; };

function SoalCard({ raw, pos, total, groupTitle, partTitle, prog }) {
  const q = useMemo(() => toQuestion(raw), [raw]);
  const saved = prog.data.jawab[raw.id] || '';
  const [pick, setPick] = useState('');
  const revealed = !!saved;
  const value = revealed ? saved : pick;
  const correct = revealed && saved === raw.kunci;
  const badge = keyBadge(raw);
  const link = refTo(raw.tautanBagian);
  const extra = raw.pembahasanPengguna && raw.pembahasanPengguna.trim() !== (raw.pembahasan.benar || '').trim() ? raw.pembahasanPengguna : '';
  return (
    <article className="card question-card pa-soal" aria-labelledby={`soal-${raw.id}`}>
      <div className="question-meta flex flex-wrap items-center gap-2">
        <div className="question-number" id={`soal-${raw.id}`}><span>{String(pos + 1).padStart(2, '0')}</span><span className="text-sm font-semibold">Soal {pos + 1}<span className="font-normal text-ink-muted"> dari {total}</span></span></div>
        {groupTitle && <span className="chip">{groupTitle}</span>}
        {partTitle && <span className="chip">{partTitle}</span>}
        {badge && <span className={clsx('chip', badge.chip)} title={badge.hint}><span aria-hidden>{badge.icon}</span> {badge.label}</span>}
      </div>

      {raw.status_kunci === 'meragukan' && (
        <p className="pa-soal-warn" role="note"><b>⚠️ Perhatian:</b> {badge.hint} Opsi yang tertera sebagai kunci tetap yang paling mendekati, tetapi jangan dihafal sebelum dikonfirmasi.</p>
      )}
      <div className="question-stem"><RichContent value={raw.stem} /></div>
      {raw.gambar && <Figure src={raw.gambar.replace(/^assets\//, '')} meta={{ alt: 'Gambar pendamping soal', caption: raw.gambarKeterangan || 'Gambar pendamping soal' }} />}
      {raw.catatanGambar && <p className="pa-soal-note" role="note">ℹ️ {raw.catatanGambar} Soal ini dijelaskan lewat teksnya.</p>}
      {raw.catatan && <p className="pa-soal-note" role="note">{raw.catatan}</p>}

      <div className="mt-4"><OptionList q={q} value={value} onChange={setPick} revealed={revealed} disabled={revealed} /></div>

      {!revealed && (
        <div className="pa-soal-actions">
          <button type="button" className="btn-primary" disabled={!pick} onClick={() => prog.answer(raw.id, pick, pick === raw.kunci)}>Periksa jawaban</button>
          {!pick && <span className="meta">Pilih satu jawaban dulu.</span>}
        </div>
      )}

      {revealed && (
        <>
          <p className={clsx('answer-status mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold', correct ? 'bg-brand-soft text-brand-dark' : 'bg-coral-soft text-coral')} role="status">
            {correct ? <CheckCircle2 size={20} aria-hidden /> : <XCircle size={20} aria-hidden />}
            {correct ? 'Jawabanmu benar.' : `Belum tepat. Kuncinya ${raw.kunci}.`}
          </p>
          {correct
            ? <MascotTip mascot="kila" mood="cheer" size={56} className="mt-3">Mantap, jawabanmu benar!</MascotTip>
            : <MascotTip mascot="nilo" mood="think" size={56} className="mt-3">Tidak apa-apa. Baca pembahasannya; soal ini dicatat di daftar “Salah” supaya bisa kamu ulang.</MascotTip>}
          {q.explanation && (
            <section className="question-explanation">
              <h3 className="mb-2 font-display text-base font-semibold">Pembahasan</h3>
              <RichContent value={q.explanation} />
              {extra && <div className="pa-soal-extra"><p className="meta mb-1">Pembahasan dari file kuliah</p><RichContent value={extra} /></div>}
            </section>
          )}
          <details className="pa-soal-src">
            <summary>Sumber kunci</summary>
            <p>{raw.sumberKunci}</p>
          </details>
          <div className="pa-soal-actions">
            {link && <Link to={link} className="btn-secondary btn-sm">Lihat bagian terkait <ArrowRight size={15} aria-hidden /></Link>}
            <button type="button" className="btn-ghost btn-sm" onClick={() => { setPick(''); prog.resetAnswer(raw.id); }}><RotateCcw size={15} aria-hidden /> Coba lagi</button>
          </div>
        </>
      )}
    </article>
  );
}

export default function Soal() {
  const [sp, setSp] = useSearchParams();
  const index = usePaIndex().data;
  const prog = useProgress();
  const bab = sp.get('bab') || 'semua';
  const bagian = sp.get('bagian') || '';
  const mode = MODES.some((m) => m.value === sp.get('mode')) ? sp.get('mode') : 'semua';
  const [pos, setPos] = useState(0);
  const [board, setBoard] = useState(false);
  const [round, setRound] = useState(0);

  const groups = useMemo(() => (index ? [...index.bab.map((b) => ({ id: b.id, title: b.judul, no: b.no, bagian: b.bagian })), ...(index.farmakologi ? [{ id: 'farmakologi', title: 'Farmakologi', no: 25, bagian: [] }] : [])] : []), [index]);
  const ids = useMemo(() => (bab === 'semua' ? groups.map((g) => g.id) : [bab]), [bab, groups]);
  const { loading, error, data } = useSoal(index ? ids : []);
  const all = useMemo(() => data.flatMap((d) => d.soal), [data]);
  const groupTitle = useMemo(() => Object.fromEntries(groups.map((g) => [g.id, g.title])), [groups]);
  const partTitle = useMemo(() => Object.fromEntries(groups.flatMap((g) => g.bagian.map((b) => [`${g.id}#${b.id}`, b.judul]))), [groups]);
  const byId = useMemo(() => Object.fromEntries(all.map((q) => [q.id, q])), [all]);

  // Antrean soal dibekukan saat filter berubah (bukan tiap jawaban), supaya mode "Belum"/"Salah" tidak melompat.
  const progRef = useRef(prog.data);
  progRef.current = prog.data;
  const queue = useMemo(
    () => filterSoal(all, { bagian: bab === 'semua' ? '' : bagian, mode }, progRef.current).map((q) => q.id),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [all, bagian, mode, bab, round],
  );
  useEffect(() => { setPos(0); setBoard(false); }, [bab, bagian, mode, round]);
  const cur = byId[queue[Math.min(pos, queue.length - 1)]];
  const scope = useMemo(() => filterSoal(all, { bagian: bab === 'semua' ? '' : bagian }), [all, bab, bagian]);
  const scopeStats = statsOf(scope, prog.data);
  const queueList = queue.map((id) => byId[id]);
  const wrongCount = scope.filter((q) => prog.data.salah[q.id]).length;
  const pendingCount = scope.length - scopeStats.done;

  const set = (patch) => {
    const next = new URLSearchParams(sp);
    Object.entries(patch).forEach(([k, v]) => { if (v && v !== 'semua') next.set(k, v); else next.delete(k); });
    if ('bab' in patch) next.delete('bagian');
    setSp(next, { replace: true });
  };
  const go = (d) => setPos((p) => Math.max(0, Math.min(queue.length - 1, p + d)));

  useEffect(() => {
    const onKey = (e) => {
      if (e.target.closest?.('input, select, textarea, [role=dialog]') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue.length]);

  if (!index) return <PageLoader />;
  const parts = bab === 'semua' ? [] : (groups.find((g) => g.id === bab)?.bagian || []);
  const modes = MODES.map((m) => ({ ...m, label: m.value === 'belum' ? `Belum (${pendingCount})` : m.value === 'salah' ? `Salah (${wrongCount})` : `Semua (${scope.length})` }));

  return (
    <div className="pa-soal-page">
      <header className="page-head">
        <Link to="/catatan-pa" className="pa-back"><ArrowLeft size={16} aria-hidden /> Catatan Patologi Anatomi</Link>
        <h1 className="page-title mt-2">Latihan soal</h1>
        <p className="page-lead mt-2">{index.bab.reduce((n, b) => n + b.jumlahSoal, 0) + (index.farmakologi?.jumlahSoal || 0)} soal. Pilih bab dan bagian, jawab, lalu periksa kunci dan pembahasannya. Soal yang salah dicatat untuk kamu ulang.</p>
      </header>

      <section className="card pa-filter" aria-label="Pilih soal">
        <div className="pa-filter-row">
          <label className="pa-field"><span className="label">Bab</span>
            <select className="input" value={bab} onChange={(e) => set({ bab: e.target.value })}>
              <option value="semua">Semua bab ({index.bab.length + (index.farmakologi ? 1 : 0)} kelompok)</option>
              {groups.map((g) => <option key={g.id} value={g.id}>{g.id === 'farmakologi' ? 'Farmakologi' : `${g.no}. ${g.title}`}</option>)}
            </select>
          </label>
          <label className="pa-field"><span className="label">Bagian</span>
            <select className="input" value={bagian} disabled={!parts.length} onChange={(e) => set({ bagian: e.target.value })}>
              <option value="">{parts.length ? 'Semua bagian' : bab === 'semua' ? 'Pilih satu bab dulu' : 'Tidak ada bagian'}</option>
              {parts.map((b) => <option key={b.id} value={b.id}>{b.judul} ({b.soal} soal)</option>)}
            </select>
          </label>
        </div>
        <div>
          <p className="label">Tampilkan</p>
          <Segmented items={modes} value={mode} onChange={(v) => set({ mode: v })} label="Filter status soal" />
        </div>
        {mode === 'salah' && <p className="meta">Mode review: hanya soal yang pernah kamu jawab salah. Soal hilang dari daftar ini setelah kamu menjawabnya dengan benar.</p>}
        {!loading && scope.length > 0 && (
          <div>
            <ProgressBar value={scopeStats.done} max={scope.length} label={`${scopeStats.done} dari ${scope.length} soal dikerjakan`} />
            <p className="meta mt-1.5">Dikerjakan {scopeStats.done}/{scope.length} · benar {scopeStats.right} · salah {scopeStats.wrong}</p>
          </div>
        )}
      </section>

      {error && <ErrorState onRetry={() => setRound((r) => r + 1)}>{error.message}</ErrorState>}
      {loading && <PageLoader />}
      {!loading && !error && !queue.length && (
        <EmptyState title={mode === 'salah' ? 'Tidak ada soal yang salah' : mode === 'belum' ? 'Semua soal di sini sudah kamu kerjakan' : 'Belum ada soal'} action={mode !== 'semua' ? <button type="button" className="btn-secondary" onClick={() => set({ mode: 'semua' })}>Lihat semua soal</button> : null}>
          {mode === 'salah' ? 'Bagus. Soal yang kamu jawab salah akan muncul di sini untuk diulang.' : mode === 'belum' ? 'Coba ulang yang salah, atau pilih bab lain.' : 'Pilih bab atau bagian lain.'}
        </EmptyState>
      )}

      {!loading && !error && cur && (
        <>
          <div className="pa-soal-nav" aria-label="Navigasi soal">
            <button type="button" className="btn-secondary" onClick={() => go(-1)} disabled={pos === 0} aria-label="Soal sebelumnya"><ChevronLeft size={18} aria-hidden /> Sebelumnya</button>
            <button type="button" className="btn-ghost pa-soal-count" aria-expanded={board} onClick={() => setBoard((b) => !b)}>{Math.min(pos, queue.length - 1) + 1} / {queue.length}</button>
            <button type="button" className="btn-secondary" onClick={() => go(1)} disabled={pos >= queue.length - 1} aria-label="Soal berikutnya">Berikutnya <ChevronRight size={18} aria-hidden /></button>
          </div>
          {board && (
            <div className="card-quiet pa-board" role="group" aria-label="Papan nomor soal">
              {queueList.map((q, i) => (
                <button key={q.id} type="button" className={clsx('pa-board-n', `is-${statusOf(q, prog.data)}`, i === pos && 'is-now')} onClick={() => { setPos(i); setBoard(false); }} aria-label={`Soal ${i + 1}, ${statusOf(q, prog.data)}`}>{i + 1}</button>
              ))}
            </div>
          )}
          <SoalCard key={cur.id} raw={cur} pos={Math.min(pos, queue.length - 1)} total={queue.length} groupTitle={bab === 'semua' ? groupTitle[cur.bab] : ''} partTitle={cur.subtopik ? partTitle[`${cur.bab}#${cur.subtopik}`] : ''} prog={prog} />
        </>
      )}
    </div>
  );
}
