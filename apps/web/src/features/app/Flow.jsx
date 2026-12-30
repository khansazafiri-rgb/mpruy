// Kerangka layar penuh di aplikasi: tombol kembali, batang kemajuan, maskot yang bertanya, isi, tombol di bawah.
import { ArrowLeft } from 'lucide-react';
import { useEffect } from 'react';
import Mascot from '@/components/Mascot';
import { useMascotsOn } from '@/components/MascotTip';
import { flowBack } from '@/lib/native';

export function FlowBar({ onBack, step, total }) {
  return (
    <header className="flow-bar">
      {onBack ? <button type="button" className="flow-back" onClick={onBack} aria-label="Kembali"><ArrowLeft size={24} /></button> : <span className="flow-back" />}
      {total > 0 && (
        <div className="flow-progress" role="progressbar" aria-label="Kemajuan" aria-valuemin={0} aria-valuemax={total} aria-valuenow={step}>
          <span style={{ transform: `scaleX(${Math.min(1, step / total)})` }} />
        </div>
      )}
    </header>
  );
}

export function Ask({ mascot = 'kori', mood = 'idle', title, children }) {
  const on = useMascotsOn();
  return (
    <div className="flow-ask">
      {on && <Mascot name={mascot} mood={mood} size={84} label="" className="flow-ask-mascot" />}
      <div className="flow-ask-bubble">
        <h1>{title}</h1>
        {children && <p>{children}</p>}
      </div>
    </div>
  );
}

export default function Flow({ onBack, step = 0, total = 0, children }) {
  useEffect(() => { flowBack.current = onBack || null; return () => { flowBack.current = null; }; }, [onBack]);
  return (
    <div className="flow">
      <FlowBar onBack={onBack} step={step} total={total} />
      <main className="flow-body">{children}</main>
    </div>
  );
}
