// Mengenali tautan video yang boleh diputar. Tautan lain ditolak, jadi alamat sembarangan tidak pernah masuk ke pemutar atau iframe.
// Tidak terikat satu penyedia: berkas .mp4/.m4v/.webm atau daftar putar HLS .m3u8 dari host https mana pun, ditambah YouTube.
// Aturannya SAMA dengan server (apps/pocketbase/pb_hooks/lib/videoCore.js); test/video.test.mjs di sana menjaga keduanya.
const PARTS = /^https:\/\/([a-z0-9](?:[a-z0-9.-]*[a-z0-9])?)(:\d{1,5})?(\/[^\s?#]*)?(\?[^\s#]*)?(?:#\S*)?$/i;
const YT = /^[\w-]{11}$/;

/** -> { type: 'youtube' | 'file' | 'hls', url } (url sudah dibakukan), atau null. */
export function parseVideo(raw) {
  const m = PARTS.exec(String(raw || '').trim());
  if (!m) return null;
  const host = m[1].toLowerCase();
  const path = m[3] || '/';
  const query = m[4] || '';
  const site = host.replace(/^(www|m)\./, '');
  let id = '';
  if (site === 'youtu.be') id = path.slice(1).split('/')[0];
  else if (site === 'youtube.com' || site === 'youtube-nocookie.com') {
    const [, kind, v] = path.split('/');
    id = kind === 'watch' ? /[?&]v=([^&]*)/.exec(query)?.[1] : ['embed', 'shorts', 'live'].includes(kind) ? v : '';
  }
  if (YT.test(id || '')) return { type: 'youtube', id, url: `https://www.youtube.com/watch?v=${id}`, embed: `https://www.youtube-nocookie.com/embed/${id}`, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
  const ext = /\.(mp4|m4v|webm|m3u8)$/i.exec(path)?.[1];
  if (!ext) return null;
  return { type: ext.toLowerCase() === 'm3u8' ? 'hls' : 'file', url: `https://${host}${m[2] || ''}${path}${query}` };
}
