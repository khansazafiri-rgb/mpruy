// Mengenali tautan video yang boleh diputar. Tautan lain ditolak, jadi alamat sembarangan tidak pernah masuk ke iframe.
const YT = /^[\w-]{11}$/;
export function parseVideo(raw) {
  let u;
  try { u = new URL(String(raw || '').trim()); } catch { return null; }
  if (u.protocol !== 'https:') return null;
  const host = u.hostname.replace(/^(www|m)\./, '');
  let id = '';
  if (host === 'youtu.be') id = u.pathname.slice(1).split('/')[0];
  else if (host === 'youtube.com' || host === 'youtube-nocookie.com') {
    const [, kind, v] = u.pathname.split('/');
    id = kind === 'watch' ? u.searchParams.get('v') : ['embed', 'shorts', 'live'].includes(kind) ? v : '';
  }
  if (id && YT.test(id)) return { type: 'youtube', id, watch: `https://www.youtube.com/watch?v=${id}`, embed: `https://www.youtube-nocookie.com/embed/${id}`, thumb: `https://i.ytimg.com/vi/${id}/hqdefault.jpg` };
  if (/\.(mp4|webm)$/i.test(u.pathname)) return { type: 'file', src: u.href };
  return null;
}
