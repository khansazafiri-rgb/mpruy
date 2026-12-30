// Penghubung kecil ke aplikasi HP dan tablet (Capacitor). Di browser biasa semua fungsi ini diam.
import { Capacitor, SystemBars } from '@capacitor/core';
import { useEffect } from 'react';

export const isNative = Capacitor.isNativePlatform();

// Tampilan aplikasi (bar atas, alur masuk, beranda tamu). Di browser hanya untuk menguji build mobile-dev:
// localStorage.setItem('medcoel_app', '1').
const forcedApp = () => { try { return import.meta.env?.MODE === 'mobile-dev' && localStorage.getItem('medcoel_app') === '1'; } catch { return false; } };
export const isApp = isNative || forcedApp();
if (isApp) document.documentElement.classList.add('is-app');

// Layar bertahap (daftar, penyiapan) menitipkan langkah mundurnya di sini, supaya tombol Back Android mundur satu
// langkah, bukan keluar dari alur.
export const flowBack = { current: null };

// Ikon status bar terang selama layar berlatar gelap (tutorial, Chat Admin layar penuh) terbuka.
let darkScreens = 0;
const paint = () => SystemBars.setStyle({ style: darkScreens > 0 ? 'DARK' : 'LIGHT' }).catch(() => {});
if (isNative) paint(); // gaya terakhir bertahan saat halaman dimuat ulang, jadi selalu mulai dari terang
export function useDarkStatusBar(active) {
  useEffect(() => {
    if (!isNative || !active) return undefined;
    darkScreens += 1; paint();
    return () => { darkScreens -= 1; paint(); };
  }, [active]);
}
