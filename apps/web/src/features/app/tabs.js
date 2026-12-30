import { BookOpen, CalendarDays, Home, TrendingUp, Trophy } from 'lucide-react';

export const TABS = [
  { to: '/beranda', label: 'Beranda', icon: Home },
  { to: '/mata-kuliah', label: 'Matkul', name: 'mata kuliah', icon: BookOpen },
  { to: '/progres', label: 'Progres', name: 'progresmu', icon: TrendingUp },
  { to: '/leaderboard', label: 'Peringkat', name: 'peringkat', icon: Trophy },
  { to: '/jadwal', label: 'Ujian', name: 'jadwal ujian', icon: CalendarDays },
];
