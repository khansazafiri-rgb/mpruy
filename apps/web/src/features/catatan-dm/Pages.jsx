// Halaman daftar Catatan DM: bab, pencarian, peta cakupan SKDI, dan kartu ulang.
import clsx from 'clsx';
import { ArrowLeft, ArrowRight, BookOpenText, Check, ChevronRight, ClipboardCheck, Layers, Search, Siren } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, Navigate, useParams, useSearchParams } from 'react-router-dom';
import { EmptyState, ErrorState, PageLoader, ProgressBar, Segmented } from '@/components/ui';
import { VideoMark } from '@/features/video/VideoSection';
import { DM, butirKey, dmAct, useDmBab, useDmCakupan, useDmCari, useDmIndex, useDmVideoMarks, useProgres } from './dmApi';
import { polos, Teks } from './Markup';
import { SoalUkmppd, useSoalBab } from './SoalUkmppd';
import { TingkatChip } from './Tingkat';

const jml = (a, f) => a.reduce((n, x) => n + f(x), 0);

// ---------------------------------------------------------------------------
// Beranda
// ---------------------------------------------------------------------------
// ---------------------------------------------------------------------------
// Alamat pendek /catatan-dm/butir/<id>: id butir unik di semua stase, jadi babnya dicarikan di sini.
// ---------------------------------------------------------------------------
export function ButirLink() {
  const { butir } = useParams();
  const { data, error, loading, reload } = useDmIndex();
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const b = data.stase.flatMap((s) => s.bab).find((x) => x.butir.some((y) => y.id === butir));
  return <Navigate to={b ? `${DM}/${b.id}/${butir}` : DM} replace />;
}

// ---------------------------------------------------------------------------
// Satu bab: daftar butir
// ---------------------------------------------------------------------------
export function BabPage() {
  const { bab } = useParams();
  const { data, error, loading, reload } = useDmIndex();
  const p = useProgres();
  const video = useDmVideoMarks();
  const soal = useSoalBab(bab);
  const [filter, setFilter] = useState('semua');
  const found = useMemo(() => {
    if (!data) return null;
    for (const s of data.stase) { const b = s.bab.find((x) => x.id === bab); if (b) return { s, b, i: s.bab.indexOf(b) }; }
    return null;
  }, [data, bab]);
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  if (!found) return <ErrorState>Bab tidak ditemukan.</ErrorState>;
  const { s, b, i } = found;
  const pahamN = b.butir.filter((x) => p.paham[butirKey(b.id, x.id)]).length;
  const list = b.butir.filter((x) => (filter === 'belum' ? !p.paham[butirKey(b.id, x.id)] : filter === 'gawat' ? x.gawat : filter === 'video' ? video.ada.has(x.id) : true));
  const videoN = b.butir.filter((x) => video.ada.has(x.id)).length;
  const sebelum = s.bab[i - 1];
  const sesudah = s.bab[i + 1];
  const pertama = b.butir.find((x) => !p.paham[butirKey(b.id, x.id)]) || b.butir[0];
  return (
    <div className="dm-babpage">
      <nav className="dm-crumb" aria-label="Lokasi"><Link to={DM}>Catatan DM</Link><ChevronRight size={14} aria-hidden /><Link to={`${DM}/stase/${s.kode.toLowerCase()}`}>{s.nama}</Link></nav>
      <header className="page-head">
        <p className="eyebrow mb-2">{s.singkatan} · bab {b.no}</p>
        <h1 className="page-title">{b.judul}</h1>
        {b.ket && <p className="page-sub">{b.ket}</p>}
      </header>
      <div className="dm-bab-tools">
        <ProgressBar value={pahamN} max={b.butir.length || 1} className="!h-2" label="Progres bab" />
        <span className="meta">{pahamN}/{b.butir.length} sudah paham</span>
        {videoN > 0 && <span className="meta dm-bab-video"><VideoMark /> {videoN} ada video</span>}
        {pertama && <Link to={`${DM}/${b.id}/${pertama.id}`} className="btn-primary btn-sm">{pahamN ? 'Lanjutkan' : 'Mulai'} <ArrowRight size={16} aria-hidden /></Link>}
        <Link to={`${DM}/kartu/${b.id}`} className="btn-secondary btn-sm"><Layers size={16} aria-hidden /> Kartu bab ini</Link>
      </div>
      {soal.total > 0 && <section className="card space-y-1 p-4" aria-label="Soal UKMPPD bab ini"><h2 className="section-title">Soal UKMPPD</h2><SoalUkmppd key={b.id} bab={b.id} jumlah={soal.total} /></section>}
      <Segmented label="Saring" value={filter} onChange={setFilter} items={[{ value: 'semua', label: 'Semua' }, { value: 'belum', label: 'Belum paham' }, { value: 'gawat', label: 'Gawat darurat' }, ...(videoN ? [{ value: 'video', label: 'Ada video' }] : [])]} className="dm-filter" />
      {list.length === 0 && <EmptyState icon={Check} title="Tidak ada butir pada saringan ini">Ganti saringan di atas.</EmptyState>}
      <ul className="dm-butir-list">
        {list.map((x) => {
          const ok = !!p.paham[butirKey(b.id, x.id)];
          return (
            <li key={x.id}>
              <Link to={`${DM}/${b.id}/${x.id}`} className={clsx('card-link dm-butir', ok && 'is-paham')}>
                <span className="dm-butir-ck" aria-hidden>{ok ? <Check size={16} /> : null}</span>
                <span className="dm-butir-main">
                  <b>{x.judul}</b>
                  <span className="dm-butir-meta">
                    <TingkatChip tingkat={x.tingkat} jenis={b.jenis} />
                    {x.gawat && <span className="chip chip-danger"><Siren size={12} aria-hidden /> Gawat darurat</span>}
                    {x.faq > 0 && <span className="chip">{x.faq} tanya jawab</span>}
                    {(x.kasus > 0 || x.tilik > 0) && <span className="chip">{b.jenis === 'keterampilan' ? `${x.tilik} butir tilik` : `${x.kasus} soal kasus`}</span>}
                    {x.gambar > 0 && <span className="chip">{x.gambar} gambar</span>}
                    {soal.butir[x.id] > 0 && <span className="chip chip-brand">{soal.butir[x.id]} soal UKMPPD</span>}
                  </span>
                </span>
                {video.ada.has(x.id) && <VideoMark done={video.selesai.has(x.id)} />}
                <ChevronRight size={18} aria-hidden />
              </Link>
            </li>
          );
        })}
      </ul>
      <div className="dm-entry-nav">
        {sebelum ? <Link to={`${DM}/${sebelum.id}`} className="btn-secondary"><ArrowLeft size={16} aria-hidden /> {sebelum.judul}</Link> : <span />}
        {sesudah ? <Link to={`${DM}/${sesudah.id}`} className="btn-secondary">{sesudah.judul} <ArrowRight size={16} aria-hidden /></Link> : <span />}
      </div>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Pencarian
// ---------------------------------------------------------------------------
const norm = (s) => String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
export function Cari() {
  const [sp, setSp] = useSearchParams();
  const q = sp.get('q') || '';
  const { data, error, loading, reload } = useDmCari();
  const idx = useDmIndex();
  const video = useDmVideoMarks();
  const stase = useMemo(() => {
    const m = {};
    (idx.data?.stase || []).forEach((s) => s.bab.forEach((b) => { m[b.id] = s.singkatan; }));
    return m;
  }, [idx.data]);
  const hasil = useMemo(() => {
    const toks = norm(q).split(/\s+/).filter((t) => t.length > 1);
    if (!data || !toks.length) return [];
    const out = [];
    data.forEach((r) => {
      const j = norm(r.j); const i = norm(r.i); const ring = norm(r.r); const qs = norm(r.q.join(' | '));
      let skor = 0;
      for (const t of toks) {
        const s = (j.includes(t) ? (j.startsWith(t) ? 8 : 6) : 0) + (i.includes(t) ? 5 : 0) + (qs.includes(t) ? 3 : 0) + (ring.includes(t) ? 1 : 0);
        if (!s) { skor = 0; break; }
        skor += s;
      }
      if (skor) out.push({ r, skor });
    });
    return out.sort((a, b) => b.skor - a.skor).slice(0, 60);
  }, [data, q]);
  return (
    <div className="dm-cari">
      <nav className="dm-crumb" aria-label="Lokasi"><Link to={DM}>Catatan DM</Link><ChevronRight size={14} aria-hidden /><span>Cari</span></nav>
      <h1 className="page-title">Cari catatan</h1>
      <div className="dm-cari-form" role="search">
        <Search size={18} aria-hidden />
        <input className="input" type="search" autoFocus value={q} onChange={(ev) => setSp(ev.target.value ? { q: ev.target.value } : {}, { replace: true })} placeholder="Contoh: anafilaksis, jahit luka, epinefrin…" aria-label="Kata kunci" />
      </div>
      {loading && <PageLoader />}
      {error && <ErrorState onRetry={reload}>{error.message}</ErrorState>}
      {!loading && !error && q.trim().length > 1 && <p className="meta" aria-live="polite">{hasil.length} hasil untuk “{q}”</p>}
      {!loading && !error && q.trim().length > 1 && hasil.length === 0 && <EmptyState icon={Search} title="Belum ada yang cocok">Coba kata yang lebih umum, atau cek ejaan.</EmptyState>}
      <ul className="dm-hasil">
        {hasil.map(({ r }) => (
          <li key={`${r.b}/${r.e}`}>
            <Link to={`${DM}/${r.b}/${r.e}`} className="card-link dm-hasil-i">
              <span className="dm-hasil-h"><b>{r.j}</b>{video.ada.has(r.e) && <VideoMark done={video.selesai.has(r.e)} />}<span className="chip chip-brand">{stase[r.b] || r.b.toUpperCase()}</span></span>
              <small>{r.r.slice(0, 190)}{r.r.length > 190 ? '…' : ''}</small>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

// ---------------------------------------------------------------------------
// Peta SKDI: butir SKDI vs catatan yang sudah ada
// ---------------------------------------------------------------------------
export function Cakupan() {
  const { data, error, loading, reload } = useDmCakupan();
  const [profil, setProfil] = useState('standar');
  const [jenis, setJenis] = useState('p');
  const [pilih, setPilih] = useState('');
  const [status, setStatus] = useState('semua');
  const [q, setQ] = useState('');
  const kolom = profil === 'lengkap' ? 'sl' : profil === 'inti-saja' ? 'si' : 'st';
  const aktif = useMemo(() => new Set(data?.profil.find((x) => x.kode === profil)?.stase_aktif || []), [data, profil]);
  const rows = useMemo(() => (data ? data.baris.filter((r) => aktif.has(r[kolom] || r.st)) : []), [data, aktif, kolom]);
  const perStase = useMemo(() => {
    const m = new Map();
    rows.filter((r) => r.j === jenis).forEach((r) => {
      const k = r[kolom] || r.st;
      const o = m.get(k) || { total: 0, ada: 0 };
      o.total += 1; if (r.c) o.ada += 1;
      m.set(k, o);
    });
    return [...m.entries()].sort((a, b) => b[1].total - a[1].total);
  }, [rows, jenis, kolom]);
  const tampil = useMemo(() => {
    const t = norm(q);
    return rows.filter((r) => r.j === jenis && (!pilih || (r[kolom] || r.st) === pilih) && (status === 'semua' || (status === 'ada' ? r.c : !r.c)) && (!t || norm(r.n).includes(t) || norm(r.id).includes(t)));
  }, [rows, jenis, pilih, status, q, kolom]);
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const sum = rows.filter((r) => r.j === jenis);
  const ada = sum.filter((r) => r.c).length;
  return (
    <div className="dm-cakupan">
      <nav className="dm-crumb" aria-label="Lokasi"><Link to={DM}>Catatan DM</Link><ChevronRight size={14} aria-hidden /><span>Peta SKDI</span></nav>
      <header className="page-head">
        <h1 className="page-title">Peta SKDI</h1>
        <p className="page-sub">Setiap butir SKDI 2026 dan 2012 dipetakan ke stase. Pilih profil kampusmu untuk melihat butir yang berlaku, dan mana yang sudah punya catatan.</p>
      </header>
      <div className="dm-cak-ctl">
        <Segmented label="Profil stase" value={profil} onChange={(v) => { setProfil(v); setPilih(''); }} items={data.profil.map((x) => ({ value: x.kode, label: x.kode === 'inti-saja' ? 'Inti' : x.kode === 'lengkap' ? 'Lengkap' : 'Standar' }))} />
        <Segmented label="Jenis" value={jenis} onChange={(v) => { setJenis(v); setPilih(''); }} items={[{ value: 'p', label: 'Penyakit' }, { value: 'k', label: 'Keterampilan' }]} />
      </div>
      <p className="meta">{data.profil.find((x) => x.kode === profil)?.deskripsi}</p>
      <div className="card dm-cak-sum">
        <b>{ada}</b> dari <b>{sum.length}</b> {jenis === 'p' ? 'penyakit' : 'keterampilan'} sudah punya catatan ({sum.length ? Math.round((ada / sum.length) * 100) : 0}%).
        <ProgressBar value={ada} max={sum.length || 1} className="!h-2 mt-2" label="Cakupan catatan" />
      </div>
      <div className="dm-cak-stase" role="group" aria-label="Saring per stase">
        <button type="button" className={clsx('dm-pill', !pilih && 'is-on')} onClick={() => setPilih('')}>Semua</button>
        {perStase.map(([k, o]) => (
          <button type="button" key={k} className={clsx('dm-pill', pilih === k && 'is-on', o.ada === o.total && 'is-lengkap')} onClick={() => setPilih(pilih === k ? '' : k)} title={data.stase[k]}>
            {k} <small>{o.ada}/{o.total}</small>
          </button>
        ))}
      </div>
      <div className="dm-cari-form">
        <Search size={18} aria-hidden />
        <input className="input" type="search" value={q} onChange={(ev) => setQ(ev.target.value)} placeholder="Cari nama atau ID SKDI…" aria-label="Cari butir SKDI" />
        <Segmented label="Status" value={status} onChange={setStatus} items={[{ value: 'semua', label: 'Semua' }, { value: 'ada', label: 'Ada' }, { value: 'belum', label: 'Belum' }]} className="dm-status" />
      </div>
      <p className="meta" aria-live="polite">{tampil.length} butir ditampilkan</p>
      <ul className="dm-cak-list">
        {tampil.slice(0, 300).map((r) => (
          <li key={r.id} className={clsx(r.c ? 'is-ada' : 'is-belum')}>
            <span className="dm-cak-st" title={data.stase[r[kolom] || r.st]}>{r[kolom] || r.st}</span>
            <span className="dm-cak-n"><b>{r.n}</b><small>{r.id}{r.s && !r.s.startsWith('(') ? ` · ${r.s}` : ''}</small></span>
            <TingkatChip tingkat={r.tk} jenis={jenis === 'k' ? 'keterampilan' : 'penyakit'} />
            {r.gd ? <span className="chip chip-danger" title="Perkiraan gawat darurat dari kata kunci"><Siren size={12} aria-hidden /></span> : null}
            {r.c ? <Link to={`${DM}/${r.c}`} className="btn-secondary btn-sm">Buka</Link> : <span className="chip">Belum ada</span>}
          </li>
        ))}
      </ul>
      {tampil.length > 300 && <p className="meta">Menampilkan 300 pertama. Persempit dengan pencarian atau stase.</p>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Kartu ulang
// ---------------------------------------------------------------------------
function buatKartu(bab, butirId) {
  const out = [];
  bab.butir.filter((e) => !butirId || e.id === butirId).forEach((e) => {
    const k = butirKey(bab.id, e.id);
    e.bagian.forEach((s) => {
      if (s.key === 'faq') s.items.forEach((x, i) => out.push({ key: `${k}#f${i}`, judul: e.judul, q: x.q, a: x.a }));
      if (s.key === 'vinyet') s.tanya.forEach((x, i) => out.push({ key: `${k}#v${i}`, judul: e.judul, q: x.q, a: x.a, kasus: s.kasus }));
      if (s.key === 'skenario') s.tanya.forEach((x, i) => out.push({ key: `${k}#o${i}`, judul: e.judul, q: x.q, a: x.a, kasus: s.skenario }));
    });
  });
  return out;
}

export function KartuIndex() {
  const { data, error, loading, reload } = useDmIndex();
  const p = useProgres();
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const now = Date.now();
  return (
    <div className="dm-kartu-idx">
      <nav className="dm-crumb" aria-label="Lokasi"><Link to={DM}>Catatan DM</Link><ChevronRight size={14} aria-hidden /><span>Kartu ulang</span></nav>
      <header className="page-head">
        <h1 className="page-title">Kartu ulang</h1>
        <p className="page-sub">Pilih bab. Kartu yang kamu lupa muncul lagi besok, yang kamu ingat muncul 1, 3, 7, lalu 21 hari kemudian.</p>
      </header>
      {data.stase.map((s) => (
        <section key={s.kode} className="dm-kartu-st">
          <h2>{s.nama}</h2>
          <ul>
            {s.bab.map((b) => {
              const jumlah = jml(b.butir, (x) => x.faq + x.kasus + (x.tilik ? 0 : 0));
              const pref = `${b.id}/`;
              const ent = Object.entries(p.kartu).filter(([k]) => k.startsWith(pref));
              const jatuh = ent.filter(([, v]) => v.t <= now).length;
              const kuat = ent.filter(([, v]) => v.k >= 3).length;
              return (
                <li key={b.id}>
                  <Link to={`${DM}/kartu/${b.id}`} className="card-link dm-kartu-b">
                    <span className="dm-babno">{String(b.no).padStart(2, '0')}</span>
                    <span className="dm-babtxt"><b>{b.judul}</b><small>{jumlah} kartu · {kuat} dikuasai</small></span>
                    {jatuh > 0 && <span className="chip chip-warn">{jatuh} jatuh tempo</span>}
                  </Link>
                </li>
              );
            })}
          </ul>
        </section>
      ))}
    </div>
  );
}

export function KartuDek() {
  const { bab, butir } = useParams();
  const { data, error, loading, reload } = useDmBab(bab);
  const p = useProgres();
  const [sesi, setSesi] = useState(null);
  const [i, setI] = useState(0);
  const [buka, setBuka] = useState(false);
  const [hasil, setHasil] = useState({ ingat: 0, lupa: 0 });
  const kartu = useMemo(() => (data ? buatKartu(data, butir) : []), [data, butir]);
  useEffect(() => {
    if (!kartu.length || sesi) return;
    const now = Date.now();
    const st = (c) => p.kartu[c.key];
    const baru = kartu.filter((c) => !st(c));
    const jatuh = kartu.filter((c) => st(c) && st(c).t <= now);
    const acak = (a) => [...a].sort(() => Math.random() - 0.5);
    setSesi([...acak(jatuh), ...acak(baru).slice(0, 15)].slice(0, 25));
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kartu]);
  useEffect(() => {
    const f = (e) => {
      if (!sesi || i >= sesi.length) return;
      if (e.target instanceof HTMLElement && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === ' ' || e.key === 'Enter') { if (!buka) { e.preventDefault(); setBuka(true); } }
      else if (buka && (e.key === '1' || e.key === '2')) nilai(e.key === '2');
    };
    window.addEventListener('keydown', f);
    return () => window.removeEventListener('keydown', f);
  });
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  if (!sesi) return <PageLoader />;
  function nilai(ingat) {
    dmAct.kartu(sesi[i].key, ingat);
    setHasil((h) => ({ ingat: h.ingat + (ingat ? 1 : 0), lupa: h.lupa + (ingat ? 0 : 1) }));
    setBuka(false);
    setI(i + 1);
  }
  const selesai = i >= sesi.length;
  const c = sesi[i];
  return (
    <div className="dm-dek">
      <nav className="dm-crumb" aria-label="Lokasi"><Link to={`${DM}/kartu`}>Kartu ulang</Link><ChevronRight size={14} aria-hidden /><span>{data.judul}</span></nav>
      <h1 className="page-title">{data.judul}</h1>
      {sesi.length === 0 ? (
        <EmptyState icon={Check} title="Tidak ada kartu jatuh tempo">Semua kartu bab ini sudah kamu ulang. Kembali lagi besok, atau baca butirnya dulu.</EmptyState>
      ) : selesai ? (
        <div className="card dm-dek-akhir">
          <ClipboardCheck size={28} aria-hidden />
          <h2>Sesi selesai</h2>
          <p><b>{hasil.ingat}</b> kartu kamu ingat, <b>{hasil.lupa}</b> perlu diulang.</p>
          <div className="dm-entry-nav"><Link to={`${DM}/kartu`} className="btn-secondary">Pilih bab lain</Link><button type="button" className="btn-primary" onClick={() => { setSesi(null); setI(0); setHasil({ ingat: 0, lupa: 0 }); }}>Sesi baru</button></div>
        </div>
      ) : (
        <div className="dm-dek-kartu">
          <ProgressBar value={i} max={sesi.length} className="!h-2" label="Progres sesi" />
          <p className="meta">Kartu {i + 1} dari {sesi.length} · {c.judul}</p>
          <div className="card dm-kartu">
            {c.kasus && <p className="dm-kartu-kasus"><Teks text={c.kasus} /></p>}
            <p className="dm-kartu-q"><Teks text={c.q} /></p>
            {buka ? <div className="dm-kartu-a"><Teks text={c.a} /></div> : <button type="button" className="btn-primary" onClick={() => setBuka(true)}>Tampilkan jawaban <kbd>Spasi</kbd></button>}
          </div>
          {buka && (
            <div className="dm-nilai" role="group" aria-label="Seberapa ingat kamu?">
              <button type="button" className="btn-secondary" onClick={() => nilai(false)}>Lupa / salah <kbd>1</kbd></button>
              <button type="button" className="btn-primary" onClick={() => nilai(true)}><Check size={16} aria-hidden /> Ingat <kbd>2</kbd></button>
            </div>
          )}
        </div>
      )}
      <p className="meta"><BookOpenText size={14} aria-hidden className="mr-1 inline" />{polos(`${kartu.length} kartu di ${butir ? 'butir ini' : 'bab ini'}`)}</p>
    </div>
  );
}
