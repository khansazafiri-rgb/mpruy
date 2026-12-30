// Titik masuk fitur (dimuat lazy dari App.jsx): gerbang akses, tema, progres, dan rute dalam.
import { Lock } from 'lucide-react';
import { ChevronRight } from 'lucide-react';
import { Link, Navigate, Route, Routes, useLocation } from 'react-router-dom';
import { EmptyState, ErrorState, PageLoader } from '@/components/ui';
import '@/styles/cards.css';
import '@/styles/catatan-pa.css';
import Hub from './Hub';
import { HUB, PA_BASE, SUBJECTS, SUBJECT_LIST } from './paBase';
import ChapterPage from './ChapterPage';
import Home from './Home';
import Cari from './Cari';
import { FlashcardBab, FlashcardList } from './Flashcard';
import { PraktikumList, PraktikumModul } from './Praktikum';
import { PraktikumVideoList, PraktikumVideoModul } from './PraktikumVideo.jsx';
import Soal from './Soal';
import Skimming from './Skimming';
import { ProgressProvider, SubjectProvider, useAccess } from './paApi';
import LangSwitch, { LangNote } from './LangSwitch';
import { useContentLang } from './paLang';
import { tt } from './paText';

// Satu mata kuliah: bilah lokasi, progres terpisah per mata kuliah, dan rute yang sama (praktikum hanya bila ada datanya).
function SubjectShell({ subject }) {
  return (
    <SubjectProvider subject={subject}>
      <ProgressProvider key={subject.mk} subject={subject}>
        <div className="pa-root">
          <nav className="pa-bar" aria-label={tt('Lokasi')}>
            <Link to={HUB} className="pa-bar-l">{tt('Akses eksklusif')}</Link>
            <ChevronRight size={14} aria-hidden className="pa-bar-sep" />
            <Link to={subject.base} className="pa-bar-t">{tt(subject.nama)}</Link>
            <LangSwitch />
          </nav>
          <LangNote />
          <Routes>
            <Route index element={<Home />} />
            <Route path="bab/:id" element={<ChapterPage />} />
            <Route path="soal" element={<Soal />} />
            <Route path="flashcard" element={<FlashcardList />} />
            <Route path="flashcard/:id" element={<FlashcardBab />} />
            {subject.praktikum && <Route path="praktikum" element={<PraktikumList />} />}
            {subject.praktikum && <Route path="praktikum/:n" element={<PraktikumModul />} />}
            {subject.praktikumVideo && <Route path="praktikum" element={<PraktikumVideoList />} />}
            {subject.praktikumVideo && <Route path="praktikum/:id" element={<PraktikumVideoModul />} />}
            <Route path="skimming" element={<Skimming />} />
            <Route path="skimming/:ujian" element={<Skimming />} />
            <Route path="cari" element={<Cari />} />
            <Route path="*" element={<Navigate to={subject.base} replace />} />
          </Routes>
        </div>
      </ProgressProvider>
    </SubjectProvider>
  );
}

// Alamat lama (sebelum ada dua mata kuliah) diteruskan ke Patologi Anatomi supaya tautan tersimpan tetap hidup.
function Legacy() {
  const { pathname, search, hash } = useLocation();
  return <Navigate to={`${PA_BASE}${pathname.slice(HUB.length)}${search}${hash}`} replace />;
}

// Rute skimming sementara (PR #350) kini ada di dalam tiap mata kuliah.
function LegacySkimming() {
  const { pathname } = useLocation();
  const id = pathname.split('/').filter(Boolean)[2] || '';
  const to = id === 'pk' ? `${SUBJECTS.pk.base}/skimming`
    : id === 'pa' ? `${SUBJECTS.pa.base}/skimming`
    : id === 'fk-utb' ? `${SUBJECTS.fk.base}/skimming/utb`
    : id === 'fk-uab' ? `${SUBJECTS.fk.base}/skimming/uab`
    : id === 'farmakologi' ? `${SUBJECTS.fk.base}/skimming` : HUB;
  return <Navigate to={to} replace />;
}

function Shell() {
  const [lang] = useContentLang(); // ganti bahasa = seluruh halaman dibangun ulang dan isinya dimuat ulang
  return (
    <Routes key={lang}>
      <Route index element={<div className="pa-root"><Hub /></div>} />
      <Route path="skimming/*" element={<LegacySkimming />} />
      {SUBJECT_LIST.map((x) => <Route key={x.mk} path={`${x.slug}/*`} element={<SubjectShell subject={x} />} />)}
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
      <EmptyState icon={Lock} title={tt('Khusus mahasiswa FK Universitas Airlangga')} action={<Link to="/mata-kuliah" className="btn-primary">{tt('Kembali ke Mata kuliah')}</Link>}>
        Catatan Patologi Anatomi dan Patologi Klinik ini akses eksklusif untuk mahasiswa FK Universitas Airlangga. Bila kamu mahasiswa FK Universitas Airlangga, pastikan prodi dan kampus di <Link to="/profil" className="font-semibold underline">Profil</Link> sudah benar.
      </EmptyState>
    );
  }
  if (error || !data?.ok) return <ErrorState onRetry={reload}>{error?.message || tt('Belum bisa memeriksa akses.')}</ErrorState>;
  return <Shell />;
}

