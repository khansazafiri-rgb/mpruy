// Pintu masuk Catatan DM: pilih jalur belajar (per stase atau per SKDI), daftar stase bergambar,
// satu stase, dan daftar SKDI yang diurutkan dari kompetensi paling dituntut.
import clsx from 'clsx';
import { ArrowRight, BookOpenText, Check, ChevronRight, Layers, ListChecks, Map as MapIcon, Search, Siren, Stethoscope, Target } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import Illustration from '@/components/Illustration';
import Mascot from '@/components/Mascot';
import MascotTip, { useMascotsOn } from '@/components/MascotTip';
import { EmptyState, ErrorState, PageLoader, ProgressBar, Segmented } from '@/components/ui';
import { VideoMark } from '@/features/video/VideoSection';
import { toneClass } from '@/lib/tone';
import { DM, butirKey, dmAct, useDmIndex, useDmVideoMarks, useProgres } from './dmApi';
import { KELOMPOK, artOf, butirSkdi, statusKompetensi, targetKompetensi, tingkatBaku, urutButir } from './skdi';

const jml = (a, f) => a.reduce((n, x) => n + f(x), 0);

/** Status kompetensi satu butir (di satu lokasi) dari progres. */
export function statusButir(p, bab, x, jenis) {
  const total = targetKompetensi(tingkatBaku(x, jenis), jenis).length;
  return statusKompetensi(p.kompetensi?.[butirKey(bab, x.id)], total);
}

function Crumb({ items }) {
  return (
    <nav className="pa-bar" aria-label="Lokasi">
      {items.map((it, i) => (
        <span key={i} className="contents">
          {i > 0 && <ChevronRight size={14} aria-hidden className="pa-bar-sep" />}
          {it.to ? <Link to={it.to} className={i === items.length - 1 ? 'pa-bar-t' : 'pa-bar-l'}>{it.label}</Link> : <span className="pa-bar-t" aria-current="page">{it.label}</span>}
        </span>
      ))}
    </nav>
  );
}

// ---------------------------------------------------------------------------
// Beranda: pilih jalur
// ---------------------------------------------------------------------------
export function Hub() {
  const { data, error, loading, reload } = useDmIndex();
  const p = useProgres();
  const nav = useNavigate();
  const maskot = useMascotsOn();
  const [q, setQ] = useState('');
  const skdi = useMemo(() => (data ? butirSkdi(data) : []), [data]);
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;

  const semua = data.stase.flatMap((s) => s.bab.flatMap((b) => b.butir.map((x) => ({ x, b, s }))));
  const pahamN = semua.filter(({ b, x }) => p.paham[butirKey(b.id, x.id)]).length;
  const tercapai = skdi.filter((u) => u.lokasi.some((l) => statusButir(p, l.bab, { ...u, id: l.id }, u.jenis) === 'tercapai')).length;
  const dikuasai = Object.values(p.kartu).filter((v) => v.k >= 3).length;
  const [tb, tbut] = (p.terakhir || '').split('/');
  const last = semua.find(({ b, x }) => b.id === tb && x.id === tbut);
  const wajib = skdi.filter((u) => u.tingkat === '4A' || u.tingkat === '4').length;

  return (
    <div className="dm-hub">
      <header className="page-head">
        <p className="eyebrow mb-3"><Stethoscope size={12} className="mr-1 inline" aria-hidden />Dokter muda · SKDI 2026</p>
        <h1 className="page-title">Catatan Dokter Muda</h1>
      </header>

      <MascotTip mascot="kori" mood="wave" size={84}>
        Halo, dokter muda! Mau belajar lewat mana hari ini? Pilih <b>per stase</b> kalau sedang jaga di stase tertentu, atau <b>per SKDI</b> kalau mau memastikan semua kompetensi wajib sudah kamu kuasai.
      </MascotTip>

      <div className="dm-jalur">
        <Link to={`${DM}/stase`} onClick={() => dmAct.jalur('stase')} className={clsx('dm-jalur-card card-chunky tone-surface', 'tone-mint', p.jalur === 'stase' && 'is-last')}>
          <span className="dm-jalur-art sticker-tone">{maskot ? <Mascot name="kori" mood="happy" size={120} label="" /> : <Illustration subject={{ slug: 'umum' }} className="h-full w-full" />}</span>
          <span className="dm-jalur-body">
            <span className="chip chip-brand">Jalur 1</span>
            <b className="dm-jalur-t">Belajar per stase</b>
            <span className="dm-jalur-d">Ikuti urutan stase kepaniteraan: Penyakit Dalam, Bedah, Anak, Obgin, dan lainnya. Tiap stase dibagi per bab.</span>
            <span className="dm-jalur-m"><BookOpenText size={14} aria-hidden /> {data.stase.length} stase · {jml(data.stase, (s) => s.bab.length)} bab</span>
            <span className="dm-jalur-go">Pilih stase <ArrowRight size={16} aria-hidden /></span>
          </span>
        </Link>
        <Link to={`${DM}/skdi`} onClick={() => dmAct.jalur('skdi')} className={clsx('dm-jalur-card card-chunky tone-surface', 'tone-sun', p.jalur === 'skdi' && 'is-last')}>
          <span className="dm-jalur-art sticker-tone">{maskot ? <Mascot name="kila" mood="cheer" size={120} label="" /> : <Illustration subject={{ slug: 'multisistem-kegawatdaruratan' }} className="h-full w-full" />}</span>
          <span className="dm-jalur-body">
            <span className="chip chip-warn">Jalur 2</span>
            <b className="dm-jalur-t">Belajar per SKDI</b>
            <span className="dm-jalur-d">Mulai dari kompetensi yang paling dituntut: tingkat 4A dulu, lalu gawat darurat (3B), 3A, dan seterusnya. Centang target kompetensimu satu per satu.</span>
            <span className="dm-jalur-m"><Target size={14} aria-hidden /> {wajib} butir wajib tuntas · {tercapai} tercapai</span>
            <span className="dm-jalur-go">Lihat daftar SKDI <ArrowRight size={16} aria-hidden /></span>
          </span>
        </Link>
      </div>

      {last && (
        <Link to={`${DM}/${tb}/${tbut}`} className="card-resume dm-resume">
          <span><small>Lanjutkan membaca · {last.s.singkatan}</small><b>{last.x.judul}</b></span><ArrowRight size={18} aria-hidden />
        </Link>
      )}

      <div className="dm-stats">
        <div><b>{tercapai}<small>/{skdi.length}</small></b><span>kompetensi SKDI tercapai</span></div>
        <div><b>{pahamN}<small>/{semua.length}</small></b><span>catatan sudah paham</span></div>
        <div><b>{dikuasai}</b><span>kartu tanya jawab dikuasai</span></div>
      </div>

      <form className="dm-cari-form" role="search" onSubmit={(ev) => { ev.preventDefault(); nav(`${DM}/cari?q=${encodeURIComponent(q.trim())}`); }}>
        <Search size={18} aria-hidden />
        <input className="input" type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder="Cari penyakit, keterampilan, atau obat…" aria-label="Cari catatan" />
        <button type="submit" className="btn-primary">Cari</button>
      </form>

      <ul className="dm-tools">
        <li><Link to={`${DM}/kartu`} className="card-link dm-tool"><span className="dm-tool-ic"><Layers size={20} aria-hidden /></span><span><b>Kartu ulang</b><small>Tanya jawab yang jatuh tempo hari ini</small></span></Link></li>
        <li><Link to={`${DM}/cakupan`} className="card-link dm-tool"><span className="dm-tool-ic"><MapIcon size={20} aria-hidden /></span><span><b>Peta cakupan SKDI</b><small>Butir mana yang sudah punya catatan</small></span></Link></li>
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Jalur 1: daftar stase bergambar
// ---------------------------------------------------------------------------
function StaseTile({ s, p }) {
  const butirs = jml(s.bab, (b) => b.butir.length);
  const paham = jml(s.bab, (b) => b.butir.filter((x) => p.paham[butirKey(b.id, x.id)]).length);
  const art = artOf(s.kode);
  return (
    <Link to={`${DM}/stase/${s.kode.toLowerCase()}`} className={clsx('subject-tile card-chunky tone-surface group text-left', toneClass(art))}>
      <span className="sticker-tone subject-tile-art"><Illustration subject={{ slug: art }} className="h-full w-full" /></span>
      <span className="mt-3.5 flex items-start justify-between gap-2">
        <span className="font-display text-[18px] font-bold leading-snug text-ink">{s.nama}</span>
        <span className="dm-kode" aria-hidden>{s.kode}</span>
      </span>
      <span className="mt-2 flex flex-wrap items-center gap-x-4 gap-y-1 text-[13px] font-semibold text-ink-muted">
        <span className="inline-flex items-center gap-1"><BookOpenText size={14} aria-hidden /> <b className="text-ink">{s.bab.length}</b> bab</span>
        <span className="inline-flex items-center gap-1"><Check size={14} aria-hidden /> <b className="text-ink">{paham}</b>/{butirs} paham</span>
      </span>
      <ProgressBar value={paham} max={butirs || 1} className="tone-track mt-2.5 !h-2" color="tone-fill" label={`Progres ${s.nama}`} />
      <span className="mt-3 block text-[13px] font-bold text-brand">Buka stase</span>
    </Link>
  );
}

export function StaseList() {
  const { data, error, loading, reload } = useDmIndex();
  const p = useProgres();
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const mayor = data.stase.filter((s) => s.jenis === 'mayor');
  const lain = data.stase.filter((s) => s.jenis !== 'mayor');
  return (
    <div className="dm-hub">
      <Crumb items={[{ to: DM, label: 'Catatan DM' }, { label: 'Per stase' }]} />
      <header className="page-head">
        <p className="eyebrow mb-3">Jalur 1</p>
        <h1 className="page-title">Pilih stase</h1>
      </header>
      <MascotTip mascot="kori" mood="happy" size={72}>Sedang jaga di mana? Buka stasenya, lalu baca bab yang paling sering kamu temui di bangsal.</MascotTip>
      {mayor.length > 0 && <h2 className="section-title">Stase mayor</h2>}
      <div className="subject-wall">{mayor.map((s) => <StaseTile key={s.kode} s={s} p={p} />)}</div>
      {lain.length > 0 && <h2 className="section-title">Stase minor dan penunjang</h2>}
      <div className="subject-wall">{lain.map((s) => <StaseTile key={s.kode} s={s} p={p} />)}</div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Satu stase: bab penyakit dan bab keterampilan
// ---------------------------------------------------------------------------
function BabCard({ b, p, video }) {
  const videoN = b.butir.filter((x) => video.ada.has(x.id)).length;
  const paham = b.butir.filter((x) => p.paham[butirKey(b.id, x.id)]).length;
  const capai = b.butir.filter((x) => statusButir(p, b.id, x, b.jenis) === 'tercapai').length;
  const gawat = b.butir.filter((x) => x.gawat).length;
  return (
    <li>
      <Link to={`${DM}/${b.id}`} className="card-link pa-chap-card dm-babcard">
        <span className="pa-chap-no">{String(b.no).padStart(2, '0')}</span>
        <span className="min-w-0 flex-1">
          <b className="card-title block">{b.judul}</b>
          <span className="meta pa-chap-stats">{b.butir.length} {b.jenis === 'keterampilan' ? 'keterampilan' : 'penyakit'}{gawat ? ` · ${gawat} gawat darurat` : ''}{videoN ? ` · ${videoN} video` : ''}</span>
          <span className="dm-babcard-prog">
            <ProgressBar value={paham} max={b.butir.length || 1} className="!h-1.5 flex-1" label={`Progres ${b.judul}`} />
            <span className="meta">{paham} paham · {capai} kompeten</span>
          </span>
        </span>
        <ChevronRight size={18} aria-hidden className="shrink-0 text-ink-muted" />
      </Link>
    </li>
  );
}

export function StasePage() {
  const { kode } = useParams();
  const { data, error, loading, reload } = useDmIndex();
  const video = useDmVideoMarks();
  const p = useProgres();
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const s = data.stase.find((x) => x.kode.toLowerCase() === String(kode).toLowerCase());
  if (!s) return <ErrorState>Stase tidak ditemukan.</ErrorState>;
  const art = artOf(s.kode);
  const butirs = jml(s.bab, (b) => b.butir.length);
  const paham = jml(s.bab, (b) => b.butir.filter((x) => p.paham[butirKey(b.id, x.id)]).length);
  const grup = [
    { j: 'penyakit', t: 'Penyakit', bab: s.bab.filter((b) => b.jenis !== 'keterampilan') },
    { j: 'keterampilan', t: 'Keterampilan klinis', bab: s.bab.filter((b) => b.jenis === 'keterampilan') },
  ].filter((g) => g.bab.length);
  return (
    <div className="dm-hub">
      <Crumb items={[{ to: DM, label: 'Catatan DM' }, { to: `${DM}/stase`, label: 'Per stase' }, { label: s.singkatan }]} />
      <header className={clsx('dm-stase-hero card-chunky tone-surface', toneClass(art))}>
        <span className="sticker-tone dm-stase-art"><Illustration subject={{ slug: art }} className="h-full w-full" /></span>
        <div className="min-w-0">
          <p className="eyebrow mb-2">Stase {s.jenis === 'mayor' ? 'mayor' : 'minor'} · {s.kode}</p>
          <h1 className="page-title">{s.nama}</h1>
          <p className="meta mt-2">{s.bab.length} bab · {butirs} butir · {paham} sudah paham</p>
          <ProgressBar value={paham} max={butirs || 1} className="tone-track mt-3 !h-2" color="tone-fill" label={`Progres ${s.nama}`} />
        </div>
      </header>
      {grup.map((g) => (
        <section key={g.j} className="dm-stase-grup" aria-labelledby={`g-${g.j}`}>
          <h2 id={`g-${g.j}`} className="section-title">{g.t}</h2>
          <ul className="pa-chap-grid dm-babgrid2">{g.bab.map((b) => <BabCard key={b.id} b={b} p={p} video={video} />)}</ul>
        </section>
      ))}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Jalur 2: SKDI, dari kompetensi paling dituntut
// ---------------------------------------------------------------------------
const STATUS_IC = { tercapai: 'Tercapai', sebagian: 'Sebagian', belum: 'Belum' };

function SkdiRow({ u, p, video }) {
  const st = u.lokasi.map((l) => statusButir(p, l.bab, { ...u, id: l.id }, u.jenis));
  const status = st.includes('tercapai') ? 'tercapai' : st.includes('sebagian') ? 'sebagian' : 'belum';
  const l = u.lokasi[0];
  const stase = [...new Set(u.lokasi.map((x) => x.stase))];
  return (
    <li>
      <Link to={`${DM}/${l.bab}/${l.id}`} className={clsx('dm-skdi-row', `is-${status}`)}>
        <span className="dm-skdi-ck" title={STATUS_IC[status]} aria-label={`Kompetensi: ${STATUS_IC[status]}`}>{status === 'tercapai' ? <Check size={15} aria-hidden /> : status === 'sebagian' ? '½' : ''}</span>
        <span className="dm-skdi-t">{u.judul}</span>
        {u.lokasi.some((x) => video.ada.has(x.id)) && <VideoMark done={u.lokasi.some((x) => video.selesai.has(x.id))} />}
        <span className="dm-skdi-chips">
          {u.gawat && <span className="chip chip-danger"><Siren size={12} aria-hidden /> Gawat</span>}
          {stase.map((k) => <span key={k} className="chip">{k}</span>)}
        </span>
      </Link>
    </li>
  );
}

function Kelompok({ k, items, p, buka, video }) {
  const sistem = useMemo(() => {
    const m = new Map();
    items.forEach((u) => { const s = u.sistem && !/^\(|^$/.test(u.sistem) ? u.sistem : 'Lain-lain'; if (!m.has(s)) m.set(s, []); m.get(s).push(u); });
    return [...m.entries()].map(([s, arr]) => [s, arr.sort(urutButir)]).sort((a, b) => b[1].length - a[1].length);
  }, [items]);
  const capai = items.filter((u) => u.lokasi.some((l) => statusButir(p, l.bab, { ...u, id: l.id }, u.jenis) === 'tercapai')).length;
  return (
    <section className={clsx('pa-part dm-lvl', `dm-lvl-${k.t || 'x'}`)} aria-labelledby={`lv-${k.t || 'x'}`}>
      <header className="dm-lvl-head">
        <span className="dm-lvl-badge" aria-hidden>{k.t || '?'}</span>
        <div className="min-w-0 flex-1">
          <h2 id={`lv-${k.t || 'x'}`} className="section-title">{k.judul}</h2>
          <p className="dm-lvl-arti">{k.arti}</p>
          <div className="dm-lvl-prog">
            <ProgressBar value={capai} max={items.length || 1} className="!h-2 flex-1" label={`Kompetensi tercapai ${k.judul}`} />
            <span className="meta"><b className="text-ink">{capai}</b>/{items.length} tercapai</span>
          </div>
        </div>
      </header>
      <div className="dm-lvl-body">
        {sistem.map(([s, arr], i) => (
          <details key={s} className="dm-sistem" open={buka && i < 2}>
            <summary><span>{s}</span><span className="meta">{arr.length}</span></summary>
            <ul className="dm-skdi-list">{arr.map((u) => <SkdiRow key={`${u.skdi}|${u.judul}`} u={u} p={p} video={video} />)}</ul>
          </details>
        ))}
      </div>
    </section>
  );
}

export function SkdiPage() {
  const { data, error, loading, reload } = useDmIndex();
  const p = useProgres();
  const video = useDmVideoMarks();
  const [jenis, setJenis] = useState('penyakit');
  const [saring, setSaring] = useState('semua');
  const all = useMemo(() => (data ? butirSkdi(data) : []), [data]);
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const tercapai = (u) => u.lokasi.some((l) => statusButir(p, l.bab, { ...u, id: l.id }, u.jenis) === 'tercapai');
  const pilih = all.filter((u) => u.jenis === jenis);
  const tampil = saring === 'belum' ? pilih.filter((u) => !tercapai(u)) : pilih;
  const capaiN = pilih.filter(tercapai).length;
  const grup = KELOMPOK[jenis].map((k) => ({ k, items: tampil.filter((u) => u.tingkat === k.t) })).filter((g) => g.items.length);
  return (
    <div className="dm-hub">
      <Crumb items={[{ to: DM, label: 'Catatan DM' }, { label: 'Per SKDI' }]} />
      <header className="page-head">
        <p className="eyebrow mb-3">Jalur 2 · Standar Kompetensi Dokter Indonesia</p>
        <h1 className="page-title">Belajar per SKDI</h1>
      </header>
      <MascotTip mascot="kila" mood="talk" size={76} title="Targetmu: lulus sesuai standar kompetensi">
        Tiap butir punya <b>tingkat</b> yang menunjukkan apa yang harus kamu kuasai saat lulus. Buka catatannya, lalu centang <b>Target kompetensi</b> di bagian atas satu per satu. Butir jadi hijau setelah semua targetnya kamu capai.
      </MascotTip>
      <div className="dm-skdi-tools">
        <Segmented label="Jenis" value={jenis} onChange={setJenis} items={[{ value: 'penyakit', label: 'Penyakit' }, { value: 'keterampilan', label: 'Keterampilan' }]} />
        <Segmented label="Saring" value={saring} onChange={setSaring} items={[{ value: 'semua', label: 'Semua' }, { value: 'belum', label: 'Belum tercapai' }]} />
      </div>
      <div className="dm-skdi-total card">
        <ListChecks size={22} aria-hidden className="text-brand" />
        <div className="min-w-0 flex-1">
          <p className="font-semibold">{capaiN} dari {pilih.length} {jenis === 'penyakit' ? 'penyakit' : 'keterampilan'} sudah kompeten</p>
          <ProgressBar value={capaiN} max={pilih.length || 1} className="mt-2 !h-2" label="Total kompetensi tercapai" />
        </div>
      </div>
      {grup.length === 0 && <EmptyState icon={Check} mascot="nilo" title="Semua sudah tercapai">Hebat! Ganti saringan ke Semua untuk mengulang.</EmptyState>}
      {grup.map((g, i) => <Kelompok key={g.k.t || 'x'} k={g.k} items={g.items} p={p} buka={i === 0} video={video} />)}
    </div>
  );
}
