// Pemutar video Praktikum: kontrol minimal buatan sendiri supaya garis waktu bisa menampilkan pratinjau (thumbnail + cap waktu).
// Kontrol mengikuti pemutar bawaan peramban: putar/jeda, waktu, garis waktu, volume, kecepatan, teks, layar penuh.
// Perilaku garis waktu:
//   • Mouse: melintas = pratinjau di atas kursor (video TIDAK bergeser); klik atau geser-lalu-lepas = pindah posisi.
//   • Sentuh: sentuh dan geser = pratinjau, angkat jari = pindah posisi lalu pratinjau hilang.
//   • Keyboard: fokus ke garis waktu, ←/→ 5 dtk, PageUp/PageDown 10 dtk, Home/End.
//   • Pratinjau memakai sprite + WebVTT (thumbs.jpg/thumbs.vtt) yang diunduh SEKALI (saat pertama dibutuhkan), bukan seek video.
//     Bila berkas itu tidak ada atau gagal dimuat, yang tampil hanya cap waktu; putar dan seek tetap jalan.
//   • crossOrigin="anonymous": di aplikasi HP server beda origin; tanpa ini subtitle ditolak (pelajaran dari pemutar sebelumnya).
// Tata letak: kontrol berupa kapsul mengambang (gaya pemutar Safari) di BAWAH gambar, bukan menimpanya. Video praktikum punya
// teks yang menyatu dengan gambar di tepi bawah. Di layar penuh kapsul tetap punya tempat sendiri dan hanya memudar.
// Karena teks sudah ada di gambar, subtitle .vtt MATI sejak awal (kalau menyala jadi dobel); tombol Teks menyalakannya.
import { Captions, Maximize, Minimize, Pause, Play, Volume2, VolumeX } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { tt } from './paText';
import { formatDetik } from './praktikumVideo';
import { cueAt, parseThumbVtt, previewCenter, seekTarget, thumbStyle, timeFromX } from './seekPreview';

const RATES = [1, 1.25, 1.5, 2, 0.75];
const THUMB_W = 160; // lebar tampilan thumbnail (px)
const STAMP_W = 64; // lebar kotak bila hanya cap waktu
const HIDE_MS = 2600;

const bufferedEnd = (v) => {
  const t = v.currentTime || 0;
  for (let i = 0; i < v.buffered.length; i += 1) if (v.buffered.start(i) <= t + 0.25 && v.buffered.end(i) >= t) return v.buffered.end(i);
  return 0;
};
const fsElement = () => document.fullscreenElement || document.webkitFullscreenElement || null;

export default function VideoPlayer({ src, poster, subtitle, thumbs, thumbsVtt, durasi, title, videoRef, onError }) {
  const stageRef = useRef(null);
  const ctlRef = useRef(null);
  const trackRef = useRef(null);
  const drag = useRef(null); // { id } selama pointer menekan garis waktu
  const hideTimer = useRef(0);
  const sheetReq = useRef(null); // AbortController pemuatan sprite; null = belum diminta
  const [playing, setPlaying] = useState(false);
  const [cur, setCur] = useState(0);
  const [dur, setDur] = useState(durasi || 0);
  const [buf, setBuf] = useState(0);
  const [muted, setMuted] = useState(false);
  const [vol, setVol] = useState(1);
  const [rate, setRate] = useState(1);
  const [cc, setCc] = useState(false);
  const [isFs, setIsFs] = useState(false);
  const [awake, setAwake] = useState(false);
  const [dragging, setDragging] = useState(false);
  const [prev, setPrev] = useState(null); // { t, x, w } x = posisi pointer relatif pembungkus kontrol
  const [sheet, setSheet] = useState(null); // null = belum dimuat; { off: true } = tidak dipakai; { cues, width, height } = siap

  const video = () => videoRef.current;
  const sync = () => {
    const v = video();
    if (!v) return;
    setPlaying(!v.paused && !v.ended);
    setCur(v.currentTime || 0);
    if (Number.isFinite(v.duration) && v.duration > 0) setDur(v.duration);
    setBuf(bufferedEnd(v));
    setMuted(v.muted || v.volume === 0);
    setVol(v.volume);
    setRate(v.playbackRate);
  };

  // ---- kontrol tampil/sembunyi (seperti pemutar bawaan: tampil saat ada gerakan, sembunyi saat memutar tanpa aktivitas) ----
  const wake = () => {
    setAwake(true);
    window.clearTimeout(hideTimer.current);
    hideTimer.current = window.setTimeout(() => setAwake(false), HIDE_MS);
  };
  useEffect(() => () => { window.clearTimeout(hideTimer.current); sheetReq.current?.abort(); }, []);
  useEffect(() => {
    const on = () => setIsFs(fsElement() === stageRef.current);
    document.addEventListener('fullscreenchange', on);
    document.addEventListener('webkitfullscreenchange', on);
    return () => { document.removeEventListener('fullscreenchange', on); document.removeEventListener('webkitfullscreenchange', on); };
  }, []);

  // Teks bisa juga dinyalakan dari luar (menu layar penuh iPhone, setelan aksesibilitas Safari): tombol Teks mengikuti.
  useEffect(() => {
    const list = videoRef.current?.textTracks;
    if (!list?.addEventListener) return undefined;
    const on = () => setCc(list[0]?.mode === 'showing');
    list.addEventListener('change', on);
    return () => list.removeEventListener('change', on);
  }, [videoRef, subtitle]);

  // ---- sprite + WebVTT: diunduh sekali, saat pratinjau pertama kali dibutuhkan ----
  const loadThumbs = () => {
    if (sheetReq.current) return;
    const ac = new AbortController();
    sheetReq.current = ac;
    if (!thumbs || !thumbsVtt) { setSheet({ off: true }); return; }
    fetch(thumbsVtt, { signal: ac.signal, credentials: 'omit' })
      .then((r) => (r.ok ? r.text() : Promise.reject(new Error('vtt'))))
      .then((text) => {
        const parsed = parseThumbVtt(text);
        if (!parsed) throw new Error('vtt kosong');
        return new Promise((resolve, reject) => { const img = new Image(); img.onload = () => resolve(parsed); img.onerror = () => reject(new Error('sprite')); img.src = thumbs; });
      })
      .then((parsed) => { if (!ac.signal.aborted) setSheet(parsed); })
      .catch(() => { if (!ac.signal.aborted) setSheet({ off: true }); });
  };

  // ---- aksi ----
  const toggle = () => { const v = video(); if (!v) return; if (v.paused || v.ended) v.play().catch(() => {}); else v.pause(); };
  const seekTo = (t) => {
    const v = video();
    if (!v) return;
    const max = Number.isFinite(v.duration) && v.duration > 0 ? v.duration : dur;
    const to = Math.min(Math.max(0, t), max || t);
    try { v.currentTime = to; setCur(to); } catch { /* metadata belum siap: abaikan, pengguna bisa mencoba lagi */ }
  };
  const toggleMute = () => { const v = video(); if (v) v.muted = !v.muted; };
  const cycleRate = () => { const v = video(); if (v) v.playbackRate = RATES[(RATES.indexOf(v.playbackRate) + 1) % RATES.length]; };
  const toggleCc = () => {
    const v = video();
    const tr = v && v.textTracks && v.textTracks[0];
    if (!tr) return;
    const on = tr.mode !== 'showing';
    tr.mode = on ? 'showing' : 'hidden';
    setCc(on);
  };
  const toggleFs = () => {
    const el = stageRef.current;
    const v = video();
    if (fsElement()) { (document.exitFullscreen || document.webkitExitFullscreen).call(document); return; }
    // iPhone (Safari maupun WKWebView aplikasi): layar penuh elemen tidak ada atau dimatikan -> layar penuh bawaan <video>.
    const allowed = document.fullscreenEnabled || document.webkitFullscreenEnabled;
    const builtIn = () => { try { v?.webkitEnterFullscreen?.(); } catch { /* metadata belum dimuat: putar dulu, lalu coba lagi */ } };
    if (allowed && el?.requestFullscreen) el.requestFullscreen().catch(builtIn);
    else if (allowed && el?.webkitRequestFullscreen) el.webkitRequestFullscreen();
    else builtIn();
  };

  // ---- garis waktu ----
  const showPreview = (clientX) => {
    const tr = trackRef.current?.getBoundingClientRect();
    const cr = ctlRef.current?.getBoundingClientRect();
    if (!tr || !cr) return 0;
    const t = timeFromX(clientX, tr.left, tr.width, dur);
    setPrev({ t, x: clientX - cr.left, w: cr.width });
    return t;
  };
  const onTrackEnter = (e) => { if (e.pointerType === 'mouse') loadThumbs(); };
  const onTrackMove = (e) => {
    if (drag.current ? drag.current.id === e.pointerId : e.pointerType === 'mouse') showPreview(e.clientX); // hover/geser: hanya pratinjau
  };
  const onTrackLeave = () => { if (!drag.current) setPrev(null); };
  const onTrackDown = (e) => {
    if (e.pointerType === 'mouse' && e.button !== 0) return;
    loadThumbs();
    try { e.currentTarget.setPointerCapture(e.pointerId); } catch { /* pointer sudah hilang */ }
    drag.current = { id: e.pointerId };
    setDragging(true);
    showPreview(e.clientX);
    e.currentTarget.focus({ preventScroll: true });
    wake();
  };
  const endDrag = (e, commit) => {
    if (!drag.current || drag.current.id !== e.pointerId) return;
    const el = e.currentTarget;
    drag.current = null;
    setDragging(false);
    try { el.releasePointerCapture(e.pointerId); } catch { /* sudah dilepas */ }
    if (commit) {
      const tr = el.getBoundingClientRect();
      seekTo(timeFromX(e.clientX, tr.left, tr.width, dur)); // video baru berpindah di sini, saat klik atau jari diangkat
      const inside = e.clientY >= tr.top - 8 && e.clientY <= tr.bottom + 8 && e.clientX >= tr.left && e.clientX <= tr.right;
      if (e.pointerType === 'mouse' && inside) return; // mouse masih di atas garis waktu: pratinjau tetap mengikuti
    }
    setPrev(null);
  };
  const onTrackKey = (e) => {
    const v = video();
    const to = v ? seekTarget(e.key, v.currentTime || 0, dur) : null;
    if (to == null) return;
    e.preventDefault();
    e.stopPropagation();
    seekTo(to);
    wake();
  };

  // ---- pintasan keyboard pada pemutar (selain di garis waktu/tombol/slider) ----
  const onStageKey = (e) => {
    wake();
    if (e.altKey || e.ctrlKey || e.metaKey) return;
    if (e.target.closest('button, input')) return;
    const k = e.key;
    if (k === ' ' || k === 'k' || k === 'K') { e.preventDefault(); toggle(); }
    else if ((k === 'ArrowLeft' || k === 'ArrowRight') && e.target === e.currentTarget) { e.preventDefault(); const v = video(); const to = v ? seekTarget(k, v.currentTime || 0, dur) : null; if (to != null) seekTo(to); }
    else if (k === 'm' || k === 'M') toggleMute();
    else if (k === 'f' || k === 'F') toggleFs();
    else if ((k === 'c' || k === 'C') && subtitle) toggleCc();
  };

  const shown = dragging && prev ? prev.t : cur;
  const pct = (n) => (dur > 0 ? Math.min(100, Math.max(0, (n / dur) * 100)) : 0);
  const sheetOk = !!sheet && !sheet.off;
  const cue = sheetOk && prev ? cueAt(sheet.cues, prev.t) : null;
  const boxW = cue ? THUMB_W : STAMP_W;
  const ctlOn = !isFs || !playing || awake || dragging; // di dalam halaman bilah selalu tampil

  return (
    <div ref={stageRef} className={`pv-vp${isFs ? ' is-fs' : ''}`} tabIndex={0} role="group" aria-label={`${tt('Pemutar video')}: ${title}`}
      onPointerMove={wake} onPointerDown={wake} onPointerLeave={(e) => { if (e.pointerType === 'mouse' && !drag.current) setAwake(false); }} onKeyDown={onStageKey}>
      <div className="pv-screen">
        <video ref={videoRef} className="pv-video" src={src} crossOrigin="anonymous" playsInline preload="metadata" poster={poster} aria-label={title} onClick={toggle} onError={onError}
          onPlay={sync} onPause={sync} onEnded={sync} onTimeUpdate={sync} onLoadedMetadata={sync} onDurationChange={sync} onProgress={sync} onSeeked={sync} onVolumeChange={sync} onRateChange={sync}>
          {subtitle && <track kind="subtitles" srcLang="id" label="Indonesia" src={subtitle} />}
          {tt('Peramban kamu tidak mendukung pemutar video.')}
        </video>
        {!playing && <button type="button" className="pv-big" aria-label={tt('Putar video')} onClick={toggle}><Play size={28} aria-hidden /></button>}
      </div>
      <div ref={ctlRef} className={`pv-ctl${ctlOn ? ' is-on' : ''}`}>
        {prev && (
          <div className="pv-prev" style={{ left: previewCenter(prev.x, boxW, prev.w) }} aria-hidden="true" data-testid="pv-preview">
            {cue && <span className="pv-prev-img" style={{ ...thumbStyle(cue, sheet, THUMB_W), backgroundImage: `url("${thumbs}")` }} />}
            <span className="pv-prev-time" style={cue ? undefined : { width: STAMP_W }}>{formatDetik(prev.t)}</span>
          </div>
        )}
        <div className="pv-bar">
          <button type="button" className="pv-btn" onClick={toggle} aria-label={playing ? tt('Jeda') : tt('Putar')}>{playing ? <Pause size={20} aria-hidden /> : <Play size={20} aria-hidden />}</button>
          <span className="pv-time">{formatDetik(shown)}</span>
          <div ref={trackRef} className={`pv-track${dragging ? ' is-drag' : ''}`} role="slider" tabIndex={0} aria-label={tt('Posisi video')}
            aria-valuemin={0} aria-valuemax={Math.round(dur)} aria-valuenow={Math.round(shown)} aria-valuetext={`${formatDetik(shown)} ${tt('dari')} ${formatDetik(dur)}`}
            onPointerEnter={onTrackEnter} onPointerMove={onTrackMove} onPointerLeave={onTrackLeave} onPointerDown={onTrackDown}
            onPointerUp={(e) => endDrag(e, true)} onPointerCancel={(e) => endDrag(e, false)} onLostPointerCapture={(e) => endDrag(e, false)}
            onKeyDown={onTrackKey} onFocus={loadThumbs}>
            <div className="pv-rail">
              <i className="pv-buf" style={{ width: `${pct(buf)}%` }} />
              <i className="pv-fill" style={{ width: `${pct(shown)}%` }} />
              <b className="pv-knob" style={{ left: `${pct(shown)}%` }} />
            </div>
          </div>
          <span className="pv-time">{formatDetik(dur)}</span>
          <button type="button" className="pv-btn pv-mute" onClick={toggleMute} aria-label={muted ? tt('Suarakan') : tt('Bisukan')} aria-pressed={muted}>{muted ? <VolumeX size={20} aria-hidden /> : <Volume2 size={20} aria-hidden />}</button>
          <input type="range" className="pv-vol" min="0" max="1" step="0.05" value={muted ? 0 : vol} aria-label={tt('Volume')}
            onChange={(e) => { const v = video(); if (!v) return; const n = Number(e.target.value); v.volume = n; v.muted = n === 0; }} />
          <button type="button" className="pv-btn pv-rate" onClick={cycleRate} aria-label={`${tt('Kecepatan putar')} ${rate}×`}>{rate}×</button>
          {subtitle && <button type="button" className="pv-btn" onClick={toggleCc} aria-label={tt('Teks')} aria-pressed={cc}><Captions size={20} aria-hidden className={cc ? '' : 'pv-off'} /></button>}
          <button type="button" className="pv-btn" onClick={toggleFs} aria-label={isFs ? tt('Keluar layar penuh') : tt('Layar penuh')}>{isFs ? <Minimize size={20} aria-hidden /> : <Maximize size={20} aria-hidden />}</button>
        </div>
      </div>
    </div>
  );
}
