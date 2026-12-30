// Beranda aplikasi: rangkuman milik pengguna sendiri (hari beruntun, progres, peringkat, ujian, mata kuliah fokus).
// Semua angka dari server; yang belum termuat ditulis sebagai tanda hubung, bukan nol.
import '@/styles/app-play.css';
import clsx from 'clsx';
import { ArrowRight, CalendarDays, Check, ChevronRight, Flame, ListChecks, PlayCircle, Target, Trophy } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import Illustration from '@/components/Illustration';
import Mascot from '@/components/Mascot';
import { useMascotsOn } from '@/components/MascotTip';
import { Alert, ProgressBar } from '@/components/ui';
import { api } from '@/lib/api';
import { daysUntil } from '@/lib/time';
import { toneClass } from '@/lib/tone';
import FeatureGrid from './FeatureGrid';
import { facultyOfUser, hasSkdi, subjectsFor } from './faculties';
import { homeLine } from './homeLine';

function Tile({ to, tone, icon: Icon, label, value, sub }) {
  return (
    <Link to={to} className={`hm-tile card-chunky tone-surface tone-${tone}`}>
      <span className="hm-tile-top"><Icon size={18} aria-hidden /> {label}</span>
      <strong>{value}</strong>
      <small>{sub}</small>
    </Link>
  );
}

export default function AppHome({ me, today, dayName, progress, ongoing, exams, studying, subjects, study, error, children }) {
  const on = useMascotsOn();
  const [board, setBoard] = useState(null);
  useEffect(() => { api('leaderboard', { query: { period: 'week', scope: 'all' } }).then(setBoard).catch(() => {}); }, []);

  const faculty = facultyOfUser(me);
  const spot = faculty?.spot;
  const spotTo = spot && (spot.to || (subjects.some((s) => s.slug === spot.slug) ? `/mata-kuliah/${spot.slug}` : ''));
  const name = (me?.name || '').trim().split(/\s+/)[0];
  const next = exams[0];
  const days = next ? daysUntil(next.examAt, next.timezone) : null;
  const week = (progress?.daily || []).slice(-7);
  const now = week.at(-1);
  const line = homeLine({ streak: progress?.streak, today: now, examDays: days, examName: next ? `${next.title} ${next.expand?.subject?.name || ''}`.trim() : '' });
  const last7 = progress?.last7;
  const focus = (studying.length ? studying : subjectsFor(faculty, subjects)).slice(0, 4);
  const stat = Object.fromEntries((progress?.subjects || []).map((s) => [s.id, s]));
  const mine = (progress?.subjects || []).filter((s) => !studying.length || s.studying);
  const babAll = mine.reduce((a, s) => a + s.chaptersWithQuestions, 0);
  const babDone = mine.reduce((a, s) => a + s.chaptersDone, 0);
  const target = studying.find((s) => s.questionCount > s.answeredCount);
  const cta = ongoing[0]
    ? { to: `/kerjakan/${ongoing[0].id}`, label: 'Lanjutkan', text: ongoing[0].title }
    : target ? { to: `/mata-kuliah/${target.slug}?ada=soal`, label: 'Latihan sekarang', text: target.name }
      : { to: '/mata-kuliah?soal=1', label: 'Mulai latihan', text: 'Pilih mata kuliah yang soalnya sudah siap' };

  return (
    <div className="hm">
      <section className="hm-hero surface-forest">
        <div className="hm-hero-row">
          <div className="min-w-0">
            <p className="hm-date">{today}{faculty && ` · ${faculty.label}`}</p>
            <h1>Halo{name ? <>, <span translate="no">{name}</span></> : ''}!</h1>
            <p className="hm-line">{line.text}</p>
          </div>
          {on && <Mascot name={line.mascot} mood={line.mood} size={104} label="" />}
        </div>
        <Link to={cta.to} className="hm-cta"><PlayCircle size={28} aria-hidden /><span><strong>{cta.label}</strong><small>{cta.text}</small></span><ArrowRight size={20} aria-hidden /></Link>
      </section>
      <Alert>{error}</Alert>

      <Link to="/progres" className="hm-streak card-chunky tone-surface tone-sun" aria-label={`${progress?.streak ?? 0} hari beruntun, lihat progres`}>
        <span className={clsx('hm-flame', progress?.streak > 0 && 'is-lit')}><Flame size={34} aria-hidden /></span>
        <span className="hm-streak-n"><strong>{progress?.streak ?? '–'}</strong><small>hari beruntun</small></span>
        {week.length > 0 && (
          <ol className="hm-week">
            {week.map((d) => <li key={d.date} className={clsx(d.answered > 0 && 'is-on', d === now && 'is-now')}><i>{d.answered > 0 && <Check size={15} strokeWidth={3.5} aria-hidden />}</i><span aria-hidden>{dayName(d.date)}</span><span className="sr-only">{d.date}: {d.answered} soal</span></li>)}
          </ol>
        )}
      </Link>

      <section aria-label="Rangkumanmu" className="hm-tiles">
        <Tile to="/progres" tone="sky" icon={Target} label="Benar minggu ini" value={last7 ? (last7.answered ? `${Math.round((last7.correct / last7.answered) * 100)}%` : '0 soal') : '–'} sub={last7?.answered ? `dari ${last7.answered} soal` : 'Belum ada latihan 7 hari ini'} />
        <Tile to="/leaderboard" tone="peach" icon={Trophy} label="Peringkat" value={!board ? '–' : board.me ? `#${board.me.rank}` : 'Belum ada'} sub={board?.me ? `${board.me.points} poin minggu ini` : 'Satu soal benar dapat poin'} />
        <Tile to={next && study ? `/jadwal/${next.id}/rencana` : '/jadwal'} tone="rose" icon={CalendarDays} label="Ujian" value={!next ? 'Belum ada' : days === 0 ? 'Hari ini' : days === 1 ? 'Besok' : `${days} hari`} sub={next ? `${next.title} · ${next.expand?.subject?.name || ''}` : 'Catat jadwal pertamamu'} />
        <Tile to="/mata-kuliah" tone="lilac" icon={ListChecks} label="BAB tuntas" value={progress ? <>{babDone}<em>/{babAll}</em></> : '–'} sub={studying.length ? 'dari mata kuliah fokusmu' : 'dari semua mata kuliah'} />
      </section>

      {spotTo && (
        <Link to={spotTo} className="hm-spot card-chunky tone-surface tone-mint">
          {on && <Mascot name={faculty.mascot} mood="happy" size={72} label="" />}
          <span><small>Khusus {faculty.label}</small><strong>{spot.title}</strong><span>{spot.text}</span></span>
          <ChevronRight size={20} aria-hidden />
        </Link>
      )}

      {focus.length > 0 && (
        <section aria-labelledby="hm-mk">
          <div className="hm-head"><h2 id="hm-mk">{studying.length ? 'Fokusmu sekarang' : 'Mata kuliah'}</h2><Link to="/mata-kuliah">Semua</Link></div>
          <ul className="hm-subj">
            {focus.map((s) => (
              <li key={s.id}>
                <Link to={`/mata-kuliah/${s.slug}`} className={clsx('card-chunky', toneClass(s.illustrationKey || s.slug))}>
                  <Illustration subject={s} className="hm-subj-art" />
                  <span>
                    <strong>{s.name}</strong>
                    <small>{s.questionCount ? `${s.answeredCount}/${s.questionCount} soal` : 'Soal segera hadir'}{stat[s.id]?.answered ? ` · ${stat[s.id].correctPct}% benar` : ''}</small>
                    {s.questionCount > 0 && <ProgressBar value={s.answeredCount} max={s.questionCount} className="!h-2.5" color="tone-fill" label={`Progres ${s.name}`} />}
                  </span>
                  <ChevronRight size={20} aria-hidden />
                </Link>
              </li>
            ))}
          </ul>
        </section>
      )}

      <section aria-labelledby="hm-fitur"><div className="hm-head"><h2 id="hm-fitur">Jelajahi</h2></div><FeatureGrid skdi={hasSkdi(faculty)} /></section>
      {children}
    </div>
  );
}
