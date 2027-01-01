import { SHOW_ATLAS } from '@/lib/visibility';
import clsx from 'clsx';
import { Activity, FlaskConical, ArrowLeft, BookMarked, Clapperboard, Menu, Crosshair, FileQuestion, Flag, Inbox, LayoutDashboard, Megaphone, MessageCircle, Package, Settings, Stethoscope, Users } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import Logo from '@/components/Logo';
import LanguageSwitch from '@/components/LanguageSwitch';
import { Alert, Modal } from '@/components/ui';
import { api } from '@/lib/api';
import { migrationNumber, REQUIRED_MIGRATION, serverIsBehind } from '@/lib/serverVersion';

// Menu dikelompokkan menurut tugas: apa yang perlu ditangani, konten belajar, lalu komunitas dan sistem.
export const ADMIN_GROUPS = [
  { items: [{ to: '/admin', end: true, label: 'Ringkasan', icon: LayoutDashboard }] },
  { label: 'Perlu ditangani', items: [
    { to: '/admin/pesan', label: 'Pesan pengguna', icon: MessageCircle },
    { to: '/admin/pengajuan', label: 'Pengajuan soal', icon: Inbox },
    { to: '/admin/laporan', label: 'Laporan soal', icon: Flag },
  ] },
  { label: 'Konten belajar', items: [
    { to: '/admin/lab', label: 'MEDCOEL Lab', icon: FlaskConical },
    ...(SHOW_ATLAS ? [{ to: '/admin/anatomy', label: 'Human Anatomy', icon: Stethoscope }] : []),
    { to: '/admin/soal', label: 'Edit Soal', icon: FileQuestion },
    { to: '/admin/mata-kuliah', label: 'Mata kuliah & BAB', icon: BookMarked },
    { to: '/admin/video', label: 'Video pembelajaran', icon: Clapperboard },
    { to: '/admin/paket', label: 'Paket simulasi', icon: Package },
    { to: '/admin/simulasi', label: 'Simulasi Dokter', icon: Stethoscope },
    { to: '/admin/drilling', label: 'Drilling', icon: Crosshair },
  ] },
  { label: 'Komunitas & sistem', items: [
    { to: '/admin/pengumuman', label: 'Pengumuman', icon: Megaphone },
    { to: '/admin/aktivitas', label: 'Aktivitas siswa', icon: Activity },
    { to: '/admin/pengguna', label: 'Pengguna', icon: Users },
    { to: '/admin/pengaturan', label: 'Pengaturan', icon: Settings },
  ] },
];
export const ADMIN_NAV = ADMIN_GROUPS.flatMap((g) => g.items);

// Angka penanda di menu: pengajuan yang baru masuk dan laporan soal baru.
function useNavBadges() {
  const [badges, setBadges] = useState({});
  const { pathname, search } = useLocation();
  useEffect(() => {
    let alive = true;
    const load = () => api('admin/summary').then((d) => alive && setBadges({ '/admin/pengajuan': d.waitingConfirm, '/admin/laporan': d.newReports })).catch(() => {});
    load();
    const t = setInterval(load, 60000);
    return () => { alive = false; clearInterval(t); };
  }, [pathname, search]);
  return badges;
}

// Peringatan bila PocketBase belum dijalankan ulang setelah pembaruan (fitur baru seperti Drilling lalu tampil
// "tidak ditemukan" dan data baru, mis. 50 kasus simulasi, belum ada).
function ServerBehind() {
  const [behind, setBehind] = useState(null); // { file } bila tertinggal
  useEffect(() => {
    let alive = true;
    api('admin/server-version')
      .then((d) => alive && setBehind(serverIsBehind(d.migration) ? { file: d.migration } : null))
      .catch((e) => alive && setBehind(e.status === 404 || /belum ada di server/.test(e.message) ? { file: '' } : null));
    return () => { alive = false; };
  }, []);
  if (!behind) return null;
  return (
    <Alert kind="warn" className="mb-5">
      <b>Server belum memuat pembaruan terbaru.</b> Web ini butuh migrasi {REQUIRED_MIGRATION}, server baru sampai {behind.file ? migrationNumber(behind.file) : 'versi lama'}.
      Jalankan ulang PocketBase di server (produksi memakai <code>--hooksWatch=false</code>, jadi hook dan migrasi baru baru terpasang setelah restart), lalu muat ulang halaman ini. Selama belum, fitur baru bisa tampil &quot;tidak ditemukan&quot; dan jumlah kasus Simulasi masih lama.
    </Alert>
  );
}

export default function AdminLayout() {
  const badges = useNavBadges();
  const { pathname } = useLocation();
  const anatomy = pathname === '/admin/anatomy';
  const [menu, setMenu] = useState(false);
  useEffect(() => setMenu(false), [pathname]);
  const all = ADMIN_GROUPS.flatMap((g) => g.items);
  const here = all.filter((n) => pathname === n.to || pathname.startsWith(`${n.to}/`)).sort((a, b) => b.to.length - a.to.length)[0];
  const waiting = Object.values(badges).reduce((a, n) => a + (n || 0), 0);
  const link = (n) => (
    <NavLink key={n.to} to={n.to} end={n.end} className={({ isActive }) => clsx('flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold lg:min-h-[40px]', isActive ? 'bg-brand-soft text-brand-dark' : 'text-ink-muted hover:bg-page hover:text-ink')}>
      <n.icon size={18} aria-hidden /> {n.label}
      {badges[n.to] > 0 && <span className="ml-auto min-w-[20px] rounded-full bg-coral px-1.5 text-center text-[11px] font-bold leading-5 text-white" aria-label={`${badges[n.to]} perlu dicek`}>{badges[n.to] > 99 ? '99+' : badges[n.to]}</span>}
    </NavLink>
  );
  return (
    <div className="admin-frame min-h-dvh bg-page lg:flex">
      {/* HP dan tablet tegak: jalan kembali selalu terlihat, semua bagian ada di satu menu. */}
      <header className="admin-bar lg:hidden">
        <Link to="/beranda" className="admin-back"><ArrowLeft size={20} aria-hidden /> Beranda</Link>
        <p>{here?.label || 'Dashboard admin'}</p>
        <button type="button" onClick={() => setMenu(true)} aria-haspopup="dialog"><Menu size={20} aria-hidden /> Menu{waiting > 0 && <span aria-label={`${waiting} perlu dicek`}>{waiting > 99 ? '99+' : waiting}</span>}</button>
      </header>
      <Modal open={menu} center onClose={() => setMenu(false)} title="Menu admin">
        <nav className="admin-menu" aria-label="Menu admin">
          {ADMIN_GROUPS.map((g, i) => (
            <div key={g.label || i}>
              {g.label && <p>{g.label}</p>}
              <div>{g.items.map(link)}</div>
            </div>
          ))}
          <div className="flex justify-between"><LanguageSwitch /><Link to="/beranda" className="btn-secondary">Kembali ke Beranda</Link></div>
        </nav>
      </Modal>
      <aside className="hidden border-b border-line bg-surface lg:block lg:sticky lg:top-0 lg:h-dvh lg:w-64 lg:shrink-0 lg:overflow-y-auto lg:border-b-0 lg:border-r">
        <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 lg:py-4">
          <Logo />
          <div className="flex items-center gap-2"><LanguageSwitch /><span className="chip chip-warn">Admin</span></div>
        </div>
        <nav className="flex flex-col px-3 pb-3" aria-label="Menu admin">
          {ADMIN_GROUPS.map((g, i) => (
            <div key={g.label || i} className="flex flex-col py-1">
              {g.label && <p className="px-3 pb-1 pt-3 text-xs font-semibold text-ink-faint">{g.label}</p>}
              {g.items.map(link)}
            </div>
          ))}
          <NavLink to="/beranda" className="flex min-h-[44px] shrink-0 items-center gap-2.5 rounded-xl px-3 py-2 text-sm font-semibold text-ink-muted hover:bg-page lg:mt-3 lg:min-h-[40px] lg:border-t lg:border-line lg:pt-3"><ArrowLeft size={18} aria-hidden /> Kembali ke web</NavLink>
        </nav>
      </aside>
      <main className="admin-main min-w-0 flex-1 px-4 py-6 lg:px-8 lg:py-8">
        <div className={anatomy ? 'mx-auto max-w-none' : 'mx-auto max-w-6xl'}>
          <ServerBehind />
          <Outlet />
        </div>
      </main>
    </div>
  );
}
