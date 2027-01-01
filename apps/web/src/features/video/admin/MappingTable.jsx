// Video yang belum punya kode: admin memastikan tujuannya dulu, baru dihubungkan. Tebakan tidak pernah dipasang sendiri.
import { ExternalLink, Search, Trash2 } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Alert, EmptyState, Modal } from '@/components/ui';
import { errorText } from '@/lib/api';
import pb from '@/lib/pb';
import { norm } from './importCore';
import { sendRows } from './useVideoCatalog';

function TargetPicker({ targets, initial, onPick, onClose }) {
  const [q, setQ] = useState(initial);
  const list = useMemo(() => { const w = norm(q).split(' ').filter(Boolean); return targets.filter((t) => { const s = norm(`${t.title} ${t.code} ${t.ref} ${t.group} ${t.groupId}`); return w.every((x) => s.includes(x)); }).slice(0, 40); }, [q, targets]);
  return (
    <Modal open size="lg" title="Pilih tujuan video" onClose={onClose}>
      <div className="space-y-3">
        <div className="relative"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden /><input className="input !pl-10" type="search" value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari nama atau kode" placeholder="Cari nama atau kode" /></div>
        {!list.length && <p className="text-sm text-ink-muted">Tidak ada yang cocok. Coba kata yang lebih pendek.</p>}
        <ul className="divide-y divide-line">{list.map((t) => <li key={t.ref}><button type="button" className="block w-full rounded-lg px-2 py-2.5 text-left hover:bg-page" onClick={() => onPick(t.ref)}><b className="block">{t.title}</b><span className="text-[13px] text-ink-muted">{[t.code, t.group, t.sub].filter(Boolean).join(' · ')}</span></button></li>)}</ul>
      </div>
    </Modal>
  );
}

export default function MappingTable({ mappings, targets, byRef, onDone, onChanged }) {
  const [choice, setChoice] = useState({}); // id -> ref pilihan admin (menimpa tebakan)
  const [sure, setSure] = useState(() => new Set());
  const [extra, setExtra] = useState(() => new Set());
  const [picking, setPicking] = useState(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const index = useMemo(() => new Map(targets.map((t) => [t.ref, t])), [targets]);
  const refOf = (m) => choice[m.id] ?? m.suggestion;
  const flip = (set, id) => set((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  if (!mappings.length) return <EmptyState title="Semua video sudah punya tempat" mascot="nilo" mood="cheer">Video tanpa kode dari Impor massal akan menunggu di sini untuk kamu cocokkan.</EmptyState>;
  const chosen = mappings.filter((m) => sure.has(m.id) && index.has(refOf(m)));
  const link = async () => {
    setBusy(true); setError('');
    try {
      const r = await sendRows('admin/video/mappings', 'items', chosen.map((m) => ({ id: m.id, ref: refOf(m), extra: extra.has(m.id) })), { mode: 'lewati' });
      setSure(new Set());
      onDone({ ...r, kept: 0 }, r.failed.map((f) => `${chosen[f.i].title}: ${f.reason}`));
    } catch (e) { setError(e.message); } finally { setBusy(false); }
  };
  const remove = async (m) => { if (!window.confirm(`Hapus "${m.title}" dari daftar ini? Berkas videonya tidak ikut terhapus.`)) return; try { await pb.collection('video_mappings').delete(m.id); await onChanged(); } catch (e) { setError(errorText(e)); } };
  return (
    <div className="space-y-4">
      <p className="max-w-2xl text-[15px] leading-relaxed text-ink-muted">Buka videonya, pastikan tujuannya benar, lalu centang. Tujuan yang sudah terisi hanya tebakan dari judul atau nama berkas.</p>
      <Alert>{error}</Alert>
      <ul className="card divide-y divide-line">
        {mappings.map((m) => {
          const t = index.get(refOf(m));
          const taken = t && byRef.has(t.ref);
          return (
            <li key={m.id} className="grid gap-3 p-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)_auto] lg:items-center">
              <div className="min-w-0"><b className="block">{m.title}</b><a href={m.url} target="_blank" rel="noopener noreferrer" className="flex min-h-8 items-center gap-1 text-[13px] text-academic hover:underline"><ExternalLink size={13} className="shrink-0" aria-hidden /><span className="truncate">{m.url}</span></a>{m.code && <span className="text-[13px] text-ink-muted">Kode di berkas: {m.code}</span>}</div>
              <div className="min-w-0">
                <button type="button" className="w-full rounded-xl border border-line px-3 py-2 text-left hover:border-brand" onClick={() => setPicking(m)}>{t ? <><b className="block">{t.title}</b><span className="text-[13px] text-ink-muted">{[t.code, t.group].filter(Boolean).join(' · ')}{choice[m.id] === undefined && ' · tebakan'}</span></> : <span className="text-ink-muted">Pilih {m.kind === 'dm' ? 'butir' : 'BAB'}</span>}</button>
                {taken && <label className="mt-1.5 flex items-center gap-2 text-[13px]"><input type="checkbox" checked={extra.has(m.id)} onChange={() => flip(setExtra, m.id)} /> Sudah punya video. Pasang sebagai tambahan</label>}
              </div>
              <div className="flex items-center gap-1">
                <label className="flex min-h-11 items-center gap-2 pr-2 text-sm font-semibold"><input type="checkbox" className="h-5 w-5 accent-[rgb(var(--brand))]" disabled={!t || (taken && !extra.has(m.id))} checked={sure.has(m.id)} onChange={() => flip(setSure, m.id)} /> Sudah benar</label>
                <button type="button" className="btn-icon rounded-lg text-coral" onClick={() => remove(m)} aria-label={`Hapus ${m.title}`}><Trash2 size={17} /></button>
              </div>
            </li>
          );
        })}
      </ul>
      <button type="button" className="btn-primary" disabled={!chosen.length || busy} onClick={link}>{chosen.length ? `Hubungkan ${chosen.length} video` : 'Centang yang sudah benar'}</button>
      {picking && <TargetPicker targets={targets} initial={index.has(refOf(picking)) ? '' : picking.title} onClose={() => setPicking(null)} onPick={(ref) => { setChoice({ ...choice, [picking.id]: ref }); setPicking(null); }} />}
    </div>
  );
}
