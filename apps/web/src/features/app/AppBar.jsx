// Bar atas aplikasi setelah masuk. Halaman utama tab: logo. Halaman lain: tombol kembali.
import { ArrowLeft, Bell } from 'lucide-react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import Logo from '@/components/Logo';
import Mascot from '@/components/Mascot';
import { TABS } from './tabs';

export default function AppBar({ me, unread }) {
  const { pathname } = useLocation();
  const nav = useNavigate();
  const root = TABS.some((t) => t.to === pathname.replace(/\/$/, ''));
  const back = () => ((window.history.state?.idx || 0) > 0 ? nav(-1) : nav('/beranda', { replace: true }));
  return (
    <header className="app-bar">
      <div className="app-bar-in">
        {pathname === '/chat-admin' ? (
          <div className="bar-chat"><i aria-hidden><Mascot name="kori" size={38} label="" still /></i><p><strong>Chat Admin</strong><small>Dijawab admin MEDCOEL</small></p></div>
        ) : root ? <Link to="/beranda" aria-label="MEDCOEL beranda"><Logo /></Link>
          : <button type="button" className="flow-back" onClick={back} aria-label="Kembali"><ArrowLeft size={24} /></button>}
        <div className="ml-auto flex items-center gap-1">
          <Link to="/notifikasi" className="flow-back relative" aria-label={`Notifikasi${unread ? `, ${unread} belum dibaca` : ''}`}>
            <Bell size={24} />
            {unread > 0 && <span className="app-badge">{unread > 99 ? '99+' : unread}</span>}
          </Link>
          <Link to="/profil" className="flow-back" aria-label="Profil dan akun">
            <span className="app-avatar flex h-8 w-8 items-center justify-center rounded-full text-sm font-bold text-white">{(me?.name || '?').charAt(0).toUpperCase()}</span>
          </Link>
        </div>
      </div>
    </header>
  );
}
