// Bagian atas halaman Progres: kesimpulan minggu ini, tiga angka, grafik mingguan yang bisa ditekan, dan kalender aktif.
import '@/styles/progress.css';
import clsx from 'clsx';
import { ArrowRight, Flame } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { calendar, monthOf, verdict, weakest, weekLabel, weeksOf } from './summary';

const W = 360, H = 120, PAD = 10;

export default function ProgressTop({ data }) {
  const weeks = weeksOf(data);
  const last = weeks.length - 1;
  const [picked, setPicked] = useState(null);
  const at = picked ?? last;
  const week = weeks[at];
  const v = verdict(data.daily);
  const weak = weakest(data.subjects);
  const max = Math.max(1, ...weeks.map((w) => w.answered));
  const cell = W / weeks.length;
  const pts = weeks.map((w, i) => [cell * (i + 0.5), H - PAD - (w.answered / max) * (H - PAD * 2)]);
  const line = pts.map((p) => p.map((n) => n.toFixed(1)).join(' ')).join(' L');
  const today = data.daily.at(-1).date;

  return (
    <div className="pg">
      <header className="pg-head">
        <h1>{v.title}</h1>
        <p>{v.text}</p>
      </header>

      <section aria-label="Per minggu">
        <p className="pg-when" aria-live="polite">{at === last ? 'Minggu ini' : weekLabel(week.start)}</p>
        <dl className="pg-nums">
          <div><dt>Soal</dt><dd>{week.answered}</dd></div>
          <div><dt>Benar</dt><dd>{week.answered ? <>{Math.round((week.correct / week.answered) * 100)}<small>%</small></> : '–'}</dd></div>
          <div><dt>Hari aktif</dt><dd>{week.active}<small>/7</small></dd></div>
        </dl>
        <div className="pg-chart">
          <svg viewBox={`0 0 ${W} ${H}`} aria-hidden>
            <line x1="0" x2={W} y1={H - PAD} y2={H - PAD} className="pg-base" />
            <path d={`M${pts[0][0]} ${H - PAD} L${line} L${pts[last][0]} ${H - PAD} Z`} className="pg-area" />
            <path d={`M${line}`} className="pg-line" />
            <line x1={pts[at][0]} x2={pts[at][0]} y1="0" y2={H - PAD} className="pg-pin" />
            {pts.map(([x, y], i) => <circle key={weeks[i].start} cx={x} cy={y} r={i === at ? 6 : 3.2} className={i === at ? 'is-on' : undefined} />)}
          </svg>
          <div className="pg-hits" role="group" aria-label="Pilih minggu">
            {weeks.map((w, i) => (
              <button key={w.start} type="button" aria-pressed={i === at} aria-label={`${weekLabel(w.start)}: ${w.answered} soal`} onClick={() => setPicked(i)}>
                <span>{i === 0 || monthOf(w.start) !== monthOf(weeks[i - 1].start) ? monthOf(w.start) : ''}</span>
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="pg-streak" aria-labelledby="pg-hari">
        <div className="pg-fire">
          <Flame size={44} className={data.streak ? 'is-lit' : undefined} aria-hidden />
          <p><strong>{data.streak}</strong> hari beruntun</p>
        </div>
        <div className="pg-cal">
          <h2 id="pg-hari">Soal per hari, 4 minggu terakhir</h2>
          <div className="pg-days" aria-hidden>{['S', 'S', 'R', 'K', 'J', 'S', 'M'].map((d, i) => <span key={i}>{d}</span>)}</div>
          <ol>
            {calendar(data.daily).flat().map((d, i) => (d
              ? <li key={d.date} className={clsx(d.answered > 0 && 'is-on', d.date === today && 'is-today')}><span className="sr-only">{d.date}: </span>{d.answered || <span className="sr-only">0</span>}<span className="sr-only"> soal</span></li>
              : <li key={`x${i}`} className="is-next" aria-hidden />))}
          </ol>
        </div>
      </section>

      {!data.daily.some((d) => d.answered) && (
        <Link to="/mata-kuliah" className="pg-next">
          <span><strong>Mulai latihan</strong><small>Pilih satu mata kuliah, lalu satu BAB kecil.</small></span>
          <ArrowRight size={22} aria-hidden />
        </Link>
      )}

      {weak && (
        <Link to={`/mata-kuliah/${weak.slug}`} className="pg-next">
          <span><strong>Ulangi {weak.name}</strong><small>Baru {weak.correctPct}% benar dari {weak.answered} soal, paling rendah di antara mata kuliahmu.</small></span>
          <ArrowRight size={22} aria-hidden />
        </Link>
      )}
    </div>
  );
}
