import { BookOpen, CalendarDays, Home, MessageCircle, TrendingUp } from 'lucide-react';

export const TABS = [
  { to: '/beranda', label: 'Beranda', icon: Home },
  { to: '/mata-kuliah', label: 'Matkul', name: 'mata kuliah', icon: BookOpen },
  { to: '/progres', label: 'Progres', name: 'progresmu', icon: TrendingUp },
  { to: '/chat-admin', label: 'Chat', name: 'Chat Admin', icon: MessageCircle },
  { to: '/jadwal', label: 'Ujian', name: 'jadwal ujian', icon: CalendarDays },
];
