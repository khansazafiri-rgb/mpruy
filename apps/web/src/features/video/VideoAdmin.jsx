// Kelola video satu mata kuliah (Dashboard > Mata kuliah & BAB > Video).
import { Eye, EyeOff, Trash2 } from 'lucide-react';
import { useCallback, useEffect, useState } from 'react';
import { Alert, Field, Modal } from '@/components/ui';
import { errorText } from '@/lib/api';
import pb from '@/lib/pb';
import { parseVideo } from './videoLink';

const EMPTY = { title: '', url: '', chapter: '' };
export default function VideoAdmin({ subject, chapters, onClose }) {
  const [rows, setRows] = useState(null);
  const [f, setF] = useState(EMPTY);
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const col = pb.collection('subject_videos');
  const load = useCallback(() => pb.collection('subject_videos').getFullList({ filter: pb.filter('subject = {:s}', { s: subject.id }), sort: 'order,created', requestKey: null }).then(setRows), [subject.id]);
  useEffect(() => { load().catch((e) => setError(errorText(e))); }, [load]);
  const run = async (fn) => { setBusy(true); setError(''); try { await fn(); await load(); } catch (e) { setError(errorText(e)); } finally { setBusy(false); } };
  const add = (e) => {
    e.preventDefault();
    if (!parseVideo(f.url)) { setError('Tautannya belum dikenali. Pakai tautan YouTube, atau berkas .mp4/.webm yang diawali https.'); return; }
    run(async () => { await col.create({ ...f, title: f.title.trim(), url: f.url.trim(), subject: subject.id, order: Math.max(0, ...(rows || []).map((r) => r.order)) + 1, hidden: false }); setF(EMPTY); });
  };
  return (
    <Modal open title={`Video: ${subject.name}`} onClose={onClose}>
      <div className="space-y-4">
        <Alert>{error}</Alert>
        {rows?.length === 0 && <p className="text-sm text-ink-muted">Belum ada video. Mahasiswa melihat tulisan &quot;Video sedang disiapkan&quot;.</p>}
        {rows?.length > 0 && (
          <ul className="divide-y divide-line">
            {rows.map((r) => (
              <li key={r.id} className="flex items-center gap-2 py-2">
                <span className={`min-w-0 flex-1 ${r.hidden ? 'text-ink-faint line-through' : ''}`}><b className="block">{r.title}</b><span className="block truncate text-xs text-ink-muted">{chapters.find((c) => c.id === r.chapter)?.title || 'Semua BAB'} · {r.url}</span></span>
                <button type="button" className="btn-icon rounded-lg" disabled={busy} onClick={() => run(() => col.update(r.id, { hidden: !r.hidden }))} aria-label={`${r.hidden ? 'Tampilkan' : 'Sembunyikan'} ${r.title}`}>{r.hidden ? <Eye size={17} /> : <EyeOff size={17} />}</button>
                <button type="button" className="btn-icon rounded-lg text-coral" disabled={busy} onClick={() => window.confirm(`Hapus video "${r.title}"?`) && run(() => col.delete(r.id))} aria-label={`Hapus ${r.title}`}><Trash2 size={17} /></button>
              </li>
            ))}
          </ul>
        )}
        <form onSubmit={add} className="space-y-3">
          <Field label="Judul video" htmlFor="vd-t"><input id="vd-t" className="input" maxLength={200} value={f.title} onChange={(e) => setF({ ...f, title: e.target.value })} /></Field>
          <Field label="Tautan video" htmlFor="vd-u" hint="Tautan YouTube, atau berkas .mp4/.webm lewat https."><input id="vd-u" type="url" className="input" value={f.url} onChange={(e) => setF({ ...f, url: e.target.value })} /></Field>
          <Field label="Untuk BAB" htmlFor="vd-c"><select id="vd-c" className="input" value={f.chapter} onChange={(e) => setF({ ...f, chapter: e.target.value })}><option value="">Semua BAB</option>{chapters.map((c) => <option key={c.id} value={c.id}>{c.title}</option>)}</select></Field>
          <button type="submit" className="btn-primary" disabled={busy || !f.title.trim() || !f.url.trim()}>Tambah video</button>
        </form>
      </div>
    </Modal>
  );
}
