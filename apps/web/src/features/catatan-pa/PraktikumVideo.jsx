// Praktikum berbasis video (Patologi Klinik): daftar modul, lalu satu halaman per modul berisi
// Video -> Materi pembahasan -> Post-test -> Flashcard. Isi modul = folder di content/catatan-pk-praktikum (lihat README_FORMAT.md di sana).
import clsx from 'clsx';
import { AlertTriangle, ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Clapperboard, ClipboardList, Clock, Layers, PlayCircle, RotateCcw, Video, XCircle } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import FlashcardDeck from '@/components/FlashcardDeck';
import MascotTip from '@/components/MascotTip';
import { OptionList } from '@/components/QuestionView';
import RichContent from '@/components/RichContent';
import { EmptyState, ErrorState, PageLoader, ProgressBar } from '@/components/ui';
import { useApi } from '@/lib/useApi';
import { PRAKTIKUM_UJI, praktikumVideoBoleh } from '@/lib/visibility';
import { DataTable, Figure, Kotak, Rich } from './Blocks';
import Visual from './Visuals';
import { mkUrl, usePaIndex, useProgress, useSubject } from './paApi';
import { useContentLang, withLang } from './paLang';
import { toQuestion } from './paSoal';
import { tt } from './paText';
import VideoPlayer from './VideoPlayer';
import { firstUnanswered, formatDetik, formatDurasi, modulImagePath, postTestStats, SELESAI_BAB, skorLabel } from './praktikumVideo';

const answeredIn = (jawab, modulId) => Object.keys(jawab || {}).filter((k) => k.startsWith(`${modulId}-`)).length;

// ---- Daftar modul ----
export function PraktikumVideoList() {
  const S = useSubject();
  const [lang] = useContentLang();
  const prog = useProgress();
  const { data, error, loading, reload } = useApi(withLang(`catatan/${S.mk}/praktikum-video`, lang));
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const list = (data?.modul || []).filter((m) => praktikumVideoBoleh(m.id));
  return (
    <div className="pa-home">
      <header className="page-head">
        <Link to={S.base} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt(S.nama)}</Link>
        <h1 className="page-title mt-2">Praktikum</h1>
        <p className="page-lead mt-2">{tt('Video praktikum, materi pembahasan, post-test, dan flashcard dalam satu halaman.')}</p>
      </header>
      {list.length === 0 ? (
        <EmptyState icon={Clapperboard} title={tt('Belum ada modul praktikum')}>{tt('Modul praktikum akan muncul di sini begitu ditambahkan.')}</EmptyState>
      ) : (
        <>
          <MascotTip mascot="nilo" mood="think" size={72}>{tt('Pilih satu praktikum.')}</MascotTip>
          <ol className="pa-chap-grid pv-list">
            {list.map((m) => {
              const selesai = prog.isPaham(SELESAI_BAB, m.id);
              const done = answeredIn(prog.data.jawab, m.id);
              return (
                <li key={m.id}>
                  <Link to={`${S.base}/praktikum/${m.id}`} className="card-link pa-chap-card pv-card">
                    <span className="pa-chap-no" aria-hidden>{selesai ? <CheckCircle2 size={18} /> : m.no}</span>
                    <span className="min-w-0 flex-1">
                      <b className="card-title block">{m.judul}</b>
                      <span className="meta block">{m.ringkas}</span>
                      <span className="pa-chap-stats meta pv-meta">
                        <span><Clock size={13} aria-hidden /> {formatDurasi(m.durasiDetik)}</span>
                        <span><ClipboardList size={13} aria-hidden /> {tt('{0} soal', m.jumlahSoal)}{done ? ` · ${done}/${m.jumlahSoal}` : ''}</span>
                        <span><Layers size={13} aria-hidden /> {tt('{0} kartu', m.jumlahKartu)}</span>
                      </span>
                      {selesai && <span className="chip chip-brand mt-2">{tt('Selesai')}</span>}
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        </>
      )}
    </div>
  );
}

// ---- Pemutar video ----
// Hanya ada di build `--mode uji-praktikum`: memaksa pratinjau garis waktu gagal (alamat berkas yang tidak ada -> 404 sungguhan),
// supaya cadangan "cap waktu saja" bisa diuji di HP tanpa alat pengembang. Di build biasa tidak ikut sama sekali.
const UJI_PRATINJAU = [['normal', 'Normal'], ['sprite', 'Gambar gagal'], ['vtt', 'VTT gagal']];
const rusak = (url) => url.replace(/\/thumbs\.(jpg|vtt)/, '/thumbs-uji-hilang.$1');

function PanelUji({ pilihan, onPilih, adaThumbs }) {
  const elemen = !!(document.fullscreenEnabled || document.webkitFullscreenEnabled);
  return (
    <div className="pv-uji" data-testid="pv-uji">
      <b>Build uji</b>
      <span>Layar penuh: {elemen ? 'kontrol MedCoel' : 'bawaan iOS'} · Thumbnail dari server: {adaThumbs ? 'ada' : 'tidak ada'}</span>
      <div role="group" aria-label="Uji pratinjau">
        {UJI_PRATINJAU.map(([k, label]) => <button key={k} type="button" className="chip" aria-pressed={pilihan === k} onClick={() => onPilih(k)}>{label}</button>)}
      </div>
    </div>
  );
}

function Player({ modul, videoRef, onReload }) {
  const { mk } = useSubject();
  const m = modul.media || {};
  const [failed, setFailed] = useState(false);
  const [uji, setUji] = useState('normal');
  useEffect(() => { setFailed(false); }, [m.video]);
  const adaThumbs = !!(m.thumbs && m.thumbsVtt);
  let thumbs = adaThumbs ? mkUrl(mk, m.thumbs) : undefined;
  let thumbsVtt = adaThumbs ? mkUrl(mk, m.thumbsVtt) : undefined;
  if (PRAKTIKUM_UJI && adaThumbs && uji === 'sprite') thumbs = rusak(thumbs);
  if (PRAKTIKUM_UJI && adaThumbs && uji === 'vtt') thumbsVtt = rusak(thumbsVtt);
  return (
    <div className="pv-player">
      <div className="pv-stage">
        {failed ? (
          <div className="pv-fail" role="alert">
            <AlertTriangle size={22} aria-hidden />
            <p>{tt('Video belum bisa diputar. Tautannya mungkin sudah kedaluwarsa atau koneksimu terputus.')}</p>
            <button type="button" className="btn-primary btn-sm" onClick={() => { setFailed(false); onReload(); }}><RotateCcw size={15} aria-hidden /> {tt('Muat ulang video')}</button>
          </div>
        ) : (
          // key = alamat bertoken: muat ulang data (token baru) memasang ulang pemutar
          <VideoPlayer key={`${m.video}|${uji}`} src={mkUrl(mk, m.video)} poster={m.poster ? mkUrl(mk, m.poster) : undefined} subtitle={m.subtitle ? mkUrl(mk, m.subtitle) : undefined}
            thumbs={thumbs} thumbsVtt={thumbsVtt}
            durasi={modul.video.durasiDetik} title={`${tt('Video praktikum')}: ${modul.judul}`} videoRef={videoRef} onError={() => setFailed(true)} />
        )}
      </div>
      <p className="meta pv-player-note"><Clock size={13} aria-hidden /> {formatDetik(modul.video.durasiDetik)} · {tt('Ketuk tombol "Putar dari" pada materi untuk melompat ke bagian video yang dibahas.')}</p>
      {PRAKTIKUM_UJI && <PanelUji pilihan={uji} onPilih={setUji} adaThumbs={adaThumbs} />}
    </div>
  );
}

// ---- Materi pembahasan ----
function Blok({ b, modulId }) {
  if (b.tipe === 'teks') return <Rich text={b.isi} />;
  if (b.tipe === 'gambar') return <Figure src={modulImagePath(modulId, b.file)} size={b.w && b.h ? { w: b.w, h: b.h } : undefined} meta={{ alt: b.alt, caption: b.caption, lihat: b.lihat }} />;
  if (b.tipe === 'tabel') return <DataTable t={b} />;
  if (b.tipe === 'kotak') return <Kotak k={{ jenis: b.jenis, isi: b.isi }} />;
  if (b.tipe === 'visual') return <Visual spec={{ ...b.spec, modul: modulId }} />;
  return null;
}

function Materi({ modul, onSeek }) {
  return (
    <div className="pv-materi">
      {modul.materi.map((s) => (
        <article key={s.id} id={`pv-m-${s.id}`} className="card pv-sec">
          <header className="pv-sec-head">
            <h3 className="pv-sec-h">{s.judul}</h3>
            {s.detik != null && (
              <button type="button" className="btn-secondary btn-sm pv-seek" onClick={() => onSeek(s.detik)} aria-label={`${tt('Putar dari')} ${formatDetik(s.detik)}: ${s.judul}`}>
                <PlayCircle size={15} aria-hidden /> {tt('Putar dari {0}', formatDetik(s.detik))}
              </button>
            )}
          </header>
          <div className="pv-sec-body">{s.blok.map((b, i) => <Blok key={i} b={b} modulId={modul.id} />)}</div>
        </article>
      ))}
    </div>
  );
}

// ---- Post-test: satu soal per layar, jawaban tersimpan di akun (sama dengan Latihan soal) ----
function PostTest({ modul }) {
  const prog = useProgress();
  const soal = modul.posttest.soal;
  const jawab = prog.data.jawab;
  const stats = postTestStats(soal, jawab);
  const [i, setI] = useState(0);
  const [pick, setPick] = useState('');
  const [view, setView] = useState('soal'); // soal | hasil
  const started = useRef(false);
  // Progres dimuat dari server setelah halaman tampil: lompat ke soal pertama yang belum dijawab satu kali saja.
  useEffect(() => {
    if (started.current || prog.synced === 'loading') return;
    started.current = true;
    const s = postTestStats(soal, prog.data.jawab);
    if (s.selesai) setView('hasil'); else setI(firstUnanswered(soal, prog.data.jawab));
  }, [prog.synced, prog.data.jawab, soal]);

  const raw = soal[i];
  const q = useMemo(() => toQuestion(raw), [raw]);
  const saved = jawab[raw.id] || '';
  const revealed = !!saved;
  const correct = revealed && saved === raw.kunci;
  const go = (n) => { setI(n); setPick(''); setView('soal'); };
  const restart = () => { prog.resetAnswers(soal.map((x) => x.id)); go(0); };

  if (view === 'hasil') {
    const label = skorLabel(stats.skor);
    return (
      <section className="card pv-hasil" aria-live="polite" aria-label={tt('Hasil post-test')}>
        <h3 className="section-title">{tt('Hasil post-test')}</h3>
        <p className="pa-spot-score"><b>{stats.benar}</b> {tt('dari {0} benar', stats.total)} <span className="meta">({stats.skor}%)</span></p>
        <MascotTip mascot={label === 'rendah' ? 'nilo' : 'kila'} mood={label === 'rendah' ? 'think' : 'cheer'} size={64}>
          {label === 'tinggi' ? tt('Mantap! Kamu sudah menguasai praktikum ini.') : label === 'cukup' ? tt('Lumayan. Cek lagi soal yang salah, lalu ulangi video bagian terkait.') : tt('Tidak apa-apa. Tonton ulang videonya, baca pembahasan, lalu coba post-test lagi.')}
        </MascotTip>
        <ol className="pv-qnav" aria-label={tt('Ringkasan jawaban')}>
          {soal.map((x, n) => {
            const a = jawab[x.id]; const ok = a && a === x.kunci;
            return <li key={x.id}><button type="button" className={clsx('pv-qdot', ok ? 'is-ok' : a ? 'is-bad' : '')} onClick={() => go(n)} aria-label={`${tt('Soal')} ${n + 1}: ${ok ? tt('benar') : a ? tt('salah') : tt('belum dijawab')}`}>{n + 1}</button></li>;
          })}
        </ol>
        <div className="pa-soal-actions">
          <button type="button" className="btn-primary" onClick={restart}><RotateCcw size={16} aria-hidden /> {tt('Ulangi post-test')}</button>
          <button type="button" className="btn-ghost" onClick={() => go(firstUnanswered(soal, jawab))}>{tt('Tinjau soal')}</button>
        </div>
      </section>
    );
  }

  const last = i + 1 >= soal.length;
  return (
    <article className="card question-card pa-soal pv-soal" aria-labelledby={`pv-q-${raw.id}`}>
      <ol className="pv-qnav" aria-label={tt('Pilih nomor soal')}>
        {soal.map((x, n) => {
          const a = jawab[x.id]; const ok = a && a === x.kunci;
          return <li key={x.id}><button type="button" className={clsx('pv-qdot', n === i && 'is-now', ok ? 'is-ok' : a ? 'is-bad' : '')} onClick={() => go(n)} aria-current={n === i ? 'step' : undefined} aria-label={`${tt('Soal')} ${n + 1}${a ? `: ${ok ? tt('benar') : tt('salah')}` : ''}`}>{n + 1}</button></li>;
        })}
      </ol>
      <div className="question-meta flex flex-wrap items-center gap-2">
        <div className="question-number" id={`pv-q-${raw.id}`}><span>{String(i + 1).padStart(2, '0')}</span><span className="text-sm font-semibold">{tt('Soal')} {i + 1}<span className="font-normal text-ink-muted"> {tt('dari {0}', soal.length)}</span></span></div>
      </div>
      <div className="question-stem"><RichContent value={raw.stem} /></div>
      <div className="mt-4"><OptionList q={q} value={revealed ? saved : pick} onChange={setPick} revealed={revealed} disabled={revealed} /></div>
      {!revealed && (
        <div className="pa-soal-actions">
          <button type="button" className="btn-primary" disabled={!pick} onClick={() => prog.answer(raw.id, pick, pick === raw.kunci)}>{tt('Periksa jawaban')}</button>
          {!pick && <span className="meta">{tt('Pilih satu jawaban dulu.')}</span>}
        </div>
      )}
      {revealed && (
        <>
          <p className={clsx('answer-status mt-5 flex items-center gap-2 rounded-xl px-4 py-3 text-sm font-semibold', correct ? 'bg-brand-soft text-brand-dark' : 'bg-coral-soft text-coral')} role="status">
            {correct ? <CheckCircle2 size={20} aria-hidden /> : <XCircle size={20} aria-hidden />}
            {correct ? tt('Jawabanmu benar.') : tt('Belum tepat. Kuncinya {0}.', raw.kunci)}
          </p>
          {q.explanation && (
            <section className="question-explanation">
              <h4 className="mb-2 font-display text-base font-semibold">{tt('Pembahasan')}</h4>
              <RichContent value={q.explanation} />
            </section>
          )}
          <div className="pa-soal-actions">
            <button type="button" className="btn-primary" onClick={() => (last ? setView('hasil') : go(i + 1))}>{last ? tt('Lihat hasil') : tt('Soal berikutnya')} <ArrowRight size={16} aria-hidden /></button>
            <button type="button" className="btn-secondary" onClick={() => { setPick(''); prog.resetAnswer(raw.id); }}><RotateCcw size={16} aria-hidden /> {tt('Kerjakan ulang')}</button>
          </div>
        </>
      )}
    </article>
  );
}

// ---- Flashcard modul ----
function Kartu({ modul }) {
  const cards = useMemo(() => modul.flashcard.map((c, n) => ({ id: `${modul.id}#${n}`, front: c.depan, back: c.belakang, ctx: modul.judul })), [modul]);
  return (
    <FlashcardDeck key={modul.id} cards={cards} chapterKey={`pk.praktikum.${modul.id}`}
      finish={({ restart, total }) => (
        <div className="card-quiet p-4 text-center">
          <MascotTip mascot="kila" mood="cheer" size={72} layout="stack">{tt('Semua {0} kartu sudah hafal. Hebat!', total)}</MascotTip>
          <button type="button" className="btn-secondary btn-sm mt-3" onClick={restart}><RotateCcw size={15} aria-hidden /> {tt('Ulangi dari awal')}</button>
        </div>
      )} />
  );
}

// ---- Bab terkait (opsional) ----
function BabTerkait({ ids }) {
  const S = useSubject();
  const { data } = usePaIndex();
  const judul = (id) => data?.bab.find((b) => b.id === id)?.judul || id;
  if (!ids?.length) return null;
  return (
    <nav className="pv-related" aria-label={tt('Bab terkait')}>
      <p className="label">{tt('Baca bab terkait')}</p>
      <ul>{ids.map((id) => <li key={id}><Link to={`${S.base}/bab/${id}`} className="btn-secondary btn-sm"><BookOpen size={15} aria-hidden /> {judul(id)}</Link></li>)}</ul>
    </nav>
  );
}

// ---- Satu modul ----
// huruf kecil: plugin bilingual (i18n/compile.mjs) menyisipkan hook ke fungsi berawalan kapital, helper ini bukan komponen
const bagianModul = () => [
  { id: 'pv-video', label: 'Video', icon: Video },
  { id: 'pv-materi', label: tt('Materi'), icon: BookOpen },
  { id: 'pv-posttest', label: 'Post-test', icon: ClipboardList },
  { id: 'pv-flashcard', label: 'Flashcard', icon: Layers },
];

export function PraktikumVideoModul() {
  const S = useSubject();
  const { id } = useParams();
  const [lang] = useContentLang();
  const prog = useProgress();
  const videoRef = useRef(null);
  const { data, error, reload } = useApi(withLang(`catatan/${S.mk}/praktikum-video/${id}`, lang));
  if (error?.status === 404 || !praktikumVideoBoleh(id)) {
    return <EmptyState icon={Clapperboard} title={tt('Modul praktikum tidak ditemukan')} action={<Link to={`${S.base}/praktikum`} className="btn-primary">{tt('Semua praktikum')}</Link>}>{tt('Modul ini belum ada atau sudah dipindahkan.')}</EmptyState>;
  }
  if (error) return <ErrorState onRetry={reload}>{error.message || tt('Modul belum bisa dimuat.')}</ErrorState>;
  if (!data || data.id !== id) return <PageLoader />; // data modul sebelumnya masih ada selama modul baru dimuat
  const selesai = prog.isPaham(SELESAI_BAB, data.id);
  const stats = postTestStats(data.posttest.soal, prog.data.jawab);
  const seek = (detik) => {
    const v = videoRef.current;
    if (!v) return;
    v.scrollIntoView({ block: 'center', behavior: 'smooth' });
    const play = () => { v.currentTime = detik; v.play().catch(() => {}); };
    if (v.readyState >= 1) play(); else { v.addEventListener('loadedmetadata', play, { once: true }); v.load(); }
  };
  const jump = (target) => document.getElementById(target)?.scrollIntoView({ block: 'start', behavior: 'smooth' });
  return (
    <div className="pv-modul">
      <header className="page-head">
        <Link to={`${S.base}/praktikum`} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt('Semua praktikum')}</Link>
        <p className="eyebrow mt-3">Praktikum {data.no}</p>
        <h1 className="page-title">{data.judul}</h1>
        <p className="page-lead mt-2">{data.ringkas}</p>
        <p className="pa-chap-stats meta pv-meta mt-3">
          <span><Clock size={13} aria-hidden /> {formatDurasi(data.video.durasiDetik)}</span>
          <span><BookOpen size={13} aria-hidden /> {tt('{0} bagian', data.materi.length)}</span>
          <span><ClipboardList size={13} aria-hidden /> {tt('{0} soal', data.posttest.soal.length)}</span>
          <span><Layers size={13} aria-hidden /> {tt('{0} kartu', data.flashcard.length)}</span>
        </p>
      </header>

      <nav className="pv-nav" aria-label={tt('Isi modul')}>
        {bagianModul().map((s) => { const Icon = s.icon; return <button key={s.id} type="button" className="chip pv-nav-chip" onClick={() => jump(s.id)}><Icon size={14} aria-hidden /> {s.label}</button>; })}
      </nav>

      <section id="pv-video" className="pv-block" aria-labelledby="pv-video-h">
        <h2 id="pv-video-h" className="section-title">Video</h2>
        <Player modul={data} videoRef={videoRef} onReload={reload} />
      </section>

      <section id="pv-materi" className="pv-block" aria-labelledby="pv-materi-h">
        <h2 id="pv-materi-h" className="section-title">{tt('Materi pembahasan')}</h2>
        <Materi modul={data} onSeek={seek} />
        <BabTerkait ids={data.bab} />
      </section>

      <section id="pv-posttest" className="pv-block" aria-labelledby="pv-posttest-h">
        <h2 id="pv-posttest-h" className="section-title">Post-test</h2>
        <ProgressBar value={stats.done} max={stats.total} label={`Post-test: ${stats.done} dari ${stats.total} soal dijawab`} className="pa-chap-bar" />
        <PostTest key={data.id} modul={data} />
      </section>

      <section id="pv-flashcard" className="pv-block" aria-labelledby="pv-flashcard-h">
        <h2 id="pv-flashcard-h" className="section-title">Flashcard</h2>
        <Kartu key={data.id} modul={data} />
      </section>

      <div className="card pv-finish">
        <button type="button" className={selesai ? 'btn-secondary' : 'btn-primary'} aria-pressed={selesai} onClick={() => prog.togglePaham(SELESAI_BAB, data.id)}>
          <CheckCircle2 size={18} aria-hidden /> {selesai ? tt('Ditandai selesai (ketuk untuk batal)') : tt('Tandai praktikum ini selesai')}
        </button>
      </div>
    </div>
  );
}
