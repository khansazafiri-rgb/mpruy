import { lazy, Suspense, useEffect } from 'react';
import { Navigate, Route, Routes, useLocation } from 'react-router-dom';
import ActivityTracker from './components/ActivityTracker';
import AppShell from './components/AppShell';
import LogoIntro from './features/app/LogoIntro';
import NativeBack from './components/NativeBack';
import { PageLoader } from './components/ui';
import { useAuth } from './context/AuthContext';
import { isApp } from './lib/native';
import { SHOW_ATLAS } from '@/lib/visibility';
import Landing from './pages/Landing';
import Login from './pages/Login';
import Signup from './pages/Signup';
import ForgotPassword from './pages/ForgotPassword';
import Privacy from './pages/Privacy';
import Home from './pages/Home';
import Subjects from './pages/Subjects';
import SubjectDetail from './pages/SubjectDetail';
import NotFound from './pages/NotFound';

const AnatomyProduct = lazy(() => import('./pages/AnatomyLibrary'));
const AnatomyAnnotator = lazy(() => import('./pages/admin/AnatomyAnnotator'));

const Lab = lazy(() => import('./pages/Lab'));
const StudioHub = lazy(() => import('./features/studios/StudioHub'));
const StudioEntry = lazy(() => import('./pages/StudioEntry'));
const StudyPlan = lazy(() => import('./pages/StudyPlan'));
const StudyToday = lazy(() => import('./pages/StudyToday'));
const LabObject = lazy(() => import('./pages/Lab').then((m) => ({ default: m.LabObject })));
const LabPathway = lazy(() => import('./pages/Lab').then((m) => ({ default: m.LabPathway })));
const LabAuthoredModule = lazy(() => import('./pages/LabAuthoredModule'));
const LabTrack = lazy(() => import('./pages/LabTrack'));
const LabEcg = lazy(() => import('./pages/LabEcg'));
const LabAdmin = lazy(() => import('./pages/admin/LabAdmin'));
const SubjectNotes = lazy(() => import('./pages/SubjectNotes'));
const SubjectCards = lazy(() => import('./pages/SubjectCards'));
const CatatanPa = lazy(() => import('./features/catatan-pa'));
const CatatanDm = lazy(() => import('./features/catatan-dm'));

const Runner = lazy(() => import('./pages/Runner'));
const History = lazy(() => import('./pages/History'));
const Schedule = lazy(() => import('./pages/Schedule'));
const Progress = lazy(() => import('./pages/Progress'));
const Leaderboard = lazy(() => import('./pages/Leaderboard'));
const Notifications = lazy(() => import('./pages/Notifications'));
const ChatAdmin = lazy(() => import('./pages/ChatAdmin'));
const Profile = lazy(() => import('./pages/Profile'));
const SimulasiDokter = lazy(() => import('./pages/SimulasiDokter'));
const Drilling = lazy(() => import('./pages/Drilling'));
const DrillingSubject = lazy(() => import('./pages/DrillingSubject'));
const DrillingDeck = lazy(() => import('./pages/DrillingDeck'));
const TutorialLatihan = lazy(() => import('./pages/TutorialLatihan'));
const AdminLayout = lazy(() => import('./pages/admin/AdminLayout'));
const AdminSummary = lazy(() => import('./pages/admin/Summary'));
const AdminSubmissions = lazy(() => import('./pages/admin/Submissions'));
const AdminQuestions = lazy(() => import('./pages/admin/Questions'));
const AdminReports = lazy(() => import('./pages/admin/Reports'));
const AdminAnnouncements = lazy(() => import('./pages/admin/Announcements'));
const AdminSubjects = lazy(() => import('./pages/admin/SubjectsAdmin'));
const AdminPackages = lazy(() => import('./pages/admin/Packages'));
const AdminVideo = lazy(() => import('@/pages/admin/VideoAdmin'));
const AdminUsers = lazy(() => import('./pages/admin/Users'));
const AdminSupport = lazy(() => import('./pages/admin/SupportInbox'));
const AdminSettings = lazy(() => import('./pages/admin/SettingsAdmin'));
const AdminSim = lazy(() => import('./pages/admin/SimCases'));
const AdminDrilling = lazy(() => import('./pages/admin/DrillingAdmin'));
const AdminActivity = lazy(() => import('./pages/admin/ActivityAdmin'));

const Welcome = lazy(() => import('./features/app/Welcome'));
const GuestHome = lazy(() => import('./features/app/GuestHome'));
const TryQuestion = lazy(() => import('./features/app/TryQuestion'));
const Setup = lazy(() => import('./features/app/Setup'));

function ScrollTop() {
  const { pathname } = useLocation();
  useEffect(() => { window.scrollTo(0, 0); }, [pathname]);
  return null;
}

function RequireAuth({ children, admin = false }) {
  const { me, ready } = useAuth();
  const loc = useLocation();
  if (!ready) return <PageLoader />;
  if (!me) return <Navigate to={`/masuk?lanjut=${encodeURIComponent(loc.pathname + loc.search + loc.hash)}`} replace />;
  if (admin && me.role !== 'admin') return <Navigate to="/beranda" replace />;
  return children;
}

// Dibuka dari ikon aplikasi dengan sesi yang masih aktif: langsung ke ruang belajar. Di browser landing tetap tampil.
function Start() {
  const { me, ready } = useAuth();
  if (isApp && !ready) return <PageLoader />;
  if (isApp) return me ? <Navigate to="/beranda" replace /> : <Welcome />;
  return <Landing />;
}

function GuestOnly({ children }) {
  const { me, ready } = useAuth();
  if (!ready) return <PageLoader />;
  if (me) return <Navigate to="/beranda" replace />;
  return children;
}

export default function App() {
  const { ready } = useAuth();
  return (
    <>
      <ScrollTop />
      <NativeBack />
      <ActivityTracker />
      {isApp && <LogoIntro ready={ready} />}
      <Suspense fallback={<PageLoader />}>
        <Routes>
          <Route path="/" element={<Start />} />
          <Route path="/masuk" element={<GuestOnly><Login /></GuestOnly>} />
          <Route path="/daftar" element={<GuestOnly><Signup /></GuestOnly>} />
          {isApp && <Route path="/jelajah" element={<GuestOnly><GuestHome /></GuestOnly>} />}
          {isApp && <Route path="/coba" element={<TryQuestion />} />}
          {isApp && <Route path="/mulai" element={<RequireAuth><Setup /></RequireAuth>} />}
          <Route path="/lupa-password" element={<ForgotPassword />} />
          <Route path="/kebijakan-privasi" element={<Privacy />} />
          <Route path="/anatomy/*" element={<RequireAuth>{SHOW_ATLAS ? <AnatomyProduct /> : <Navigate to="/beranda" replace />}</RequireAuth>} />
          <Route path="/kerjakan/:id" element={<RequireAuth><Runner /></RequireAuth>} />
          <Route element={<RequireAuth><AppShell /></RequireAuth>}>
            <Route path="/beranda" element={<Home />} />
            <Route path="/mata-kuliah" element={<Subjects />} />
            <Route path="/mata-kuliah/:slug" element={<SubjectDetail />} />
            <Route path="/mata-kuliah/:slug/materi/:chapterId" element={<SubjectNotes />} />
            <Route path="/mata-kuliah/:slug/flashcard/:chapterId" element={<SubjectCards />} />
            <Route path="/catatan-pa/*" element={<CatatanPa />} />
            <Route path="/catatan-dm/*" element={<CatatanDm />} />
            <Route path="/riwayat" element={<History />} />
            <Route path="/jadwal" element={<Schedule />} />
            <Route path="/jadwal/:exam/rencana" element={<StudyPlan />} />
            <Route path="/rencana-belajar" element={<StudyToday />} />
            <Route path="/progres" element={<Progress />} />
            <Route path="/leaderboard" element={<Leaderboard />} />
            <Route path="/notifikasi" element={<Notifications />} />
            <Route path="/chat-admin" element={<ChatAdmin />} />
            <Route path="/profil" element={<Profile />} />
            <Route path="/simulasi-dokter" element={<SimulasiDokter />} />
            <Route path="/lab" element={<Lab />} />
            <Route path="/lab/studios" element={<StudioHub />} />
            <Route path="/lab/studio/:id" element={<StudioEntry />} />
            <Route path="/lab/objek/:slug" element={<LabObject />} />
            <Route path="/lab/jalur/:slug" element={<LabPathway />} />
            <Route path="/lab/modul/:key" element={<LabAuthoredModule />} />
            <Route path="/lab/ekg" element={<LabEcg />} />
            <Route path="/lab/sistem/:track" element={<LabTrack group="sistem" />} />
            <Route path="/lab/keterampilan/:track" element={<LabTrack group="keterampilan" />} />
            <Route path="/drilling" element={<Drilling />} />
            <Route path="/drilling/materi/:id" element={<DrillingDeck />} />
            <Route path="/drilling/:slug" element={<DrillingSubject />} />
            <Route path="/tutorial/latihan-soal" element={<TutorialLatihan />} />
          </Route>
          <Route path="/admin" element={<RequireAuth admin><AdminLayout /></RequireAuth>}>
            <Route index element={<AdminSummary />} />
            <Route path="pesan" element={<AdminSupport />} />
            <Route path="pengajuan" element={<AdminSubmissions />} />
            <Route path="lab" element={<LabAdmin />} />
            {SHOW_ATLAS && <Route path="anatomy" element={<AnatomyAnnotator />} />}
            <Route path="soal" element={<AdminQuestions />} />
            <Route path="laporan" element={<AdminReports />} />
            <Route path="pengumuman" element={<AdminAnnouncements />} />
            <Route path="mata-kuliah" element={<AdminSubjects />} />
            <Route path="video" element={<AdminVideo />} />
            <Route path="paket" element={<AdminPackages />} />
            <Route path="simulasi" element={<AdminSim />} />
            <Route path="drilling" element={<AdminDrilling />} />
            <Route path="aktivitas" element={<AdminActivity />} />
            <Route path="pengguna" element={<AdminUsers />} />
            <Route path="pengaturan" element={<AdminSettings />} />
          </Route>
          <Route path="*" element={<NotFound />} />
        </Routes>
      </Suspense>
    </>
  );
}
