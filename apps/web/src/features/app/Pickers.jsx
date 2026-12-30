// Pilihan fakultas dan mata kuliah fokus. Dipakai di pendaftaran dan penyiapan setelah masuk.
import { Check } from 'lucide-react';
import Illustration from '@/components/Illustration';
import Mascot from '@/components/Mascot';
import { toneClass } from '@/lib/tone';
import { FACULTIES } from './faculties';

export function FacultyPicker({ value, onPick, others = [] }) {
  return (
    <div className="pick-list" role="radiogroup" aria-label="Fakultas">
      {FACULTIES.map((f) => (
        <button key={f.key} type="button" role="radio" aria-checked={value === f.key} className="pick-row" onClick={() => onPick(f.key)}>
          <Mascot name={f.mascot} size={44} still label="" />
          <span>{f.label}</span>
        </button>
      ))}
      {others.map((o) => (
        <button key={o.key} type="button" role="radio" aria-checked={value === o.key} className="pick-row is-plain" onClick={() => onPick(o.key)}>
          <span>{o.label}{o.sub && <small>{o.sub}</small>}</span>
        </button>
      ))}
    </div>
  );
}

export function FocusPicker({ subjects, picked, onToggle }) {
  return (
    <div className="focus-grid" role="group" aria-label="Mata kuliah fokus">
      {subjects.map((s) => {
        const on = picked.has(s.id);
        return (
          <button key={s.id} type="button" aria-pressed={on} className={`focus-tile ${toneClass(s.illustrationKey || s.slug)}`} onClick={() => onToggle(s.id)}>
            <Illustration subject={s} className="focus-art" />
            <span>{s.name}</span>
            {on && <i aria-hidden><Check size={15} strokeWidth={3} /></i>}
          </button>
        );
      })}
    </div>
  );
}
