// Progres menonton video: jumlah yang selesai dan video yang belum tuntas untuk dilanjutkan.
import { ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';
import { ProgressBar } from '@/components/ui';
import { formatDetik } from '@/features/catatan-pa/praktikumVideo';
import { VideoMark } from '@/features/video/VideoSection';

export default function VideoProgress({ videos }) {
  if (!videos || !(videos.bab.total + videos.dm.total)) return null;
  const minutes = Math.round(videos.seconds / 60);
  return (
    <section aria-labelledby="pg-video" className="pg-video">
      <h2 id="pg-video" className="section-title">Video pembelajaran</h2>
      <dl className="pg-nums">
        {videos.bab.total > 0 && <div><dt>BAB preklinik</dt><dd>{videos.bab.done}<small>/{videos.bab.total}</small></dd></div>}
        {videos.dm.total > 0 && <div><dt>Butir Catatan DM</dt><dd>{videos.dm.done}<small>/{videos.dm.total}</small></dd></div>}
        <div><dt>Menit menonton</dt><dd>{minutes}</dd></div>
      </dl>
      {videos.recent.length > 0 && (
        <ul aria-label="Lanjut menonton">
          {videos.recent.map((v) => (
            <li key={v.id}>
              <Link to={v.link}>
                <VideoMark />
                <span><b>{v.title}</b><small>{v.place} · {formatDetik(v.position)} dari {formatDetik(v.duration)}</small><ProgressBar value={v.position} max={v.duration} color="bg-gold" label={`Progres ${v.title}`} /></span>
                <ArrowRight size={20} aria-hidden />
              </Link>
            </li>
          ))}
        </ul>
      )}
      <p className="hint">Video dihitung selesai setelah kamu menontonnya sampai akhir, bukan dengan menggeser garis waktu.</p>
    </section>
  );
}
