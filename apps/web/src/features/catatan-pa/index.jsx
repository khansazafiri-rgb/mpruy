// Titik masuk fitur (dimuat lazy dari App.jsx): gerbang akses, tema, progres, dan rute dalam.
import { Lock } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { EmptyState, ErrorState, PageLoader } from '@/components/ui';
import '@/styles/cards.css';
import '@/styles/catatan-pa.css';
import Hub from './Hub';
import { HUB, PA_BASE } from './paBase';
import ChapterPage from './ChapterPage';
import Home from './Home';
import Cari from './Cari';
import { FlashcardBab, FlashcardList } from './Flashcard';
import { PraktikumList, PraktikumModul } from './Praktikum';
import Soal from './Soal';
import { ProgressProvider, useAccess } from './paApi';

function PaShell() {
  return (
    <ProgressProvider>
      <div className="pa-root">
        <nav className="pa-bar" aria-label="Lokasi">
          <Link to={HUB} className="pa-bar-l">Akses eksklusif</Link>
          <ChevronRight size={14} aria-hidden className="pa-bar-sep" />
          <Link to={PA_BASE} className="pa-bar-t">Patologi Anatomi</Link>
        </nav>
        <Routes>
          <Route index element={<Home />} />
          <Route path="bab/:id" element={<ChapterPage />} />
          <Route path="soal" element={<Soal />} />
          <Route path="flashcard" element={<FlashcardList />} />
          <Route path="flashcard/:id" element={<FlashcardBab />} />
          <Route path="praktikum" element={<PraktikumList />} />
          <Route path="praktikum/:n" element={<PraktikumModul />} />
          <Route path="cari" element={<Cari />} />
          <Route path="*" element={<Navigate to={PA_BASE} replace />} />
        </Routes>
      </div>
    </ProgressProvider>
  );
}

// Alamat lama (sebelum ada dua mata kuliah) diteruskan ke Patologi Anatomi supaya tautan tersimpan tetap hidup.
function Legacy() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={`${PA_BASE}${pathname.slice(HUB.length)}${search}${hash}`} replace />;
}

function Shell() {
  return (
    <Routes>
      <Route index element={<ProgressProvider><div className="pa-root"><Hub /></div></ProgressProvider>} />
      <Route path="patologi-anatomi/*" element={<PaShell />} />
      {['bab/*', 'soal', 'flashcard/*', 'praktikum/*', 'cari'].map((p) => <Route key={p} path={p} element={<Legacy />} />)}
      <Route path="*" element={<Navigate to={HUB} replace />} />
    </Routes>
  );
}

export default function CatatanPa() {
  const { data, error, loading, reload } = useAccess();
  if (loading) return <PageLoader />;
  if (error?.status === 403) {
    return (
      <EmptyState icon={Lock} title="Khusus mahasiswa FK Universitas Airlangga" action={<Link to="/mata-kuliah" className="btn-primary">Kembali ke Mata kuliah</Link>}>
        Catatan Patologi Anatomi ini akses eksklusif untuk mahasiswa FK Universitas Airlangga. Bila kamu mahasiswa FK Universitas Airlangga, pastikan prodi dan kampus di <Link to="/profil" className="font-semibold underline">Profil</Link> sudah benar.
      </EmptyState>
    );
  }
  if (error || !data?.ok) return <ErrorState onRetry={reload}>{error?.message || 'Belum bisa memeriksa akses.'}</ErrorState>;
  return <Shell />;
}
