// PROGRES SAYA: hanya data pemilik akun.
import { CalendarClock, Table2, Target } from 'lucide-react';
import { useState } from 'react';
import { Link } from 'react-router-dom';
import { CartesianGrid, Line, LineChart, ResponsiveContainer, Tooltip, XAxis, YAxis } from 'recharts';
import Illustration from '@/components/Illustration';
import { Alert, PageLoader, ProgressBar } from '@/components/ui';
import { useApi } from '@/lib/useApi';
import { fmtDate, fmtDateTime } from '@/lib/time';
import VideoProgress from '@/features/progress/VideoProgress';
import ProgressTop from '@/features/progress/ProgressTop';
import Achievements from '@/features/achievements/Achievements';
import { toneClass } from '@/lib/tone';

// Warna grafik dari token (tiap grafik satu seri, jadi tanpa kotak legenda).
const C = { progress: 'rgb(99 87 155)', grid: 'rgb(230 225 210)', ink: 'rgb(74 93 105)', surface: '#fffdf7' };

function Tip({ active, payload, label, unit, labelFmt }) {
  if (!active || !payload?.length) return null;
  return (
    <div className="rounded-lg border border-line bg-surface px-3 py-2 text-sm shadow-card">
      <p className="text-xs text-ink-muted">{labelFmt ? labelFmt(label, payload[0].payload) : label}</p>
      <p className="font-semibold text-ink">{payload[0].value} {unit}</p>
    </div>
  );
}

function ChartCard({ title, children, table }) {
  const [asTable, setAsTable] = useState(false);
  return (
    <section className="card p-4">
      <div className="mb-3 flex items-center justify-between gap-2">
        <h2 className="font-display font-semibold">{title}</h2>
        <button type="button" className="btn-ghost btn-sm" onClick={() => setAsTable((v) => !v)} aria-pressed={asTable}><Table2 size={15} /> {asTable ? 'Grafik' : 'Tabel'}</button>
      </div>
      {asTable ? <div className="scroll-x max-h-72 overflow-y-auto">{table}</div> : children}
    </section>
  );
}

export default function Progress() {
  const { data, error, loading } = useApi('progress');
  const [every, setEvery] = useState(false);
  if (loading) return <PageLoader />;
  if (error) return <Alert>{error.message}</Alert>;

  // Mata kuliah yang belum disentuh dilipat supaya daftarnya tidak penuh angka nol.
  const touched = data.subjects.filter((s) => s.answered > 0 || s.studying || s.videos?.done > 0);
  const rows = every || !touched.length ? data.subjects : touched;
  const scores = data.scores.map((s, i) => ({ ...s, n: i + 1 }));

  return (
    <div className="space-y-7">
      <ProgressTop data={data} />

      {data.nextExam && (
        <section className="card-chunky tone-surface tone-peach flex flex-wrap items-center gap-3 p-4">
          <span className="stat-tone-icon !h-10 !w-10"><CalendarClock size={20} /></span>
          <p className="flex-1">Ujian terdekat: <b>{data.nextExam.title} {data.nextExam.subjectName}</b> · {fmtDateTime(data.nextExam.examAt, data.nextExam.timezone)}</p>
          <Link to="/jadwal" className="btn-secondary btn-sm">Jadwal ujian</Link>
        </section>
      )}

      <VideoProgress videos={data.videos} />

      <section>
        <h2 className="section-title mb-3">Per mata kuliah</h2>
        <div className="card divide-y divide-line">
          {rows.map((s) => (
            <Link key={s.id} to={`/mata-kuliah/${s.slug}`} className="grid gap-2 p-4 hover:bg-brand-soft/40 sm:grid-cols-[minmax(0,1.2fr)_minmax(0,1fr)_7rem_8rem] sm:items-center sm:gap-5">
              <p className="flex items-center gap-3 font-semibold"><span className={`progress-thumb sticker-tone ${toneClass(s.slug)}`} aria-hidden><Illustration subject={s} className="h-full w-full" /></span><span className="min-w-0">{s.name}{s.studying && <span className="ml-2 chip bg-gold-soft text-[#6b4f00]">Sedang dipelajari</span>}</span></p>
              <div>
                <p className="mb-1 text-[13px] text-ink-muted">BAB tuntas {s.chaptersDone}/{s.chaptersWithQuestions}{s.videos && ` · Video ${s.videos.done}/${s.videos.total}`}</p>
                <ProgressBar value={s.chaptersDone} max={s.chaptersWithQuestions || 1} color="bg-forest" className="!h-2" label={`BAB tuntas ${s.name}`} />
              </div>
              <p className="text-sm"><span className="text-ink-muted">Dikerjakan</span> <b>{s.answered}</b></p>
              <p className="flex items-center gap-1 text-sm">{s.answered ? <><Target size={14} className="text-ink-muted" /> <b>{s.correctPct}%</b> <span className="text-ink-muted">benar</span></> : <span className="text-ink-muted">Belum mulai</span>}</p>
            </Link>
          ))}
        </div>
        {touched.length > 0 && touched.length < data.subjects.length && <button type="button" className="btn-secondary btn-sm mt-3" aria-expanded={every} onClick={() => setEvery(!every)}>{every ? 'Hanya yang sudah mulai' : `Lihat semua ${data.subjects.length} mata kuliah`}</button>}
        <p className="hint">BAB dihitung tuntas bila minimal 80% soalnya sudah pernah kamu kerjakan.</p>
      </section>

      <ChartCard title="Skor simulasi dan latihan" table={(
        <table className="w-full text-sm"><thead><tr className="text-left text-ink-muted"><th className="py-1">Percobaan</th><th>Selesai</th><th>Skor</th></tr></thead>
          <tbody>{scores.map((s) => <tr key={s.id} className="border-t border-line"><td className="py-1"><Link className="text-academic hover:underline" to={`/kerjakan/${s.id}`}>{s.title}</Link></td><td>{fmtDate(s.finishedAt)}</td><td>{s.score}</td></tr>)}</tbody></table>
      )}>
        {scores.length ? (
          <div className="h-56">
            <ResponsiveContainer width="100%" height="100%">
              <LineChart data={scores} margin={{ top: 8, right: 8, left: -20, bottom: 0 }}>
                <CartesianGrid vertical={false} stroke={C.grid} strokeWidth={1} />
                <XAxis dataKey="n" tick={{ fill: C.ink, fontSize: 11 }} tickLine={false} axisLine={{ stroke: C.grid }} />
                <YAxis domain={[0, 100]} ticks={[0, 25, 50, 75, 100]} tick={{ fill: C.ink, fontSize: 11 }} tickLine={false} axisLine={false} />
                <Tooltip cursor={{ stroke: C.grid, strokeWidth: 1 }} content={<Tip unit="" labelFmt={(_, p) => `${p.title} · ${fmtDateTime(p.finishedAt)}`} />} />
                <Line type="monotone" dataKey="score" stroke={C.progress} strokeWidth={2} strokeLinecap="round" dot={{ r: 4, fill: C.progress, stroke: C.surface, strokeWidth: 2 }} activeDot={{ r: 6, stroke: C.surface, strokeWidth: 2 }} />
              </LineChart>
            </ResponsiveContainer>
          </div>
        ) : <p className="py-10 text-center text-sm text-ink-muted">Selesaikan satu latihan atau simulasi untuk melihat grafik skor.</p>}
      </ChartCard>

      <Achievements />
    </div>
  );
}
