// Penghubung kecil ke aplikasi HP dan tablet (Capacitor). Di browser biasa semua fungsi ini diam.
import { Capacitor, SystemBars } from '@capacitor/core';
import { useEffect } from 'react';

export const isNative = Capacitor.isNativePlatform();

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
