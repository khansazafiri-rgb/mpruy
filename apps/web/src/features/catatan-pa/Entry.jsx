// Kartu pintu masuk di halaman Mata kuliah: hanya tampil untuk akun yang berhak (server yang memutuskan).
import { ArrowUpRight, Lock } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAccess } from './paApi';
import { tt } from './paText';

export default function CatatanPaEntry() {
  const { data } = useAccess();
  if (!data?.ok) return null;
  return (
    <Link to="/catatan-pa" className="card-link flex min-h-[76px] items-center gap-3.5 border-brand/40 bg-brand-soft/50 px-4 py-4">
      <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-line bg-surface text-brand" aria-hidden><Lock size={18} /></span>
      <span className="min-w-0 flex-1">
        <span className="chip chip-brand">{tt('Paket UNER · FK Universitas Airlangga')}</span>
        <b className="card-title mt-2 block">{tt('Catatan dan soal eksklusif')}</b>
        <span className="meta block">{tt('Patologi Anatomi, Patologi Klinik, dan Farmakologi: bab bergambar, skema interaktif, latihan soal, flashcard, dan Skimming satu halaman.')}</span>
      </span>
      <ArrowUpRight size={18} aria-hidden />
    </Link>
  );
}
