// Bagian Video di halaman mata kuliah. Sebelum admin menambah video, tempatnya tampil sebagai "sedang disiapkan".
import '@/styles/video.css';
import { ExternalLink, Play, Video } from 'lucide-react';
import { useEffect, useState } from 'react';
import { Modal } from '@/components/ui';
import { isNative } from '@/lib/native';
import pb from '@/lib/pb';
import { parseVideo } from './videoLink';

/** null = belum termuat atau server belum mengenal video; bagian Video tidak ditampilkan. */
export function useVideos(subjectId) {
  const [rows, setRows] = useState(null);
  useEffect(() => {
    if (!subjectId) return undefined;
    let alive = true;
    setRows(null);
    pb.collection('subject_videos').getFullList({ filter: pb.filter('subject = {:s} && hidden = false', { s: subjectId }), sort: 'order,created', requestKey: null })
      .then((r) => alive && setRows(r.map((x) => ({ ...x, video: parseVideo(x.url) })).filter((x) => x.video))).catch(() => {});
    return () => { alive = false; };
  }, [subjectId]);
  return rows;
}

function Player({ item, onClose }) {
  const v = item.video;
  return (
    <Modal open center size="lg" title={item.title} onClose={onClose}>
      <div className="vd-frame">
        {v.type === 'youtube'
          ? <iframe src={`${v.embed}?rel=0&playsinline=1`} title={item.title} allow="encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          : <video src={v.src} controls playsInline preload="metadata" />}
      </div>
    </Modal>
  );
}

export default function SubjectVideos({ videos, chapters }) {
  const [play, setPlay] = useState(null);
  if (!videos) return null;
  const bab = (id) => chapters.find((c) => c.id === id)?.title;
  return (
    <section aria-labelledby="video-title">
      <h2 id="video-title" className="section-title mb-4">Video</h2>
      {!videos.length ? (
        <div className="vd-soon"><i><Video size={26} aria-hidden /></i><p><strong>Video sedang disiapkan</strong><span>Nanti video untuk mata kuliah ini muncul di sini.</span></p></div>
      ) : (
        <ul className="vd-list">
          {videos.map((x) => {
            const inner = <>
              <span className="vd-thumb">{x.video.thumb && <img src={x.video.thumb} alt="" loading="lazy" referrerPolicy="no-referrer" />}<i><Play size={22} aria-hidden /></i></span>
              <span className="vd-text"><strong>{x.title}</strong>{bab(x.chapter) && <small>{bab(x.chapter)}</small>}</span>
            </>;
            // YouTube menolak diputar di dalam aplikasi HP (tanpa alamat situs), jadi di sana dibuka di YouTube.
            return (
              <li key={x.id}>
                {isNative && x.video.type === 'youtube'
                  ? <a className="vd-card card-chunky" href={x.video.watch} target="_blank" rel="noopener noreferrer">{inner}<ExternalLink size={18} aria-label="Dibuka di YouTube" /></a>
                  : <button type="button" className="vd-card card-chunky" onClick={() => setPlay(x)}>{inner}</button>}
              </li>
            );
          })}
        </ul>
      )}
      {play && <Player item={play} onClose={() => setPlay(null)} />}
    </section>
  );
}
