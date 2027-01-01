// Data halaman admin Video: daftar tempat (BAB atau butir) dan video yang terpasang di masing-masing.
import { useCallback, useEffect, useMemo, useState } from 'react';
import { useCatalog } from '@/components/admin/useCatalog';
import { api, errorText } from '@/lib/api';
import pb from '@/lib/pb';

export const COLLECTION = { bab: 'subject_videos', dm: 'dm_videos' };
/** Video lama yang berlaku untuk seluruh mata kuliah (tanpa BAB) disimpan di tempat "mk:<id>". */
export const wholeSubject = (id) => `mk:${id}`;

const all = (name, options) => pb.collection(name).getFullList({ requestKey: null, ...options });

export function useVideoCatalog(kind) {
  const { subjects, chapters } = useCatalog();
  const [dm, setDm] = useState(null);
  const [rows, setRows] = useState({ bab: null, dm: null });
  const [mappings, setMappings] = useState([]);
  const [error, setError] = useState('');
  const reload = useCallback(async () => {
    setError('');
    try {
      const [videos, maps] = await Promise.all([all(COLLECTION[kind], { sort: 'order,created' }), all('video_mappings', { sort: 'created', filter: pb.filter('kind = {:kind}', { kind }) })]);
      setRows((r) => ({ ...r, [kind]: videos })); setMappings(maps);
    } catch (e) { setError(errorText(e)); }
  }, [kind]);
  useEffect(() => { setMappings([]); reload(); }, [reload]);
  useEffect(() => { if (kind === 'dm' && !dm) api('catatan-dm/index').then(setDm).catch((e) => setError(e.message)); }, [kind, dm]);

  // targets: { ref, code, title, groupId, group, subId, sub }
  const targets = useMemo(() => (kind === 'dm'
    ? (dm?.stase || []).flatMap((s) => s.bab.flatMap((b) => b.butir.map((x) => ({ ref: x.id, code: x.skdi, title: x.judul, groupId: s.kode, group: s.nama, subId: b.id, sub: b.judul }))))
    : subjects.flatMap((s) => chapters.filter((c) => c.subject === s.id && !c.drilling).map((c) => ({ ref: c.id, code: '', title: c.title, groupId: s.id, group: s.name, subId: '', sub: '' })))), [kind, dm, subjects, chapters]);
  const byRef = useMemo(() => {
    const m = new Map();
    (rows[kind] || []).forEach((r) => { const k = kind === 'dm' ? r.butir : r.chapter || wholeSubject(r.subject); if (!m.has(k)) m.set(k, []); m.get(k).push(r); });
    return m;
  }, [rows, kind]);
  return { targets, byRef, videos: rows[kind] || [], mappings, subjects, loading: !rows[kind] || !targets.length, error, reload };
}

/** Kirim bertahap (server menerima 500 baris sekaligus) lalu jumlahkan hasilnya. */
export async function sendRows(path, field, list, extra, onStep) {
  const sum = { added: 0, replaced: 0, updated: 0, same: 0, kept: 0, pending: 0, failed: [] };
  for (let i = 0; i < list.length; i += 250) {
    const r = await api(path, { method: 'POST', body: { ...extra, [field]: list.slice(i, i + 250) } });
    Object.keys(sum).forEach((k) => { if (k !== 'failed') sum[k] += r[k] || 0; });
    sum.failed.push(...r.failed.map((f) => ({ ...f, i: f.i + i })));
    onStep?.(Math.min(list.length, i + 250));
  }
  return sum;
}
