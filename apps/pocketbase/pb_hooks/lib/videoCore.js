// Video pembelajaran: logika murni (tanpa PocketBase) supaya bisa dites di Node.
'use strict';

// Aturan tautan SAMA dengan apps/web/src/features/video/videoLink.js (dijaga test/video.test.mjs). JSVM tidak punya `URL`, jadi pakai regex.
const PARTS = /^https:\/\/([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(:\d{1,5})?(\/[^\s?#]*)?(\?[^\s#]*)?(?:#\S*)?$/i;
const YT_ID = /^[\w-]{11}$/;

/** Tautan -> { type: 'youtube' | 'file' | 'hls', url } dengan url baku, atau null bila tidak boleh diputar. */
function parseVideo(raw) {
  const m = PARTS.exec(String(raw || '').trim());
  if (!m) return null;
  const host = m[1].toLowerCase();
  const path = m[3] || '/';
  const query = m[4] || '';
  const site = host.replace(/^(www|m)\./, '');
  let id = '';
  if (site === 'youtu.be') id = path.slice(1).split('/')[0];
  else if (site === 'youtube.com' || site === 'youtube-nocookie.com') {
    const seg = path.split('/');
    if (seg[1] === 'watch') id = (/[?&]v=([^&]*)/.exec(query) || [])[1] || '';
    else if (['embed', 'shorts', 'live'].indexOf(seg[1]) >= 0) id = seg[2] || '';
  }
  if (YT_ID.test(id)) return { type: 'youtube', url: 'https://www.youtube.com/watch?v=' + id };
  const ext = (/\.(mp4|m4v|webm|m3u8)$/i.exec(path) || [])[1];
  if (!ext) return null;
  return { type: ext.toLowerCase() === 'm3u8' ? 'hls' : 'file', url: 'https://' + host + (m[2] || '') + path + query };
}

const num = (v, max) => { const n = Number(v); return Number.isFinite(n) && n > 0 ? Math.min(n, max) : 0; };
const MAX_SECONDS = 6 * 3600;

/**
 * Gabungkan laporan pemutar dengan progres lama. `played` = detik yang diputar sejak laporan terakhir; dibatasi waktu nyata
 * yang lewat (kecepatan maks 2x) supaya tidak bisa diisi sembarangan. Selesai = sampai 90% DAN sudah memutar minimal separuhnya,
 * jadi menggeser langsung ke akhir tidak dihitung selesai. Sekali selesai tetap selesai.
 */
function mergeProgress(old, input, elapsed) {
  const duration = num(input && input.duration, MAX_SECONDS);
  if (!duration) return null;
  const position = Math.min(num(input.position, MAX_SECONDS), duration);
  const limit = old ? Math.max(0, elapsed) * 2 + 20 : 120;
  const watched = Math.min(duration, ((old && old.watched) || 0) + Math.min(num(input.played, duration), limit));
  const done = !!(old && old.done) || (position >= duration * 0.9 && watched >= duration * 0.5);
  return { position: Math.round(position), duration: Math.round(duration), watched: Math.round(watched), done: done };
}

/** Satu baris impor -> bentuk bersih, atau { error }. */
function cleanRow(raw) {
  const r = raw || {};
  const v = parseVideo(r.url);
  if (!v) return { error: 'Tautan video belum dikenali.' };
  const title = String(r.title || '').replace(/\s+/g, ' ').trim().slice(0, 200);
  if (!title) return { error: 'Judul video kosong.' };
  const poster = String(r.poster || '').trim();
  if (poster && !/^https:\/\/\S+$/.test(poster)) return { error: 'Alamat poster harus diawali https.' };
  if (v.url.length > 500 || poster.length > 500) return { error: 'Alamat terlalu panjang (maks 500 karakter).' };
  return { ref: String(r.ref || '').trim(), url: v.url, title: title, poster: poster, duration: Math.round(num(r.duration, MAX_SECONDS)), extra: r.extra === true, code: String(r.code || '').trim().slice(0, 120), suggestion: String(r.suggestion || '').trim().slice(0, 64) };
}

module.exports = { parseVideo, mergeProgress, cleanRow, MAX_SECONDS };
