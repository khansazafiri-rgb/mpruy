// Pratinjau garis waktu (thumbnail saat kursor melintas di pemutar): rencana sprite + WebVTT. Fungsi murni supaya bisa dites;
// ffmpeg dijalankan oleh praktikum-video.mjs. Format: satu bingkai tiap `interval` detik, disusun rapat di satu gambar
// `thumbs.jpg` (kolom × baris), dan `thumbs.vtt` berisi tiap rentang waktu dengan `thumbs.jpg#xywh=x,y,w,h` (lazim dipakai pemutar video).
export const THUMB = { w: 256, h: 144, cols: 10, interval: 5, maxFrames: 120 };

/** Durasi (detik) -> rencana: jumlah bingkai, selang, kolom, baris. Video sangat panjang: selang dilebarkan supaya sprite tidak raksasa. */
export function thumbPlan(durasi, opt = {}) {
  const o = { ...THUMB, ...opt };
  const d = Math.max(0.1, Number(durasi) || 0);
  let interval = o.interval;
  if (Math.ceil(d / interval) > o.maxFrames) interval = Math.ceil(d / o.maxFrames);
  const n = Math.max(1, Math.ceil(d / interval));
  const cols = Math.min(o.cols, n);
  return { interval, n, cols, rows: Math.ceil(n / cols), w: o.w, h: o.h, durasi: d };
}

export const vttTime = (sec) => {
  const ms = Math.round(Math.max(0, sec) * 1000);
  const p = (x, l = 2) => String(x).padStart(l, '0');
  return `${p(Math.floor(ms / 3600000))}:${p(Math.floor((ms % 3600000) / 60000))}:${p(Math.floor((ms % 60000) / 1000))}.${p(ms % 1000, 3)}`;
};

/** Isi thumbs.vtt untuk rencana di atas. Cue terakhir berakhir tepat di durasi video. */
export function thumbVtt(plan, file = 'thumbs.jpg') {
  const out = ['WEBVTT', ''];
  for (let i = 0; i < plan.n; i += 1) {
    const start = i * plan.interval;
    const end = Math.min((i + 1) * plan.interval, plan.durasi);
    out.push(`${vttTime(start)} --> ${vttTime(end)}`, `${file}#xywh=${(i % plan.cols) * plan.w},${Math.floor(i / plan.cols) * plan.h},${plan.w},${plan.h}`, '');
  }
  return out.join('\n');
}
