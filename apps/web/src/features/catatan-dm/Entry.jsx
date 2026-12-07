// Halaman satu butir (penyakit atau keterampilan): bagian bertipe, daftar isi lengket, tiga cara baca, tanda paham.
import clsx from 'clsx';
import { AlertTriangle, ArrowLeft, ArrowRight, Check, ChevronRight, ListTree, Siren } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import { ErrorState, PageLoader, Segmented } from '@/components/ui';
import { DM, butirKey, dmAct, useDmBab, useProgres } from './dmApi';
import { Alur, Blok, Faq, Jebakan, Langkah, Ringkasan, Skenario, Sumber, Tilik, Vinyet } from './Interaktif';
import { SumberProvider, Teks } from './Markup';
import { TingkatChip, tingkatInfo } from './Tingkat';

export const MODE = [
  { value: 'lengkap', label: 'Lengkap' },
  { value: 'cepat', label: 'Cepat' },
  { value: 'hafalan', label: 'Hafalan' },
];
const CEPAT = new Set(['ringkasan', 'banding', 'tatalaksana', 'langkah', 'tilik', 'jebakan', 'faq', 'alur', 'skenario']);
const NAMA = {
  ringkasan: 'Ringkasan', stase: 'Di stase', vinyet: 'Kasus', faq: 'Tanya jawab', jebakan: 'Jebakan', tilik: 'Tilik OSCE',
  skenario: 'Skenario OSCE', sumber: 'Sumber', terkait: 'Terkait', langkah: 'Langkah',
};

function Bagian({ sec, idx, e, k, mode }) {
  const hafalan = mode === 'hafalan';
  const id = `s-${idx}`;
  let isi = null;
  switch (sec.key) {
    case 'ringkasan': isi = <Ringkasan items={sec.items} hafalan={hafalan} />; break;
    case 'stase': case 'terkait': isi = sec.teks.split('\n\n').map((p, i) => <p key={i} className="dm-p"><Teks text={p} /></p>); break;
    case 'faq': isi = <Faq items={sec.items} k={k} hafalan={hafalan} />; break;
    case 'jebakan': isi = <Jebakan items={sec.items} />; break;
    case 'vinyet': isi = <Vinyet sec={sec} k={k} hafalan={hafalan} />; break;
    case 'skenario': isi = <Skenario sec={sec} k={k} />; break;
    case 'tilik': isi = <Tilik sec={sec} k={k} />; break;
    case 'sumber': isi = <Sumber items={sec.items} />; break;
    case 'langkah':
      isi = (
        <>
          {sec.langkah?.length > 0 && <Langkah items={sec.langkah} k={k} />}
          {(sec.blok || []).map((b, i) => <Blok key={i} b={b} hafalan={hafalan} />)}
        </>
      );
      break;
    default: isi = (sec.blok || []).map((b, i) => <Blok key={i} b={b} hafalan={hafalan} jenis={sec.key} />);
  }
  void e;
  return (
    <section id={id} className={clsx('dm-sec', `dm-sec-${sec.key}`)} aria-labelledby={`${id}-h`}>
      <h2 id={`${id}-h`}>{sec.judul}</h2>
      {isi}
    </section>
  );
}

function useScrollSpy(ids) {
  const [aktif, setAktif] = useState(ids[0] || '');
  useEffect(() => {
    let raf = 0;
    const hitung = () => {
      raf = 0;
      let cur = ids[0] || '';
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 150) cur = id; });
      setAktif(cur);
    };
    const onScroll = () => { if (!raf) raf = requestAnimationFrame(hitung); };
    hitung();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    return () => { window.removeEventListener('scroll', onScroll); window.removeEventListener('resize', onScroll); if (raf) cancelAnimationFrame(raf); };
  }, [ids]);
  return aktif;
}

export default function Entry() {
  const { bab, butir } = useParams();
  const nav = useNavigate();
  const { data, error, loading, reload } = useDmBab(bab);
  const p = useProgres();
  const mode = p.mode || 'lengkap';
  const e = useMemo(() => data?.butir.find((x) => x.id === butir), [data, butir]);
  const idxE = data ? data.butir.findIndex((x) => x.id === butir) : -1;
  const k = butirKey(bab, butir);
  useEffect(() => { if (e) dmAct.terakhir(k); }, [e, k]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [bab, butir]);

  const secs = useMemo(() => {
    if (!e) return [];
    return e.bagian.map((s, i) => ({ s, i })).filter(({ s }) => {
      if (s.key === 'gambar') return (s.blok || []).some((b) => b.t === 'img');
      if (mode === 'cepat') return CEPAT.has(s.key);
      return true;
    });
  }, [e, mode]);
  const ids = useMemo(() => secs.map(({ i }) => `s-${i}`), [secs]);
  const aktif = useScrollSpy(ids);

  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  if (!e) return <ErrorState>Butir catatan tidak ditemukan.</ErrorState>;
  const sumber = e.bagian.find((s) => s.key === 'sumber')?.items || [];
  const sebelum = idxE > 0 ? data.butir[idxE - 1] : null;
  const sesudah = idxE < data.butir.length - 1 ? data.butir[idxE + 1] : null;
  const paham = !!p.paham[k];
  const info = tingkatInfo(e.meta.tingkat || e.meta.skdi2012, e.jenis);

  return (
    <SumberProvider value={sumber}>
      <article className="dm-entry">
        <nav className="dm-crumb" aria-label="Lokasi">
          <Link to={DM}>Catatan DM</Link><ChevronRight size={14} aria-hidden />
          <Link to={`${DM}/${bab}`}>{bab.toUpperCase()}</Link><ChevronRight size={14} aria-hidden />
          <span aria-current="page">{e.judul}</span>
        </nav>

        <header className="dm-entry-head card">
          <div className="dm-entry-chips">
            <span className="chip chip-brand">{e.jenis === 'keterampilan' ? 'Keterampilan' : 'Penyakit'}</span>
            <TingkatChip tingkat={e.meta.tingkat || e.meta.skdi2012} jenis={e.jenis} />
            {e.meta.skdi2026 && <span className="chip" title="Kategori SKDI 2026">SKDI 2026: {e.meta.skdi2026}</span>}
            {e.gawat && <span className="chip chip-danger"><Siren size={12} aria-hidden /> Gawat darurat</span>}
            {e.sistem && <span className="chip">{e.sistem}</span>}
            {e.meta.id && <span className="chip dm-id">{e.meta.id}</span>}
          </div>
          <h1 className="page-title">{e.judul}</h1>
          {info && <p className="meta">{info}</p>}
          {e.catatan?.length > 0 && <div className="dm-catatan">{e.catatan.map((c, i) => <p key={i}><Teks text={c} /></p>)}</div>}
          <div className="dm-entry-tools">
            <Segmented label="Cara membaca" items={MODE} value={mode} onChange={dmAct.mode} className="dm-mode" />
            <button type="button" className={clsx('btn-sm', paham ? 'btn-primary' : 'btn-secondary')} aria-pressed={paham} onClick={() => dmAct.paham(k, !paham)}>
              <Check size={16} aria-hidden /> {paham ? 'Sudah paham' : 'Tandai paham'}
            </button>
          </div>
          <p className="meta dm-mode-note">
            {mode === 'lengkap' && 'Semua bagian ditampilkan. Pakai Hafalan untuk menguji diri.'}
            {mode === 'cepat' && 'Hanya inti: ringkasan, banding, tatalaksana, jebakan, dan tanya jawab. Cocok untuk mengulang sebelum jaga atau ujian.'}
            {mode === 'hafalan' && 'Jawaban, kolom tabel, dan ringkasan disamarkan. Ketuk bagian yang tertutup untuk membukanya setelah kamu mencoba mengingat.'}
          </p>
        </header>

        <div className="dm-entry-grid">
          <aside className="dm-toc" aria-label="Daftar isi butir">
            <p className="dm-toc-t"><ListTree size={14} aria-hidden /> Isi</p>
            <ul>
              {secs.map(({ s, i }) => (
                <li key={i}><a href={`#s-${i}`} className={clsx(aktif === `s-${i}` && 'is-aktif')} onClick={(ev) => { ev.preventDefault(); document.getElementById(`s-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>{NAMA[s.key] && s.key !== 'umum' && s.key !== 'banding' && s.key !== 'klinis' && s.key !== 'alur' && s.key !== 'tatalaksana' ? NAMA[s.key] : s.judul}</a></li>
              ))}
            </ul>
          </aside>
          <div className="dm-entry-body">
            {secs.length === 0 && <p className="meta">Bagian ini belum memiliki isi pada mode ini.</p>}
            {secs.map(({ s, i }) => <Bagian key={i} sec={s} idx={i} e={e} k={k} mode={mode} />)}
            {e.bagian.length === 0 && !e.catatan?.length && <p className="meta"><AlertTriangle size={14} aria-hidden /> Butir ini belum punya isi.</p>}

            <footer className="dm-entry-foot card">
              <button type="button" className={clsx(paham ? 'btn-primary' : 'btn-secondary')} aria-pressed={paham} onClick={() => dmAct.paham(k, !paham)}><Check size={16} aria-hidden /> {paham ? 'Sudah paham' : 'Tandai sudah paham'}</button>
              <div className="dm-entry-nav">
                {sebelum ? <Link to={`${DM}/${bab}/${sebelum.id}`} className="btn-secondary"><ArrowLeft size={16} aria-hidden /> {sebelum.judul}</Link> : <span />}
                {sesudah ? <Link to={`${DM}/${bab}/${sesudah.id}`} className="btn-primary">{sesudah.judul} <ArrowRight size={16} aria-hidden /></Link>
                  : <button type="button" className="btn-primary" onClick={() => nav(`${DM}/${bab}`)}>Kembali ke bab</button>}
              </div>
            </footer>
          </div>
        </div>
      </article>
    </SumberProvider>
  );
}
export { Alur };
