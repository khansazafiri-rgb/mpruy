// Latihan soal Catatan PA: filter bab/bagian, satu soal per layar, kunci + pembahasan, penanda salah, "review yang salah".
// Memakai ulang OptionList, RichContent, dan kelas kartu soal MEDCOEL; jawaban tersimpan di progres akun FK UNAIR.
import clsx from 'clsx';
import { ArrowLeft, ArrowRight, CheckCircle2, ChevronLeft, ChevronRight, ClipboardList, ListChecks, RotateCcw, Shuffle, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useLocation, useSearchParams } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';
import RichContent from '@/components/RichContent';
import { OptionList } from '@/components/QuestionView';
import { EmptyState, ErrorState, Modal, PageLoader, ProgressBar, Segmented } from '@/components/ui';
import { Figure } from './Blocks';
import { useProgress, usePaIndex, useSoal, useSubject } from './paApi';
import { UJIAN } from './paBase';
import { boardPageOf, boardPages, filterSoal, groupStats, hasOptions, keyBadge, MODES, parseLink, qcNote, statsOf, statusOf, toQuestion } from './paSoal';
import { tt } from './paText';

const refToIn = (base) => (ref) => { const l = parseLink(ref); return l ? `${base}/bab/${l.bab}${l.bagian ? `#${l.bagian}` : ''}` : null; };

function QcNote({ qc }) {
  return (
    <aside className="pa-qc" aria-label={tt('Catatan QC')}>
      <p className="pa-qc-h">{tt('Catatan QC')}</p>
      {qc.catatan && <p>{qc.catatan}</p>}
      {qc.usulan && <p><b>{tt('Usulan:')}</b> {qc.usulan}</p>}
    </aside>
  );
}

function SoalCard({ raw, pos, total, groupTitle, partTitle, prog }) {
  const S = useSubject();
  const refTo = refToIn(S.base);
  const q = useMemo(() => toQuestion(raw), [raw]);
  const saved = prog.data.jawab[raw.id] || '';
  const [pick, setPick] = useState('');
  const revealed = !!saved;
  const value = revealed ? saved : pick;
  const correct = revealed && saved === raw.kunci;
  const badge = keyBadge(raw, S.mk);
  const open = hasOptions(raw);
  const [shown, setShown] = useState(false); // soal tanpa opsi: jawaban dibuka tanpa dicatat sebagai benar/salah
  const qc = qcNote(raw);
  const link = refTo(raw.tautanBagian);
  const loc = useLocation();
  const kembali = (() => { const p = new URLSearchParams(loc.search); p.set('soal', raw.id); return `${loc.pathname}?${p.toString()}`; })();
  const extra = raw.pembahasanPengguna && raw.pembahasanPengguna.trim() !== (raw.pembahasan.benar || '').trim() ? raw.pembahasanPengguna : '';
  return (
    <article className="card question-card pa-soal" aria-labelledby={`soal-${raw.id}`}>
      <div className="question-meta flex flex-wrap items-center gap-2">
        <div className="question-number" id={`soal-${raw.id}`}><span>{String(pos + 1).padStart(2, '0')}</span><span className="text-sm font-semibold">Soal {pos + 1}<span className="font-normal text-ink-muted"> dari {total}</span></span></div>
        {groupTitle && <span className="chip">{groupTitle}</span>}
        {partTitle && <span className="chip">{partTitle}</span>}
        {S.ujian && raw.ujian && <span className="chip chip-info" title={raw.ujian === 'UAB' ? tt('Soal ujian berikutnya') : tt('Soal ujian yang sudah dilaksanakan')}>{raw.ujian}</span>}
        {raw.freq > 1 && <span className="chip" title={tt('Berapa kali soal ini muncul di tabulasi')}>Muncul {raw.freq}×</span>}
        {badge && <span className={clsx('chip', badge.chip)} title={badge.hint}><span aria-hidden>{badge.icon}</span> {badge.label}</span>}
      </div>

      {raw.status_kunci === 'meragukan' && (
        <p className="pa-soal-warn" role="note"><b>{tt('⚠️ Perhatian:')}</b> {badge.hint} Opsi yang tertera sebagai kunci tetap yang paling mendekati, tetapi jangan dihafal sebelum dikonfirmasi.</p>
      )}
      <div className="question-stem"><RichContent value={raw.stem} /></div>
      {raw.gambar && <Figure src={raw.gambar.replace(/^assets\//, '')} meta={{ alt: tt('Gambar pendamping soal'), caption: raw.gambarKeterangan || tt('Gambar pendamping soal') }} />}
      {raw.catatanGambar && <p className="pa-soal-note" role="note">ℹ️ {raw.catatanGambar} Soal ini dijelaskan lewat teksnya.</p>}
      {raw.catatan && <p className="pa-soal-note" role="note">{raw.catatan}</p>}

      {open && <div className="mt-4"><OptionList q={q} value={value} onChange={setPick} revealed={revealed} disabled={revealed} /></div>}

      {!open && (
        <div className="pa-soal-open">
          <p className="meta">{tt('Soal ini tidak punya pilihan jawaban. Pikirkan jawabanmu dulu, lalu buka.')}</p>
          {!shown ? <button type="button" className="btn-primary mt-3" onClick={() => setShown(true)}>{tt('Tampilkan jawaban')}</button> : (
            <>
              <section className="question-explanation">
                <h3 className="mb-2 font-display text-base font-semibold">{tt('Jawaban dan pembahasan')}</h3>
                <RichContent value={q.explanation} />
              </section>
              {qc && <QcNote qc={qc} />}
              <div className="pa-soal-actions">
                {link && <Link to={link} state={{ kembali, label: `Kembali ke soal ${pos + 1}` }} className="btn-secondary">{tt('Lihat bagian terkait')} <ArrowRight size={16} aria-hidden /></Link>}
                <button type="button" className="btn-secondary" onClick={() => setShown(false)}><RotateCcw size={16} aria-hidden /> {tt('Sembunyikan')}</button>
              </div>
            </>
          )}
        </div>
      )}

      {open && !revealed && (
        <div className="pa-soal-actions">
          <button type="button" className="btn-primary" disabled={!pick} onClick={() => prog.answer(raw.id, pick, pick === raw.kunci)}>{tt('Periksa jawaban')}</button>
          {!pick && <span className="meta">{tt('Pilih satu jawaban dulu.')}</span>}
        </div>
      )}

      {open && revealed && (
        <>
          <p className={clsx('answer-status mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold', correct ? 'bg-brand-soft text-brand-dark' : 'bg-coral-soft text-coral')} role="status">
            {correct ? <CheckCircle2 size={20} aria-hidden /> : <XCircle size={20} aria-hidden />}
            {correct ? tt('Jawabanmu benar.') : tt('Belum tepat. Kuncinya {0}.', raw.kunci)}
          </p>
          {correct
            ? <MascotTip mascot="kila" mood="cheer" size={56} className="mt-3">{tt('Mantap, jawabanmu benar!')}</MascotTip>
            : <MascotTip mascot="nilo" mood="think" size={56} className="mt-3">{tt('Tidak apa-apa. Baca pembahasannya; soal ini dicatat di daftar “Salah” supaya bisa kamu ulang.')}</MascotTip>}
          {q.explanation && (
            <section className="question-explanation">
              <h3 className="mb-2 font-display text-base font-semibold">{tt('Pembahasan')}</h3>
              <RichContent value={q.explanation} />
              {extra && <div className="pa-soal-extra"><p className="meta mb-1">{tt('Pembahasan dari file kuliah')}</p><RichContent value={extra} /></div>}
            </section>
          )}
          {qc && <QcNote qc={qc} />}
          <details className="pa-soal-src">
            <summary>{tt('Sumber kunci')}</summary>
            <p>{raw.sumberKunci}</p>
          </details>
          <div className="pa-soal-actions">
            {link && <Link to={link} state={{ kembali, label: `Kembali ke soal ${pos + 1}` }} className="btn-secondary">{tt('Lihat bagian terkait')} <ArrowRight size={16} aria-hidden /></Link>}
            <button type="button" className="btn-secondary" onClick={() => { setPick(''); prog.resetAnswer(raw.id); }}><RotateCcw size={16} aria-hidden /> {tt('Kerjakan ulang')}</button>
          </div>
        </>
      )}
    </article>
  );
}

// ---- Layar awal: pilihan singkat (semua soal, lanjutkan, ulangi yang salah, ulangi dari awal, atau pilih bab) ----
function Mulai({ groups, prog, onStart, onResetAll }) {
  const S = useSubject();
  const stats = useMemo(() => groups.map((g) => ({ g, ...groupStats(g.soalIds, prog.data) })), [groups, prog.data]);
  const total = stats.reduce((n, x) => n + x.total, 0);
  const done = stats.reduce((n, x) => n + x.done, 0);
  const wrong = stats.reduce((n, x) => n + x.wrong, 0);
  const pending = total - done;
  const starters = [
    { key: 'semua', icon: ListChecks, title: tt('Semua soal'), meta: tt('{0} soal', total), patch: { bab: 'semua' }, primary: true },
    ...(S.ujian ? UJIAN.map((u) => {
      const gs = stats.filter((x) => x.g.ujian === u.id);
      return gs.length && { key: u.id, icon: ListChecks, title: tt('Soal {0}', u.id), meta: tt('{0} soal', gs.reduce((n, x) => n + x.total, 0)), patch: { bab: 'semua', ujian: u.id } };
    }).filter(Boolean) : []),
    done > 0 && pending > 0 && { key: 'belum', icon: Shuffle, title: tt('Lanjutkan'), meta: tt('{0} belum', pending), patch: { bab: 'semua', mode: 'belum' } },
    wrong > 0 && { key: 'salah', icon: XCircle, title: tt('Yang salah'), meta: tt('{0} soal', wrong), patch: { bab: 'semua', mode: 'salah' } },
    done > 0 && { key: 'ulang', icon: RotateCcw, title: tt('Ulangi dari awal'), meta: tt('hapus {0} jawaban', done), reset: true },
  ].filter(Boolean);
  return (
    <>
      <MascotTip mascot="kila" mood="cheer" size={72}>{tt('Mau latihan apa hari ini?')}</MascotTip>
      <section aria-label={tt('Pilih cara latihan')} className="pa-start-grid">
        {starters.map((o) => {
          const Icon = o.icon;
          return (
            <button key={o.key} type="button" className={clsx('card-link pa-start', o.primary && 'is-primary', o.reset && 'is-reset')} onClick={() => (o.reset ? onResetAll() : onStart(o.patch))}>
              <span className="pa-start-ic" aria-hidden><Icon size={24} /></span>
              <span className="min-w-0"><b className="card-title block">{o.title}</b><span className="meta block">{o.meta}</span></span>
            </button>
          );
        })}
      </section>
      <section aria-labelledby="pa-pilih-bab">
        <h2 id="pa-pilih-bab" className="section-title">{tt('Pilih bab')}</h2>
        {(S.ujian ? UJIAN.map((u) => ({ ...u, rows: stats.filter((x) => x.g.ujian === u.id) })).filter((x) => x.rows.length) : [{ id: '', judul: '', rows: stats }]).map((grp) => (
        <div key={grp.id || 'semua'} className="pa-ujian">
        {grp.judul && <h3 className="pa-ujian-h">{tt(grp.judul)}</h3>}
        <ol className="pa-chap-grid mt-3">
          {grp.rows.map(({ g, total: n, done: d }) => (
            <li key={g.id}>
              <button type="button" disabled={!n} className="card-link pa-chap-card pa-pick" onClick={() => onStart({ bab: g.id })}>
                <span className="pa-chap-no" aria-hidden>{g.id === 'farmakologi' ? 'Fk' : g.no}</span>
                <span className="min-w-0 flex-1 text-left">
                  <b className="card-title block">{g.title}</b>
                  <span className="pa-chap-stats meta">{tt('{0}/{1} soal', d, n)}</span>
                  <ProgressBar value={d} max={n || 1} className="mt-2 !h-1.5" label={`Progres ${g.title}`} />
                </span>
              </button>
            </li>
          ))}
        </ol>
        </div>
        ))}
      </section>
    </>
  );
}

// ---- Papan nomor: semua nomor bila ≤100 soal, selebihnya per halaman 50 nomor ----
function Papan({ list, pos, status, onPick }) {
  const { size, pages } = boardPages(list.length);
  const [page, setPage] = useState(boardPageOf(pos, list.length));
  useEffect(() => { setPage(boardPageOf(pos, list.length)); }, [pos, list.length]);
  const from = page * size;
  const slice = list.slice(from, from + size);
  return (
    <div className="card-quiet pa-board-wrap" role="group" aria-label={tt('Papan nomor soal')}>
      <div className="pa-board-head">
        <b className="text-sm">{tt('Nomor soal')}</b>
        <span className="pa-legend meta"><i className="is-benar" /> benar <i className="is-salah" /> salah <i /> belum</span>
      </div>
      <div className="pa-board">
        {slice.map((q, k) => {
          const i = from + k;
          return <button key={q.id} type="button" className={clsx('pa-board-n', `is-${status(q)}`, i === pos && 'is-now')} aria-current={i === pos ? 'true' : undefined} onClick={() => onPick(i)} aria-label={`Soal ${i + 1}, ${status(q)}`}>{i + 1}</button>;
        })}
      </div>
      {pages > 1 && (
        <div className="pa-board-pager">
          <button type="button" className="btn-ghost btn-sm" disabled={page === 0} onClick={() => setPage(page - 1)} aria-label={tt('Halaman nomor sebelumnya')}><ChevronLeft size={16} aria-hidden /></button>
          <span className="pa-board-range" aria-live="polite">Nomor {from + 1}–{Math.min(from + size, list.length)} dari {list.length}</span>
          <button type="button" className="btn-ghost btn-sm" disabled={page >= pages - 1} onClick={() => setPage(page + 1)} aria-label={tt('Halaman nomor berikutnya')}><ChevronRight size={16} aria-hidden /></button>
        </div>
      )}
    </div>
  );
}

export default function Soal() {
  const S = useSubject();
  const [sp, setSp] = useSearchParams();
  const index = usePaIndex().data;
  const prog = useProgress();
  const started = sp.get('mulai') === '1';
  const bab = sp.get('bab') || 'semua';
  const bagian = sp.get('bagian') || '';
  const ujian = S.ujian && ['UAB', 'UTB'].includes(sp.get('ujian')) ? sp.get('ujian') : '';
  const mode = MODES.some((m) => m.value === sp.get('mode')) ? sp.get('mode') : 'semua';
  const [pos, setPos] = useState(0);
  const [board, setBoard] = useState(false);
  const [round, setRound] = useState(0);

  const groups = useMemo(() => (index ? [...index.bab.map((b) => ({ id: b.id, title: b.judul, no: b.no, ujian: b.ujian, bagian: b.bagian, soalIds: b.soalIds || [] })), ...(index.farmakologi ? [{ id: 'farmakologi', title: 'Farmakologi', no: 25, bagian: [], soalIds: index.farmakologi.soalIds || [] }] : [])] : []), [index]);
  const ids = useMemo(() => (bab === 'semua' ? groups.filter((g) => !ujian || g.ujian === ujian).map((g) => g.id) : [bab]), [bab, groups, ujian]);
  const { loading, error, data } = useSoal(index && started ? ids : []);
  const all = useMemo(() => data.flatMap((d) => d.soal), [data]);
  const groupTitle = useMemo(() => Object.fromEntries(groups.map((g) => [g.id, g.title])), [groups]);
  const partTitle = useMemo(() => Object.fromEntries(groups.flatMap((g) => g.bagian.map((b) => [`${g.id}#${b.id}`, b.judul]))), [groups]);
  const byId = useMemo(() => Object.fromEntries(all.map((q) => [q.id, q])), [all]);

  // Antrean soal dibekukan saat filter berubah (bukan tiap jawaban), supaya mode "Belum"/"Salah" tidak melompat.
  const progRef = useRef(prog.data);
  progRef.current = prog.data;
  const want = sp.get('soal') || ''; // kembali dari halaman bab: buka lagi soal yang sama
  const queue = useMemo(() => {
    const scoped = filterSoal(all, { bagian: bab === 'semua' ? '' : bagian }, progRef.current);
    const shown = new Set(filterSoal(scoped, { mode }, progRef.current).map((q) => q.id));
    if (want) shown.add(want); // soal yang baru dijawab tetap ada walau filter "Belum"
    return scoped.filter((q) => shown.has(q.id)).map((q) => q.id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [all, bagian, mode, bab, round]);
  useEffect(() => { setPos(0); setBoard(false); }, [bab, bagian, mode, round, started]);
  useEffect(() => {
    if (!want || !queue.length) return;
    const i = queue.indexOf(want);
    if (i >= 0) setPos(i);
    const next = new URLSearchParams(sp); next.delete('soal'); setSp(next, { replace: true });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue]);
  const [confirm, setConfirm] = useState(null); // null | 'scope' | 'all'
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
    setSp(next, { replace: false });
  };
  const start = (patch) => {
    const next = new URLSearchParams();
    Object.entries(patch).forEach(([k, v]) => { if (v && v !== 'semua') next.set(k, v); });
    next.set('mulai', '1');
    setSp(next);
  };
  const back = () => setSp(new URLSearchParams());
  const go = (d) => setPos((p) => Math.max(0, Math.min(queue.length - 1, p + d)));
  const doReset = () => {
    const ids = confirm === 'all' ? groups.flatMap((g) => g.soalIds) : scope.map((q) => q.id);
    prog.resetAnswers(ids);
    setConfirm(null);
    if (confirm === 'scope') { if (mode !== 'semua') set({ mode: 'semua' }); setRound((r) => r + 1); setPos(0); }
  };

  useEffect(() => {
    if (!started) return undefined;
    const onKey = (e) => {
      if (e.target.closest?.('input, select, textarea, [role=dialog]') || e.metaKey || e.ctrlKey || e.altKey) return;
      if (e.key === 'ArrowRight') go(1); else if (e.key === 'ArrowLeft') go(-1);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [queue.length, started]);

  if (!index) return <PageLoader />;
  const parts = bab === 'semua' ? [] : (groups.find((g) => g.id === bab)?.bagian || []);
  const modes = MODES.map((m) => ({ ...m, label: m.value === 'belum' ? tt('Belum ({0})', pendingCount) : m.value === 'salah' ? tt('Salah ({0})', wrongCount) : tt('Semua ({0})', scope.length) }));
  const totalAll = index.bab.reduce((n, b) => n + b.jumlahSoal, 0) + (index.farmakologi?.jumlahSoal || 0);
  const scopeName = bab === 'semua' ? (ujian ? tt('Soal {0}', ujian) : tt('Semua bab')) : groupTitle[bab] || bab;
  const posNow = Math.min(pos, queue.length - 1);

  const nReset = confirm === 'all' ? groups.reduce((n, g) => n + groupStats(g.soalIds, prog.data).done, 0) : scopeStats.done;
  const confirmModal = (
    <Modal open={!!confirm} size="sm" onClose={() => setConfirm(null)} title={tt('Ulangi dari awal?')}
      footer={<><button type="button" className="btn-secondary" onClick={() => setConfirm(null)}>{tt('Batal')}</button><button type="button" className="btn-primary" onClick={doReset}>{tt('Ya, ulangi')}</button></>}>
      <p>{tt('{0} jawaban {1} akan dihapus, termasuk daftar soal yang salah. Setelah itu kamu bisa mengerjakannya lagi dari soal pertama.', nReset, confirm === 'all' ? tt('di semua bab') : tt('di {0}', scopeName))}</p>
    </Modal>
  );

  if (!started) {
    return (
      <div className="pa-soal-page">
        <header className="page-head">
          <Link to={S.base} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt(S.nama)}</Link>
          <h1 className="page-title mt-2">{tt('Latihan soal')}</h1>
          <p className="page-lead mt-2">{tt('{0} soal', totalAll)}</p>
        </header>
        <Mulai groups={groups} prog={prog} onStart={start} onResetAll={() => setConfirm('all')} />
        {confirmModal}
      </div>
    );
  }

  return (
    <div className="pa-soal-page">
      <header className="page-head">
        <button type="button" className="pa-back" onClick={back}><ArrowLeft size={16} aria-hidden /> {tt('Ganti pilihan soal')}</button>
        <h1 className="page-title mt-2">{tt('Latihan soal')}</h1>
        <p className="page-lead mt-2"><b>{scopeName}</b> · {tt('{0} soal', scope.length)}</p>
      </header>

      <section className="card pa-filter" aria-label={tt('Pilih soal')}>
        {(parts.length > 0) && (
          <label className="pa-field"><span className="label">{tt('Bagian')}</span>
            <select className="input" value={bagian} onChange={(e) => set({ bagian: e.target.value })}>
              <option value="">{tt('Semua bagian')}</option>
              {parts.map((b) => <option key={b.id} value={b.id}>{b.judul} ({tt('{0} soal', b.soal)})</option>)}
            </select>
          </label>
        )}
        <div>
          <p className="label">{tt('Tampilkan')}</p>
          <Segmented items={modes} value={mode} onChange={(v) => set({ mode: v })} label={tt('Filter status soal')} />
        </div>
        {mode === 'salah' && <p className="meta">{tt('Mode review: hanya soal yang pernah kamu jawab salah. Soal hilang dari daftar ini setelah kamu menjawabnya dengan benar.')}</p>}
        {!loading && scope.length > 0 && (
          <div>
            <ProgressBar value={scopeStats.done} max={scope.length} label={tt('{0} dari {1} soal dikerjakan', scopeStats.done, scope.length)} />
            <p className="meta mt-1.5">{scopeStats.done}/{scope.length} dikerjakan · benar {scopeStats.right} · salah {scopeStats.wrong}</p>
          </div>
        )}
        {!loading && scopeStats.done > 0 && (
          <button type="button" className="btn-secondary pa-reset" onClick={() => setConfirm('scope')}><RotateCcw size={16} aria-hidden /> {tt('Ulangi dari awal')}</button>
        )}
      </section>

      {error && <ErrorState onRetry={() => setRound((r) => r + 1)}>{error.message}</ErrorState>}
      {loading && <PageLoader />}
      {!loading && !error && !queue.length && (
        <EmptyState title={mode === 'salah' ? tt('Tidak ada soal yang salah') : mode === 'belum' ? tt('Semua soal di sini sudah kamu kerjakan') : tt('Belum ada soal')} action={<div className="flex flex-wrap justify-center gap-2">{scopeStats.done > 0 && <button type="button" className="btn-primary" onClick={() => setConfirm('scope')}><RotateCcw size={16} aria-hidden /> {tt('Ulangi dari awal')}</button>}{mode !== 'semua' ? <button type="button" className="btn-secondary" onClick={() => set({ mode: 'semua' })}>{tt('Lihat semua soal')}</button> : <button type="button" className="btn-secondary" onClick={back}>{tt('Pilih bab lain')}</button>}</div>}>
          {mode === 'salah' ? tt('Bagus. Soal yang kamu jawab salah akan muncul di sini untuk diulang.') : mode === 'belum' ? tt('Coba ulang yang salah, atau pilih bab lain.') : tt('Pilih bab atau bagian lain.')}
        </EmptyState>
      )}

      {!loading && !error && cur && (
        <div className="pa-soal-layout">
          <div className="pa-soal-main">
            <div className="pa-soal-nav" aria-label={tt('Navigasi soal')}>
              <button type="button" className="btn-secondary" onClick={() => go(-1)} disabled={pos === 0} aria-label={tt('Soal sebelumnya')}><ChevronLeft size={18} aria-hidden /> {tt('Sebelumnya')}</button>
              <button type="button" className="btn-ghost pa-soal-count" aria-expanded={board} onClick={() => setBoard((b) => !b)}><ClipboardList size={16} aria-hidden /> {posNow + 1} / {queue.length}</button>
              <button type="button" className="btn-secondary" onClick={() => go(1)} disabled={pos >= queue.length - 1} aria-label={tt('Soal berikutnya')}>{tt('Berikutnya')} <ChevronRight size={18} aria-hidden /></button>
            </div>
            <div className={clsx('pa-board-slot is-mobile', board && 'is-open')}>{board && <Papan list={queueList} pos={posNow} status={(q) => statusOf(q, prog.data)} onPick={(i) => { setPos(i); setBoard(false); }} />}</div>
            <SoalCard key={cur.id} raw={cur} pos={posNow} total={queue.length} groupTitle={bab === 'semua' ? groupTitle[cur.bab] : ''} partTitle={cur.subtopik ? partTitle[`${cur.bab}#${cur.subtopik}`] : ''} prog={prog} />
          </div>
          <aside className="pa-soal-side" aria-label={tt('Papan nomor')}>
            <Papan list={queueList} pos={posNow} status={(q) => statusOf(q, prog.data)} onPick={setPos} />
          </aside>
        </div>
      )}
      {confirmModal}
    </div>
  );
}
