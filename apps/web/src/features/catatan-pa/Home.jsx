// Pintu masuk Catatan Patologi Anatomi: pilihan mode belajar + daftar 24 bab.
import clsx from 'clsx';
import { BookOpen, ClipboardList, FlaskConical, Layers, Lock } from 'lucide-react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';
import { CardSkeleton, ErrorState, ProgressBar } from '@/components/ui';
import { useProgress, usePaIndex } from './paApi';
import { PA_BASE } from './paBase';

const MODES = [
  { key: 'bab', label: 'Bab', desc: 'Catatan bergambar per bagian', icon: BookOpen, to: '#bab' },
  { key: 'soal', label: 'Latihan soal', desc: 'Soal per bab, kunci dan pembahasan', icon: ClipboardList, to: `${PA_BASE}/soal`, route: true },
  { key: 'kartu', label: 'Flashcard', desc: 'Hafalkan istilah dan konsep', icon: Layers, to: `${PA_BASE}/flashcard`, route: true },
  { key: 'praktikum', label: 'Praktikum', desc: 'Lesi, foto, dan Spot Test', icon: FlaskConical, to: `${PA_BASE}/praktikum`, route: true },
];

export default function Home() {
  const { data, error, loading, reload } = usePaIndex();
  const prog = useProgress();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const bab = data?.bab || [];
  const totalSoal = bab.reduce((s, b) => s + b.jumlahSoal, 0) + (data?.farmakologi?.jumlahSoal || 0);
  return (
    <div className="pa-home">
      <header className="page-head">
        <p className="eyebrow mb-3"><Lock size={12} className="mr-1 inline" aria-hidden />Akses eksklusif FK Universitas Airlangga</p>
        <h1 className="page-title">Catatan Patologi Anatomi</h1>
        <p className="page-lead mt-3">
          {data ? `${bab.length} bab, ${totalSoal} soal latihan, dan praktikum P2–P6.` : 'Catatan interaktif per bab.'} Hanya untuk mahasiswa FK Universitas Airlangga, berbeda dari soal unggahan mahasiswa lain.
        </p>
      </header>

      <MascotTip mascot="kori" mood="wave" size={80}>Halo! Mulai dari <b>Bab</b> untuk membaca catatannya, lalu uji dirimu lewat <b>Latihan soal</b>, <b>Flashcard</b>, dan <b>Spot Test</b> di Praktikum.</MascotTip>

      <form role="search" className="pa-searchbox" onSubmit={(e) => { e.preventDefault(); nav(`${PA_BASE}/cari${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); }}>
        <label htmlFor="pa-home-q" className="sr-only">Cari di Catatan Patologi Anatomi</label>
        <Search size={18} aria-hidden className="pa-searchbox-ic" />
        <input id="pa-home-q" type="search" className="input" placeholder="Cari bab, istilah, atau lesi (mis. nekrosis)" value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search" />
      </form>

      <ul className="pa-modes" aria-label="Pilih cara belajar">
        {MODES.map((m) => {
          const Icon = m.icon;
          const body = (<><span className="pa-mode-ic" aria-hidden><Icon size={20} /></span><span className="min-w-0"><b>{m.label}</b><small>{m.desc}</small></span></>);
          return (
            <li key={m.key}>
              {m.route ? <Link to={m.to} className="card-link pa-mode">{body}</Link>
                : m.to
                ? <a href={m.to} className="card-link pa-mode">{body}</a>
                : <div className="card pa-mode is-soon" aria-disabled="true">{body}<span className="chip">Segera</span></div>}
            </li>
          );
        })}
      </ul>

      <section id="bab" className="pa-chapters" aria-labelledby="pa-bab-h">
        <h2 id="pa-bab-h" className="section-title">Bab</h2>
        {error && <ErrorState onRetry={reload}>{error.message}</ErrorState>}
        {loading && <div className="grid gap-3 sm:grid-cols-2"><CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton /></div>}
        {!loading && !error && (
          <ol className="pa-chap-grid">
            {bab.map((b) => {
              const done = prog.countPaham(b.id);
              return (
                <li key={b.id}>
                  <Link to={`${PA_BASE}/bab/${b.id}`} className="card-link pa-chap-card">
                    <span className="pa-chap-no" aria-hidden>{b.no}</span>
                    <span className="min-w-0 flex-1">
                      <b className="card-title block">{b.judul}</b>
                      {b.judulId && <span className="meta block">{b.judulId}</span>}
                      <span className="pa-chap-stats meta">{b.bagian.length} bagian · {b.jumlahSoal} soal</span>
                      <ProgressBar value={done} max={b.bagian.length} label={`Bab ${b.no}: ${done} dari ${b.bagian.length} bagian dipahami`} className={clsx('mt-2', 'pa-chap-bar')} />
                      <span className="meta">{done} dari {b.bagian.length} bagian paham</span>
                    </span>
                  </Link>
                </li>
              );
            })}
          </ol>
        )}
      </section>
    </div>
  );
}
