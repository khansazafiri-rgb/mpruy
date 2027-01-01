// Pratinjau garis waktu pemutar video: fungsi murni (tanpa React/DOM) supaya bisa dites.
// Sumber gambar = satu sprite JPEG + WebVTT (`thumbs.jpg#xywh=x,y,w,h` per rentang waktu), dibuat saat video diproses
// (apps/pocketbase/scripts/praktikum-video.mjs thumbs). Pemutar TIDAK menggeser video utama untuk pratinjau.

const MAX_CUES = 2000;
const MAX_VTT_CHARS = 400_000;

/** "00:01:05.500" / "01:05.500" / "1:05" -> detik; tidak valid -> null. */
export function parseVttTime(s) {
  const m = /^(?:(\d+):)?(\d{1,2}):(\d{2})(?:[.,](\d{1,3}))?$/.exec(String(s || '').trim());
  if (!m) return null;
  const sec = Number(m[3]);
  if (sec > 59 || Number(m[2]) > 59) return null;
  return Number(m[1] || 0) * 3600 + Number(m[2]) * 60 + sec + (m[4] ? Number(m[4].padEnd(3, '0')) / 1000 : 0);
}

/**
 * Teks WebVTT -> { cues: [{start, end, x, y, w, h}], width, height } (width/height = ukuran sprite yang tersirat).
 * Cue yang rusak dilewati; hasil null bila tidak ada satu pun cue yang valid (pemutar lalu hanya menampilkan cap waktu).
 */
export function parseThumbVtt(text) {
  const src = String(text || '');
  if (!src || src.length > MAX_VTT_CHARS) return null;
  const cues = [];
  const blocks = src.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n').split(/\n{2,}/);
  for (const block of blocks) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    const at = lines.findIndex((l) => l.includes('-->'));
    if (at < 0 || !lines[at + 1]) continue;
    const [a, b] = lines[at].split('-->').map((x) => x.trim().split(/\s+/)[0]);
    const start = parseVttTime(a);
    const end = parseVttTime(b);
    const xy = /#xywh=(\d+),(\d+),(\d+),(\d+)\s*$/.exec(lines[at + 1]);
    if (start == null || end == null || end <= start || !xy) continue;
    const [x, y, w, h] = xy.slice(1).map(Number);
    if (!w || !h) continue;
    cues.push({ start, end, x, y, w, h });
    if (cues.length > MAX_CUES) return null;
  }
  if (!cues.length) return null;
  cues.sort((p, q) => p.start - q.start);
  return { cues, width: Math.max(...cues.map((c) => c.x + c.w)), height: Math.max(...cues.map((c) => c.y + c.h)) };
}

/** Cue untuk waktu t (pencarian biner); sebelum cue pertama -> yang pertama, sesudah yang terakhir -> yang terakhir. */
export function cueAt(cues, t) {
  if (!cues || !cues.length) return null;
  let lo = 0;
  let hi = cues.length - 1;
  while (lo < hi) {
    const mid = (lo + hi + 1) >> 1;
    if (cues[mid].start <= t) lo = mid; else hi = mid - 1;
  }
  return cues[lo];
}

/** Posisi pointer (clientX) pada trek -> detik, dibatasi 0..durasi. */
export function timeFromX(clientX, left, width, durasi) {
  if (!(width > 0) || !(durasi > 0)) return 0;
  return Math.min(1, Math.max(0, (clientX - left) / width)) * durasi;
}

/**
 * Pusat pratinjau (px, relatif ke pembungkus kontrol) supaya kotaknya tidak keluar dari batas pemutar.
 * Bila pembungkus lebih sempit dari kotak, kotak dipusatkan.
 */
export function previewCenter(x, boxWidth, wrapWidth, pad = 4) {
  const half = boxWidth / 2;
  if (wrapWidth <= boxWidth + pad * 2) return wrapWidth / 2;
  return Math.min(wrapWidth - half - pad, Math.max(half + pad, x));
}

/** Gaya latar sprite untuk satu cue yang ditampilkan selebar `shownWidth` px (tinggi mengikuti rasio cue). */
export function thumbStyle(cue, sheet, shownWidth) {
  const k = shownWidth / cue.w;
  return { width: Math.round(cue.w * k), height: Math.round(cue.h * k), backgroundSize: `${sheet.width * k}px ${sheet.height * k}px`, backgroundPosition: `${-cue.x * k}px ${-cue.y * k}px` };
}

/** Tombol keyboard pada garis waktu -> detik tujuan (atau null bila bukan tombol seek). Langkah: panah 5 dtk, PageUp/Down 10 dtk. */
export function seekTarget(key, now, durasi) {
  const clamp = (n) => Math.min(Math.max(0, durasi), Math.max(0, n));
  switch (key) {
    case 'ArrowLeft': case 'ArrowDown': return clamp(now - 5);
    case 'ArrowRight': case 'ArrowUp': return clamp(now + 5);
    case 'PageDown': return clamp(now - 10);
    case 'PageUp': return clamp(now + 10);
    case 'Home': return 0;
    case 'End': return clamp(durasi);
    default: return null;
  }
}
