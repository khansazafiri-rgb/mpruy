// Layar mengerjakan soal di aplikasi: batang kemajuan di atas, satu soal, dan dok bawah yang memberi umpan balik.
// Hanya tampilan; semua data dan pengiriman jawaban tetap di pages/Runner.jsx.
import '@/styles/app-play.css';
import clsx from 'clsx';
import { ChevronLeft, ChevronRight, Clock, Flame, Grid3X3, Loader2, RotateCcw, Trophy, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Mascot from '@/components/Mascot';
import { useMascotsOn } from '@/components/MascotTip';
import { Alert } from '@/components/ui';
import { flowBack } from '@/lib/native';
import { clock, duration } from '@/lib/time';
import Confetti from './Confetti';

export default function AppRunner({ title, chapter, index, total, done, left, streak, learning, checked, result, checking, essay, error, saveStatus, onPrev, onNext, onCheck, onFinish, onExit, onGrid, line, children }) {
  const on = useMascotsOn();
  useEffect(() => { flowBack.current = onExit; return () => { flowBack.current = null; }; });
  const last = index === total - 1;
  const scored = checked && result?.scored !== false;
  const right = scored && result?.correct;
  const forward = last ? <button type="button" className="btn-primary app-cta" onClick={onFinish}>Selesai</button> : <button type="button" className="btn-primary app-cta" onClick={onNext}>Lanjut</button>;
  return (
    <div className="run">
      <header className="run-bar">
        <button type="button" className="flow-back" onClick={onExit} aria-label="Keluar dari pengerjaan"><X size={26} /></button>
        <div className="flow-progress" role="progressbar" aria-label="Soal terjawab" aria-valuemin={0} aria-valuemax={total} aria-valuenow={done}><span style={{ transform: `scaleX(${total ? done / total : 0})` }} /></div>
        {left !== null && <span className={clsx('run-time', left < 300 && 'is-low')} role="timer" aria-label={`Waktu tersisa ${clock(left)}`}><Clock size={16} aria-hidden />{clock(left)}</span>}
        {streak >= 2 && <span className="run-combo" key={streak} aria-label={`${streak} benar beruntun`}><Flame size={18} aria-hidden />{streak}</span>}
      </header>
      <main className="run-body">
        <div className="run-meta">
          <p className="min-w-0"><strong>Soal {index + 1} dari {total}</strong><small>{chapter || title}</small></p>
          <button type="button" onClick={onGrid}><Grid3X3 size={18} aria-hidden /> Daftar soal</button>
        </div>
        {children}
      </main>
      <div className={clsx('flow-dock run-dock', scored && (right ? 'is-right' : 'is-wrong'))}>
        <div className="run-dock-in">
          <Alert>{error}</Alert>
          {scored && (
            <div className="run-fb" role="status" key={index}>
              {right && <Confetti />}
              {on && <Mascot name={right ? 'kila' : 'nilo'} mood={right ? (streak >= 3 ? 'cheer' : 'happy') : 'think'} size={68} label="" />}
              <div><strong>{right ? 'Benar!' : 'Belum tepat'}</strong><p>{line}</p></div>
            </div>
          )}
          <div className="run-act">
            <button type="button" className="run-side" onClick={onPrev} disabled={index === 0} aria-label="Soal sebelumnya"><ChevronLeft size={24} /></button>
            {learning && !checked
              ? <button type="button" className="btn-primary app-cta" onClick={onCheck} disabled={checking}>{checking && <Loader2 size={18} className="animate-spin" />}{checking ? 'Memeriksa...' : essay ? 'Lihat kunci' : 'Cek jawaban'}</button>
              : forward}
            {learning && !checked && <button type="button" className="run-side" onClick={last ? onFinish : onNext} aria-label={last ? 'Selesaikan sesi' : 'Lewati soal ini'}><ChevronRight size={24} /></button>}
          </div>
          {!learning && <p className="run-save" role="status">{saveStatus}</p>}
        </div>
      </div>
    </div>
  );
}

function useCount(to) {
  const [n, setN] = useState(0);
  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { setN(to); return undefined; }
    let raf; const t0 = performance.now();
    const tick = (t) => { const p = Math.min(1, (t - t0) / 900); setN(to * (1 - (1 - p) ** 3)); if (p < 1) raf = requestAnimationFrame(tick); };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [to]);
  return n;
}

export function AppResult({ a, tip, sub, scoreText, wrongCount, onReview, onRetry, retrying, error }) {
  const on = useMascotsOn();
  const has = a.score !== null && a.score !== undefined;
  const n = useCount(has ? a.score : 0);
  return (
    <section className="res surface-forest">
      {has && a.score >= 80 && <Confetti count={28} />}
      {on && <Mascot name={tip.mascot} mood={tip.mood} size={112} label="" />}
      <div className="res-score" style={{ '--p': `${Math.max(0, Math.min(100, n))}%` }}><div><strong>{has ? scoreText(n >= a.score ? a.score : Math.round(n)) : scoreText(a.score)}</strong><small>skor</small></div></div>
      <h1>{a.title}</h1>
      <p className="res-sub">{sub}</p>
      <p className="res-tip">{tip.text}</p>
      <dl>
        <div><dt>Benar</dt><dd>{a.correctCount}/{a.scoredCount}</dd></div>
        <div><dt><Trophy size={13} aria-hidden /> Poin</dt><dd>+{a.points}</dd></div>
        <div><dt>Durasi</dt><dd>{duration(a.durationSec)}</dd></div>
      </dl>
      {a.flagged && <p className="res-flag">Waktu pengerjaan tidak wajar, poin tidak dihitung.</p>}
      <div className="res-act">
        <button type="button" className="btn btn-gold app-cta" onClick={onReview}>{wrongCount ? `Tinjau ${wrongCount} jawaban salah` : 'Tinjau pembahasan'}</button>
        <button type="button" className="btn btn-outline-light app-cta" onClick={onRetry} disabled={retrying}><RotateCcw size={17} aria-hidden /> {retrying ? 'Menyiapkan...' : 'Ulangi latihan'}</button>
        <Link to="/beranda" className="res-peek">Ke Beranda</Link>
      </div>
      <Alert>{error}</Alert>
    </section>
  );
}
