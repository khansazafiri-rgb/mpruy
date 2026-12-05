// Pilihan mata kuliah di dalam akses eksklusif kampus: tiap mata kuliah punya gambar sendiri, seperti halaman Mata kuliah.
import clsx from 'clsx';
import { BookOpenText, ClipboardList, Lock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Illustration from '@/components/Illustration';
import MascotTip from '@/components/MascotTip';
import { ProgressBar } from '@/components/ui';
import { toneClass } from '@/lib/tone';
import { useApi } from '@/lib/useApi';
import { SUBJECT_LIST } from './paBase';
import { useCatatanIndex } from './paApi';
import '@/styles/skimming.css';

function Tile({ s }) {
  const { data, error } = useCatatanIndex(s.mk);
  const prog = useApi(`catatan/${s.mk}/progres`);
  const soal = data ? data.bab.reduce((n, b) => n + b.jumlahSoal, 0) + (data.farmakologi?.jumlahSoal || 0) : 0;
  const done = Object.keys(prog.data?.jawab || {}).length;
  const cls = clsx('subject-tile card-chunky tone-surface group text-left', toneClass(s.art));
  const body = (
    <>
      <span className="sticker-tone subject-tile-art"><Illustration subject={{ slug: s.art }} className="h-full w-full" /></span>
      <span className="mt-3.5 flex items-start justify-between gap-2">
        <span className="font-display text-[18px] font-bold leading-snug text-ink">{s.nama}</span>
        <span className="subject-go" aria-hidden><Zap size={16} /></span>
      </span>
      <span className="mt-2 block text-[13px] font-semibold text-ink-muted">{s.blurb}</span>
      {data && (
        <>
          <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold text-ink-muted">
            <span className="inline-flex items-center gap-1"><BookOpenText size={14} aria-hidden /> <b className="text-ink">{data.bab.length}</b> bab</span>
            <span className="inline-flex items-center gap-1"><ClipboardList size={14} aria-hidden /> <b className="text-ink">{done}</b>/{soal} soal</span>
          </span>
          <ProgressBar value={done} max={soal || 1} className="tone-track mt-2.5 !h-2" color="tone-fill" label={`Progres soal ${s.nama}`} />
        </>
      )}
      <span className="mt-3 block text-[13px] font-bold text-brand">Buka</span>
    </>
  );
  if (error) {
    return <div className={clsx(cls, 'is-soon')} aria-disabled="true"><span className="subj-flag"><Lock size={12} aria-hidden /> Belum tersedia</span>{body}</div>;
  }
  return <Link to={s.base} className={cls}>{body}</Link>;
}

export default function Hub() {
  return (
    <div className="pa-hub">
      <header className="page-head">
        <p className="eyebrow mb-3"><Lock size={12} className="mr-1 inline" aria-hidden />Akses eksklusif FK Universitas Airlangga</p>
        <h1 className="page-title">Pilih mata kuliah</h1>
        
      </header>
      <div className="skim-hub-banner"><div><strong>Skimming & latihan satu halaman</strong><span>PA, PK dengan tabulasi PDF, serta Farmakologi UTB dan UAB.</span></div><Link to="/catatan-pa/skimming">Pilih paket →</Link></div>
      <MascotTip mascot="kori" mood="wave" size={80}>Mau belajar apa hari ini?</MascotTip>
      <div className="subject-wall pa-hub-wall">
        {SUBJECT_LIST.map((s) => <Tile key={s.mk} s={s} />)}
      </div>
    </div>
  );
}

