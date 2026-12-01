// Titik masuk fitur (dimuat lazy dari App.jsx): gerbang akses, tema, progres, dan rute dalam.
import { Lock } from 'lucide-react';
import { Link, Navigate, Route, Routes } from 'react-router-dom';
import { EmptyState, ErrorState, PageLoader } from '@/components/ui';
import '@/styles/cards.css';
import '@/styles/catatan-pa.css';
import ChapterPage from './ChapterPage';
import Home from './Home';
import Cari from './Cari';
import { FlashcardBab, FlashcardList } from './Flashcard';
import { PraktikumList, PraktikumModul } from './Praktikum';
import Soal from './Soal';
import { ProgressProvider, useAccess } from './paApi';

function Shell() {
  return (
    <ProgressProvider>
      <div className="pa-root">
        <div className="pa-bar">
          <Link to="/catatan-pa" className="pa-bar-t">Catatan Patologi Anatomi</Link>
        </div>
        <Routes>
          <Route index element={<Home />} />
          <Route path="bab/:id" element={<ChapterPage />} />
          <Route path="soal" element={<Soal />} />
          <Route path="flashcard" element={<FlashcardList />} />
          <Route path="flashcard/:id" element={<FlashcardBab />} />
          <Route path="praktikum" element={<PraktikumList />} />
          <Route path="praktikum/:n" element={<PraktikumModul />} />
          <Route path="cari" element={<Cari />} />
          <Route path="*" element={<Navigate to="/catatan-pa" replace />} />
        </Routes>
      </div>
    </ProgressProvider>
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
