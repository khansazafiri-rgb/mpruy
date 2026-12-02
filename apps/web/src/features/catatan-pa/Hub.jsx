// Pilihan mata kuliah di dalam akses eksklusif kampus: tiap mata kuliah punya gambar sendiri, seperti halaman Mata kuliah.
import clsx from 'clsx';
import { BookOpenText, ClipboardList, Lock, Zap } from 'lucide-react';
import { Link } from 'react-router-dom';
import Illustration from '@/components/Illustration';
import MascotTip from '@/components/MascotTip';
import { ProgressBar } from '@/components/ui';
import { toneClass } from '@/lib/tone';
import { PA_BASE } from './paBase';
import { useProgress, usePaIndex } from './paApi';

// Satu entri per mata kuliah. `to` kosong = belum tayang ("Segera hadir"), jadi tidak bisa dibuka.
export const SUBJECTS = [
  { key: 'patologi-anatomi', name: 'Patologi Anatomi', art: 'patologi', to: PA_BASE, blurb: 'Bab bergambar, latihan soal, flashcard, praktikum, dan Spot Test.' },
  { key: 'patologi-klinik', name: 'Patologi Klinik', art: 'patologi-klinik', to: '', blurb: 'Catatan dan latihan soal sedang disiapkan.' },
];

export default function Hub() {
  const { data } = usePaIndex();
  const prog = useProgress();
  const soal = data ? data.bab.reduce((n, b) => n + b.jumlahSoal, 0) + (data.farmakologi?.jumlahSoal || 0) : 0;
  const done = Object.keys(prog.data?.jawab || {}).length;
  return (
    <div className="pa-hub">
      <header className="page-head">
        <p className="eyebrow mb-3"><Lock size={12} className="mr-1 inline" aria-hidden />Akses eksklusif FK Universitas Airlangga</p>
        <h1 className="page-title">Pilih mata kuliah</h1>
        <p className="page-lead mt-3">Catatan, latihan soal, dan praktikum yang hanya bisa dibuka mahasiswa FK Universitas Airlangga.</p>
      </header>
      <MascotTip mascot="kori" mood="wave" size={80}>Halo! Pilih mata kuliah yang mau kamu pelajari. Kemajuanmu tersimpan di akunmu.</MascotTip>
      <div className="subject-wall pa-hub-wall">
        {SUBJECTS.map((s) => {
          const ready = !!s.to;
          const body = (
            <>
              {!ready && <span className="subj-flag"><Lock size={12} aria-hidden /> Segera hadir</span>}
              <span className="sticker-tone subject-tile-art"><Illustration subject={{ slug: s.art }} className="h-full w-full" /></span>
              <span className="mt-3.5 flex items-start justify-between gap-2">
                <span className="font-display text-[18px] font-bold leading-snug text-ink">{s.name}</span>
                {ready && <span className="subject-go" aria-hidden><Zap size={16} /></span>}
              </span>
              <span className="mt-2 block text-[13px] font-semibold text-ink-muted">{s.blurb}</span>
              {ready && data && (
                <>
                  <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold text-ink-muted">
                    <span className="inline-flex items-center gap-1"><BookOpenText size={14} aria-hidden /> <b className="text-ink">{data.bab.length}</b> bab</span>
                    <span className="inline-flex items-center gap-1"><ClipboardList size={14} aria-hidden /> <b className="text-ink">{done}</b>/{soal} soal</span>
                  </span>
                  <ProgressBar value={done} max={soal || 1} className="tone-track mt-2.5 !h-2" color="tone-fill" label={`Progres soal ${s.name}`} />
                </>
              )}
              <span className="mt-3 block text-[13px] font-bold text-brand">{ready ? 'Buka' : 'Belum tersedia'}</span>
            </>
          );
          const cls = clsx('subject-tile card-chunky tone-surface group text-left', toneClass(s.art), !ready && 'is-soon');
          return ready
            ? <Link key={s.key} to={s.to} className={cls}>{body}</Link>
            : <div key={s.key} className={cls} aria-disabled="true">{body}</div>;
        })}
      </div>
    </div>
  );
}
