// Pemberitahuan "Paket UNER": akses eksklusif FK Universitas Airlangga semester 3.
// Tampil sekali per akun setelah tutorial dilewati atau selesai, lalu menunjukkan cara membukanya.
import { SHOW_PRAKTIKUM } from '@/lib/visibility';
import { ArrowRight, BookOpenCheck, Languages, ListChecks, MousePointerClick, School, Sparkles } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import Mascot from '@/components/Mascot';
import { useDarkStatusBar } from '@/lib/native';
import { useAccess } from '@/features/catatan-pa/paApi';

export const UNER_SEMESTER = 3;
const flagKey = (me) => `medcoel.uner.v1.${me?.id || ''}`;
const seen = (me) => { try { return localStorage.getItem(flagKey(me)) === '1'; } catch { return false; } };
const remember = (me) => { try { localStorage.setItem(flagKey(me), '1'); } catch { /* mode privat: tampil lagi nanti */ } };

const STEPS = [
  { icon: School, title: 'Buka menu Kampusmu', text: 'Ketuk ikon menu ☰ di pojok layar (di laptop: bilah menu atas).' },
  { icon: Sparkles, title: 'Cari “Akses eksklusif kampusmu”', text: 'Kartu hijau paling atas: Catatan dan soal eksklusif.' },
  { icon: MousePointerClick, title: 'Pilih mata kuliah', text: 'Patologi Anatomi, Patologi Klinik, atau Farmakologi (UTB dan UAB).' },
  { icon: ListChecks, title: 'Mulai dari Skimming', text: 'Satu halaman penuh soal: coba jawab atau baca semua kunci dan alasannya. Bisa dibaca dalam English lewat tombol ID/EN.' },
];

/** Dirender hanya untuk akun semester 3; ketentuan lain (FK UNAIR, tutorial selesai/dilewati) diputuskan di sini dan di TutorialGate. */
export default function UnerNotice({ me, onVisible }) {
  const nav = useNavigate();
  const { data } = useAccess();
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const panel = useRef(null);
  useDarkStatusBar(open);
  const eligible = !!data?.ok && !seen(me);

  useEffect(() => {
    if (!eligible) return undefined;
    const t = setTimeout(() => { setOpen(true); onVisible?.(true); }, 700);
    return () => clearTimeout(t);
  }, [eligible, onVisible]);

  const close = () => { remember(me); setOpen(false); onVisible?.(false); };
  const go = () => { close(); nav('/drilling'); };

  useEffect(() => {
    if (!open) return undefined;
    const prev = document.activeElement;
    const t = setTimeout(() => panel.current?.querySelector('.onb-uner-main')?.focus(), 60);
    const onKey = (e) => {
      if (e.key === 'Escape') { e.preventDefault(); remember(me); setOpen(false); onVisible?.(false); }
      if (e.key === 'Tab' && panel.current) {
        const f = [...panel.current.querySelectorAll('button:not([disabled])')];
        if (!f.length) return;
        const i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) { e.preventDefault(); f[f.length - 1].focus(); }
        else if (!e.shiftKey && i === f.length - 1) { e.preventDefault(); f[0].focus(); }
      }
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { clearTimeout(t); document.removeEventListener('keydown', onKey); document.body.style.overflow = overflow; prev?.focus?.(); };
  }, [open, me, onVisible]);

  if (!open) return null;
  const last = step === 1;
  return (
    <div className="onb-overlay onb-uner" role="dialog" aria-modal="true" aria-labelledby="onb-uner-title" ref={panel}>
      <div className="onb-uner-card">
        <span className="onb-brand">Paket UNER</span>
        <div className="onb-uner-art"><Mascot name="kori" mood={step === 0 ? 'wave' : 'idle'} size={112} label="" /></div>
        {step === 0 ? (
          <>
            <h2 id="onb-uner-title">Kamu dapat akses eksklusif!</h2>
            <p className="onb-uner-lead">Sebagai mahasiswa FK Universitas Airlangga semester {UNER_SEMESTER}, kamu otomatis mendapat <b>Paket UNER</b>: bahan belajar yang tidak dibuka untuk kampus lain.</p>
            <ul className="onb-uner-list">
              <li><BookOpenCheck size={17} aria-hidden /> Catatan bab bergambar: Patologi Anatomi, Patologi Klinik, Farmakologi</li>
              <li><ListChecks size={17} aria-hidden /> Skimming satu halaman, lengkap dengan kunci dan alasan jawaban</li>
              <li><Sparkles size={17} aria-hidden /> {SHOW_PRAKTIKUM ? 'Latihan soal, flashcard, dan praktikum PA' : 'Latihan soal dan flashcard'}</li>
              <li><Languages size={17} aria-hidden /> Skimming dan Farmakologi bisa dibaca dalam English (tombol ID/EN)</li>
            </ul>
          </>
        ) : (
          <>
            <h2 id="onb-uner-title">Cara membukanya</h2>
            <ol className="onb-uner-steps">
              {STEPS.map((s, i) => { const Icon = s.icon; return (
                <li key={s.title}><span className="onb-uner-no" aria-hidden>{i + 1}</span><span><b>{s.title}</b><small>{s.text}</small></span><Icon size={20} aria-hidden /></li>
              ); })}
            </ol>
          </>
        )}
        <div className="onb-uner-actions">
          {last ? <button type="button" className="btn-primary onb-uner-main" onClick={go}>Buka sekarang <ArrowRight size={17} aria-hidden /></button>
            : <button type="button" className="btn-primary onb-uner-main" onClick={() => setStep(1)}>Tunjukkan caranya <ArrowRight size={17} aria-hidden /></button>}
          <button type="button" className="btn-secondary" onClick={close}>{last ? 'Nanti saja' : 'Lewati'}</button>
        </div>
        <p className="onb-uner-dots" aria-hidden><span className={step === 0 ? 'is-on' : ''} /><span className={step === 1 ? 'is-on' : ''} /></p>
      </div>
    </div>
  );
}
