// Akses data Catatan Dokter Muda (DM): indeks, bab, gambar (butuh login), dan progres belajar di perangkat.
import { ImageOff } from 'lucide-react';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import pb from '@/lib/pb';
import { useApi } from '@/lib/useApi';

export const DM = '/catatan-dm';
export const useDmIndex = () => useApi('catatan-dm/index');
export const useDmCari = () => useApi('catatan-dm/cari');
export const useDmCakupan = () => useApi('catatan-dm/cakupan');
export const useDmGlosarium = () => useApi('catatan-dm/glosarium');
/** Penanda butir yang punya video: { ada, selesai }. Gagal dimuat = tanpa penanda; catatannya tidak terpengaruh. */
export function useDmVideoMarks() {
  const { data } = useApi('catatan-dm/video');
  return useMemo(() => ({ ada: new Set(data?.butir), selesai: new Set(data?.selesai) }), [data]);
}
/** Video satu butir; null selama belum diketahui. */
export function useDmVideos(butir) {
  const { data, error } = useApi(`catatan-dm/video/${butir}`);
  return data?.butir === butir ? data.videos : error ? [] : null;
}
export const useDmBab = (id) => useApi(id ? `catatan-dm/bab/${id}` : null);

// Gambar: endpoint menuntut login, jadi diambil dengan header Authorization lalu dipasang sebagai blob.
const blobs = new Map();
function loadBlob(src) {
  if (!blobs.has(src)) {
    const p = fetch(pb.buildURL(`/api/medcoel/catatan-dm/aset/${src}`), { headers: { Authorization: pb.authStore.token || '' } })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); })
      .then((b) => URL.createObjectURL(b))
      .catch((e) => { blobs.delete(src); throw e; });
    blobs.set(src, p);
  }
  return blobs.get(src);
}

/** Gambar dimuat saat mendekati layar; lebar/tinggi tetap supaya tata letak tidak melompat. */
export function DmImage({ src, alt, w, h, onClick, className = '' }) {
  const box = useRef(null);
  const [url, setUrl] = useState('');
  const [failed, setFailed] = useState(false);
  const [near, setNear] = useState(false);
  useEffect(() => {
    if (near || !box.current) return undefined;
    if (!('IntersectionObserver' in window)) { setNear(true); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '600px 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);
  useEffect(() => {
    if (!near) return undefined;
    let live = true;
    loadBlob(src).then((u) => { if (live) setUrl(u); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [near, src]);
  return (
    <span ref={box} className={`dm-img ${url ? 'is-ready' : ''} ${className}`} style={url || !(w && h) ? undefined : { aspectRatio: `${w} / ${h}` }}>
      {failed ? <span className="dm-img-fail"><ImageOff size={20} aria-hidden /> Gambar belum bisa dimuat.</span>
        : url && <img src={url} alt={alt || ''} width={w || undefined} height={h || undefined} loading="lazy" decoding="async" onClick={onClick} draggable={false} />}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Progres belajar: tersimpan di perangkat (localStorage), dibagikan ke semua komponen lewat satu penyimpan.
//   paham:  { "bab/butir": waktu }          butir yang sudah ditandai paham
//   kartu:  { "bab/butir#kunci": {k, t} }   kotak Leitner 0..4 + waktu ulang berikutnya
//   tilik:  { "bab/butir": [indeks...] }    langkah daftar tilik OSCE yang sudah dicentang
//   langkah:{ "bab/butir": [indeks...] }    langkah prosedur yang sudah dicentang
//   kompetensi: { "bab/butir": [indeks...] } target kompetensi SKDI yang sudah dicentang sendiri
//   terakhir: "bab/butir"
// ---------------------------------------------------------------------------
const KEY = 'medcoel.dm.progres';
const EMPTY = { paham: {}, kartu: {}, tilik: {}, langkah: {}, kompetensi: {}, terakhir: '', mode: 'lengkap', jalur: '' };
let state = EMPTY;
const subs = new Set();
function read() {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(KEY) || '{}') }; } catch { return EMPTY; }
}
state = read();
export const getProgres = () => state;
function set(next) {
  state = next;
  try { localStorage.setItem(KEY, JSON.stringify(next)); } catch { /* penyimpanan dimatikan */ }
  subs.forEach((f) => f());
}
const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
if (typeof window !== 'undefined') {
  window.addEventListener('storage', (e) => { if (e.key === KEY) { state = read(); subs.forEach((f) => f()); } });
}
export const useProgres = () => useSyncExternalStore(subscribe, getProgres);

export const dmAct = {
  paham(key, on) {
    const paham = { ...state.paham };
    if (on) paham[key] = Date.now(); else delete paham[key];
    set({ ...state, paham });
  },
  terakhir(key) { if (state.terakhir !== key) set({ ...state, terakhir: key }); },
  mode(mode) { set({ ...state, mode }); },
  jalur(jalur) { if (state.jalur !== jalur) set({ ...state, jalur }); },
  list(kind, key, idx, on) {
    const cur = new Set(state[kind]?.[key] || []);
    if (on) cur.add(idx); else cur.delete(idx);
    set({ ...state, [kind]: { ...state[kind], [key]: [...cur].sort((a, b) => a - b) } });
  },
  resetList(kind, key) {
    const next = { ...state[kind] };
    delete next[key];
    set({ ...state, [kind]: next });
  },
  kartu(key, ingat) {
    const cur = state.kartu[key] || { k: 0, t: 0 };
    const k = ingat ? Math.min(4, cur.k + 1) : 0;
    const hari = [0, 1, 3, 7, 21][k];
    set({ ...state, kartu: { ...state.kartu, [key]: { k, t: Date.now() + hari * 86400000 } } });
  },
};

/** Satu daftar centang (OSCE / langkah) milik satu butir. */
export function useChecklist(kind, key) {
  const p = useProgres();
  const set_ = new Set(p[kind]?.[key] || []);
  const toggle = useCallback((i) => dmAct.list(kind, key, i, !new Set(getProgres()[kind]?.[key] || []).has(i)), [kind, key]);
  const reset = useCallback(() => dmAct.resetList(kind, key), [kind, key]);
  return { done: set_, toggle, reset };
}

/** Kunci stabil butir di penyimpanan progres. */
export const butirKey = (bab, butir) => `${bab}/${butir}`;
