// Soal UKMPPD yang mengikuti catatan: latihan per butir atau per bab. Soalnya dikerjakan di halaman latihan biasa
// (/kerjakan/:id), jadi kunci baru tampil setelah dijawab, masuk riwayat, dan bisa dilaporkan.
import { ArrowRight } from 'lucide-react';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Alert, Segmented } from '@/components/ui';
import { api } from '@/lib/api';
import { useApi } from '@/lib/useApi';

/** { total, butir: { id: jumlah } }; belum dimuat atau gagal = kosong, catatan tetap terbaca. */
export function useSoalBab(bab) {
  const { data } = useApi(bab ? `catatan-dm/soal/${bab}` : null);
  return data || { total: 0, butir: {} };
}

export function SoalUkmppd({ bab, butir, jumlah }) {
  const nav = useNavigate();
  const [mode, setMode] = useState('learning');
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState('');
  const mulai = async (count) => {
    setBusy(true); setError('');
    try {
      const r = await api(`catatan-dm/soal/${bab}/mulai`, { method: 'POST', body: { butir, count, mode } });
      nav(`/kerjakan/${r.attempt.id}`);
    } catch (e) { setError(e.message); setBusy(false); }
  };
  const pilihan = [...new Set([10, 20, 50].filter((n) => n < jumlah).concat(Math.min(100, jumlah)))];
  return (
    <div className="space-y-3">
      <p className="meta">{jumlah} soal UKMPPD untuk {butir ? 'butir ini' : 'bab ini'}. Kunci dan pembahasan muncul setelah dijawab.</p>
      <Segmented label="Mode latihan" value={mode} onChange={setMode} items={[{ value: 'learning', label: 'Belajar' }, { value: 'exam', label: 'Ujian' }]} />
      <div className="flex flex-wrap gap-2">
        {pilihan.map((n, i) => (
          <button key={n} type="button" className={i === 0 ? 'btn-primary btn-sm' : 'btn-secondary btn-sm'} disabled={busy} onClick={() => mulai(n)}>
            {n === jumlah ? `Semua (${n})` : `${n} soal`} <ArrowRight size={15} aria-hidden />
          </button>
        ))}
        {!butir && <Link to={`/mata-kuliah/dm-${bab.split('-')[0]}`} className="btn-ghost btn-sm">Simulasi satu stase</Link>}
      </div>
      <Alert>{error}</Alert>
    </div>
  );
}
