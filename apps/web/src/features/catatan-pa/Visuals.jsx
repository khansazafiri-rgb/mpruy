// Visual interaktif: satu komponen per jenis (alur, banding, tahap, kurva, pohon, hierarki, zona).
// Semua dibangun dari spesifikasi JSON (content/visual/<id>.json); tidak ada gambar medis baru.
import clsx from 'clsx';
import { AlertTriangle, ChevronRight, Play, RotateCcw, Undo2 } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Rich } from './Blocks';
import { useSubject } from './paApi';
import { Kalkulator, Pasangan, Simulasi, Skema } from './VisualsFk';
import { tt } from './paText';

const NADA = { bad: 'bad', good: 'good', info: 'info', warn: 'warn' };
const nada = (n) => `pa-n-${NADA[n] || 'neu'}`;
const reduced = () => typeof matchMedia === 'function' && matchMedia('(prefers-reduced-motion: reduce)').matches;
const Tools = ({ children }) => <div className="pa-tools">{children}</div>;

// ---- alur: kartu berurutan; Putar memunculkan satu per satu; ketuk kartu untuk rincian ----
function Alur({ spec, glos }) {
  const groups = useMemo(() => (spec.langkah || []).map((s) => (s.cabang ? s.cabang : [s])), [spec]);
  const [shown, setShown] = useState(groups.length);
  const [open, setOpen] = useState({});
  const timer = useRef(null);
  useEffect(() => () => clearInterval(timer.current), []);
  const play = () => {
    clearInterval(timer.current);
    if (reduced()) { setShown(groups.length); return; }
    setShown(0);
    let n = 0;
    timer.current = setInterval(() => { n += 1; setShown(n); if (n >= groups.length) clearInterval(timer.current); }, 750);
  };
  return (
    <div className="pa-alur">
      <ol>
        {groups.slice(0, shown).map((g, i) => (
          <li key={i}>
            <span className="pa-alur-n" aria-hidden>{i + 1}</span>
            <div className={clsx('pa-alur-row', g.length > 1 && 'is-multi')}>
              {g.map((s, j) => {
                const key = `${i}.${j}`;
                const body = (<><b><Rich inlineOnly text={s.t} glos={glos} /></b>{s.d && open[key] && <span className="pa-alur-d"><Rich inlineOnly text={s.d} glos={glos} /></span>}</>);
                return s.d
                  ? <button key={j} type="button" className={clsx('pa-card', nada(s.nada))} aria-expanded={!!open[key]} onClick={() => setOpen((o) => ({ ...o, [key]: !o[key] }))}>{body}<ChevronRight size={16} className="pa-card-chev" aria-hidden /></button>
                  : <div key={j} className={clsx('pa-card', nada(s.nada))}>{body}</div>;
              })}
            </div>
          </li>
        ))}
      </ol>
      <Tools>
        <button type="button" className="btn-secondary btn-sm" onClick={play}><Play size={15} aria-hidden /> {tt('Putar urutan')}</button>
        {shown < groups.length && <button type="button" className="btn-ghost btn-sm" onClick={() => { clearInterval(timer.current); setShown(groups.length); }}>{tt('Tampilkan semua')}</button>}
        <span className="meta">{tt('Ketuk kartu untuk rincian')}</span>
      </Tools>
    </div>
  );
}

// ---- banding: panel berdampingan; baris sejajar disorot bersama ----
function Banding({ spec, glos }) {
  const [row, setRow] = useState(-1);
  return (
    <div className={clsx('pa-banding', `c${spec.panel.length}`)}>
      {spec.panel.map((p, pi) => (
        <section key={pi} className={clsx('pa-bcol', nada(p.nada))} aria-label={p.judul}>
          <header><b>{p.judul}</b>{p.sub && <span>{p.sub}</span>}</header>
          {(p.nilai || []).map((v, i) => (
            <button key={i} type="button" className={clsx('pa-brow', row === i && 'is-on')} aria-pressed={row === i}
              onMouseEnter={() => setRow(i)} onFocus={() => setRow(i)} onClick={() => setRow(row === i ? -1 : i)}>
              {spec.baris && <span className="pa-brow-l">{spec.baris[i]}</span>}
              <span><Rich inlineOnly text={v} glos={glos} /></span>
            </button>
          ))}
          {p.hasil && <p className="pa-bres">{p.hasil}</p>}
        </section>
      ))}
    </div>
  );
}

// ---- tahap: bilah tahap + penggeser ----
function Tahap({ spec, glos }) {
  const [i, setI] = useState(0);
  const t = spec.tahap[i];
  return (
    <div className="pa-tahap">
      <div className="pa-tahap-bar" role="group" aria-label={tt('Tahap')}>
        {spec.tahap.map((x, j) => (
          <span key={j} className="pa-tahap-seg-wrap">
            <button type="button" className={clsx('pa-tahap-seg', nada(x.nada), j === i && 'is-on', j < i && 'is-past')} aria-pressed={j === i} onClick={() => setI(j)}>{x.label}</button>
            {spec.batas && spec.batas.setelah === j && <span className="pa-tahap-batas" title={spec.batas.teks}>⛔<em>{spec.batas.teks}</em></span>}
          </span>
        ))}
      </div>
      <input type="range" min={0} max={spec.tahap.length - 1} value={i} onChange={(e) => setI(+e.target.value)} aria-label={tt('Geser untuk melihat tahap berikutnya')} aria-valuetext={`${t.label}: ${t.judul}`} />
      <div className={clsx('pa-panel', nada(t.nada))} aria-live="polite">
        <p className="pa-panel-t"><b>{t.judul}</b><span>{t.label}</span></p>
        {t.butir?.length > 0 && <ul>{t.butir.map((b, k) => <li key={k}><Rich inlineOnly text={b} glos={glos} /></li>)}</ul>}
        {t.catatan && <p className="pa-panel-note"><Rich inlineOnly text={t.catatan} glos={glos} /></p>}
      </div>
    </div>
  );
}

// ---- kurva: interpolasi monoton; geser sumbu-x untuk membaca nilai ----
function monotone(pts) {
  const n = pts.length;
  if (n < 2) return () => (pts[0] ? pts[0][1] : 0);
  const d = [];
  const m = [];
  for (let i = 0; i < n - 1; i++) d.push((pts[i + 1][1] - pts[i][1]) / (pts[i + 1][0] - pts[i][0]));
  m[0] = d[0]; m[n - 1] = d[n - 2];
  for (let i = 1; i < n - 1; i++) m[i] = d[i - 1] * d[i] <= 0 ? 0 : (d[i - 1] + d[i]) / 2;
  for (let i = 0; i < n - 1; i++) {
    if (d[i] === 0) { m[i] = 0; m[i + 1] = 0; continue; }
    const a = m[i] / d[i];
    const b = m[i + 1] / d[i];
    const s = a * a + b * b;
    if (s > 9) { const t = 3 / Math.sqrt(s); m[i] = t * a * d[i]; m[i + 1] = t * b * d[i]; }
  }
  return (x) => {
    if (x <= pts[0][0]) return pts[0][1];
    if (x >= pts[n - 1][0]) return pts[n - 1][1];
    let k = 0;
    while (x > pts[k + 1][0]) k++;
    const h = pts[k + 1][0] - pts[k][0];
    const t = (x - pts[k][0]) / h;
    const t2 = t * t;
    const t3 = t2 * t;
    return (2 * t3 - 3 * t2 + 1) * pts[k][1] + (t3 - 2 * t2 + t) * h * m[k] + (-2 * t3 + 3 * t2) * pts[k + 1][1] + (t3 - t2) * h * m[k + 1];
  };
}

function Kurva({ spec }) {
  const W = 640; const H = 340; const L = 78; const R = 22; const T = 18; const B = 64;
  const { x: X, y: Y } = spec;
  const sx = (v) => L + ((v - X.min) / (X.max - X.min)) * (W - L - R);
  const sy = (v) => H - B - ((v - Y.min) / (Y.max - Y.min)) * (H - B - T);
  const fns = useMemo(() => spec.seri.map((s) => monotone(s.titik)), [spec]);
  const [x, setX] = useState(spec.mulai != null ? spec.mulai : X.min);
  const step = (X.max - X.min) / 100;
  const paths = spec.seri.map((s, i) => {
    let d = '';
    for (let v = X.min; v <= X.max + 1e-9; v += (X.max - X.min) / 120) d += `${d ? 'L' : 'M'}${sx(v).toFixed(1)} ${sy(fns[i](v)).toFixed(1)}`;
    return d;
  });
  const fmt = (v) => (X.max - X.min >= 20 ? Math.round(v) : Math.round(v * 10) / 10);
  return (
    <div className="pa-kurva">
      <svg viewBox={`0 0 ${W} ${H}`} role="img" aria-label={`${spec.judul}. Grafik garis; geser penggeser di bawahnya untuk membaca nilai.`}>
        {(Y.tanda || []).map((t, i) => <g key={i}><line x1={L} x2={W - R} y1={sy(t.y)} y2={sy(t.y)} className="pa-k-grid" /><text x={L - 8} y={sy(t.y) + 6} textAnchor="end" className="pa-k-tk">{t.t}</text></g>)}
        {(X.tanda || []).map((t, i) => <text key={i} x={sx(t.x)} y={H - B + 26} textAnchor="middle" className="pa-k-tk">{t.t}</text>)}
        <line x1={L} x2={L} y1={T} y2={H - B} className="pa-k-ax" /><line x1={L} x2={W - R} y1={H - B} y2={H - B} className="pa-k-ax" />
        <text x={(L + W - R) / 2} y={H - 12} textAnchor="middle" className="pa-k-al">{X.label}</text>
        <text x={18} y={(T + H - B) / 2} textAnchor="middle" className="pa-k-al" transform={`rotate(-90 18 ${(T + H - B) / 2})`}>{Y.label}</text>
        {(spec.sorot || []).map((s, i) => <g key={i}><line x1={sx(s.x)} x2={sx(s.x)} y1={T} y2={H - B} className="pa-k-hl" /><text x={sx(s.x) + 6} y={H - B - 8} className="pa-k-hlt">{s.t}</text></g>)}
        {spec.seri.map((s, i) => <path key={i} d={paths[i]} className={clsx('pa-k-line', nada(s.nada))} />)}
        {spec.seri.map((s, i) => s.titik.map((p, k) => <circle key={`${i}.${k}`} cx={sx(p[0])} cy={sy(p[1])} r={3.5} className={clsx('pa-k-pt', nada(s.nada))} />))}
        <line x1={sx(x)} x2={sx(x)} y1={T} y2={H - B} className="pa-k-guide" />
        {spec.seri.map((s, i) => <circle key={i} cx={sx(x)} cy={sy(fns[i](x))} r={7} className={clsx('pa-k-dot', nada(s.nada))} />)}
      </svg>
      <input type="range" min={X.min} max={X.max} step={step} value={x} onChange={(e) => setX(+e.target.value)} aria-label={`Geser ${X.label}`} aria-valuetext={`${X.label} ${fmt(x)}`} />
      <div className="pa-k-out" aria-live="polite">
        <p className="pa-k-x">{X.label}: <b>{fmt(x)}</b></p>
        {spec.seri.map((s, i) => {
          const y = fns[i](x);
          const frac = Math.max(0, Math.min(1, (y - Y.min) / (Y.max - Y.min)));
          return (
            <div key={i} className="pa-k-row">
              <span className="pa-k-nm">{s.nama}</span>
              <span className="pa-k-bar"><i className={nada(s.nada)} style={{ width: `${frac * 100}%` }} /></span>
              <b>{spec.kualitatif ? `${Math.round(frac * 100)}%` : (Math.round(y * 10) / 10)}</b>
            </div>
          );
        })}
      </div>
      {spec.kualitatif && <p className="meta">{tt('Skema kualitatif: bentuk kurva menggambarkan tren, bukan angka hasil pengukuran.')}</p>}
    </div>
  );
}

// ---- pohon: tanya-jawab bercabang ----
function Pohon({ spec, glos }) {
  const [path, setPath] = useState([]);
  const now = path.length ? path[path.length - 1].ke : spec.mulai;
  const n = spec.simpul[now];
  return (
    <div className="pa-pohon">
      {path.length > 0 && (
        <ol className="pa-trail">{path.map((p, i) => <li key={i}><span>{spec.simpul[p.dari].tanya}</span><b>{p.jawab}</b></li>)}</ol>
      )}
      {n.hasil ? (
        <div className={clsx('pa-panel', nada(n.nada || 'good'))} aria-live="polite">
          <p className="pa-panel-k">{tt('Kemungkinan terbesar')}</p>
          <p className="pa-panel-t"><b>{n.hasil}</b></p>
          {n.alasan && <p><Rich inlineOnly text={n.alasan} glos={glos} /></p>}
        </div>
      ) : (
        <div aria-live="polite">
          <p className="pa-pohon-q">{n.tanya}</p>
          <div className="pa-pohon-ops">
            {n.opsi.map((o, i) => <button key={i} type="button" className="btn-secondary" onClick={() => setPath([...path, { dari: now, jawab: o.t, ke: o.ke }])}>{o.t}</button>)}
          </div>
        </div>
      )}
      <Tools>
        {path.length > 0 && <button type="button" className="btn-ghost btn-sm" onClick={() => setPath(path.slice(0, -1))}><Undo2 size={15} aria-hidden /> {tt('Kembali')}</button>}
        {path.length > 0 && <button type="button" className="btn-ghost btn-sm" onClick={() => setPath([])}><RotateCcw size={15} aria-hidden /> {tt('Mulai ulang')}</button>}
      </Tools>
    </div>
  );
}

// ---- hierarki: klasifikasi yang bisa dibuka-tutup ----
function HNode({ nd, level, openAll, glos }) {
  const kids = nd.anak || [];
  const [open, setOpen] = useState(level < 1);
  useEffect(() => { if (openAll !== null) setOpen(openAll); }, [openAll]);
  return (
    <li className={clsx('pa-hn', nada(nd.nada))}>
      {kids.length ? (
        <button type="button" className="pa-hh" aria-expanded={open} onClick={() => setOpen(!open)}>
          <ChevronRight size={16} className="pa-hchev" aria-hidden /><b>{nd.t}</b>{nd.d && <span><Rich inlineOnly text={nd.d} glos={glos} /></span>}
        </button>
      ) : (
        <div className="pa-hh is-leaf"><span className="pa-hdot" aria-hidden>•</span><b>{nd.t}</b>{nd.d && <span><Rich inlineOnly text={nd.d} glos={glos} /></span>}</div>
      )}
      {kids.length > 0 && open && <ul>{kids.map((k, i) => <HNode key={i} nd={k} level={level + 1} openAll={openAll} glos={glos} />)}</ul>}
    </li>
  );
}
function Hierarki({ spec, glos }) {
  const [openAll, setOpenAll] = useState(null);
  return (
    <div className="pa-hier">
      <ul className="pa-hroot"><HNode nd={spec.akar} level={0} openAll={openAll} glos={glos} /></ul>
      <Tools>
        <button type="button" className="btn-secondary btn-sm" onClick={() => setOpenAll(true)}>{tt('Buka semua')}</button>
        <button type="button" className="btn-ghost btn-sm" onClick={() => setOpenAll(false)}>{tt('Tutup semua')}</button>
      </Tools>
    </div>
  );
}

// ---- zona: pita berbobot; ketuk bagian untuk rincian ----
function Zona({ spec, glos }) {
  const [i, setI] = useState(0);
  const z = spec.zona[i];
  return (
    <div className={clsx('pa-zona', spec.tegak && 'is-tegak')}>
      <div className="pa-zona-band" role="group" aria-label={tt('Bagian')}>
        {spec.zona.map((x, j) => (
          <button key={j} type="button" className={clsx('pa-zona-seg', nada(x.nada), j === i && 'is-on')} style={{ flex: x.bobot || 1 }} aria-pressed={j === i} onClick={() => setI(j)}>
            <span>{x.t}</span>
          </button>
        ))}
      </div>
      <div className={clsx('pa-panel', nada(z.nada))} aria-live="polite">
        <p className="pa-panel-t"><b>{z.t}</b>{z.sub && <span>{z.sub}</span>}</p>
        <ul>{(z.butir || []).map((b, k) => <li key={k}><Rich inlineOnly text={b} glos={glos} /></li>)}</ul>
      </div>
    </div>
  );
}

const KIND = { pasangan: Pasangan, skema: Skema, kalkulator: Kalkulator, simulasi: Simulasi, alur: Alur, banding: Banding, tahap: Tahap, kurva: Kurva, pohon: Pohon, hierarki: Hierarki, zona: Zona };

/** Satu visual interaktif dengan lencana tt('Skema interaktif') dan ⚠️ untuk status perlu-dicek. */
export default function Visual({ spec, glos }) {
  const { praktikum } = useSubject();
  const Body = KIND[spec.jenis];
  if (!Body) return null;
  const check = spec.statusVisual === 'perlu-dicek';
  return (
    <figure className="pa-viz">
      <header>
        <p className="pa-viz-t">{spec.judul}</p>
        <span className="chip chip-info">{praktikum ? tt('Skema interaktif (bukan preparat sebenarnya)') : tt('Skema interaktif')}</span>
        {check && <span className="chip chip-warn" title={spec.sumberCek || ''}><AlertTriangle size={13} aria-hidden /> {tt('Perlu dicek')}</span>}
      </header>
      <Body spec={spec} glos={glos} />
      {spec.caption && <figcaption>{spec.caption}</figcaption>}
      {spec.luarBab && <p className="pa-viz-note meta"><b>{tt('Catatan sumber:')}</b> {spec.luarBab}</p>}
      {check && spec.sumberCek && <p className="pa-viz-check"><AlertTriangle size={14} aria-hidden /> {spec.sumberCek}</p>}
    </figure>
  );
}
