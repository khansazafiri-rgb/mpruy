// Visual interaktif untuk modul Praktikum video (Patologi Klinik): racik (tabung reaksi bertahap), urutkan, spot.
// Logika murni ada di praktikumRacik.js (dites). Gaya: .pr-* di styles/catatan-pa.css.
import clsx from 'clsx';
import { ChevronLeft, ChevronRight, Lightbulb, Play, RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Figure, Rich } from './Blocks';
import { tt } from './paText';
import { modulImagePath } from './praktikumVideo.js';
import { contentsAfter, inkOn, judge, pending, shuffled } from './praktikumRacik';

const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;

// ---------------------------------------------------------------------------
// Wadah: tabung / pipet / gelas (lapisan bertumpuk, yang terbaru di atas) atau slide (tetesan)
// ---------------------------------------------------------------------------
function Wadah({ w, isi, bahanMap, onPick, sel, mark, label }) {
  const bentuk = w.bentuk || 'tabung';
  const Tag = onPick ? 'button' : 'div';
  const names = isi.map((x) => bahanMap[x.bahan]?.label).filter(Boolean).join(', ');
  const aria = `${w.label}${names ? `: ${names}` : `: ${tt('kosong')}`}`;
  return (
    <Tag type={onPick ? 'button' : undefined} className={clsx('pr-w', `is-${bentuk}`, sel && 'is-sel', mark && `is-${mark}`)} onClick={onPick} aria-label={onPick ? `${tt('Tuang ke')} ${aria}` : aria}>
      <span className={clsx('pr-glass', `is-${bentuk}`)}>
        {bentuk === 'slide'
          ? isi.map((x, k) => { const b = bahanMap[x.bahan] || {}; return <span key={k} className="pr-drop" style={{ background: b.warna, color: inkOn(b.warna) }}>{x.idx + 1}</span>; })
          : isi.map((x, k) => { const b = bahanMap[x.bahan] || {}; return <span key={k} className="pr-layer" style={{ background: b.warna, color: inkOn(b.warna) }}><i>{x.idx + 1}</i><b>{b.label}</b></span>; })}
      </span>
      <span className="pr-wl">{label || w.label}</span>
      {w.tanda && <span className="pr-wt">{w.tanda}</span>}
      {bentuk === 'slide' && names && <span className="pr-wn">{names}</span>}
    </Tag>
  );
}

function Legenda({ bahan, onPick, selId }) {
  return (
    <div className="pr-bahan" role="group" aria-label={tt('Bahan')}>
      {bahan.map((b) => {
        const body = <><span className="pr-sw" style={{ background: b.warna }} aria-hidden />{b.label}</>;
        return onPick
          ? <button key={b.id} type="button" className={clsx('pr-chip', selId === b.id && 'is-sel')} aria-pressed={selId === b.id} onClick={() => onPick(b.id)}>{body}</button>
          : <span key={b.id} className="pr-chip is-static">{body}</span>;
      })}
    </div>
  );
}

// ---------------------------------------------------------------------------
// racik: "lihat urutannya" (stepper) dan "coba sendiri" (apa yang dimasukkan dulu, kedua, ketiga)
// ---------------------------------------------------------------------------
const SALAH = {
  wadah: 'Bahan itu memang dipakai sekarang, tapi bukan di wadah itu. Cek wadahnya.',
  nanti: 'Belum waktunya. Ada bahan lain yang harus masuk lebih dulu.',
  bahan: 'Bahan itu tidak dipakai pada langkah ini.',
  sudah: 'Bahan itu sudah dimasukkan ke wadah tersebut.',
  selesai: 'Semua langkah sudah selesai.',
};

function RacikLihat({ spec, bahanMap }) {
  const L = spec.langkah;
  const [n, setN] = useState(0);
  const timer = useRef(null);
  useEffect(() => () => clearInterval(timer.current), []);
  const stop = () => clearInterval(timer.current);
  const play = () => {
    stop();
    if (reduced()) { setN(L.length); return; }
    setN(0);
    let k = 0;
    timer.current = setInterval(() => { k += 1; setN(k); if (k >= L.length) stop(); }, 1600);
  };
  const done = useMemo(() => Array.from({ length: n }, (_, i) => i), [n]);
  const isi = contentsAfter(spec, done);
  const cur = n > 0 ? L[n - 1] : null;
  const go = (k) => { stop(); setN(Math.max(0, Math.min(L.length, k))); };
  return (
    <div className="pr-lihat">
      <div className="pr-lab">
        {spec.wadah.map((w) => <Wadah key={w.id} w={w} isi={isi[w.id]} bahanMap={bahanMap} mark={cur && cur.wadah === w.id ? 'now' : undefined} />)}
      </div>
      <Legenda bahan={spec.bahan} />
      <div className="pa-panel pa-n-info pr-cap" aria-live="polite">
        {cur ? (
          <>
            <p className="pa-panel-t"><b>{tt('Langkah')} {n} {tt('dari')} {L.length}</b>{cur.jumlah && <span>{cur.jumlah}</span>}</p>
            {cur.jeda && <p className="meta pr-jeda"><b>{tt('Sebelumnya:')}</b> <Rich inlineOnly text={cur.jeda} /></p>}
            <p className="pr-t"><Rich inlineOnly text={cur.t} /></p>
            <p className="pr-why"><b>{tt('Kenapa:')}</b> <Rich inlineOnly text={cur.kenapa} /></p>
          </>
        ) : <p className="pa-panel-t"><b>{tt('Wadah masih kosong.')}</b> <span>{tt('Tekan Berikutnya untuk memasukkan bahan pertama.')}</span></p>}
      </div>
      <div className="pa-tools">
        <button type="button" className="btn-ghost btn-sm" onClick={() => go(0)} disabled={n === 0}><RotateCcw size={15} aria-hidden /> {tt('Mulai ulang')}</button>
        <button type="button" className="btn-secondary btn-sm" onClick={() => go(n - 1)} disabled={n === 0}><ChevronLeft size={15} aria-hidden /> {tt('Sebelumnya')}</button>
        <button type="button" className="btn-primary btn-sm" onClick={() => go(n + 1)} disabled={n >= L.length}>{tt('Berikutnya')} <ChevronRight size={15} aria-hidden /></button>
        <button type="button" className="btn-secondary btn-sm" onClick={play}><Play size={15} aria-hidden /> {tt('Putar otomatis')}</button>
      </div>
      <ol className="pr-steps">
        {L.map((l, i) => (
          <li key={i}><button type="button" className={clsx('pr-step', i + 1 === n && 'is-now', i + 1 < n && 'is-past')} aria-current={i + 1 === n ? 'step' : undefined} onClick={() => go(i + 1)}>
            <span className="pr-step-n" aria-hidden>{i + 1}</span><span><Rich inlineOnly text={l.t} />{l.jumlah && <em> · {l.jumlah}</em>}</span>
          </button></li>
        ))}
      </ol>
    </div>
  );
}

function RacikCoba({ spec, bahanMap }) {
  const L = spec.langkah;
  const [done, setDone] = useState([]);
  const [selB, setSelB] = useState(null);
  const [msg, setMsg] = useState(null);   // { ok, text }
  const [salah, setSalah] = useState(0);
  const [hint, setHint] = useState(false);
  const [mark, setMark] = useState(null); // { id, kind }
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const isi = contentsAfter(spec, done);
  const finished = done.length === L.length;
  const pend = pending(spec, done);
  const flash = (id, kind) => { setMark({ id, kind }); clearTimeout(timer.current); timer.current = setTimeout(() => setMark(null), 700); };
  const pour = (wid) => {
    if (finished) return;
    if (!selB) { setMsg({ ok: false, text: tt('Pilih dulu bahan di atas, lalu ketuk wadahnya.') }); return; }
    const r = judge(spec, done, wid, selB);
    if (r.ok) {
      setDone((d) => [...d, r.idx]); setSelB(null); setHint(false); flash(wid, 'good');
      setMsg({ ok: true, text: L[r.idx].kenapa });
    } else {
      setSalah((s) => s + 1); flash(wid, 'bad');
      setMsg({ ok: false, text: tt(SALAH[r.kind] || SALAH.bahan) });
    }
  };
  const reset = () => { setDone([]); setSelB(null); setMsg(null); setSalah(0); setHint(false); setMark(null); };
  return (
    <div className="pr-coba">
      <p className="meta">{tt('Pilih bahan, lalu ketuk wadah untuk menuang. Susun dari yang paling pertama.')}</p>
      <Legenda bahan={spec.bahan} onPick={setSelB} selId={selB} />
      <div className="pr-lab">
        {spec.wadah.map((w) => <Wadah key={w.id} w={w} isi={isi[w.id]} bahanMap={bahanMap} onPick={() => pour(w.id)} mark={mark && mark.id === w.id ? mark.kind : undefined} />)}
      </div>
      <p className="pa-pair-msg" role="status" aria-live="polite">
        {finished ? `${tt('Selesai')} · ${tt('salah')} ${salah}${salah === 0 ? ` · ${tt('Urutan sempurna')}` : ''}` : `${tt('Langkah')} ${done.length + 1} ${tt('dari')} ${L.length} · ${tt('salah')} ${salah}`}
      </p>
      {msg && <div className={clsx('pa-panel', msg.ok ? 'pa-n-good' : 'pa-n-bad')} aria-live="polite"><p>{msg.ok && <b>{tt('Benar. ')}</b>}{msg.ok ? <Rich inlineOnly text={msg.text} /> : msg.text}</p></div>}
      {hint && !finished && (
        <div className="pa-panel pa-n-warn"><p className="pa-panel-k">{tt('Petunjuk')}</p>
          {pend.map((i) => <p key={i}><Rich inlineOnly text={L[i].t} /></p>)}
          {pend.length > 1 && <p className="meta">{tt('Urutan di antara langkah-langkah ini bebas.')}</p>}
        </div>
      )}
      <div className="pa-tools">
        {!finished && <button type="button" className="btn-secondary btn-sm" onClick={() => setHint(true)}><Lightbulb size={15} aria-hidden /> {tt('Petunjuk')}</button>}
        <button type="button" className="btn-ghost btn-sm" onClick={reset}><RotateCcw size={15} aria-hidden /> {tt('Ulangi')}</button>
      </div>
    </div>
  );
}

export function Racik({ spec }) {
  const [mode, setMode] = useState('lihat');
  const bahanMap = useMemo(() => Object.fromEntries(spec.bahan.map((b) => [b.id, b])), [spec]);
  return (
    <div className="pr">
      <div className="pr-tabs" role="tablist" aria-label={tt('Mode')}>
        {[['lihat', tt('Lihat urutannya')], ['coba', tt('Coba sendiri')]].map(([k, l]) => (
          <button key={k} type="button" role="tab" aria-selected={mode === k} className="chip" onClick={() => setMode(k)}>{l}</button>
        ))}
      </div>
      {spec.petunjuk && <p className="meta">{spec.petunjuk}</p>}
      {mode === 'lihat' ? <RacikLihat spec={spec} bahanMap={bahanMap} /> : <RacikCoba key="coba" spec={spec} bahanMap={bahanMap} />}
    </div>
  );
}

// ---------------------------------------------------------------------------
// urutkan: ketuk langkah dalam urutan yang benar
// ---------------------------------------------------------------------------
export function Urutkan({ spec }) {
  const L = spec.langkah;
  const [round, setRound] = useState(1);
  const order = useMemo(() => shuffled(L.length, round + L.length), [L.length, round]);
  const [next, setNext] = useState(0);
  const [salah, setSalah] = useState(0);
  const [bad, setBad] = useState(null);
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const finished = next >= L.length;
  const pick = (i) => {
    if (i === next) { setNext(next + 1); setBad(null); return; }
    setSalah((s) => s + 1); setBad(i);
    clearTimeout(timer.current); timer.current = setTimeout(() => setBad(null), 700);
  };
  const restart = () => { setRound((r) => r + 1); setNext(0); setSalah(0); setBad(null); };
  return (
    <div className="pr-urut">
      <p className="meta">{tt('Ketuk langkah dalam urutan yang benar.')}</p>
      {next > 0 && (
        <ol className="pr-steps is-done">
          {Array.from({ length: next }, (_, i) => (
            <li key={i}><div className="pr-step is-past"><span className="pr-step-n" aria-hidden>{i + 1}</span><span><Rich inlineOnly text={L[i].t} />{L[i].kenapa && <em className="pr-why"> {L[i].kenapa}</em>}</span></div></li>
          ))}
        </ol>
      )}
      {!finished && (
        <div className="pr-pool">
          {order.filter((i) => i >= next).map((i) => (
            <button key={i} type="button" className={clsx('pa-pair-b', bad === i && 'is-no')} onClick={() => pick(i)}><Rich inlineOnly text={L[i].t} /></button>
          ))}
        </div>
      )}
      <p className="pa-pair-msg" role="status" aria-live="polite">{finished ? `${tt('Urutan benar semua')} · ${tt('salah')} ${salah}${salah === 0 ? ' · 🎉' : ''}` : `${tt('Langkah ke-')}${next + 1} · ${tt('salah')} ${salah}`}</p>
      <div className="pa-tools"><button type="button" className="btn-secondary btn-sm" onClick={restart}><RotateCcw size={15} aria-hidden /> {tt('Acak ulang')}</button></div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// spot: foto apusan, tebak gambarannya (petunjuk bertahap)
// ---------------------------------------------------------------------------
export function Spot({ spec }) {
  const [order, setOrder] = useState(() => shuffled(spec.kasus.length, 7));
  const [i, setI] = useState(0);
  const [hints, setHints] = useState(0);
  const [pick, setPick] = useState('');
  const [ok, setOk] = useState(0);
  const finished = i >= order.length;
  const k = !finished ? spec.kasus[order[i]] : null;
  const nama = (id) => (spec.pilihan.find((p) => p.id === id) || {}).nama;
  const answer = (id) => { if (pick) return; setPick(id); if (id === k.jawab) setOk((o) => o + 1); };
  const nextCase = () => { setI(i + 1); setHints(0); setPick(''); };
  const again = () => { setOrder(shuffled(spec.kasus.length, order[0] + 11)); setI(0); setHints(0); setPick(''); setOk(0); };
  if (finished) {
    return (
      <div className="pr-spot">
        <div className={clsx('pa-panel', ok >= order.length - 1 ? 'pa-n-good' : 'pa-n-warn')}><p className="pa-panel-t"><b>{tt('Skor')} {ok} / {order.length}</b></p></div>
        <div className="pa-tools"><button type="button" className="btn-primary btn-sm" onClick={again}><RotateCcw size={15} aria-hidden /> {tt('Ulangi')}</button></div>
      </div>
    );
  }
  return (
    <div className="pr-spot">
      <p className="meta">{tt('Foto')} {i + 1} {tt('dari')} {order.length}</p>
      <Figure key={k.file} src={modulImagePath(spec.modul, k.file)} size={k.w && k.h ? { w: k.w, h: k.h } : undefined} meta={{ alt: tt('Foto apusan darah tepi untuk spot test'), caption: tt('Apa gambaran atau diagnosisnya?') }} />
      {hints > 0 && <ul className="pr-hints">{k.petunjuk.slice(0, hints).map((h, j) => <li key={j}><Rich inlineOnly text={h} /></li>)}</ul>}
      {!pick && hints < k.petunjuk.length && <div className="pa-tools"><button type="button" className="btn-secondary btn-sm" onClick={() => setHints(hints + 1)}><Lightbulb size={15} aria-hidden /> {tt('Beri petunjuk')}</button></div>}
      <div className="pr-pool">
        {spec.pilihan.map((p) => (
          <button key={p.id} type="button" disabled={!!pick} className={clsx('pa-pair-b', pick && p.id === k.jawab && 'is-ok', pick === p.id && p.id !== k.jawab && 'is-no')} onClick={() => answer(p.id)}>{p.nama}</button>
        ))}
      </div>
      {pick && (
        <div className={clsx('pa-panel', pick === k.jawab ? 'pa-n-good' : 'pa-n-bad')} aria-live="polite">
          <p><b>{pick === k.jawab ? tt('Benar. ') : tt('Belum tepat. ')}</b>{tt('Jawaban:')} {nama(k.jawab)}. <Rich inlineOnly text={k.penjelasan} /></p>
        </div>
      )}
      {pick && <div className="pa-tools"><button type="button" className="btn-primary btn-sm" onClick={nextCase}>{i + 1 < order.length ? tt('Foto berikut') : tt('Lihat skor')}</button></div>}
    </div>
  );
}
