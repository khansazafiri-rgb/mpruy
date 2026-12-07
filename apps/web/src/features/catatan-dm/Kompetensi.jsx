// Target kompetensi SKDI satu butir: daftar "aku sudah bisa ..." sesuai tingkatnya, dicentang sendiri,
// dan tiap target menunjuk bagian catatan yang mengajarkannya.
import clsx from 'clsx';
import { ArrowDown, Check, RotateCcw, Target } from 'lucide-react';
import { useMemo, useState } from 'react';
import MascotTip from '@/components/MascotTip';
import { ProgressBar } from '@/components/ui';
import { useChecklist } from './dmApi';
import { KELOMPOK, bagianUntuk, targetKompetensi } from './skdi';
import { tingkatInfo } from './Tingkat';

export default function Kompetensi({ e, k, tingkat, ke, terbuka = false }) {
  const { done, toggle, reset } = useChecklist('kompetensi', k);
  const target = useMemo(() => targetKompetensi(tingkat, e.jenis), [tingkat, e.jenis]);
  const [buka, setBuka] = useState(terbuka);
  const n = target.filter((_, i) => done.has(i)).length;
  const selesai = n >= target.length;
  const kel = KELOMPOK[e.jenis === 'keterampilan' ? 'keterampilan' : 'penyakit'].find((x) => x.t === tingkat);
  const label = e.jenis === 'keterampilan' ? `Miller ${tingkat || '?'}` : `Tingkat ${tingkat || '?'}`;
  return (
    <section className={clsx('dm-komp', selesai && 'is-done')} aria-labelledby="komp-h">
      <button type="button" className="dm-komp-head" aria-expanded={buka} onClick={() => setBuka(!buka)}>
        <span className="dm-komp-ic" aria-hidden>{selesai ? <Check size={20} /> : <Target size={20} />}</span>
        <span className="min-w-0 flex-1">
          <span id="komp-h" className="dm-komp-t">Target kompetensi SKDI · {label}</span>
          <span className="dm-komp-sub">{!buka && !selesai ? `${n ? 'Lanjutkan centang' : 'Ketuk untuk melihat'} apa saja yang harus kamu kuasai di tingkat ini.` : selesai ? 'Semua target tercapai. Kamu sudah memenuhi standar kompetensi butir ini.' : (kel?.arti || tingkatInfo(tingkat, e.jenis) || 'Centang yang sudah kamu kuasai.')}</span>
        </span>
        <span className="dm-komp-n"><b>{n}</b>/{target.length}</span>
      </button>
      <ProgressBar value={n} max={target.length || 1} className="!h-1.5" label="Target kompetensi tercapai" />
      {buka && (
        <div className="dm-komp-body">
          <ul className="dm-komp-list">
            {target.map((t, i) => {
              const at = bagianUntuk(e.bagian, t.sec);
              return (
                <li key={t.id} className={clsx(done.has(i) && 'is-done')}>
                  <label>
                    <input type="checkbox" checked={done.has(i)} onChange={() => toggle(i)} />
                    <span>{t.t}</span>
                  </label>
                  {at >= 0 && ke(at) && (
                    <a href={`#s-${at}`} className="dm-komp-go" onClick={(ev) => { ev.preventDefault(); document.getElementById(`s-${at}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
                      Pelajari <ArrowDown size={13} aria-hidden />
                    </a>
                  )}
                </li>
              );
            })}
          </ul>
          {selesai
            ? <MascotTip mascot="nilo" mood="cheer" size={56}>Mantap! Butir ini sudah sesuai standar. Ulang tanya jawabnya sesekali supaya tidak lupa.</MascotTip>
            : <p className="meta">Jujur ke diri sendiri ya: centang hanya yang benar-benar sudah bisa. Progres tersimpan di perangkat ini.</p>}
          {done.size > 0 && <button type="button" className="btn-ghost btn-sm" onClick={reset}><RotateCcw size={14} aria-hidden /> Kosongkan centang</button>}
        </div>
      )}
    </section>
  );
}
