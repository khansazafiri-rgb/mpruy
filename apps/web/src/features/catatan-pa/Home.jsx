// Pintu masuk satu mata kuliah (PA atau PK): pilihan mode belajar + daftar bab.
import clsx from 'clsx';
import { BookOpen, Clapperboard, ClipboardList, FlaskConical, Layers, ListChecks, Lock, Microscope } from 'lucide-react';
import { Search } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';
import { CardSkeleton, ErrorState, ProgressBar } from '@/components/ui';
import { praktikumVideoBoleh } from '@/lib/visibility';
import { useProgress, usePaIndex, useSubject } from './paApi';
import { UJIAN } from './paBase';
import { tt } from './paText';

// Ubin pilihan belajar: ikon besar + nama + hitungan singkat (tanpa kalimat penjelasan).
const modesOf = (S, n) => [
  { key: 'bab', label: tt('Bab'), n: n.bab ? tt('{0} bab', n.bab) : '', icon: BookOpen, to: '#bab' },
  { key: 'soal', label: tt('Latihan soal'), n: n.soal ? tt('{0} soal', n.soal) : '', icon: ClipboardList, to: `${S.base}/soal`, route: true },
  { key: 'kartu', label: 'Flashcard', n: n.kartu ? tt('{0} kartu', n.kartu) : '', icon: Layers, to: `${S.base}/flashcard`, route: true },
  { key: 'skim', label: 'Skimming', n: S.mk === 'fk' ? 'UTB · UAB' : tt('Satu halaman'), icon: ListChecks, to: `${S.base}/skimming`, route: true },
  ...(S.praktikum ? [{ key: 'praktikum', label: 'Praktikum', n: n.prak ? tt('{0} modul', n.prak) : '', icon: FlaskConical, to: `${S.base}/praktikum`, route: true }] : []),
  // Praktikum video (PK): ubin aktif bila sudah ada modul; sebelum itu tampil "Segera".
  ...(S.praktikumVideo ? [{ key: 'praktikum-video', label: 'Praktikum', n: n.pv ? tt('{0} modul', n.pv) : '', icon: Clapperboard, to: n.pv ? `${S.base}/praktikum` : '', route: n.pv > 0 }] : []),
  ...(S.mk === 'pa' && S.praktikum ? [{ key: 'ujian-prak', label: tt('Ujian praktikum'), n: tt('{0} soal bergambar', 156), icon: Microscope, to: `${S.base}/skimming/praktikum`, route: true }] : []),
];

export default function Home() {
  const S = useSubject();
  const { data, error, loading, reload } = usePaIndex();
  const prog = useProgress();
  const nav = useNavigate();
  const [q, setQ] = useState('');
  const bab = data?.bab || [];
  const totalSoal = bab.reduce((s, b) => s + b.jumlahSoal, 0) + (data?.farmakologi?.jumlahSoal || 0);
  const MODES = modesOf(S, { bab: bab.length, soal: totalSoal, kartu: bab.reduce((s, b) => s + (b.jumlahKartu || 0), 0), prak: (data?.praktikum || []).length, pv: (data?.praktikumVideo || []).filter((m) => praktikumVideoBoleh(m.id)).length });
  return (
    <div className="pa-home">
      <header className="page-head">
        <p className="eyebrow mb-3"><Lock size={12} className="mr-1 inline" aria-hidden />{tt('Akses eksklusif FK Universitas Airlangga')}</p>
        <h1 className="page-title">{tt('Catatan {0}', tt(S.nama))}</h1>
        <p className="page-lead mt-3">{data ? tt('{0} bab · {1} soal', bab.length, totalSoal) : tt('Memuat…')}</p>
      </header>

      <MascotTip mascot="kori" mood="wave" size={72}>{tt('Mau belajar apa hari ini?')}</MascotTip>

      <form role="search" className="pa-searchbox" onSubmit={(e) => { e.preventDefault(); nav(`${S.base}/cari${q.trim() ? `?q=${encodeURIComponent(q.trim())}` : ''}`); }}>
        <label htmlFor="pa-home-q" className="sr-only">{tt('Cari di Catatan {0}', tt(S.nama))}</label>
        <Search size={18} aria-hidden className="pa-searchbox-ic" />
        <input id="pa-home-q" type="search" className="input" placeholder={S.praktikum ? tt('Cari bab, istilah, atau lesi (mis. nekrosis)') : tt('Cari bab atau istilah (mis. anemia)')} value={q} onChange={(e) => setQ(e.target.value)} autoComplete="off" enterKeyHint="search" />
      </form>

      <ul className="pa-modes is-tiles" aria-label={tt('Pilih cara belajar')}>
        {MODES.map((m) => {
          const Icon = m.icon;
          const body = (<><span className="pa-mode-ic" aria-hidden><Icon size={26} /></span><b>{m.label}</b>{m.n && <small>{m.n}</small>}</>);
          return (
            <li key={m.key}>
              {m.route ? <Link to={m.to} className="card-link pa-mode">{body}</Link>
                : m.to
                ? <a href={m.to} className="card-link pa-mode">{body}</a>
                : <div className="card pa-mode is-soon" aria-disabled="true">{body}<span className="chip">{tt('Segera')}</span></div>}
            </li>
          );
        })}
      </ul>

      <section id={tt('bab')} className="pa-chapters" aria-labelledby="pa-bab-h">
        <h2 id="pa-bab-h" className="section-title">{tt('Bab')}</h2>
        {error && <ErrorState onRetry={reload}>{error.message}</ErrorState>}
        {loading && <div className="grid gap-3 sm:grid-cols-2"><CardSkeleton /><CardSkeleton /><CardSkeleton /><CardSkeleton /></div>}
        {!loading && !error && (
          <>
            {(S.ujian ? UJIAN.map((u) => ({ ...u, list: bab.filter((b) => b.ujian === u.id) })).filter((g) => g.list.length) : [{ id: '', judul: '', list: bab }]).map((g) => (
              <div key={g.id || 'semua'} className="pa-ujian">
                {g.judul && <h3 className="pa-ujian-h">{tt(g.judul)} <span className="meta">({tt('{0} bab', g.list.length)})</span></h3>}
                <ol className="pa-chap-grid">
                  {g.list.map((b) => {
                    const done = prog.countPaham(b.id);
                      return (
                        <li key={b.id}>
                          <Link to={`${S.base}/bab/${b.id}`} className="card-link pa-chap-card">
                            <span className="pa-chap-no" aria-hidden>{b.no}</span>
                            <span className="min-w-0 flex-1">
                              <b className="card-title block">{b.judul}</b>
                              {b.judulId && <span className="meta block">{b.judulId}</span>}
                              <span className="pa-chap-stats meta">{tt('{0} bagian · {1} soal', b.bagian.length, b.jumlahSoal)}</span>
                              <ProgressBar value={done} max={b.bagian.length} label={`Bab ${b.no}: ${done} dari ${b.bagian.length} bagian dipahami`} className={clsx('mt-2', 'pa-chap-bar')} />
                              <span className="meta">{done} dari {b.bagian.length} bagian paham</span>
                            </span>
                          </Link>
                        </li>
                    );
                  })}
                </ol>
              </div>
            ))}
          </>
        )}
      </section>
    </div>
  );
}
