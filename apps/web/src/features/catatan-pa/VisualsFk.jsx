// Visual interaktif tambahan Farmakologi: pasangan, skema, kalkulator, simulasi.
// Dibangun dari spesifikasi JSON (content/visual/<id>.json). Gaya memakai token MEDCOEL (styles/catatan-pa.css), bukan app.css paket.
import clsx from 'clsx';
import { RotateCcw } from 'lucide-react';
import { useEffect, useMemo, useRef, useState } from 'react';
import { Rich } from './Blocks';
import { evalExpr, fmt, MODELS } from './paSim';
import { tt } from './paText';

const NADA = { bad: 'bad', good: 'good', info: 'info', warn: 'warn' };
const nada = (n) => `pa-n-${NADA[n] || 'neu'}`;

// ---------------------------------------------------------------------------
// pasangan: cocokkan kiri-kanan; benar = terkunci hijau
// ---------------------------------------------------------------------------
export function Pasangan({ spec }) {
  const list = useMemo(() => spec.pasangan || [], [spec]);
  const n = list.length;
  const order = useMemo(() => {
    const o = list.map((_, i) => i).sort((a, b) => ((a * 7 + 3) % n) - ((b * 7 + 3) % n) || a - b);
    if (n > 2 && o.every((v, i) => v === i)) o.reverse();
    return o;
  }, [list, n]);
  const [sel, setSel] = useState(null);
  const [done, setDone] = useState({});
  const [bad, setBad] = useState(0);
  const [flash, setFlash] = useState(null); // {a, b} salah sesaat
  const ok = Object.keys(done).length;
  const timer = useRef(null);
  useEffect(() => () => clearTimeout(timer.current), []);
  const pickRight = (i) => {
    if (sel === null || done[i]) return;
    if (sel === i) { setDone((d) => ({ ...d, [i]: 1 })); setSel(null); return; }
    setBad((b) => b + 1); setFlash({ a: sel, b: i }); setSel(null);
    clearTimeout(timer.current); timer.current = setTimeout(() => setFlash(null), 700);
  };
  const reset = () => { setDone({}); setBad(0); setSel(null); setFlash(null); };
  return (
    <div className="pa-pair">
      <p className="meta">{spec.petunjuk || tt('Ketuk satu kotak di kiri, lalu pasangannya di kanan.')}</p>
      <div className="pa-pair-grid">
        <div className="pa-pair-col">
          {list.map((p, i) => (
            <button key={i} type="button" disabled={!!done[i]} aria-pressed={sel === i} className={clsx('pa-pair-b', sel === i && 'is-sel', done[i] && 'is-ok', flash?.a === i && 'is-no')} onClick={() => setSel(i)}><Rich inlineOnly text={p.a} /></button>
          ))}
        </div>
        <div className="pa-pair-col">
          {order.map((i) => (
            <button key={i} type="button" disabled={!!done[i]} className={clsx('pa-pair-b', done[i] && 'is-ok', flash?.b === i && 'is-no')} onClick={() => pickRight(i)}><Rich inlineOnly text={list[i].b} /></button>
          ))}
        </div>
      </div>
      <div className="pa-tools">
        <b className="pa-pair-msg" role="status" aria-live="polite">Benar {ok}/{n} · salah {bad}{ok === n ? ' · 🎉 Semua cocok!' : ''}</b>
        <button type="button" className="btn-secondary btn-sm" onClick={reset}><RotateCcw size={15} aria-hidden /> {tt('Ulangi')}</button>
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// kalkulator: isi angka, lihat langkah hitung satu per satu (ekspresi dihitung parser aman, bukan eval)
// ---------------------------------------------------------------------------
export function Kalkulator({ spec }) {
  const inputs = useMemo(() => spec.input || [], [spec]);
  const [text, setText] = useState(() => Object.fromEntries(inputs.map((f) => [f.k, String(f.v)])));
  const env = useMemo(() => {
    const e = {};
    inputs.forEach((f) => { e[f.k] = parseFloat(String(text[f.k]).replace(',', '.')); });
    return e;
  }, [text, inputs]);
  const { steps, result } = useMemo(() => {
    const e = { ...env };
    const st = (spec.langkah || []).map((s, i) => { const v = evalExpr(s.f, e); e[s.k || `s${i}`] = v; return { s, v }; });
    return { steps: st, result: spec.hasil ? evalExpr(spec.hasil.f, e) : NaN };
  }, [env, spec]);
  const show = (v) => (typeof v === 'string' ? v : fmt(v));
  return (
    <div className="pa-calc">
      <div className="pa-calc-in">
        {inputs.map((f) => (
          <label key={f.k} className="pa-calc-f">
            <span>{f.l}</span>
            <span className="pa-calc-iw"><input type="number" step={f.step || 'any'} inputMode="decimal" value={text[f.k]} onChange={(e) => setText((t) => ({ ...t, [f.k]: e.target.value }))} className="input" />{f.u && <em>{f.u}</em>}</span>
          </label>
        ))}
      </div>
      {(spec.contoh || []).length > 0 && (
        <div className="pa-tools"><span className="meta">{tt('Contoh soal:')}</span>
          {spec.contoh.map((c) => <button key={c.nama} type="button" className="btn-secondary btn-sm" onClick={() => setText((t) => ({ ...t, ...Object.fromEntries(Object.entries(c.nilai).map(([k, v]) => [k, String(v)])) }))}>{c.nama}</button>)}
        </div>
      )}
      <ol className="pa-calc-steps">
        {steps.map(({ s, v }, i) => (
          <li key={i}><span className="pa-calc-sl">{s.l}</span><code>{s.tampil || s.f.replace(/\*/g, ' × ').replace(/\//g, ' ÷ ')}</code><b>= {show(v)}{s.u ? ` ${s.u}` : ''}</b></li>
        ))}
      </ol>
      {spec.hasil && (
        <div className="pa-calc-res" role="status" aria-live="polite">
          <div className="pa-calc-r"><span>{spec.hasil.l}</span><b>{show(result)}{spec.hasil.u ? ` ${spec.hasil.u}` : ''}</b></div>
          {spec.hasil.catatan && <p className="meta">{spec.hasil.catatan}</p>}
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// skema: SVG buatan penulis paket, beberapa keadaan (tab); bagian ber-data-tip bisa diketuk.
// SVG disanitasi dulu (hanya elemen/atribut gambar yang aman; tanpa script, handler, tautan luar).
// ---------------------------------------------------------------------------
const SVG_OK = new Set(['svg', 'g', 'defs', 'rect', 'circle', 'ellipse', 'line', 'polyline', 'polygon', 'path', 'text', 'tspan', 'marker', 'lineargradient', 'radialgradient', 'stop', 'title', 'desc', 'clippath', 'pattern', 'mask']);
const ATTR_OK = /^(?:[a-z][a-z0-9:-]*)$/i;
export function cleanSvg(markup) {
  if (typeof DOMParser === 'undefined') return '';
  const doc = new DOMParser().parseFromString(`<!doctype html><body>${String(markup)}`, 'text/html');
  const walk = (node) => {
    [...node.children].forEach((el) => {
      const tag = el.tagName.toLowerCase();
      if (!SVG_OK.has(tag)) { el.remove(); return; }
      [...el.attributes].forEach((a) => {
        const name = a.name.toLowerCase(); const val = a.value;
        const bad = !ATTR_OK.test(a.name) || name.startsWith('on') || name === 'href' || name === 'xlink:href' || name === 'src' || /javascript:|data:text\/html|expression\(/i.test(val) || (name === 'style' && /url\((?!\s*['"]?#)/i.test(val));
        if (bad) el.removeAttribute(a.name);
      });
      walk(el);
    });
  };
  walk(doc.body);
  return toTokens(doc.body.innerHTML);
}

// SVG paket memakai variabel warna sendiri (var(--green) dst.); dipetakan ke token MEDCOEL (nilai token = "r g b", jadi dibungkus rgb()).
const TOKEN_MAP = { surface2: 'page', surface: 'surface', line: 'line', green: 'brand', red: 'coral', blue: 'academic', amber: 'gold', fg: 'ink', muted: 'ink-muted' };
export const toTokens = (html) => String(html).replace(/var\(--(surface2|surface|line|green|red|blue|amber|fg|muted)\)/g, (_, k) => `rgb(var(--${TOKEN_MAP[k]}))`);

export function Skema({ spec }) {
  const panels = spec.panel || [];
  const [cur, setCur] = useState(0);
  const [tip, setTip] = useState('');
  const [hots, setHots] = useState([]); // keterangan tiap bagian gambar; juga tersedia sebagai tombol (garis tipis sulit diketuk di HP)
  const stage = useRef(null);
  const p = panels[cur] || panels[0];
  const html = useMemo(() => cleanSvg(p.svg), [p]);
  useEffect(() => {
    setTip(p.tip || tt('Ketuk bagian gambar yang bergaris putus-putus untuk membaca keterangannya.'));
    const root = stage.current; if (!root) return undefined;
    const hot = [...root.querySelectorAll('[data-tip]')];
    setHots(hot.map((el) => el.getAttribute('data-tip')));
    const cleanups = hot.map((el) => {
      el.setAttribute('tabindex', '0'); el.setAttribute('role', 'button'); el.classList.add('pa-hot');
      const on = () => { setTip(el.getAttribute('data-tip')); root.querySelectorAll('.pa-sel').forEach((x) => x.classList.remove('pa-sel')); el.classList.add('pa-sel'); };
      const key = (ev) => { if (ev.key === 'Enter' || ev.key === ' ') { ev.preventDefault(); on(); } };
      el.addEventListener('click', on); el.addEventListener('keydown', key);
      return () => { el.removeEventListener('click', on); el.removeEventListener('keydown', key); };
    });
    return () => cleanups.forEach((f) => f());
  }, [p, html]);
  return (
    <div className="pa-skema">
      {panels.length > 1 && (
        <div role="tablist" aria-label={tt('Keadaan')} className="pa-tabs">
          {panels.map((x, i) => <button key={i} type="button" role="tab" aria-selected={cur === i} className={clsx('pa-tab', cur === i && 'is-on')} onClick={() => setCur(i)}>{x.tab || x.judul}</button>)}
        </div>
      )}
      <div ref={stage} className="pa-skema-stage" role="img" aria-label={p.judul} dangerouslySetInnerHTML={{ __html: html }} />
      {hots.length > 0 && (
        <div className="pa-skema-hots" role="group" aria-label={tt('Bagian gambar')}>
          {hots.map((t, i) => <button key={i} type="button" className={clsx('chip pa-skema-hot', tip === t && 'is-on')} onClick={() => { stage.current?.querySelectorAll('[data-tip]')[i]?.dispatchEvent(new MouseEvent('click', { bubbles: true })); }}>{t.length > 38 ? `${t.slice(0, 36)}…` : t}</button>)}
        </div>
      )}
      <p className="pa-skema-tip" aria-live="polite">{tip}</p>
      <div className={clsx('pa-skema-card', nada(p.nada))}>
        <p className="pa-skema-t"><b>{p.judul}</b>{p.sub && <span className="meta"> {p.sub}</span>}</p>
        {(p.butir || []).length > 0 && <ul>{p.butir.map((x, i) => <li key={i}><Rich inlineOnly text={x} /></li>)}</ul>}
      </div>
      {panels.length > 1 && (
        <div className="pa-tools">
          <button type="button" className="btn-secondary btn-sm" onClick={() => setCur((cur + panels.length - 1) % panels.length)}>{tt('← Sebelumnya')}</button>
          <button type="button" className="btn-primary btn-sm" onClick={() => setCur((cur + 1) % panels.length)}>{tt('Berikutnya →')}</button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// simulasi: model PK/PD dengan penggeser; grafik SVG sendiri
// ---------------------------------------------------------------------------
const W = 640; const H = 330; const PL = 58; const PR = 16; const PT = 14; const PB = 54;

function Plot({ M, yr, series, marks, vlines, hlines, label }) {
  const sx = (v) => PL + ((v - M.xr[0]) / (M.xr[1] - M.xr[0])) * (W - PL - PR);
  const sy = (v) => H - PB - ((v - yr[0]) / (yr[1] - yr[0])) * (H - PB - PT);
  const path = (fn) => {
    let d = ''; const n = 160;
    for (let x = M.xr[0]; x <= M.xr[1] + 1e-9; x += (M.xr[1] - M.xr[0]) / n) {
      const y = Math.max(yr[0] - (yr[1] - yr[0]) * 0.05, Math.min(yr[1] + (yr[1] - yr[0]) * 0.05, fn(x)));
      d += `${d ? 'L' : 'M'}${sx(x).toFixed(1)} ${sy(y).toFixed(1)}`;
    }
    return d;
  };
  return (
    <svg viewBox={`0 0 ${W} ${H}`} className="pa-plot" role="img" aria-label={label}>
      {(M.yt || []).map((t, i) => <g key={`y${i}`}><line x1={PL} x2={W - PR} y1={sy(t[0])} y2={sy(t[0])} className="pa-plot-grid" /><text x={PL - 8} y={sy(t[0]) + 5} textAnchor="end" className="pa-plot-tk">{t[1]}</text></g>)}
      {(M.xt || []).map((t, i) => <g key={`x${i}`}><text x={sx(t[0])} y={H - PB + 22} textAnchor="middle" className="pa-plot-tk">{t[1]}</text><line x1={sx(t[0])} x2={sx(t[0])} y1={H - PB} y2={H - PB + 5} className="pa-plot-ax" /></g>)}
      <line x1={PL} x2={PL} y1={PT} y2={H - PB} className="pa-plot-ax" /><line x1={PL} x2={W - PR} y1={H - PB} y2={H - PB} className="pa-plot-ax" />
      <text x={(PL + W - PR) / 2} y={H - 10} textAnchor="middle" className="pa-plot-al">{M.xl}</text>
      <text x={14} y={(PT + H - PB) / 2} textAnchor="middle" className="pa-plot-al" transform={`rotate(-90 14 ${(PT + H - PB) / 2})`}>{M.yl}</text>
      {(hlines || []).map((l, i) => <g key={`h${i}`} className={nada(l.nada || 'info')}><line x1={PL} x2={W - PR} y1={sy(l.y)} y2={sy(l.y)} className="pa-plot-hl" />{l.t && <text x={W - PR - 4} y={sy(l.y) - 5} textAnchor="end" className="pa-plot-hlt">{l.t}</text>}</g>)}
      {(vlines || []).map((l, i) => <g key={`v${i}`} className={nada(l.nada || 'info')}><line x1={sx(l.x)} x2={sx(l.x)} y1={PT} y2={H - PB} className="pa-plot-hl" />{l.t && <text x={sx(l.x) + 5} y={PT + 14} className="pa-plot-hlt">{l.t}</text>}</g>)}
      {series.map((s, i) => <path key={i} d={path(s.fn)} className={clsx('pa-plot-line', nada(s.nada), s.putus && 'is-dash')} />)}
      {(marks || []).map((m, i) => <circle key={i} cx={sx(m.x)} cy={sy(m.y)} r={7} className={clsx('pa-plot-dot', nada(m.nada || 'good'))} />)}
    </svg>
  );
}

export function Simulasi({ spec }) {
  const M = MODELS[spec.model];
  const params = useMemo(() => (M ? M.params.filter((q) => !(spec.sembunyi || []).includes(q.k)).map((q) => ({ ...q, v: spec.nilai && spec.nilai[q.k] != null ? spec.nilai[q.k] : q.v })) : []), [M, spec]);
  const init = useMemo(() => Object.fromEntries(params.map((q) => [q.k, q.v])), [params]);
  const [vals, setVals] = useState(init);
  if (!M) return null;
  const yr = M.yfn ? M.yfn(vals) : M.yr;
  const r = M.run(vals);
  return (
    <div className="pa-sim">
      <Plot M={M} yr={yr} series={r.series} marks={r.marks} vlines={r.v} hlines={r.h} label={spec.judul || M.judul} />
      <div className="pa-sim-ctrl">
        {params.map((q) => (
          <label key={q.k} className="pa-sim-c">
            <span className="pa-sim-l">{q.l}</span><b className="pa-sim-val">{fmt(vals[q.k])}{q.u ? ` ${q.u}` : ''}</b>
            <input type="range" min={q.min} max={q.max} step={q.step} value={vals[q.k]} aria-label={q.l} onChange={(e) => setVals((v) => ({ ...v, [q.k]: +e.target.value }))} />
          </label>
        ))}
      </div>
      <div className="pa-sim-out" role="status" aria-live="polite">{r.out.map((x, i) => <div key={i} className="pa-sim-row"><span>{x[0]}</span><b>{x[1]}</b></div>)}</div>
      <div className="pa-tools"><button type="button" className="btn-secondary btn-sm" onClick={() => setVals(init)}><RotateCcw size={15} aria-hidden /> {tt('Kembalikan nilai awal')}</button><span className="meta">{tt('Geser penggeser untuk melihat apa yang berubah.')}</span></div>
    </div>
  );
}
