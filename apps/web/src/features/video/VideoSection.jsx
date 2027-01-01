// Bagian video di atas catatan: pemutar, status menonton, dan video tambahan bila ada. Tanpa video tidak menampilkan apa pun.
import clsx from 'clsx';
import { ArrowDown, CheckCircle2, Clock, Play } from 'lucide-react';
import { useMemo, useState } from 'react';
import Ecg from '@/components/Ecg';
import Mascot from '@/components/Mascot';
import { useMascotsOn } from '@/components/MascotTip';
import { ProgressBar } from '@/components/ui';
import { formatDetik, formatDurasi } from '@/features/catatan-pa/praktikumVideo';
import MedPlayer from './MedPlayer';
import { resumeAt } from './playerCore';
import { parseVideo } from './videoLink';
import { progressOf } from './watchStore';

/** Ikon play untuk daftar BAB/butir yang sudah punya video. */
export function VideoMark({ done = false }) {
  return <span className={clsx('vd-mark', done && 'is-done')} role="img" aria-label={done ? 'Video sudah ditonton' : 'Ada video'} title={done ? 'Video sudah ditonton' : 'Ada video'}><Play size={13} fill="currentColor" aria-hidden /></span>;
}

/** Tempat video selama daftarnya masih dimuat, supaya catatan di bawahnya tidak melompat. */
export function VideoSkeleton() {
  return <div className="vd" aria-hidden><div className="vd-grid"><div className="mp animate-pulse" /></div></div>;
}

/**
 * videos: dari server (urut; yang pertama video utama). place: nama mata kuliah/stase di sampul. notesId: id bagian catatan.
 */
export default function VideoSection({ videos, place, notesId, title = 'Video pembelajaran', mascot = 'kila' }) {
  const items = useMemo(() => (videos || []).map((v) => ({ v, source: parseVideo(v.url) })).filter((x) => x.source), [videos]);
  const [pick, setPick] = useState('');
  const [news, setNews] = useState({}); // progres terbaru dari pemutar, per media
  const mascots = useMascotsOn();
  const now = items.find((x) => x.v.id === pick) || items[0];
  if (!now) return null;
  const progress = (v) => news[v.media] || progressOf(v);
  const p = progress(now.v);
  const resume = resumeAt(p);
  const length = p?.duration || now.v.duration;
  const read = notesId ? () => document.getElementById(notesId)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' }) : undefined;
  return (
    <section className="vd" aria-label={title}>
      <div className="vd-grid">
        <div className="vd-stage">
          <MedPlayer key={now.v.id} video={now.v} source={now.source} cover={place} onRead={read} onProgress={(x) => setNews((n) => ({ ...n, [now.v.media]: x }))}
            art={<><Ecg className="mp-art-ecg" />{mascots && <span className="mp-art"><Mascot name={mascot} mood="wave" size={200} label="" still /></span>}</>} />
        </div>
        <div className="vd-side">
          <h2 className="section-title">{title}</h2>
          {now.v.poster && <p className="vd-name">{now.v.title}</p>}
          {now.source.type !== 'youtube' && (
            <div className="vd-status" aria-live="polite">
              {length > 0 && <span className="meta"><Clock size={14} aria-hidden /> {formatDurasi(length)}</span>}
              {p?.done ? <span className="chip chip-brand"><CheckCircle2 size={13} aria-hidden /> Selesai ditonton</span> : resume > 0 && <span className="meta">Terakhir di {formatDetik(resume)}</span>}
            </div>
          )}
          {resume > 0 && !p.done && <ProgressBar value={p.position} max={p.duration} color="bg-gold" className="!h-2" label="Progres menonton" />}
          {items.length > 1 && (
            <ol className="vd-more" aria-label="Pilih video">
              {items.map(({ v }, i) => (
                <li key={v.id}>
                  <button type="button" aria-pressed={v.id === now.v.id} onClick={() => setPick(v.id)}>
                    <VideoMark done={!!progress(v)?.done} />
                    <span><b>{v.title}</b><small>{i === 0 ? 'Video utama' : 'Video tambahan'}{v.duration > 0 && ` · ${formatDetik(v.duration)}`}</small></span>
                  </button>
                </li>
              ))}
            </ol>
          )}
          {read && <button type="button" className="btn-secondary vd-read" onClick={read}><ArrowDown size={17} aria-hidden /> Langsung ke catatan</button>}
        </div>
      </div>
    </section>
  );
}
