// Pemilih bahasa (Indonesia / English). Hanya tampil di Skimming dan Farmakologi.
import { Languages } from 'lucide-react';
import { useContentLang, useLangAvailable } from './paLang';
import { tt } from './paText';

export default function LangSwitch({ className = '' }) {
  const [lang, setLang] = useContentLang();
  if (!useLangAvailable()) return null;
  return (
    <div className={`pa-lang ${className}`} role="group" aria-label={tt('Bahasa isi')}>
      <Languages size={15} aria-hidden className="pa-lang-ic" />
      {[['id', 'Indonesia', 'ID'], ['en', 'English', 'EN']].map(([v, name, short]) => (
        <button key={v} type="button" lang={v} aria-pressed={lang === v} aria-label={name} onClick={() => setLang(v)}>{short}</button>
      ))}
    </div>
  );
}

export function LangNote() {
  const [lang] = useContentLang();
  if (lang !== 'en') return null;
  return <p className="pa-lang-note" role="note">{tt('Terjemahan otomatis. Istilah penting dan angka, cek lagi ke versi Indonesia.')}</p>;
}
