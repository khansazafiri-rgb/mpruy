// Mengukur keyboard layar di HP dan tablet.
// - iOS/iPadOS: keyboard menutupi halaman, tingginya dibaca dari visualViewport -> --kb.
// - Android: WebView ikut mengecil, jadi --kb tetap 0 dan cukup menandai data-keyboard.
// Tanda data-keyboard dipakai CSS untuk menyembunyikan navigasi bawah selama mengetik.
const MIN = 120; // di bawah ini biasanya hanya toolbar keyboard fisik atau bar browser

const editable = (el) => !!el?.matches?.('textarea, select, [contenteditable="true"], input:not([type=checkbox]):not([type=radio]):not([type=range]):not([type=button]):not([type=submit]):not([type=file])');

// Dipisah supaya bisa diuji tanpa browser.
export function keyboardState({ typing, layoutHeight, fullHeight, visualHeight, offsetTop = 0, scale = 1 }) {
  if (!typing) return { open: false, inset: 0 };
  // Saat halaman diperbesar pengguna, tinggi visualViewport tidak lagi menggambarkan keyboard.
  const covered = scale > 1.05 ? 0 : Math.round(layoutHeight - visualHeight - offsetTop);
  const inset = covered >= MIN ? covered : 0;
  return { open: inset > 0 || fullHeight - layoutHeight >= MIN || (scale <= 1.05 && layoutHeight - visualHeight >= MIN), inset };
}

export function watchKeyboard() {
  const vv = window.visualViewport;
  if (!vv || !window.matchMedia('(pointer: coarse)').matches) return;
  const root = document.documentElement;
  let width = window.innerWidth;
  let full = window.innerHeight;
  let frame = 0;
  const update = () => {
    frame = 0;
    // Rotasi atau ubah ukuran jendela iPad: ukur ulang tinggi penuhnya.
    if (window.innerWidth !== width) { width = window.innerWidth; full = window.innerHeight; }
    const typing = editable(document.activeElement);
    full = typing ? Math.max(full, window.innerHeight) : window.innerHeight;
    const s = keyboardState({ typing, layoutHeight: window.innerHeight, fullHeight: full, visualHeight: vv.height, offsetTop: vv.offsetTop, scale: vv.scale });
    root.style.setProperty('--kb', `${s.inset}px`);
    // iOS menggeser layar ke bawah saat keyboard muncul; bar atas dan chat ikut turun sejauh ini supaya tetap terlihat.
    root.style.setProperty('--vv-top', `${s.open ? Math.round(vv.offsetTop) : 0}px`);
    const opened = s.open && !root.hasAttribute('data-keyboard');
    root.toggleAttribute('data-keyboard', s.open);
    // Kolom bisa tertutup bar aksi yang menempel di atas keyboard: geser ke tengah area yang terlihat.
    if (opened) document.activeElement?.scrollIntoView({ block: 'center' });
  };
  const queue = () => { if (!frame) frame = requestAnimationFrame(update); };
  vv.addEventListener('resize', queue);
  vv.addEventListener('scroll', queue);
  window.addEventListener('resize', queue);
  document.addEventListener('focusin', queue);
  document.addEventListener('focusout', () => setTimeout(queue, 60));
}
