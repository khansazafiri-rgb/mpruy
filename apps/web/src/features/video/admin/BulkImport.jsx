// Impor massal: unduh templat -> isi kolom url -> tempel/unggah -> periksa -> pasang.
import { Download, FileUp } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Alert, Field, ProgressBar } from '@/components/ui';
import { formatDetik } from '@/features/catatan-pa/praktikumVideo';
import { buildIndex, parseTable, resolveRows, toCsv, toObjects } from './importCore';
import { sendRows } from './useVideoCatalog';

export const resultText = (r) => [[r.added, 'dipasang'], [r.replaced, 'diganti'], [r.updated, 'diperbarui'], [r.same, 'sudah ada, tidak berubah'], [r.kept, 'dilewati karena sudah punya video utama'], [r.pending, 'masuk Perlu dicocokkan'], [r.failed.length, 'gagal']].filter(([n]) => n).map(([n, t]) => `${n} ${t}`).join(', ') || 'Tidak ada perubahan';

export function downloadCsv(name, rows) {
  const a = document.createElement('a');
  a.href = URL.createObjectURL(new Blob([toCsv(rows)], { type: 'text/csv;charset=utf-8' }));
  a.download = name;
  a.click();
  window.setTimeout(() => URL.revokeObjectURL(a.href), 1000);
}

export default function BulkImport({ kind, targets, byRef, onDone }) {
  const [text, setText] = useState('');
  const [mode, setMode] = useState('lewati');
  const [sent, setSent] = useState(null);
  const [error, setError] = useState('');
  const index = useMemo(() => buildIndex(targets), [targets]);
  const plan = useMemo(() => (text.trim() ? resolveRows(toObjects(parseTable(text), index.codes), index) : null), [text, index]);
  const noun = kind === 'dm' ? 'butir' : 'BAB';

  const template = () => downloadCsv(`video-${kind === 'dm' ? 'catatan-dm' : 'preklinik'}.csv`, [
    kind === 'dm' ? ['kode', 'skdi', 'stase', 'bab', 'nama', 'url', 'judul', 'durasi', 'poster', 'peran'] : ['kode', 'mata kuliah', 'bab', 'url', 'judul', 'durasi', 'poster', 'peran'],
    ...targets.flatMap((t) => (byRef.get(t.ref) || [null]).map((v, i) => [t.ref, ...(kind === 'dm' ? [t.code, t.group, t.sub, t.title] : [t.group, t.title]), v?.url, v?.title, v?.duration ? formatDetik(v.duration) : '', v?.poster, v ? (i ? 'tambahan' : 'utama') : ''])),
  ]);
  const pick = async (e) => { const f = e.target.files?.[0]; e.target.value = ''; if (f) setText(await f.text()); };
  const total = plan ? plan.ready.length + plan.pending.length : 0;
  const send = async () => {
    setError(''); setSent(0);
    const rows = [...plan.ready, ...plan.pending].map(({ target: _t, line: _l, ...r }) => r);
    try {
      const r = await sendRows('admin/video/import', 'rows', rows, { kind, mode }, setSent);
      setText('');
      onDone(r, r.failed.map((f) => `${rows[f.i].title}: ${f.reason}`));
    } catch (e) { setError(`${e.message} Baris yang sudah terkirim aman; ulangi saja dengan daftar yang sama.`); } finally { setSent(null); }
  };

  return (
    <div className="space-y-5">
      <ol className="list-decimal space-y-1 pl-5 text-[15px] leading-relaxed">
        <li>Unduh templat. Semua {targets.length.toLocaleString('id-ID')} {noun} sudah ada di dalamnya lengkap dengan kodenya.</li>
        <li>Isi kolom <b>url</b> di Excel atau Google Sheets. Baris tanpa url dilewati, dan satu url boleh dipakai di banyak baris.</li>
        <li>Unggah kembali berkas CSV-nya, atau salin selnya dan tempel di bawah.</li>
      </ol>
      <div className="flex flex-wrap gap-2">
        <button type="button" className="btn-secondary" onClick={template} disabled={!targets.length}><Download size={17} aria-hidden /> Unduh templat</button>
        <label className="btn-secondary cursor-pointer focus-within:outline focus-within:outline-2"><FileUp size={17} aria-hidden /> Unggah CSV<input type="file" accept=".csv,.tsv,.txt,text/csv" className="sr-only" onChange={pick} /></label>
      </div>
      <Field label="Atau tempel di sini" htmlFor="bi-t" hint="Kolom wajib: url. Dengan kolom kode, video langsung terpasang. Tanpa kode, video masuk daftar Perlu dicocokkan.">
        <textarea id="bi-t" className="input font-mono text-[13px]" rows={6} spellCheck={false} value={text} onChange={(e) => setText(e.target.value)} placeholder={kind === 'dm' ? 'kode;url;judul\nP26.KVS.T02;https://…/hipertensi.mp4;Hipertensi esensial' : 'kode;url;judul'} />
      </Field>
      {plan && (
        <section className="space-y-4" aria-label="Hasil pemeriksaan">
          <dl className="flex flex-wrap gap-x-8 gap-y-2">
            {[['Siap dipasang', plan.ready.length], ['Perlu dicocokkan', plan.pending.length], ['Bermasalah', plan.bad.length], ['Tanpa url', plan.empty]].map(([t, n]) => <div key={t}><dt className="text-[13px] text-ink-muted">{t}</dt><dd className="font-display text-2xl font-bold">{n}</dd></div>)}
          </dl>
          {plan.bad.length > 0 && <Alert kind="warn"><b>Baris berikut tidak akan dikirim:</b><ul className="mt-1 max-h-40 list-disc overflow-y-auto pl-5">{plan.bad.slice(0, 100).map((b) => <li key={b.line}>Baris {b.line}: {b.reason}</li>)}</ul></Alert>}
          {total > 0 && (
            <div className="scroll-x max-h-80 overflow-y-auto rounded-xl border border-line">
              <table className="w-full min-w-[620px] text-sm">
                <thead className="sticky top-0 bg-page text-left"><tr><th className="px-3 py-2">Video</th><th className="px-3 py-2">Dipasang ke</th></tr></thead>
                <tbody>{[...plan.ready, ...plan.pending].slice(0, 200).map((r) => (
                  <tr key={r.line} className="border-t border-line align-top">
                    <td className="max-w-0 px-3 py-2"><b className="block truncate">{r.title}</b><span className="block truncate text-[13px] text-ink-muted">{r.url}</span></td>
                    <td className="px-3 py-2">{r.ref ? <>{r.target.title}<span className="block text-[13px] text-ink-muted">{r.target.code || r.target.group}{r.extra && ' · tambahan'}{!r.extra && byRef.has(r.ref) && (mode === 'ganti' ? ' · mengganti video lama' : ' · sudah punya video')}</span></> : <span className="text-ink-muted">{r.target ? `Mungkin: ${r.target.title}` : 'Belum diketahui'}<span className="block text-[13px]">Dicek dulu di Perlu dicocokkan</span></span>}</td>
                  </tr>
                ))}</tbody>
              </table>
            </div>
          )}
          {total > 200 && <p className="meta">Menampilkan 200 baris pertama dari {total}. Semuanya tetap dikirim.</p>}
          <label className="flex items-start gap-2 text-sm"><input type="checkbox" className="mt-1" checked={mode === 'ganti'} onChange={(e) => setMode(e.target.checked ? 'ganti' : 'lewati')} /> Ganti video utama yang sudah terpasang. Tanpa centang ini, {noun} yang sudah punya video dilewati.</label>
          {sent !== null && <ProgressBar value={sent} max={total} label="Mengirim" />}
          <button type="button" className="btn-primary" disabled={!total || sent !== null} onClick={send}>{sent !== null ? `Mengirim ${sent} dari ${total}...` : plan.ready.length ? `Pasang ${plan.ready.length} video` : `Simpan ${plan.pending.length} untuk dicocokkan`}</button>
        </section>
      )}
      <Alert>{error}</Alert>
    </div>
  );
}
