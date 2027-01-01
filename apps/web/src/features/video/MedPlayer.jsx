// Pemutar video MedCoel: satu pemutar untuk BAB preklinik dan butir Catatan DM, diputar langsung di halaman.
//   • Sebelum tombol putar ditekan tidak ada satu byte video pun yang diunduh (tanpa src); yang tampil sampulnya.
//   • .mp4/.webm diputar langsung. HLS (.m3u8) memakai pemutar bawaan bila ada, selain itu hls.js yang baru diunduh saat dibutuhkan.
//   • Layar penuh: Fullscreen API + kunci mendatar (Android, desktop, iPadOS); pemutar bawaan iOS (iPhone di Safari); atau
//     lapisan penuh buatan sendiri (aplikasi HP: WebView Capacitor membatalkan Fullscreen API) yang diputar mendatar lewat CSS.
//   • YouTube hanya untuk data lama: diputar di halaman dengan kontrol milik YouTube, tanpa catatan progres.
import '@/styles/video.css';
import { SystemBars } from '@capacitor/core';
import clsx from 'clsx';
import { AlertTriangle, ExternalLink, Gauge, Maximize, Minimize, Pause, Play, RotateCcw, RotateCw, Smartphone, Volume2, VolumeX, WifiOff } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { formatDetik } from '@/features/catatan-pa/praktikumVideo';
import { seekTarget } from '@/features/catatan-pa/seekPreview';
import { flowBack, isNative } from '@/lib/native';
import { errorKind, playedBetween, railFraction, rateLabel, RATES, resumeAt, SKIP, tapSide } from './playerCore';
import { progressOf, readPrefs, saveLocal, savePrefs, saveRemote } from './watchStore';

const HIDE_MS = 3000;
const SEND_MS = 15000;
const ERRORS = {
  offline: 'Koneksi internetmu terputus. Video dilanjutkan begitu tersambung lagi.',
  jaringan: 'Video belum bisa dimuat. Periksa koneksimu, lalu coba lagi.',
  berkas: 'Video ini belum bisa diputar di perangkatmu. Catatannya tetap bisa dibaca di bawah.',
};
let active = null; // hanya satu video yang bersuara

const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;
// iPhone/iPad tidak mengizinkan halaman mengubah volume: di sana hanya ada tombol bisu, volume lewat tombol perangkat.
const canSetVolume = (() => { try { const v = document.createElement('video'); v.volume = 0.5; return v.volume === 0.5; } catch { return false; } })();
const bufferedEnd = (v) => { for (let i = 0; i < v.buffered.length; i += 1) if (v.buffered.start(i) <= v.currentTime + 0.25 && v.buffered.end(i) >= v.currentTime) return v.buffered.end(i); return 0; };

function Cover({ video, cover, resume, onPlay, children }) {
  const text = resume ? `Lanjutkan dari ${formatDetik(resume)}` : 'Putar video';
  return (
    <button type="button" className={clsx('mp-cover', video.poster && 'has-poster')} onClick={onPlay} aria-label={`${text}: ${video.title}`}>
      {video.poster ? <img src={video.poster} alt="" loading="lazy" decoding="async" referrerPolicy="no-referrer" /> : children}
      <span className="mp-cover-text">
        {cover && !video.poster && <span className="mp-cover-place">{cover}</span>}
        {!video.poster && <strong>{video.title}</strong>}
        <span className="mp-cover-go"><i><Play size={20} fill="currentColor" aria-hidden /></i><span>{text}</span></span>
      </span>
      {video.duration > 0 && <span className="mp-cover-time">{formatDetik(video.duration)}</span>}
    </button>
  );
}

export default function MedPlayer({ video, source, cover, art, onProgress, onRead }) {
  const box = useRef(null);
  const media = useRef(null);
  const rail = useRef(null);
  const hls = useRef(null);
  const hideTimer = useRef(0);
  const waitTimer = useRef(0);
  const pointer = useRef('mouse');
  const lastTap = useRef({ at: 0, side: 0 });
  const log = useRef({ last: 0, played: 0, sentAt: 0, localAt: 0, startAt: 0, moved: false });
  const prefs = useRef(readPrefs());
  const [saved] = useState(() => progressOf(video));
  const [live, setLive] = useState(false);
  const [playing, setPlaying] = useState(false);
  const [ended, setEnded] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState('');
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(video.duration || 0);
  const [buf, setBuf] = useState(0);
  const [sound, setSound] = useState({ muted: prefs.current.muted, volume: prefs.current.volume });
  const [rate, setRate] = useState(prefs.current.rate);
  const [full, setFull] = useState(''); // '' | 'api' | 'layar'
  const [turned, setTurned] = useState(false);
  const [awake, setAwake] = useState(true);
  const [panel, setPanel] = useState(false);
  const [drag, setDrag] = useState(null); // 0..1 selama garis waktu digeser
  const [hover, setHover] = useState(null);
  const [flash, setFlash] = useState(null); // { dir, n } umpan balik lompat 10 detik
  const [note, setNote] = useState(0); // "Dilanjutkan dari ..."

  // ---- menyimpan posisi ----
  const store = (send, leaving) => {
    const v = media.current;
    const l = log.current;
    const duration = v?.duration;
    if (!l.moved || !Number.isFinite(duration) || !duration) return;
    const p = { position: v.currentTime, duration };
    saveLocal(video, p);
    l.localAt = Date.now();
    if (!send) return;
    const played = l.played;
    l.played = 0; l.sentAt = Date.now(); l.moved = false;
    saveRemote(video, { ...p, played }, leaving)
      .then((r) => { if (r.done) saveLocal(video, { ...p, done: true }); onProgress?.({ ...r, at: Date.now() }); })
      .catch(() => { l.played += played; l.moved = true; }); // luring: dicoba lagi pada pengiriman berikutnya
  };
  const storeRef = useRef(store);
  storeRef.current = store;

  // ---- memuat sumber ----
  const unload = () => {
    hls.current?.destroy(); hls.current = null;
    const v = media.current;
    if (v?.getAttribute('src')) { v.removeAttribute('src'); v.load(); }
  };
  const fail = (code) => { window.clearTimeout(waitTimer.current); setWaiting(false); setPlaying(false); setError(errorKind(code, navigator.onLine !== false)); };
  const play = () => media.current?.play()?.catch((e) => { if (e.name === 'NotAllowedError') setWaiting(false); });
  const start = async (at) => {
    const v = media.current;
    if (!v) return;
    unload();
    Object.assign(log.current, { startAt: at, last: at, sentAt: Date.now() });
    setError(''); setEnded(false); setLive(true); setWaiting(true); setNote(at);
    wake();
    if (source.type === 'hls' && !v.canPlayType('application/vnd.apple.mpegurl')) {
      try {
        const { default: Hls } = await import('hls.js/light');
        if (media.current !== v) return; // halaman sudah ditinggalkan
        if (!Hls.isSupported()) { fail(4); return; }
        const h = new Hls({ startPosition: at || -1, capLevelToPlayerSize: true, maxBufferLength: 30, backBufferLength: 60 });
        let fixed = false;
        h.on(Hls.Events.ERROR, (_, d) => {
          if (!d.fatal) return;
          if (d.type === Hls.ErrorTypes.MEDIA_ERROR && !fixed) { fixed = true; h.recoverMediaError(); return; }
          fail(d.type === Hls.ErrorTypes.NETWORK_ERROR ? 2 : 4);
        });
        hls.current = h;
        h.loadSource(source.url);
        h.attachMedia(v);
      } catch { fail(2); return; }
    } else v.src = source.url;
    play();
  };

  useEffect(() => {
    const leave = () => storeRef.current(true, true);
    const hide = () => { if (document.visibilityState === 'hidden') leave(); };
    window.addEventListener('pagehide', leave);
    document.addEventListener('visibilitychange', hide);
    const v = media.current;
    return () => {
      window.removeEventListener('pagehide', leave);
      document.removeEventListener('visibilitychange', hide);
      leave();
      window.clearTimeout(hideTimer.current); window.clearTimeout(waitTimer.current);
      hls.current?.destroy(); hls.current = null;
      if (active === v) active = null;
      if (v?.getAttribute('src')) { v.pause(); v.removeAttribute('src'); v.load(); } // lepas memori dan hentikan unduhan
    };
  }, []);

  // Koneksi kembali: lanjut sendiri dari posisi terakhir.
  const retry = () => start(media.current?.currentTime || log.current.last || 0);
  const retryRef = useRef(retry);
  retryRef.current = retry;
  useEffect(() => {
    if (error !== 'offline') return undefined;
    const on = () => retryRef.current();
    window.addEventListener('online', on);
    return () => window.removeEventListener('online', on);
  }, [error]);

  useEffect(() => { if (!note || !playing) return undefined; const t = window.setTimeout(() => setNote(0), 6000); return () => window.clearTimeout(t); }, [note, playing]);
  useEffect(() => { if (!flash) return undefined; const t = window.setTimeout(() => setFlash(null), 600); return () => window.clearTimeout(t); }, [flash]);

  // ---- kontrol ----
  function wake() {
    setAwake(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setAwake(false), HIDE_MS);
  }
  const toggle = () => { const v = media.current; if (!v) return; if (v.paused || v.ended) play(); else v.pause(); wake(); };
  const seekTo = (t) => {
    const v = media.current;
    if (!v || !Number.isFinite(v.duration)) return;
    const to = Math.min(Math.max(0, t), v.duration);
    v.currentTime = to; setCur(to); setEnded(false);
    log.current.moved = true;
  };
  const skip = (dir) => { const v = media.current; if (!v) return; seekTo(v.currentTime + dir * SKIP); setFlash({ dir, n: Date.now() }); wake(); };
  const changeRate = (r) => { const v = media.current; prefs.current.rate = r; savePrefs(prefs.current); setRate(r); if (v) { v.defaultPlaybackRate = r; v.playbackRate = r; } };
  const changeVolume = (volume, muted) => {
    const v = media.current;
    Object.assign(prefs.current, { volume: volume || prefs.current.volume, muted });
    savePrefs(prefs.current);
    if (v) { v.muted = muted; if (canSetVolume) v.volume = volume; }
    setSound({ volume, muted });
  };
  const toggleMute = () => { const off = sound.muted || sound.volume === 0; changeVolume(off ? prefs.current.volume || 1 : sound.volume, !off); };

  // ---- layar penuh ----
  const portrait = () => window.innerHeight > window.innerWidth;
  const wide = () => { const v = media.current; return !v?.videoWidth || v.videoWidth >= v.videoHeight; };
  const openLayer = () => {
    const el = box.current;
    // Popover mengangkat pemutar ke lapisan teratas tanpa memindahkannya di DOM, jadi video tidak dimuat ulang dan tidak
    // terjebak induk yang punya transform. Peramban lama: cukup position: fixed.
    try { el.popover = 'manual'; el.showPopover(); } catch { el.removeAttribute('popover'); }
    if (isNative) SystemBars.hide().catch(() => {});
    setTurned(portrait() && wide() && Math.min(window.innerWidth, window.innerHeight) < 600);
    setFull('layar');
  };
  const closeLayer = () => {
    const el = box.current;
    try { el.hidePopover(); } catch { /* tidak didukung */ }
    el.removeAttribute('popover');
    if (isNative) SystemBars.show().catch(() => {});
    setTurned(false); setFull('');
  };
  const toggleFull = async () => {
    const el = box.current;
    const v = media.current;
    wake();
    if (full === 'layar') { closeLayer(); return; }
    if (fsElement()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    const enter = el.requestFullscreen || el.webkitRequestFullscreen;
    if (isNative || !(document.fullscreenEnabled || document.webkitFullscreenEnabled) || !enter) {
      if (!isNative && v?.webkitEnterFullscreen && v.readyState > 0) { v.webkitEnterFullscreen(); return; }
      openLayer(); return;
    }
    try {
      await enter.call(el);
      if (wide() && window.matchMedia('(pointer: coarse)').matches) await window.screen.orientation?.lock?.('landscape').catch(() => {});
    } catch { openLayer(); }
  };
  useEffect(() => {
    const on = () => { if (fsElement() === box.current) setFull('api'); else setFull((f) => (f === 'api' ? '' : f)); };
    document.addEventListener('fullscreenchange', on);
    document.addEventListener('webkitfullscreenchange', on);
    return () => { document.removeEventListener('fullscreenchange', on); document.removeEventListener('webkitfullscreenchange', on); };
  }, []);
  const closeRef = useRef(closeLayer);
  closeRef.current = closeLayer;
  useEffect(() => {
    if (full !== 'layar') return undefined;
    const close = () => closeRef.current();
    const onKey = (e) => { if (e.key === 'Escape') close(); };
    const onTurn = () => { if (!portrait()) setTurned(false); }; // HP-nya sendiri sudah diputar
    const before = flowBack.current;
    const overflow = document.body.style.overflow;
    flowBack.current = close; // tombol Back Android menutup layar penuh dulu
    document.body.style.overflow = 'hidden';
    document.addEventListener('keydown', onKey);
    window.addEventListener('resize', onTurn);
    return () => {
      flowBack.current = before; document.body.style.overflow = overflow;
      document.removeEventListener('keydown', onKey); window.removeEventListener('resize', onTurn);
      if (isNative) SystemBars.show().catch(() => {});
    };
  }, [full]);

  // ---- peristiwa video ----
  const onMeta = () => {
    const v = media.current;
    setDur(v.duration || 0);
    v.defaultPlaybackRate = prefs.current.rate; v.playbackRate = prefs.current.rate;
    v.muted = prefs.current.muted;
    if (canSetVolume) v.volume = prefs.current.volume;
    const at = log.current.startAt;
    if (at && at < v.duration && Math.abs(v.currentTime - at) > 1) v.currentTime = at;
    if ('mediaSession' in navigator && window.MediaMetadata) {
      navigator.mediaSession.metadata = new window.MediaMetadata({ title: video.title, artist: 'MedCoel', artwork: video.poster ? [{ src: video.poster }] : [] });
      for (const [k, f] of [['seekbackward', () => skip(-1)], ['seekforward', () => skip(1)]]) { try { navigator.mediaSession.setActionHandler(k, f); } catch { /* tidak didukung */ } }
    }
  };
  const onTime = () => {
    const v = media.current;
    const l = log.current;
    const t = v.currentTime;
    if (!v.seeking) {
      const d = v.paused ? 0 : playedBetween(l.last, t, v.playbackRate);
      if (d) { l.played += d; l.moved = true; }
      l.last = t;
    }
    setCur(t); setBuf(bufferedEnd(v));
    if (Date.now() - l.localAt > 5000) store(false);
    if (Date.now() - l.sentAt > SEND_MS) store(true);
  };
  const busy = (on) => { window.clearTimeout(waitTimer.current); if (on) waitTimer.current = window.setTimeout(() => setWaiting(true), 200); else setWaiting(false); };
  const onPlay = () => { const v = media.current; if (active && active !== v) active.pause(); active = v; setPlaying(true); setEnded(false); wake(); };
  const onPause = () => { setPlaying(false); store(true); };
  const onEnded = () => { setPlaying(false); setEnded(true); setPanel(false); log.current.moved = true; store(true); };

  // ---- permukaan: klik = putar/jeda (mouse); ketuk = munculkan kontrol, ketuk ganda di sisi = lompat (sentuh) ----
  const onSurface = (e) => {
    if (panel) { setPanel(false); return; }
    if (pointer.current === 'mouse') { toggle(); return; }
    const side = tapSide(railFraction(e.clientX, e.clientY, e.currentTarget.getBoundingClientRect(), turned));
    const now = Date.now();
    if (side && lastTap.current.side === side && now - lastTap.current.at < 320) skip(side);
    else if (awake && playing) setAwake(false);
    else wake();
    lastTap.current = { at: now, side };
  };

  // ---- garis waktu ----
  const at = (e) => railFraction(e.clientX, e.clientY, rail.current.getBoundingClientRect(), turned);
  const railDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* pointer sudah dilepas */ }
    setDrag(at(e)); wake();
  };
  const railMove = (e) => { if (drag !== null) { setDrag(at(e)); wake(); } else if (e.pointerType === 'mouse') setHover(at(e)); };
  const railUp = (e, commit) => { if (drag === null) return; if (commit) seekTo(at(e) * dur); setDrag(null); setHover(null); };
  const railKey = (e) => { const to = seekTarget(e.key, cur, dur); if (to === null) return; e.preventDefault(); e.stopPropagation(); seekTo(to); wake(); };

  const onKey = (e) => {
    if (!live || error || e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.key === 'Escape' && panel) { setPanel(false); return; }
    wake();
    if (e.target.closest('input') || (e.target.closest('button') && [' ', 'Enter'].includes(e.key))) return;
    const k = e.key.toLowerCase();
    const act = { ' ': toggle, k: toggle, j: () => skip(-1), l: () => skip(1), arrowleft: () => skip(-1), arrowright: () => skip(1), m: toggleMute, f: toggleFull,
      ...(canSetVolume ? { arrowup: () => changeVolume(Math.min(1, sound.volume + 0.1), false), arrowdown: () => changeVolume(Math.max(0, sound.volume - 0.1), sound.volume <= 0.1) } : {}) }[k];
    if (act) { e.preventDefault(); act(); }
  };

  if (source.type === 'youtube') {
    return (
      <div className="mp">
        {live ? <iframe className="mp-yt" src={`${source.embed}?autoplay=1&rel=0&playsinline=1`} title={video.title} allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowFullScreen referrerPolicy="strict-origin-when-cross-origin" />
          // YouTube menolak diputar di dalam aplikasi HP (tanpa alamat situs), jadi di sana dibuka di YouTube.
          : isNative ? <a className="mp-cover has-poster" href={source.url} target="_blank" rel="noopener noreferrer"><img src={video.poster || source.thumb} alt="" loading="lazy" referrerPolicy="no-referrer" /><span className="mp-cover-text"><span className="mp-cover-go"><i><ExternalLink size={20} aria-hidden /></i><span>Buka di YouTube</span></span></span></a>
            : <Cover video={{ ...video, poster: video.poster || source.thumb }} onPlay={() => setLive(true)} />}
      </div>
    );
  }

  const resume = resumeAt(saved);
  const shown = drag !== null ? drag * dur : cur;
  const pct = (n) => `${dur > 0 ? Math.min(100, (n / dur) * 100) : 0}%`;
  const on = live && !error && !ended && (awake || !playing || panel || drag !== null);
  const silent = sound.muted || sound.volume === 0;
  const volume = canSetVolume && (
    <input type="range" className="mp-range" min="0" max="1" step="0.05" value={silent ? 0 : sound.volume} style={{ '--v': `${(silent ? 0 : sound.volume) * 100}%` }} aria-label="Volume"
      onChange={(e) => { const n = Number(e.target.value); changeVolume(n, n === 0); }} />
  );

  return (
    <div ref={box} className={clsx('mp', full && 'is-full', full === 'layar' && 'is-layer', turned && 'is-turned', live && !on && playing && 'is-idle')} role="group" aria-label={`Pemutar video: ${video.title}`} tabIndex={live ? 0 : undefined}
      onKeyDown={onKey} onPointerDown={(e) => { pointer.current = e.pointerType || 'mouse'; }} onPointerMove={(e) => { if (live && e.pointerType === 'mouse') wake(); }}
      onPointerLeave={(e) => { if (e.pointerType === 'mouse' && playing) setAwake(false); }}>
      <video ref={media} className="mp-video" playsInline preload="none" aria-label={video.title} onClick={onSurface}
        onLoadedMetadata={onMeta} onDurationChange={() => setDur(media.current.duration || 0)} onTimeUpdate={onTime} onProgress={() => setBuf(bufferedEnd(media.current))}
        onPlay={onPlay} onPause={onPause} onEnded={onEnded} onWaiting={() => busy(true)} onSeeking={() => busy(true)} onSeeked={() => busy(false)} onPlaying={() => busy(false)} onCanPlay={() => busy(false)}
        onVolumeChange={() => { const v = media.current; setSound({ muted: v.muted, volume: v.volume }); }} onRateChange={() => setRate(media.current.playbackRate)}
        onError={() => { if (media.current?.getAttribute('src') && !hls.current) fail(media.current.error?.code); }} />

      {!live && <Cover video={video} cover={cover} resume={resume} onPlay={() => start(resume)}>{art}</Cover>}

      {live && waiting && !error && <div className="mp-wait" role="status"><i aria-hidden /><span className="sr-only">Memuat video</span></div>}
      {flash && <span key={flash.n} className={clsx('mp-flash', flash.dir > 0 && 'is-next')} aria-hidden>{flash.dir > 0 ? '+10' : '−10'}<small>detik</small></span>}

      {error && (
        <div className="mp-state" role="alert">
          {error === 'offline' ? <WifiOff size={28} aria-hidden /> : <AlertTriangle size={28} aria-hidden />}
          <p>{ERRORS[error]}</p>
          <button type="button" className="mp-pill" onClick={retry}><RotateCcw size={17} aria-hidden /> Coba lagi</button>
        </div>
      )}
      {ended && !error && (
        <div className="mp-state">
          <p className="mp-state-title">Videonya selesai!</p>
          <div>
            {onRead && <button type="button" className="mp-pill" onClick={() => { if (full === 'layar') closeLayer(); else if (fsElement()) document.exitFullscreen?.(); onRead(); }}>Baca catatannya</button>}
            <button type="button" className="mp-pill is-quiet" onClick={() => { seekTo(0); play(); }}><RotateCcw size={17} aria-hidden /> Tonton lagi</button>
          </div>
        </div>
      )}

      {live && !error && !ended && (
        <>
          {note > 0 && !waiting && <p className="mp-note" role="status">Dilanjutkan dari {formatDetik(note)}<button type="button" onClick={() => { seekTo(0); setNote(0); }}>Mulai dari awal</button></p>}
          <div className={clsx('mp-mid', on && 'is-on', waiting && 'is-wait')}>
            <button type="button" onClick={() => skip(-1)} aria-label="Mundur 10 detik"><RotateCcw size={34} strokeWidth={1.7} aria-hidden /><small aria-hidden>10</small></button>
            <button type="button" className="mp-main" onClick={toggle} aria-label={playing ? 'Jeda' : 'Putar'}>{playing ? <Pause size={28} fill="currentColor" aria-hidden /> : <Play size={28} fill="currentColor" aria-hidden />}</button>
            <button type="button" onClick={() => skip(1)} aria-label="Maju 10 detik"><RotateCw size={34} strokeWidth={1.7} aria-hidden /><small aria-hidden>10</small></button>
          </div>
          <div className={clsx('mp-bar', on && 'is-on')}>
            <div ref={rail} className={clsx('mp-rail', drag !== null && 'is-drag')} role="slider" tabIndex={0} aria-label="Posisi video" aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(shown)} aria-valuetext={`${formatDetik(shown)} dari ${formatDetik(dur)}`}
              onPointerDown={railDown} onPointerMove={railMove} onPointerLeave={() => setHover(null)} onPointerUp={(e) => railUp(e, true)} onPointerCancel={(e) => railUp(e, false)} onKeyDown={railKey}>
              <span><i className="mp-buf" style={{ width: pct(buf) }} /><i className="mp-fill" style={{ width: pct(shown) }} /></span>
              <b style={{ left: pct(shown) }} />
              {(drag ?? hover) !== null && dur > 0 && <em style={{ left: `clamp(26px, ${(drag ?? hover) * 100}%, calc(100% - 26px))` }} aria-hidden>{formatDetik((drag ?? hover) * dur)}</em>}
            </div>
            <div className="mp-row">
              <span className="mp-time">{formatDetik(shown)} <span>/ {formatDetik(dur)}</span></span>
              <span className="mp-vol"><button type="button" className="mp-btn" onClick={toggleMute} aria-pressed={silent} aria-label={silent ? 'Suarakan' : 'Bisukan'}>{silent ? <VolumeX size={21} aria-hidden /> : <Volume2 size={21} aria-hidden />}</button>{volume}</span>
              <button type="button" className="mp-btn mp-rate" onClick={() => setPanel(!panel)} aria-expanded={panel} aria-label={`Kecepatan putar ${rateLabel(rate)}`}><Gauge size={19} aria-hidden /> {rateLabel(rate)}</button>
              {full === 'layar' && <button type="button" className="mp-btn mp-turn" onClick={() => setTurned(!turned)} aria-pressed={turned} aria-label="Putar tampilan"><Smartphone size={20} aria-hidden /></button>}
              <button type="button" className="mp-btn" onClick={toggleFull} aria-label={full ? 'Keluar dari layar penuh' : 'Layar penuh'}>{full ? <Minimize size={21} aria-hidden /> : <Maximize size={21} aria-hidden />}</button>
            </div>
          </div>
          {panel && (
            <div className="mp-panel" role="dialog" aria-label="Kecepatan putar dan volume">
              <p>Kecepatan putar</p>
              <div role="group" aria-label="Kecepatan putar">{RATES.map((r) => <button key={r} type="button" aria-pressed={r === rate} onClick={() => { changeRate(r); setPanel(false); }}>{rateLabel(r)}</button>)}</div>
              {volume && <div className="mp-panel-vol"><p>Volume</p>{volume}</div>}
            </div>
          )}
        </>
      )}
    </div>
  );
}
