// Fitur yang hanya jalan di situs: jelaskan singkat, lalu buka di browser.
import { ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';

export const SITE = 'https://medcoel.com';

export default function OpenInBrowser({ title, path, back = '/beranda', backLabel = 'Kembali ke beranda', children }) {
  return (
    <div className="mx-auto flex max-w-md flex-col items-center justify-center gap-5 px-6 py-8 text-center">
      <MascotTip mascot="nilo" mood="think" size={96} />
      <h1 className="text-2xl font-bold">{title}</h1>
      <p className="max-w-sm">{children}</p>
      <div className="flex w-full max-w-xs flex-col gap-3">
        <a className="btn-primary" href={SITE + path} target="_blank" rel="noreferrer">Buka di browser <ExternalLink size={16} aria-hidden /></a>
        <Link className="btn-secondary" to={back}>{backLabel}</Link>
      </div>
    </div>
  );
}
