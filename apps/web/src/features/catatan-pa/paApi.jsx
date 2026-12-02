// Akses data Catatan eksklusif kampus per mata kuliah (endpoint terjaga FK Universitas Airlangga), gambar, dan progres.
import { ImageOff } from 'lucide-react';
import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from 'react';
import { api } from '@/lib/api';
import pb from '@/lib/pb';
import { useApi } from '@/lib/useApi';
import { SUBJECTS } from './paBase';

export const paUrl = (path) => pb.buildURL(`/api/medcoel/catatan-pa/${path}`);
export const mkUrl = (mk, path) => pb.buildURL(`/api/medcoel/catatan/${mk}/${path}`);

// Mata kuliah aktif (pa/pk) untuk semua komponen di bawahnya; tanpa pembungkus = Patologi Anatomi.
const SubjectCtx = createContext(SUBJECTS.pa);
export const SubjectProvider = ({ subject, children }) => <SubjectCtx.Provider value={subject}>{children}</SubjectCtx.Provider>;
export const useSubject = () => useContext(SubjectCtx);

// Akses diperiksa satu kali untuk seluruh fitur (aturan sama untuk semua mata kuliah).
export const useAccess = () => useApi('catatan-pa/akses');
export const useCatatanIndex = (mk) => useApi(`catatan/${mk}/index`);
export const usePaIndex = () => useCatatanIndex(useSubject().mk);
export const usePaChapter = (id) => { const { mk } = useSubject(); return useApi(id ? `catatan/${mk}/bab/${id}` : null); };

// ---------------------------------------------------------------------------
// Gambar: endpoint menuntut login, jadi diambil dengan header Authorization lalu dipasang sebagai blob.
// Baru diambil saat mendekati layar; lebar/tinggi tetap supaya tata letak tidak melompat.
// ---------------------------------------------------------------------------
const blobs = new Map();
function loadBlob(mk, path) {
  const key = `${mk}/${path}`;
  if (!blobs.has(key)) {
    const p = fetch(mkUrl(mk, `aset/${path}`), { headers: { Authorization: pb.authStore.token || '' } })
      .then((r) => { if (!r.ok) throw new Error(String(r.status)); return r.blob(); })
      .then((b) => URL.createObjectURL(b))
      .catch((e) => { blobs.delete(key); throw e; });
    blobs.set(key, p);
  }
  return blobs.get(key);
}

export function PaImage({ path, alt, w, h, className = '', imgClass = '', eager = false, onClick }) {
  const { mk } = useSubject();
  const box = useRef(null);
  const [src, setSrc] = useState('');
  const [failed, setFailed] = useState(false);
  const [near, setNear] = useState(eager);
  useEffect(() => {
    if (near || !box.current) return undefined;
    if (!('IntersectionObserver' in window)) { setNear(true); return undefined; }
    const io = new IntersectionObserver((es) => { if (es.some((x) => x.isIntersecting)) { setNear(true); io.disconnect(); } }, { rootMargin: '500px 0px' });
    io.observe(box.current);
    return () => io.disconnect();
  }, [near]);
  useEffect(() => {
    if (!near) return undefined;
    let live = true;
    loadBlob(mk, path).then((u) => { if (live) setSrc(u); }).catch(() => { if (live) setFailed(true); });
    return () => { live = false; };
  }, [near, path, mk]);
  const fixed = !(w && h); // ukuran tak diketahui: kotak 4:3 tetap, gambar dimuat di dalamnya (tanpa lompatan tata letak)
  const ratio = fixed ? undefined : { aspectRatio: `${w} / ${h}` };
  return (
    <span ref={box} className={`pa-img ${src ? 'is-ready' : ''} ${fixed ? 'is-fixed' : ''} ${className}`} style={src ? undefined : ratio}>
      {failed ? <span className="pa-img-fail"><ImageOff size={20} aria-hidden /> Gambar belum bisa dimuat.</span>
        : src && <img src={src} alt={alt || ''} width={w || undefined} height={h || undefined} loading="lazy" decoding="async" className={imgClass} onClick={onClick} draggable={false} />}
    </span>
  );
}

// ---------------------------------------------------------------------------
// Progres: tersimpan di akun (server); salinan lokal sebagai cadangan bila jaringan putus.
// ---------------------------------------------------------------------------
const writeLocal = (key, v) => { try { localStorage.setItem(key, v); } catch { /* penyimpanan dimatikan */ } };
const EMPTY = { kedalaman: 'standar', paham: {}, kartu: {}, salah: {}, jawab: {} };
const ProgressCtx = createContext(null);

function readLocalProgress(key) {
  try { return { ...EMPTY, ...JSON.parse(localStorage.getItem(key) || '{}') }; } catch { return EMPTY; }
}

export function ProgressProvider({ subject = SUBJECTS.pa, children }) {
  const { mk, storeKey: PROG_KEY } = subject;
  const [data, setData] = useState(() => readLocalProgress(PROG_KEY));
  const [synced, setSynced] = useState('loading'); // loading | ok | offline
  const timer = useRef(null);
  const latest = useRef(data);
  latest.current = data;

  useEffect(() => {
    let live = true;
    api(`catatan/${mk}/progres`).then((s) => {
      if (!live) return;
      // gabungkan: penanda dari server + penanda lokal yang belum sempat terkirim
      const local = readLocalProgress(PROG_KEY);
      const merged = { ...s };
      ['paham', 'kartu', 'salah', 'jawab'].forEach((k) => { merged[k] = { ...s[k], ...local[k] }; });
      latest.current = merged;
      setData(merged);
      setSynced('ok');
    }).catch(() => { if (live) setSynced('offline'); });
    return () => { live = false; clearTimeout(timer.current); };
  }, [mk, PROG_KEY]);

  const update = useCallback((fn) => {
    const next = fn(latest.current);
    latest.current = next;
    setData(next);
    writeLocal(PROG_KEY, JSON.stringify(next));
    clearTimeout(timer.current);
    timer.current = setTimeout(() => {
      api(`catatan/${mk}/progres`, { method: 'PUT', body: latest.current }).then(() => setSynced('ok')).catch(() => setSynced('offline'));
    }, 900);
  }, [mk, PROG_KEY]);

  const api2 = useMemo(() => ({
    data,
    synced,
    setDepth: (d) => update((p) => ({ ...p, kedalaman: d })),
    togglePaham: (bab, part) => update((p) => {
      const k = `${bab}#${part}`;
      const paham = { ...p.paham };
      if (paham[k]) delete paham[k]; else paham[k] = 1;
      return { ...p, paham };
    }),
    // Latihan soal: jawaban terakhir dan penanda "salah" (hilang bila kemudian dijawab benar)
    answer: (id, letter, correct) => update((p) => {
      const salah = { ...p.salah };
      if (correct) delete salah[id]; else salah[id] = 1;
      return { ...p, jawab: { ...p.jawab, [id]: letter }, salah };
    }),
    resetAnswer: (id) => update((p) => { const jawab = { ...p.jawab }; delete jawab[id]; return { ...p, jawab }; }),
    isPaham: (bab, part) => !!data.paham[`${bab}#${part}`],
    countPaham: (bab) => Object.keys(data.paham).filter((k) => k.startsWith(`${bab}#`)).length,
  }), [data, synced, update]);
  return <ProgressCtx.Provider value={api2}>{children}</ProgressCtx.Provider>;
}

export const useProgress = () => useContext(ProgressCtx);

// ---------------------------------------------------------------------------
// Soal: dimuat per kelompok (bab atau farmakologi), disimpan di memori selama sesi
// ---------------------------------------------------------------------------
const soalCache = new Map();
export function loadSoal(mk, id) {
  const key = `${mk}/${id}`;
  if (!soalCache.has(key)) soalCache.set(key, api(`catatan/${mk}/soal/${id}`).catch((e) => { soalCache.delete(key); throw e; }));
  return soalCache.get(key);
}
export function useSoal(ids) {
  const { mk } = useSubject();
  const key = `${mk}:${ids.join(',')}`;
  const [state, setState] = useState({ loading: true, error: null, data: [] });
  useEffect(() => {
    if (!ids.length) { setState({ loading: false, error: null, data: [] }); return undefined; }
    let live = true;
    setState((s) => ({ ...s, loading: true, error: null }));
    Promise.all(ids.map((id) => loadSoal(mk, id))).then((data) => { if (live) setState({ loading: false, error: null, data }); })
      .catch((error) => { if (live) setState({ loading: false, error, data: [] }); });
    return () => { live = false; };
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [key]);
  return state;
}
