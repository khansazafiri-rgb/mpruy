// Keputusan tombol Back Android, dipisah dari React supaya bisa diuji.
// dialog: ada dialog terbuka; canGoBack: ada halaman sebelumnya di dalam aplikasi.
export function backAction({ dialog, pathname, canGoBack }) {
  if (dialog) return 'close-dialog';
  if (pathname === '/' || pathname === '/beranda') return 'exit';
  // Riwayat sebelum layar masuk bisa berisi halaman terkunci, yang hanya memantul ke sini lagi.
  if (pathname === '/masuk') return 'landing';
  return canGoBack ? 'back' : 'home';
}
