// Soal contoh tanpa akun: pilih, periksa, baca pembahasan, lalu ajakan menyimpan progres.
import clsx from 'clsx';
import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { TUT_SUBJECTS } from '@/features/onboarding/samples';
import Flow, { Ask } from './Flow';

export default function TryQuestion() {
  const nav = useNavigate();
  const [at, setAt] = useState(0);
  const [pick, setPick] = useState('');
  const [checked, setChecked] = useState(false);
  const { q, name } = TUT_SUBJECTS[at];
  const right = pick === q.answer;
  const last = at === TUT_SUBJECTS.length - 1;
  const leave = () => nav('/jelajah');
  const next = () => { setAt(at + 1); setPick(''); setChecked(false); window.scrollTo(0, 0); };
  const picked = q.options.find(([k]) => k === pick);
  const answer = q.options.find(([k]) => k === q.answer);

  return (
    <Flow onBack={leave} step={at + (checked ? 1 : 0)} total={TUT_SUBJECTS.length}>
      <p className="flow-kicker">Soal contoh · {name}</p>
      <h1 className="try-stem">{q.stem}</h1>
      <div className="pick-list" role="radiogroup" aria-label="Pilihan jawaban">
        {q.options.map(([k, text]) => (
          <button
            key={k} type="button" role="radio" aria-checked={pick === k} disabled={checked}
            className={clsx('pick-row is-answer', checked && k === q.answer && 'is-right', checked && k === pick && !right && 'is-wrong')}
            onClick={() => setPick(k)}
          >
            <b aria-hidden>{k}</b><span>{text}</span>
          </button>
        ))}
      </div>
      {checked && last && <Ask mascot="kila" mood="cheer" title="Begitu cara belajarnya.">Daftar supaya jawaban dan progresmu tersimpan.</Ask>}
      <div className={clsx('flow-dock', checked && (right ? 'is-right' : 'is-wrong'))}>
        {checked && (
          <div role="status" className="try-result">
            <strong>{right ? 'Benar!' : `Jawabannya ${answer[0]}. ${answer[1]}`}</strong>
            {!right && <p>{picked[2]}</p>}
            <p>{answer[2]}</p>
          </div>
        )}
        {!checked && <button type="button" className="btn-primary app-cta" disabled={!pick} onClick={() => setChecked(true)}>Periksa</button>}
        {checked && !last && <button type="button" className="btn-primary app-cta" onClick={next}>Lanjut</button>}
        {checked && last && <Link className="btn-primary app-cta" to="/daftar">Daftar gratis</Link>}
        {checked && last && <button type="button" className="btn-ghost app-cta" onClick={leave}>Nanti saja</button>}
      </div>
    </Flow>
  );
}
