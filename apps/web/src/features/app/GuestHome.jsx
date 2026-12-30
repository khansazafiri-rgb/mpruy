// Beranda aplikasi sebelum masuk: semua isi terlihat, tetapi terkunci. Satu soal contoh bisa langsung dicoba.
import clsx from 'clsx';
import { BookMarked, ChevronRight, Layers, Lock, School, Stethoscope } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Illustration from '@/components/Illustration';
import Logo from '@/components/Logo';
import Mascot from '@/components/Mascot';
import { PageLoader } from '@/components/ui';
import { api } from '@/lib/api';
import { toneClass } from '@/lib/tone';
import { FACULTIES, facultyOf, saveFaculty, savedFaculty, subjectsFor } from './faculties';
import LockSheet from './LockSheet';
import { TABS } from './tabs';

const FEATURES = [
  { to: '/mata-kuliah', name: 'materi dan flashcard', label: 'Materi dan flashcard', sub: 'Baca per BAB, lalu hafalkan', icon: Layers },
  { to: '/simulasi-dokter', name: 'Simulasi Dokter', label: 'Simulasi Dokter', sub: 'Tangani pasien, lihat penilaiannya', icon: Stethoscope },
  { to: '/catatan-dm', name: 'Catatan Dokter Muda', label: 'Catatan Dokter Muda', sub: 'Bekal stase koas', icon: BookMarked },
  { to: '/drilling', name: 'Kampusmu', label: 'Kampusmu', sub: 'Soal dan materi dari kampusmu sendiri', icon: School },
];

export default function GuestHome() {
  const [key, setKey] = useState(() => savedFaculty('tamu')?.key || 'kedokteran');
  const [subjects, setSubjects] = useState(null);
  const [failed, setFailed] = useState(false);
  const [all, setAll] = useState(false);
  const [locked, setLocked] = useState(null);
  const load = () => { setFailed(false); api('public-subjects').then((d) => setSubjects(d.items)).catch(() => setFailed(true)); };
  useEffect(() => { document.title = 'MEDCOEL'; load(); }, []);
  const f = facultyOf(key);
  const shown = subjectsFor(f, subjects || []);
  const pick = (k) => { setKey(k); saveFaculty('tamu', k); };

  return (
    <div className="guest">
      <header className="app-bar"><div className="app-bar-in"><Link to="/" aria-label="Kembali ke layar mulai"><Logo /></Link></div></header>
      <main className="guest-main">
        <section className="guest-hello surface-forest">
          <Mascot name="kori" mood="wave" size={104} label="Kori, maskot MEDCOEL" />
          <div>
            <h1>Halo! Lihat-lihat dulu, ya.</h1>
            <p>Masuk kalau sudah mau mulai belajar.</p>
          </div>
          <div className="guest-actions">
            <Link className="btn btn-gold app-cta" to="/daftar">Daftar gratis</Link>
            <Link className="btn btn-outline-light app-cta" to="/masuk">Masuk</Link>
          </div>
        </section>

        <Link to="/coba" className="try-card">
          <span className="min-w-0"><strong>Coba satu soal</strong><small>Tanpa akun, langsung ada pembahasannya</small></span>
          <ChevronRight size={22} aria-hidden />
        </Link>

        <section aria-labelledby="g-matkul">
          <h2 id="g-matkul">Mata kuliah</h2>
          <div className="fac-tabs" role="group" aria-label="Fakultas">
            {FACULTIES.map((x) => <button key={x.key} type="button" aria-pressed={x.key === key} onClick={() => pick(x.key)}>{x.label}</button>)}
          </div>
          {f.slugs && <p className="flow-note">Ilmu dasar yang juga dipelajari di {f.label}. Mata kuliah khusus {f.label} belum tersedia.</p>}
          {failed ? (
            <div className="guest-fail"><p>Daftar mata kuliah belum bisa dimuat. Periksa koneksi internetmu.</p><button type="button" className="btn-secondary" onClick={load}>Muat ulang</button></div>
          ) : !subjects ? <PageLoader /> : (
            <ul className="lock-grid">
              {(all ? shown : shown.slice(0, 6)).map((s) => (
                <li key={s.id}>
                  <button type="button" className={clsx('lock-tile', toneClass(s.illustrationKey || s.slug))} onClick={() => setLocked({ name: s.name, to: `/mata-kuliah/${s.slug}` })}>
                    <Illustration subject={s} className="focus-art" />
                    <span>{s.name}</span>
                    <i><Lock size={14} aria-label="Terkunci" /></i>
                  </button>
                </li>
              ))}
            </ul>
          )}
          {!all && shown.length > 6 && <button type="button" className="btn-secondary app-cta mt-4" onClick={() => setAll(true)}>Lihat semua {shown.length} mata kuliah</button>}
        </section>

        <section aria-labelledby="g-fitur">
          <h2 id="g-fitur">Terbuka setelah masuk</h2>
          <ul className="row-list">
            {FEATURES.map((x) => (
              <li key={x.label}>
                <button type="button" onClick={() => setLocked(x)}>
                  <x.icon size={22} aria-hidden />
                  <span><strong>{x.label}</strong><small>{x.sub}</small></span>
                  <Lock size={16} aria-label="Terkunci" />
                </button>
              </li>
            ))}
          </ul>
        </section>
      </main>
      <nav className="bottom-nav app-tabs" aria-label="Navigasi bawah">
        {TABS.map((t, i) => (
          <button key={t.to} type="button" className={i === 0 ? 'is-active' : ''} aria-current={i === 0 ? 'page' : undefined} onClick={() => (i === 0 ? window.scrollTo({ top: 0, behavior: 'smooth' }) : setLocked(t))}>
            <t.icon size={24} aria-hidden /><span>{t.label}</span>
          </button>
        ))}
      </nav>
      <LockSheet item={locked} onClose={() => setLocked(null)} />
    </div>
  );
}
