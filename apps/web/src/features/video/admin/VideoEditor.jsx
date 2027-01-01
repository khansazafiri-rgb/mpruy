// Atur video satu BAB/butir, atau pasang satu video ke beberapa BAB/butir sekaligus.
import { ArrowUpToLine, Eye, EyeOff, Pencil, Trash2 } from 'lucide-react';
import { useState } from 'react';
import { Alert, Field, Modal } from '@/components/ui';
import { formatDetik } from '@/features/catatan-pa/praktikumVideo';
import { errorText } from '@/lib/api';
import pb from '@/lib/pb';
import { parseVideo } from '../videoLink';
import { parseDurasi } from './importCore';
import { COLLECTION, sendRows } from './useVideoCatalog';

const TYPE = { file: 'Berkas video', hls: 'HLS (kualitas menyesuaikan koneksi)', youtube: 'YouTube (kontrol milik YouTube, progres tidak tercatat)' };

/** Baca durasi dari metadata saja, tanpa mengunduh videonya. */
function probe(url) {
  return new Promise((resolve, reject) => {
    const v = document.createElement('video');
    const end = (fn, x) => { window.clearTimeout(t); v.removeAttribute('src'); v.load(); fn(x); };
    const t = window.setTimeout(() => end(reject, new Error('lama')), 15000);
    v.preload = 'metadata'; v.muted = true;
    v.onloadedmetadata = () => end(resolve, v.duration);
    v.onerror = () => { if (v.getAttribute('src')) end(reject, new Error('gagal')); };
    v.src = url;
  });
}

function VideoForm({ initial, defaultTitle, shared, onSave, onCancel, busy, saveLabel }) {
  const [f, setF] = useState({ url: initial?.url || '', title: initial?.title || defaultTitle || '', duration: initial?.duration ? formatDetik(initial.duration) : '', poster: initial?.poster || '' });
  const [everywhere, setEverywhere] = useState(true);
  const [check, setCheck] = useState('');
  const v = parseVideo(f.url);
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const test = async () => {
    setCheck('Memeriksa video...');
    try { const d = await probe(v.url); setF((x) => ({ ...x, duration: formatDetik(d) })); setCheck('Video bisa diputar. Durasinya sudah diisi.'); } catch { setCheck('Video belum bisa dibuka dari peramban ini. Pastikan tautannya langsung ke berkas dan bisa diakses.'); }
  };
  const moved = initial && v && v.url !== initial.url;
  return (
    <form className="space-y-3" onSubmit={(e) => { e.preventDefault(); onSave({ url: v.url, title: f.title.trim(), duration: parseDurasi(f.duration), poster: f.poster.trim() }, moved && shared.length > 0 && everywhere); }}>
      <Field label="Tautan video" htmlFor="ve-u" error={f.url && !v ? 'Belum dikenali. Pakai https dengan akhiran .mp4, .webm, atau .m3u8.' : ''} hint={v ? TYPE[v.type] : 'Tautan langsung ke berkas .mp4/.webm atau daftar putar .m3u8, dari hosting mana pun.'}>
        <input id="ve-u" type="url" className="input" required value={f.url} onChange={(e) => { setCheck(''); set('url')(e); }} />
      </Field>
      {moved && shared.length > 0 && <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={everywhere} onChange={(e) => setEverywhere(e.target.checked)} /> Ganti juga di {shared.length} tempat lain yang memakai video ini</label>}
      <Field label="Judul" htmlFor="ve-t"><input id="ve-t" className="input" required maxLength={200} value={f.title} onChange={set('title')} /></Field>
      <div className="grid gap-3 sm:grid-cols-[9rem_minmax(0,1fr)]">
        <Field label="Durasi" htmlFor="ve-d" hint="Contoh: 8:24"><input id="ve-d" className="input" value={f.duration} onChange={set('duration')} /></Field>
        <Field label="Gambar sampul (opsional)" htmlFor="ve-p" hint="Kosongkan untuk sampul MedCoel."><input id="ve-p" type="url" pattern="https://.+" className="input" value={f.poster} onChange={set('poster')} /></Field>
      </div>
      {check && <p className="text-sm text-ink-muted" role="status">{check}</p>}
      <div className="flex flex-wrap gap-2">
        <button type="submit" className="btn-primary" disabled={busy || !v || !f.title.trim()}>{saveLabel}</button>
        {v && v.type !== 'youtube' && <button type="button" className="btn-secondary" onClick={test}>Cek video dan isi durasi</button>}
        {onCancel && <button type="button" className="btn-ghost" onClick={onCancel}>Batal</button>}
      </div>
    </form>
  );
}

export function VideoEditor({ kind, target, rows, videos, place, onChanged, onClose }) {
  const [edit, setEdit] = useState(rows.length ? null : 'new'); // null | 'new' | baris
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const col = pb.collection(COLLECTION[kind]);
  const run = async (fn) => { setBusy(true); setError(''); try { await fn(); setEdit(null); } catch (e) { setError(errorText(e)); } finally { await onChanged(); setBusy(false); } };
  const sharedWith = (r) => videos.filter((x) => x.media && x.media === r.media && x.id !== r.id);
  const save = (data, everywhere) => run(async () => {
    if (edit === 'new') { await col.create({ ...place, ...data, hidden: false, order: Math.max(0, ...rows.map((r) => r.order)) + 1 }); return; }
    await col.update(edit.id, data);
    if (everywhere) for (const x of sharedWith(edit)) await col.update(x.id, { url: data.url, duration: data.duration });
  });
  // Video utama = urutan terkecil. Yang lain digeser ke belakang dengan urutan yang sama.
  const makeMain = (r) => run(async () => { const list = [r, ...rows.filter((x) => x.id !== r.id)]; for (const [i, x] of list.entries()) if (x.order !== i + 1) await col.update(x.id, { order: i + 1 }); });
  const main = rows.find((r) => !r.hidden);
  return (
    <Modal open size="lg" title={target.title} onClose={onClose}>
      <div className="space-y-4">
        <p className="meta">{[target.group, target.sub, target.code].filter(Boolean).join(' · ')}</p>
        <Alert>{error}</Alert>
        {rows.length > 0 && (
          <ul className="divide-y divide-line">
            {rows.map((r) => {
              const n = sharedWith(r).length;
              return (
                <li key={r.id} className="py-3">
                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
                    <div className="min-w-0 flex-1 basis-60">
                      <p className={`font-semibold ${r.hidden ? 'text-ink-faint line-through' : ''}`}>{r.title}</p>
                      <p className="truncate text-[13px] text-ink-muted"><a href={r.url} target="_blank" rel="noopener noreferrer" className="hover:underline">{r.url}</a></p>
                      <p className="mt-1 flex flex-wrap gap-1.5">
                        <span className={`chip ${r === main ? 'chip-brand' : ''}`}>{r.hidden ? 'Disembunyikan' : r === main ? 'Video utama' : 'Video tambahan'}</span>
                        {r.duration > 0 && <span className="chip">{formatDetik(r.duration)}</span>}
                        {n > 0 && <span className="chip chip-info">Dipakai juga di {n} tempat lain</span>}
                      </p>
                    </div>
                    <div className="flex">
                      {r !== main && !r.hidden && <button type="button" className="btn-icon rounded-lg" disabled={busy} onClick={() => makeMain(r)} aria-label={`Jadikan video utama: ${r.title}`} title="Jadikan video utama"><ArrowUpToLine size={17} /></button>}
                      <button type="button" className="btn-icon rounded-lg" disabled={busy} onClick={() => setEdit(r)} aria-label={`Ubah ${r.title}`} title="Ubah"><Pencil size={17} /></button>
                      <button type="button" className="btn-icon rounded-lg" disabled={busy} onClick={() => run(() => col.update(r.id, { hidden: !r.hidden }))} aria-label={`${r.hidden ? 'Tampilkan' : 'Sembunyikan'} ${r.title}`} title={r.hidden ? 'Tampilkan' : 'Sembunyikan'}>{r.hidden ? <Eye size={17} /> : <EyeOff size={17} />}</button>
                      <button type="button" className="btn-icon rounded-lg text-coral" disabled={busy} onClick={() => window.confirm(`Lepas video "${r.title}" dari sini? Berkas videonya tidak ikut terhapus.`) && run(() => col.delete(r.id))} aria-label={`Lepas ${r.title}`} title="Lepas"><Trash2 size={17} /></button>
                    </div>
                  </div>
                  {edit?.id === r.id && <div className="mt-3 rounded-xl bg-page p-4"><VideoForm initial={r} shared={sharedWith(r)} busy={busy} onSave={save} onCancel={() => setEdit(null)} saveLabel="Simpan" /></div>}
                </li>
              );
            })}
          </ul>
        )}
        {edit === 'new'
          ? <VideoForm defaultTitle={rows.length ? '' : target.title} shared={[]} busy={busy} onSave={save} onCancel={rows.length ? () => setEdit(null) : null} saveLabel={rows.length ? 'Tambah video' : 'Pasang video'} />
          : !edit && <button type="button" className="btn-secondary" onClick={() => setEdit('new')}>Tambah video lain</button>}
      </div>
    </Modal>
  );
}

/** Satu URL untuk beberapa butir/BAB terpilih: tautannya dipakai bersama, berkasnya tidak digandakan. */
export function AttachMany({ kind, targets, onDone, onClose }) {
  const [mode, setMode] = useState('lewati');
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const save = async (data) => {
    setBusy(true); setError('');
    try { onDone(await sendRows('admin/video/import', 'rows', targets.map((t) => ({ ...data, ref: t.ref })), { kind, mode })); } catch (e) { setError(e.message); setBusy(false); }
  };
  return (
    <Modal open size="lg" title={`Pasang satu video ke ${targets.length} ${kind === 'dm' ? 'butir' : 'BAB'}`} onClose={onClose}>
      <div className="space-y-4">
        <ul className="max-h-36 list-disc overflow-y-auto pl-5 text-sm">{targets.map((t) => <li key={t.ref}>{t.title} <span className="text-ink-muted">({t.code || t.group})</span></li>)}</ul>
        <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={mode === 'ganti'} onChange={(e) => setMode(e.target.checked ? 'ganti' : 'lewati')} /> Ganti video utama yang sudah terpasang. Tanpa centang ini, yang sudah punya video dilewati.</label>
        <Alert>{error}</Alert>
        <VideoForm defaultTitle={targets[0]?.title} shared={[]} busy={busy} onSave={save} saveLabel="Pasang video" />
      </div>
    </Modal>
  );
}
