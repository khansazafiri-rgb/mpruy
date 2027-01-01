// Posisi menonton: langsung di perangkat (tahan koneksi putus), lalu dikirim ke akun supaya bisa dilanjutkan di perangkat lain.
import { api } from '@/lib/api';
import pb from '@/lib/pb';
import { newest } from './playerCore';

const KEY = 'medcoel.video.posisi';
const PREF = 'medcoel.video.setelan';
const KEEP = 150; // video terakhir yang diingat di perangkat
const read = (k) => { try { return JSON.parse(localStorage.getItem(k) || '{}') || {}; } catch { return {}; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* penyimpanan dimatikan atau penuh */ } };
// Satu perangkat bisa dipakai beberapa akun: posisi disimpan per akun.
const keyOf = (media) => `${pb.authStore.record?.id || '-'}:${media}`;

export const progressOf = (video) => newest(read(KEY)[keyOf(video.media)], video.progress);

export function saveLocal(video, p) {
  const all = read(KEY);
  const k = keyOf(video.media);
  const old = all[k];
  delete all[k];
  const rest = Object.entries(all).sort((a, b) => a[1].at - b[1].at).slice(-(KEEP - 1));
  write(KEY, { ...Object.fromEntries(rest), [k]: { ...p, done: !!(p.done || old?.done), at: Date.now() } });
}

/** keepalive: tetap terkirim walau halaman sedang ditutup. */
export const saveRemote = (video, p, keepalive = false) => api('video/progress', { method: 'PUT', body: { kind: video.kind, id: video.id, ...p }, keepalive });

export const readPrefs = () => { const p = read(PREF); return { rate: p.rate >= 0.5 && p.rate <= 2 ? p.rate : 1, volume: p.volume >= 0 && p.volume <= 1 ? p.volume : 1, muted: !!p.muted }; };
export const savePrefs = (p) => write(PREF, p);
