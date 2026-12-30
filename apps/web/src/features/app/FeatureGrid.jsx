// Semua fitur di luar tab bawah, menggantikan menu garis tiga di aplikasi.
import { BookMarked, Bone, ClipboardList, FlaskConical, History, School, Stethoscope, Trophy } from 'lucide-react';
import { Link } from 'react-router-dom';
import { SHOW_ATLAS } from '@/lib/visibility';

const ITEMS = [
  ['/simulasi-dokter', 'Simulasi Dokter', Stethoscope, 'mint'],
  ['/catatan-dm', 'Catatan DM', BookMarked, 'sun'],
  ...(SHOW_ATLAS ? [['/anatomy', 'Anatomi 3D', Bone, 'peach']] : []),
  ['/lab', 'Lab', FlaskConical, 'lilac'],
  ['/drilling', 'Kampusmu', School, 'sky'],
  ['/rencana-belajar', 'Rencana', ClipboardList, 'mint'],
  ['/riwayat', 'Riwayat', History, 'sky'],
  ['/leaderboard', 'Peringkat', Trophy, 'peach'],
];

export default function FeatureGrid({ skdi = true }) {
  return (
    <nav className="feat-grid" aria-label="Fitur lain">
      {ITEMS.filter(([to]) => skdi || to !== '/catatan-dm').map(([to, label, Icon, tone]) => (
        <Link key={to} to={to} className={`tone-${tone}`}><i><Icon size={26} aria-hidden /></i><span>{label}</span></Link>
      ))}
    </nav>
  );
}
