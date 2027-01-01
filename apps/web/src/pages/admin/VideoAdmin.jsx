// Admin > Video pembelajaran. Dua ruang terpisah mengikuti strukturnya: preklinik (mata kuliah > BAB) dan Catatan DM (stase > bab > butir).
import { Search } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import AdminHeader from '@/components/admin/AdminHeader';
import { Alert, ErrorState, PageLoader, ProgressBar, Segmented, Tabs } from '@/components/ui';
import BulkImport, { resultText } from '@/features/video/admin/BulkImport';
import { norm } from '@/features/video/admin/importCore';
import MappingTable from '@/features/video/admin/MappingTable';
import { useVideoCatalog, wholeSubject } from '@/features/video/admin/useVideoCatalog';
import { AttachMany, VideoEditor } from '@/features/video/admin/VideoEditor';
import { VideoMark } from '@/features/video/VideoSection';

const PAGE = 60;

function TargetList({ kind, cat, group, setGroup, onReport }) {
  const { targets, byRef, videos, subjects, reload } = cat;
  const [sub, setSub] = useState('');
  const [status, setStatus] = useState('semua');
  const [q, setQ] = useState('');
  const [limit, setLimit] = useState(PAGE);
  const [picked, setPicked] = useState(() => new Set());
  const [open, setOpen] = useState(null);
  const [many, setMany] = useState(false);
  useEffect(() => { setLimit(PAGE); }, [group, sub, status, q]);
  const groups = useMemo(() => {
    const m = new Map();
    targets.forEach((t) => { const g = m.get(t.groupId) || { id: t.groupId, name: t.group, total: 0, have: 0, subs: new Map() }; m.set(t.groupId, g); g.total += 1; const have = byRef.has(t.ref) ? 1 : 0; g.have += have; if (t.subId) { const s = g.subs.get(t.subId) || { name: t.sub, total: 0, have: 0 }; g.subs.set(t.subId, s); s.total += 1; s.have += have; } });
    return m;
  }, [targets, byRef]);
  const words = norm(q).split(' ').filter(Boolean);
  const list = targets.filter((t) => (!group || t.groupId === group) && (!sub || t.subId === sub) && (status === 'semua' || byRef.has(t.ref) === (status === 'sudah')) && (!words.length || words.every((w) => norm(`${t.title} ${t.code} ${t.ref}`).includes(w))));
  // Video lama tanpa BAB berlaku untuk seluruh mata kuliah: tetap bisa diatur di baris paling atas.
  const whole = kind === 'bab' ? subjects.filter((s) => (group ? s.id === group : byRef.has(wholeSubject(s.id))) && status !== 'belum' && !words.length).map((s) => ({ ref: wholeSubject(s.id), subject: s.id, title: 'Seluruh mata kuliah', group: s.name, groupId: s.id })) : [];
  const flip = (ref) => setPicked((s) => { const n = new Set(s); if (n.has(ref)) n.delete(ref); else n.add(ref); return n; });
  const noun = kind === 'dm' ? 'butir' : 'BAB';
  const row = (t) => {
    const mine = byRef.get(t.ref) || [];
    const main = mine.find((v) => !v.hidden) || mine[0];
    return (
      <li key={t.ref} className="flex items-center gap-3 px-3 py-2.5 sm:px-4">
        {t.subject ? <span className="w-5 shrink-0" /> : <input type="checkbox" className="h-5 w-5 shrink-0 accent-[rgb(var(--brand))]" checked={picked.has(t.ref)} onChange={() => flip(t.ref)} aria-label={`Pilih ${t.title}`} />}
        <div className="min-w-0 flex-1">
          <p className="font-semibold leading-snug">{t.title}</p>
          <p className="text-[13px] text-ink-muted">{[t.code || (kind === 'dm' ? t.ref : ''), !group && t.group, !sub && t.sub].filter(Boolean).join(' · ')}</p>
          {main && main.title !== t.title && <p className="truncate text-[13px] text-brand-dark">{main.title}</p>}
        </div>
        {main ? <span className="flex shrink-0 items-center gap-2 text-[13px] text-ink-muted"><VideoMark />{mine.length > 1 && `${mine.length} video`}{main.hidden && 'tersembunyi'}</span> : <span className="shrink-0 text-[13px] text-ink-faint">Belum ada</span>}
        <button type="button" className="btn-secondary btn-sm shrink-0" onClick={() => setOpen(t)}>{main ? 'Atur' : 'Pasang'}</button>
      </li>
    );
  };
  return (
    <div className="space-y-4">
      <div className={`grid gap-3 ${kind === 'dm' ? 'md:grid-cols-3' : 'md:grid-cols-2'}`}>
        <select className="input" aria-label={kind === 'dm' ? 'Stase' : 'Mata kuliah'} value={group} onChange={(e) => { setGroup(e.target.value); setSub(''); }}>
          <option value="">{kind === 'dm' ? 'Semua stase' : 'Semua mata kuliah'}</option>
          {[...groups.values()].map((g) => <option key={g.id} value={g.id}>{g.name} ({g.have}/{g.total})</option>)}
        </select>
        {kind === 'dm' && <select className="input" aria-label="Bab" value={sub} disabled={!group} onChange={(e) => setSub(e.target.value)}><option value="">{group ? 'Semua bab' : 'Pilih stase dulu'}</option>{[...(groups.get(group)?.subs || [])].map(([id, s]) => <option key={id} value={id}>{s.name} ({s.have}/{s.total})</option>)}</select>}
        <div className="relative"><Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-ink-muted" aria-hidden /><input type="search" className="input !pl-10" value={q} onChange={(e) => setQ(e.target.value)} placeholder={kind === 'dm' ? 'Cari nama atau kode SKDI' : 'Cari nama BAB'} aria-label="Cari" /></div>
      </div>
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Segmented label="Status video" value={status} onChange={setStatus} items={[{ value: 'semua', label: 'Semua' }, { value: 'belum', label: 'Belum ada video' }, { value: 'sudah', label: 'Sudah ada' }]} />
        <p className="meta" aria-live="polite">{list.length.toLocaleString('id-ID')} {noun}</p>
      </div>
      {picked.size > 0 && (
        <div className="sticky top-2 z-10 flex flex-wrap items-center gap-2 rounded-xl border border-brand/30 bg-brand-soft px-4 py-2.5">
          <p className="mr-auto text-sm font-semibold">{picked.size} {noun} dipilih</p>
          <button type="button" className="btn-ghost btn-sm" onClick={() => setPicked(new Set())}>Batal pilih</button>
          <button type="button" className="btn-primary btn-sm" onClick={() => setMany(true)}>Pasang satu video</button>
        </div>
      )}
      {list.length + whole.length > 0 ? <ul className="card divide-y divide-line">{whole.map(row)}{list.slice(0, limit).map(row)}</ul> : <p className="card p-5 text-sm text-ink-muted">Tidak ada {noun} yang cocok dengan saringan ini.</p>}
      {list.length > limit && <button type="button" className="btn-secondary" onClick={() => setLimit(limit + PAGE * 2)}>Tampilkan {Math.min(PAGE * 2, list.length - limit)} lagi</button>}
      {open && <VideoEditor key={open.ref} kind={kind} target={open} rows={byRef.get(open.ref) || []} videos={videos} place={kind === 'dm' ? { butir: open.ref } : { subject: open.groupId, chapter: open.subject ? '' : open.ref }} onChanged={reload} onClose={() => setOpen(null)} />}
      {many && <AttachMany kind={kind} targets={targets.filter((t) => picked.has(t.ref))} onClose={() => setMany(false)} onDone={(r) => { setMany(false); setPicked(new Set()); onReport(r); }} />}
    </div>
  );
}

function Workspace({ kind, group, setGroup }) {
  const cat = useVideoCatalog(kind);
  const [tab, setTab] = useState('daftar');
  const [report, setReport] = useState(null); // { text, failed }
  if (cat.error) return <ErrorState onRetry={cat.reload}>{cat.error}</ErrorState>;
  if (cat.loading) return <PageLoader />;
  const have = cat.targets.filter((t) => cat.byRef.has(t.ref)).length;
  const noun = kind === 'dm' ? 'butir' : 'BAB';
  const known = new Set(cat.targets.map((t) => t.ref));
  const lost = kind === 'dm' ? cat.videos.filter((v) => !known.has(v.butir)) : [];
  const done = (r, failed = []) => { setReport({ text: resultText(r), failed }); cat.reload(); };
  return (
    <div className="space-y-5">
      <div className="card p-4">
        <p className="mb-2"><b className="font-display text-xl">{have.toLocaleString('id-ID')}</b> dari {cat.targets.length.toLocaleString('id-ID')} {noun} sudah punya video</p>
        <ProgressBar value={have} max={cat.targets.length} className="!h-2" label="Cakupan video" />
      </div>
      {lost.length > 0 && <Alert kind="warn">{lost.length} video terpasang pada kode butir yang sudah tidak ada di Catatan DM: {lost.slice(0, 5).map((v) => `${v.title} (${v.butir})`).join(', ')}. Pasang ulang ke butir yang baru.</Alert>}
      <Tabs value={tab} onChange={(t) => { setTab(t); setReport(null); }} tabs={[{ value: 'daftar', label: `Daftar ${noun}` }, { value: 'impor', label: 'Impor massal' }, { value: 'cocok', label: `Perlu dicocokkan${cat.mappings.length ? ` (${cat.mappings.length})` : ''}` }]} />
      {report && <Alert kind={report.failed.length ? 'warn' : 'success'}>{report.text}.{report.failed.length > 0 && <ul className="mt-1 max-h-40 list-disc overflow-y-auto pl-5">{report.failed.map((f, i) => <li key={i}>{f}</li>)}</ul>}</Alert>}
      {tab === 'daftar' && <TargetList kind={kind} cat={cat} group={group} setGroup={setGroup} onReport={done} />}
      {tab === 'impor' && <BulkImport kind={kind} targets={cat.targets} byRef={cat.byRef} onDone={done} />}
      {tab === 'cocok' && <MappingTable mappings={cat.mappings} targets={cat.targets} byRef={cat.byRef} onDone={done} onChanged={cat.reload} />}
    </div>
  );
}

export default function VideoAdmin() {
  const [params, setParams] = useSearchParams();
  const kind = params.get('ruang') === 'dm' ? 'dm' : 'bab';
  const key = kind === 'dm' ? 'stase' : 'mk';
  const setGroup = (v) => setParams({ ...(kind === 'dm' ? { ruang: 'dm' } : {}), ...(v ? { [key]: v } : {}) }, { replace: true });
  return (
    <div className="space-y-5">
      <AdminHeader title="Video pembelajaran">Pasang satu video utama untuk tiap BAB preklinik dan tiap butir Catatan DM. Yang disimpan hanya tautannya, berkas videonya tetap di hosting.</AdminHeader>
      <Segmented label="Ruang video" className="max-w-lg" value={kind} onChange={(v) => setParams(v === 'dm' ? { ruang: 'dm' } : {}, { replace: true })} items={[{ value: 'bab', label: 'Mata kuliah preklinik' }, { value: 'dm', label: 'Catatan DM' }]} />
      <Workspace key={kind} kind={kind} group={params.get(key) || ''} setGroup={setGroup} />
    </div>
  );
}
