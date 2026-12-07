// Komponen belajar interaktif Catatan DM: uji-diri, kartu tanya-jawab, vinyet bertahap, daftar tilik OSCE, langkah prosedur, tabel banding.
import clsx from 'clsx';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, CheckCircle2, Eye, EyeOff, Maximize2, Pause, Play, RotateCcw, Shuffle, X, ZoomIn } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { DmImage, dmAct, useChecklist, useProgres } from './dmApi';
import { Linkify, Teks, pecahLabel, polos } from './Markup';
import { tebalkanButir, tebalkanPoin } from './teks';

/** Sel/area yang disamarkan sampai diketuk (mode hafalan dan uji-diri). */
export function Tutup({ tutup, children, className = '' }) {
  const [buka, setBuka] = useState(false);
  const aktif = tutup && !buka;
  return (
    <span className={clsx('dm-tutup', aktif && 'is-tutup', className)} onClick={aktif ? () => setBuka(true) : undefined}
      role={aktif ? 'button' : undefined} tabIndex={aktif ? 0 : undefined} aria-label={aktif ? 'Ketuk untuk membuka' : undefined}
      onKeyDown={aktif ? (e) => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); setBuka(true); } } : undefined}>
      <span aria-hidden={aktif}>{children}</span>
    </span>
  );
}

// ---------------------------------------------------------------------------
// Gambar + pembesar
// ---------------------------------------------------------------------------
export function Figure({ b }) {
  const [open, setOpen] = useState(false);
  const [zoom, setZoom] = useState(false);
  useEffect(() => {
    if (!open) return undefined;
    const f = (e) => { if (e.key === 'Escape') setOpen(false); };
    document.addEventListener('keydown', f);
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => { document.removeEventListener('keydown', f); document.body.style.overflow = prev; };
  }, [open]);
  return (
    <figure className="pa-fig dm-fig">
      <button type="button" className="pa-fig-btn dm-fig-btn" onClick={() => { setZoom(false); setOpen(true); }} aria-label={`Perbesar gambar ${b.no || ''}`}>
        <DmImage src={b.src} alt={polos(b.cap) || 'Gambar'} w={b.w} h={b.h} />
        <span className="pa-fig-zoom" aria-hidden><Maximize2 size={14} /> Perbesar</span>
      </button>
      {b.cap && <figcaption><span className="pa-fig-cap"><b>Gambar {b.no}.</b> <Teks text={b.cap} /></span></figcaption>}
      {open && (
        <div className="dm-lightbox" role="dialog" aria-modal="true" aria-label="Gambar diperbesar" onClick={() => setOpen(false)}>
          <div className="dm-lb-bar" onClick={(e) => e.stopPropagation()}>
            <button type="button" className="btn-secondary btn-sm" onClick={() => setZoom(!zoom)}><ZoomIn size={16} aria-hidden /> {zoom ? 'Muat layar' : 'Zoom 2x'}</button>
            <button type="button" className="btn-secondary btn-sm" onClick={() => setOpen(false)} aria-label="Tutup"><X size={16} aria-hidden /> Tutup</button>
          </div>
          <div className={clsx('dm-lb-body', zoom && 'is-zoom')} onClick={(e) => e.stopPropagation()}>
            <DmImage src={b.src} alt={polos(b.cap) || 'Gambar'} w={b.w} h={b.h} />
          </div>
          {b.cap && <p className="dm-lb-cap" onClick={(e) => e.stopPropagation()}><Teks text={b.cap} /></p>}
        </div>
      )}
    </figure>
  );
}

// ---------------------------------------------------------------------------
// Tabel (diagnosis banding dll.): kolom selain pertama bisa disamarkan untuk uji-diri.
// ---------------------------------------------------------------------------
export function Tabel({ t, hafalan, uji = true }) {
  const [tutup, setTutup] = useState(hafalan);
  useEffect(() => setTutup(hafalan), [hafalan]);
  const cols = t.head.length;
  return (
    <div className="pa-tbl dm-tabel">
      {uji && cols > 1 && t.rows.length > 1 && (
        <div className="dm-tabel-bar">
          <button type="button" className="btn-secondary btn-sm" aria-pressed={tutup} onClick={() => setTutup(!tutup)}>
            {tutup ? <><Eye size={16} aria-hidden /> Tampilkan semua</> : <><EyeOff size={16} aria-hidden /> Uji dirimu: tutup isi lalu tebak</>}
          </button>
          <span className="meta">{t.rows.length} baris{tutup ? ' · ketuk sel untuk membuka' : ''}</span>
        </div>
      )}
      <div className="pa-tbl-scroll dm-tabel-wrap" tabIndex={0} role="region" aria-label="Tabel, geser untuk melihat kolom lain">
        <table>
          <thead><tr>{t.head.map((h, i) => <th key={i} scope="col">{h}</th>)}</tr></thead>
          <tbody>
            {t.rows.map((r, ri) => (
              <tr key={ri}>
                {r.map((c, ci) => (
                  <td key={ci} data-label={t.head[ci]}>
                    {ci === 0 ? <b><Teks text={c} /></b> : <Tutup tutup={tutup}>{c.split('\n').map((l, li) => <span key={li} className="block"><Teks text={l} /></span>)}</Tutup>}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Paragraf berlabel ("**Awal.** isi ...") -> baris label | isi
// ---------------------------------------------------------------------------
/** Paragraf panjang dipecah per 2-3 kalimat supaya tidak menjadi dinding teks (rujukan [n] tetap menempel di kalimatnya). */
export function bagiKalimat(text, maks = 380) {
  const s = String(text || '');
  if (s.length <= maks * 1.4) return [s];
  const kal = s.split(/(?<=[.!?](?:\s?\[[\d,\s–-]+\])?)\s+(?=[A-Z(])/);
  const out = [];
  let cur = '';
  kal.forEach((k) => {
    if (cur && (cur + ' ' + k).length > maks) { out.push(cur); cur = k; } else cur = cur ? `${cur} ${k}` : k;
  });
  if (cur) out.push(cur);
  return out;
}

export function Paragraf({ text }) {
  const pc = useMemo(() => pecahLabel(text), [text]);
  if (!pc || (pc.rows.length < 2 && pc.lead)) return <div className="pa-rich dm-rata">{bagiKalimat(text).map((t, i) => <p key={i}><Teks text={tebalkanPoin(t)} /></p>)}</div>;
  return (
    <div className="dm-labeled">
      {pc.lead && <p className="dm-p dm-rata"><Teks text={tebalkanPoin(pc.lead)} /></p>}
      <dl>
        {pc.rows.map((r, i) => (
          <div key={i} className="dm-labeled-row"><dt>{r.label}</dt><dd className="dm-rata">{bagiKalimat(r.isi, 460).map((t, j) => <p key={j}><Teks text={tebalkanPoin(t, { pembukaan: false })} /></p>)}</dd></div>
        ))}
      </dl>
    </div>
  );
}

/** Alur berpikir klinis: "Temuan: ... Langkah 1: ..." -> rantai langkah yang dibuka satu per satu (pikirkan dulu, lalu buka). */
export function Alur({ text }) {
  const pc = useMemo(() => pecahLabel(text), [text]);
  const total = pc?.rows.length || 0;
  const [n, setN] = useState(1);
  if (!pc || total < 2) return <div className="pa-rich"><p><Teks text={text} /></p></div>;
  return (
    <section className="pa-chain dm-alur" aria-label="Alur berpikir klinis">
      <p className="pa-chain-h"><span>Pikirkan dulu langkah berikutnya, lalu buka</span></p>
      {pc.lead && <div className="pa-rich"><p><Teks text={pc.lead} /></p></div>}
      <ol>
        {pc.rows.slice(0, n).map((r, i) => (
          <li key={i}>
            <span className="pa-chain-n" aria-hidden>{i === 0 ? '●' : i}</span>
            <div><p className="font-semibold">{r.label}</p><p><Teks text={r.isi} /></p></div>
          </li>
        ))}
        {n < total && (
          <li className="pa-chain-guess">
            <span className="pa-chain-n" aria-hidden>?</span>
            <div>
              <p>{n === 1 ? 'Dengan temuan ini, apa yang kamu lakukan pertama kali?' : 'Lalu apa langkah berikutnya?'}</p>
              <button type="button" className="btn-primary btn-sm" onClick={() => setN(n + 1)}>Tampilkan {pc.rows[n].label.toLowerCase()}</button>
            </div>
          </li>
        )}
      </ol>
      <div className="pa-tools">
        {n < total ? <button type="button" className="btn-ghost btn-sm" onClick={() => setN(total)}>Buka semua langkah</button>
          : <button type="button" className="btn-ghost btn-sm" onClick={() => setN(1)}><RotateCcw size={15} aria-hidden /> Ulangi dari awal</button>}
      </div>
    </section>
  );
}

export function Blok({ b, hafalan, jenis }) {
  if (b.t === 'p') return jenis === 'alur' ? <Alur text={b.x} /> : <Paragraf text={b.x} />;
  if (b.t === 'ul') return <div className="pa-rich dm-rata"><ul>{b.items.map((x, i) => <li key={i}><Teks text={tebalkanButir(x)} /></li>)}</ul></div>;
  if (b.t === 'ol') return <div className="pa-rich dm-rata"><ol>{b.items.map((x, i) => <li key={i}><Teks text={tebalkanButir(x)} /></li>)}</ol></div>;
  if (b.t === 'table') return <Tabel t={b} hafalan={hafalan} />;
  if (b.t === 'img') return <Figure b={b} />;
  if (b.t === 'h3') return <h3 className="pa-sub dm-h4">{b.x}</h3>;
  return null;
}

// ---------------------------------------------------------------------------
// Ringkasan 5 poin
// ---------------------------------------------------------------------------
export function Ringkasan({ items, hafalan }) {
  const [ingat, setIngat] = useState({});
  const n = Object.values(ingat).filter(Boolean).length;
  return (
    <div className="pa-box pa-box-gold dm-ringbox">
      <p className="pa-box-h"><span aria-hidden>⭐</span> Kalau hanya sempat baca satu bagian, baca ini</p>
      <ol className="dm-ring">
        {items.map((x, i) => (
          <li key={i} className={clsx(ingat[i] && 'is-ingat')}>
            <button type="button" className="dm-ring-no" aria-pressed={!!ingat[i]} aria-label={`Tandai poin ${i + 1} sudah diingat`} onClick={() => setIngat({ ...ingat, [i]: !ingat[i] })}>
              {ingat[i] ? <Check size={16} aria-hidden /> : i + 1}
            </button>
            <Tutup tutup={hafalan}><Teks text={tebalkanButir(x)} /></Tutup>
          </li>
        ))}
      </ol>
      <p className="meta dm-ring-n">{n}/{items.length} poin sudah kamu ingat · ketuk nomornya untuk menandai</p>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Satu kartu tanya-jawab (dipakai FAQ, vinyet, OSCE)
// ---------------------------------------------------------------------------
function Kotak({ k }) {
  const p = useProgres();
  const v = p.kartu[k];
  if (!v) return null;
  return <span className={clsx('dm-box', v.k >= 3 && 'is-kuat')} title={`Kotak ${v.k}/4`} aria-label={`Penguasaan ${v.k} dari 4`}>{'●'.repeat(v.k) + '○'.repeat(4 - v.k)}</span>;
}

export function Tanya({ q, a, kkey, buka, tebak = false, no }) {
  const [open, setOpen] = useState(!!buka);
  const [jawab, setJawab] = useState('');
  const [nilai, setNilai] = useState(null);
  useEffect(() => setOpen(!!buka), [buka]);
  return (
    <div className={clsx('dm-qa', open && 'is-open')}>
      <div className="dm-qa-q" role="button" tabIndex={0} aria-expanded={open} onClick={() => setOpen(!open)}
        onKeyDown={(e) => { if (e.target === e.currentTarget && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); setOpen(!open); } }}>
        {no != null && <span className="dm-qa-no">{no}</span>}
        <span><Teks text={q} /></span>
        {kkey && <Kotak k={kkey} />}
      </div>
      {tebak && !open && (
        <textarea className="input dm-tebak" rows={2} placeholder="Tulis tebakanmu dulu (opsional), lalu buka jawabannya" value={jawab} onChange={(e) => setJawab(e.target.value)} aria-label="Tebakanmu" />
      )}
      {open && (
        <div className="dm-qa-a">
          {tebak && jawab.trim() && <p className="dm-tebakmu"><b>Tebakanmu:</b> {jawab}</p>}
          <p><Teks text={a || 'Jawaban belum tersedia.'} /></p>
          {kkey && (
            <div className="dm-nilai" role="group" aria-label="Seberapa ingat kamu?">
              <button type="button" className={clsx('btn-sm', nilai === 'lupa' ? 'btn-danger' : 'btn-secondary')} onClick={() => { setNilai('lupa'); dmAct.kartu(kkey, false); }}>Lupa / salah</button>
              <button type="button" className={clsx('btn-sm', nilai === 'ingat' ? 'btn-primary' : 'btn-secondary')} onClick={() => { setNilai('ingat'); dmAct.kartu(kkey, true); }}><Check size={14} aria-hidden /> Ingat</button>
            </div>
          )}
        </div>
      )}
      {!open && tebak && <button type="button" className="btn-primary btn-sm dm-lihat" onClick={() => setOpen(true)}>Lihat jawaban</button>}
    </div>
  );
}

export function Faq({ items, k, hafalan }) {
  const [buka, setBuka] = useState(false);
  const [urut, setUrut] = useState(() => items.map((_, i) => i));
  return (
    <div>
      <div className="dm-toolbar">
        <button type="button" className="btn-secondary btn-sm" onClick={() => setBuka(!buka)}>{buka ? <><EyeOff size={16} aria-hidden /> Tutup semua jawaban</> : <><Eye size={16} aria-hidden /> Buka semua jawaban</>}</button>
        <button type="button" className="btn-secondary btn-sm" onClick={() => setUrut([...urut].sort(() => Math.random() - 0.5))}><Shuffle size={16} aria-hidden /> Acak</button>
        <span className="meta">{items.length} pertanyaan{hafalan ? ' · jawab dulu dalam hati' : ''}</span>
      </div>
      <div className="dm-qa-list">
        {urut.map((i) => <Tanya key={i} q={items[i].q} a={items[i].a} kkey={`${k}#f${i}`} buka={buka} />)}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Vinyet kasus bertahap: kasus -> tebak -> jawaban -> pembahasan
// ---------------------------------------------------------------------------
export function Vinyet({ sec, k, hafalan }) {
  const [lihatPemb, setLihatPemb] = useState(!hafalan && !sec.tanya.length);
  useEffect(() => { if (!sec.tanya.length) setLihatPemb(!hafalan); }, [hafalan, sec.tanya.length]);
  return (
    <div className="dm-vinyet">
      <div className="dm-kasus"><span className="dm-kasus-t">Kasus</span>{sec.kasus.split('\n\n').map((p, i) => <p key={i}><Teks text={p} /></p>)}</div>
      {sec.tanya.length > 0 && (
        <div className="dm-qa-list">
          <p className="dm-sub">Jawab dulu, baru buka jawabannya</p>
          {sec.tanya.map((t, i) => <Tanya key={i} no={i + 1} q={t.q} a={t.a} kkey={`${k}#v${i}`} tebak />)}
        </div>
      )}
      {sec.pembahasan.length > 0 && (
        <div className="dm-pemb">
          <button type="button" className="btn-secondary btn-sm" aria-expanded={lihatPemb} onClick={() => setLihatPemb(!lihatPemb)}>{lihatPemb ? 'Sembunyikan pembahasan' : 'Lihat pembahasan'}</button>
          {lihatPemb && <div className="dm-pemb-isi">{sec.pembahasan.map((p, i) => <p key={i}><Teks text={p} /></p>)}</div>}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Langkah prosedur: daftar bercentang + mode fokus satu langkah
// ---------------------------------------------------------------------------
export function Langkah({ items, k }) {
  const { done, toggle, reset } = useChecklist('langkah', k);
  const [fokus, setFokus] = useState(false);
  const [idx, setIdx] = useState(0);
  const n = items.length;
  return (
    <div className="dm-langkah">
      <div className="dm-toolbar">
        <button type="button" className="btn-secondary btn-sm" aria-pressed={fokus} onClick={() => setFokus(!fokus)}>{fokus ? 'Lihat semua langkah' : 'Mode fokus (satu langkah)'}</button>
        <span className="meta">{done.size}/{n} langkah dikuasai</span>
        {done.size > 0 && <button type="button" className="btn-ghost btn-sm" onClick={reset}><RotateCcw size={14} aria-hidden /> Ulangi</button>}
      </div>
      {fokus ? (
        <div className="dm-fokus">
          <div className="dm-fokus-dots" role="tablist" aria-label="Langkah">
            {items.map((_, i) => <button key={i} type="button" role="tab" aria-selected={i === idx} aria-label={`Langkah ${i + 1}`} className={clsx('dm-dot', i === idx && 'is-now', done.has(i) && 'is-done')} onClick={() => setIdx(i)} />)}
          </div>
          <p className="dm-fokus-no">Langkah {idx + 1} dari {n}</p>
          <p className="dm-fokus-isi"><Teks text={items[idx]} /></p>
          <div className="dm-fokus-nav">
            <button type="button" className="btn-secondary" disabled={idx === 0} onClick={() => setIdx(idx - 1)}><ArrowLeft size={16} aria-hidden /> Sebelumnya</button>
            <button type="button" className={done.has(idx) ? 'btn-secondary' : 'btn-primary'} onClick={() => toggle(idx)}><Check size={16} aria-hidden /> {done.has(idx) ? 'Dikuasai' : 'Tandai dikuasai'}</button>
            <button type="button" className="btn-secondary" disabled={idx === n - 1} onClick={() => setIdx(idx + 1)}>Berikutnya <ArrowRight size={16} aria-hidden /></button>
          </div>
        </div>
      ) : (
        <ol className="dm-steps">
          {items.map((x, i) => (
            <li key={i} id={`langkah-${k.replace(/\W/g, '')}-${i + 1}`} className={clsx(done.has(i) && 'is-done')}>
              <button type="button" className="dm-step-no" aria-pressed={done.has(i)} aria-label={`Langkah ${i + 1}${done.has(i) ? ' sudah dikuasai' : ''}`} onClick={() => toggle(i)}>{done.has(i) ? <Check size={14} aria-hidden /> : i + 1}</button>
              <span><Teks text={x} /></span>
            </li>
          ))}
        </ol>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Daftar tilik OSCE: centang, skor, dan pencatat waktu
// ---------------------------------------------------------------------------
function Stopwatch() {
  const [on, setOn] = useState(false);
  const [det, setDet] = useState(0);
  const t0 = useRef(0);
  useEffect(() => {
    if (!on) return undefined;
    t0.current = Date.now() - det * 1000;
    const id = setInterval(() => setDet(Math.floor((Date.now() - t0.current) / 1000)), 500);
    return () => clearInterval(id);
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [on]);
  const mm = String(Math.floor(det / 60)).padStart(2, '0');
  const ss = String(det % 60).padStart(2, '0');
  return (
    <span className="dm-timer" role="timer" aria-label={`Waktu ${mm} menit ${ss} detik`}>
      <b>{mm}:{ss}</b>
      <button type="button" className="btn-secondary btn-sm" onClick={() => setOn(!on)} aria-label={on ? 'Jeda' : 'Mulai'}>{on ? <Pause size={14} aria-hidden /> : <Play size={14} aria-hidden />}</button>
      <button type="button" className="btn-ghost btn-sm" onClick={() => { setOn(false); setDet(0); }} aria-label="Ulang waktu"><RotateCcw size={14} aria-hidden /></button>
    </span>
  );
}

export function Tilik({ sec, k }) {
  const t = sec.tabel;
  const { done, toggle, reset } = useChecklist('tilik', k);
  if (!t) return null;
  const n = t.rows.length;
  const pct = n ? Math.round((done.size / n) * 100) : 0;
  const iNama = Math.max(1, t.head.findIndex((h) => /dinilai/i.test(h)));
  const iBenar = t.head.findIndex((h) => /benar/i.test(h));
  const iLangkah = t.head.findIndex((h) => /langkah/i.test(h));
  return (
    <div className="dm-tilik">
      <div className="dm-toolbar">
        <Stopwatch />
        <span className="meta" aria-live="polite">Skor sendiri: <b>{done.size}/{n}</b> ({pct}%)</span>
        {done.size > 0 && <button type="button" className="btn-ghost btn-sm" onClick={reset}><RotateCcw size={14} aria-hidden /> Kosongkan</button>}
      </div>
      <div className="dm-tilik-bar" role="progressbar" aria-valuemin={0} aria-valuemax={n} aria-valuenow={done.size} aria-label="Skor daftar tilik"><span style={{ width: `${pct}%` }} /></div>
      <ul className="dm-tilik-list">
        {t.rows.map((r, i) => (
          <li key={i} className={clsx(done.has(i) && 'is-done')}>
            <label>
              <input type="checkbox" checked={done.has(i)} onChange={() => toggle(i)} />
              <span className="dm-tilik-body">
                <b><Teks text={r[iNama]} /></b>
                {iBenar >= 0 && r[iBenar] && <small><Teks text={r[iBenar]} /></small>}
              </span>
            </label>
            {iLangkah >= 0 && r[iLangkah] && <a className="dm-chip-langkah" href={`#langkah-${k.replace(/\W/g, '')}-${parseInt(r[iLangkah], 10) || 1}`}>Langkah {r[iLangkah]}</a>}
          </li>
        ))}
      </ul>
    </div>
  );
}

export function Skenario({ sec, k }) {
  const [harap, setHarap] = useState(false);
  return (
    <div className="dm-vinyet">
      <div className="dm-kasus"><span className="dm-kasus-t">Stasiun OSCE</span>{sec.skenario.split('\n\n').map((p, i) => <p key={i}><Teks text={p} /></p>)}</div>
      {sec.harapan && (
        <div className="dm-pemb">
          <button type="button" className="btn-secondary btn-sm" aria-expanded={harap} onClick={() => setHarap(!harap)}>{harap ? 'Sembunyikan yang diharapkan penguji' : 'Lihat yang diharapkan penguji'}</button>
          {harap && <div className="dm-pemb-isi"><p><Teks text={sec.harapan} /></p></div>}
        </div>
      )}
      {sec.tanya.length > 0 && (
        <div className="dm-qa-list">
          <p className="dm-sub">Pertanyaan penguji</p>
          {sec.tanya.map((t, i) => <Tanya key={i} no={i + 1} q={t.q} a={t.a} kkey={`${k}#o${i}`} tebak />)}
        </div>
      )}
    </div>
  );
}

export function Jebakan({ items }) {
  return (
    <aside className="pa-box pa-box-warn dm-jebakan-box" aria-label="Jebakan">
      <p className="pa-box-h"><span aria-hidden>⚠️</span> Jangan sampai tertukar</p>
      <ul className="dm-jebakan">
        {items.map((x, i) => <li key={i}><AlertTriangle size={18} aria-hidden /><span><Teks text={tebalkanPoin(x)} /></span></li>)}
      </ul>
    </aside>
  );
}

export function Sumber({ items }) {
  return (
    <details className="dm-sumber-box">
      <summary>Lihat {items.length} sumber rujukan</summary>
      <ol className="dm-sumber">
        {items.map((s) => <li key={s.n} value={s.n}><Linkify text={s.x} /></li>)}
      </ol>
    </details>
  );
}

export { CheckCircle2 };
