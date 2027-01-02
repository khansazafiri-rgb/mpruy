// Halaman satu butir (penyakit atau keterampilan), bergaya catatan eksklusif PA/PK:
// tiap bagian dalam kartunya sendiri, daftar isi bernomor, target kompetensi SKDI, maskot, dan uji-diri.
import clsx from 'clsx';
import { AlertTriangle, ArrowLeft, Check, ChevronRight, Layers, ListTree, Siren } from 'lucide-react';
import { useEffect, useMemo, useState } from 'react';
import { Link, useParams } from 'react-router-dom';
import MascotTip from '@/components/MascotTip';
import { ErrorState, Modal, PageLoader, Segmented } from '@/components/ui';
import VideoSection, { VideoSkeleton } from '@/features/video/VideoSection';
import { DM, butirKey, dmAct, useDmBab, useDmGlosarium, useDmIndex, useDmVideoMarks, useDmVideos, useProgres } from './dmApi';
import { Alur, Blok, Faq, Jebakan, Langkah, Ringkasan, Skenario, Sumber, Tilik, Vinyet } from './Interaktif';
import Kompetensi from './Kompetensi';
import { AlatBagian, LatihanSingkat } from './Latihan.jsx';
import { SoalUkmppd, useSoalBab } from './SoalUkmppd';
import { GlosProvider, SumberProvider, Teks, useGlosarium } from './Markup';
import { tingkatBaku } from './skdi';
import { TingkatChip, tingkatInfo } from './Tingkat';

export const MODE = [
  { value: 'lengkap', label: 'Lengkap' },
  { value: 'cepat', label: 'Cepat' },
  { value: 'hafalan', label: 'Hafalan' },
];
const CEPAT = new Set(['ringkasan', 'banding', 'tatalaksana', 'langkah', 'tilik', 'jebakan', 'faq', 'alur', 'skenario']);
const NAMA = {
  ringkasan: 'Inti dalam 5 poin', stase: 'Yang akan kamu temui di stase', vinyet: 'Latihan kasus', faq: 'Tanya jawab', jebakan: 'Jebakan dan high-yield',
  latihan: 'Latihan singkat', ukmppd: 'Soal UKMPPD', tilik: 'Daftar tilik OSCE', skenario: 'Simulasi stasiun OSCE', sumber: 'Sumber', terkait: 'Terkait di stase lain',
};
// Penanda bagian (chip di kepala kartu): membantu memilih mana yang dibaca dulu.
const TANDA = {
  ringkasan: { e: '⭐', l: 'Baca dulu', c: 'chip-warn' },
  banding: { e: '🧩', l: 'Bisa ditebak', c: 'chip-info' },
  alur: { e: '🧭', l: 'Interaktif', c: 'chip-info' },
  tatalaksana: { e: '💊', l: 'Sering ditanya', c: 'chip-brand' },
  latihan: { e: '🎯', l: 'Soal ringan, bukan ujian', c: 'chip-warn' },
  ukmppd: { e: '📝', l: 'Latihan ujian', c: 'chip-brand' },
  vinyet: { e: '🧠', l: 'Uji diri', c: 'chip-brand' },
  faq: { e: '🧠', l: 'Uji diri', c: 'chip-brand' },
  jebakan: { e: '⚠️', l: 'Sering menjebak', c: 'chip-danger' },
  langkah: { e: '✋', l: 'Latih langkahnya', c: 'chip-info' },
  tilik: { e: '🩺', l: 'OSCE', c: 'chip-brand' },
  skenario: { e: '🩺', l: 'OSCE', c: 'chip-brand' },
};
const judulOf = (s) => (['umum', 'banding', 'klinis', 'alur', 'tatalaksana', 'langkah', 'gambar'].includes(s.key) ? s.judul : NAMA[s.key] || s.judul);

function Isi({ sec, k, mode, e, tingkat }) {
  const hafalan = mode === 'hafalan';
  switch (sec.key) {
    case 'latihan': return <LatihanSingkat e={e} tingkat={tingkat} />;
    case 'ringkasan': return <Ringkasan items={sec.items} hafalan={hafalan} />;
    case 'stase': case 'terkait':
      return <div className="pa-box pa-box-info"><div className="pa-rich">{sec.teks.split('\n\n').map((p, i) => <p key={i}><Teks text={p} /></p>)}</div></div>;
    case 'faq': return <Faq items={sec.items} k={k} hafalan={hafalan} />;
    case 'jebakan': return <Jebakan items={sec.items} />;
    case 'vinyet': return <Vinyet sec={sec} k={k} hafalan={hafalan} />;
    case 'skenario': return <Skenario sec={sec} k={k} />;
    case 'tilik': return <Tilik sec={sec} k={k} />;
    case 'sumber': return <Sumber items={sec.items} />;
    case 'langkah':
      return (
        <>
          {sec.langkah?.length > 0 && <Langkah items={sec.langkah} k={k} />}
          {(sec.blok || []).map((b, i) => <Blok key={i} b={b} hafalan={hafalan} />)}
        </>
      );
    default: return (sec.blok || []).map((b, i) => <Blok key={i} b={b} hafalan={hafalan} jenis={sec.key} />);
  }
}

// Maskot menemani bagian tertentu (sekali per butir), supaya cara belajarnya jelas. Selalu dirender sebagai komponen
// (bukan dipanggil sebagai fungsi): plugin dwibahasa menyisipkan hook ke komponen yang berisi teks.
function Pemandu({ sk, mode }) {
  if (sk === 'vinyet') return <MascotTip mascot="kila" mood="think" size={60}>Baca kasusnya, tulis tebakanmu dulu, baru buka jawabannya. Menebak lalu salah justru bikin lebih ingat.</MascotTip>;
  if (sk === 'banding' && mode !== 'hafalan') return <MascotTip mascot="nilo" mood="talk" size={60}>Tabel ini bisa jadi kuis: tekan <b>Uji dirimu</b>, lalu tebak isi tiap sel sebelum membukanya.</MascotTip>;
  if (sk === 'latihan') return <MascotTip mascot="kori" mood="happy" size={60}>Pemanasan dulu yuk! Soal-soal ringan ini dibuat dari isi catatan di atas. Salah tidak apa-apa, pembahasannya langsung muncul.</MascotTip>;
  if (sk === 'tilik') return <MascotTip mascot="kori" mood="happy" size={60}>Latih bareng teman: satu jadi penguji, nyalakan pencatat waktu, centang yang dikerjakan dengan benar.</MascotTip>;
  return null;
}

function Toc({ secs, aktif, onPick }) {
  return (
    <ol className="pa-toc-list">
      {secs.map(({ s, i }, n) => (
        <li key={i}>
          <a href={`#s-${i}`} className={clsx(aktif === `s-${i}` && 'is-on')} aria-current={aktif === `s-${i}` ? 'location' : undefined}
            onClick={(ev) => { ev.preventDefault(); onPick?.(); document.getElementById(`s-${i}`)?.scrollIntoView({ behavior: 'smooth', block: 'start' }); }}>
            <span className="pa-toc-n">{n + 1}</span>
            <span>{judulOf(s)}</span>
          </a>
        </li>
      ))}
    </ol>
  );
}

function useScrollSpy(ids) {
  const [aktif, setAktif] = useState(ids[0] || '');
  useEffect(() => {
    let raf = 0;
    const hitung = () => {
      raf = 0;
      let cur = ids[0] || '';
      ids.forEach((id) => { const el = document.getElementById(id); if (el && el.getBoundingClientRect().top <= 170) cur = id; });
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
  const { data, error, loading, reload } = useDmBab(bab);
  const idx = useDmIndex().data;
  const videos = useDmVideos(butir);
  const adaVideo = useDmVideoMarks().ada.has(butir);
  const p = useProgres();
  const mode = p.mode || 'lengkap';
  const [tocOpen, setTocOpen] = useState(false);
  const e = useMemo(() => data?.butir.find((x) => x.id === butir), [data, butir]);
  const idxE = data ? data.butir.findIndex((x) => x.id === butir) : -1;
  const soal = useSoalBab(bab).butir[butir] || 0;
  const k = butirKey(bab, butir);
  useEffect(() => { if (e) dmAct.terakhir(k); }, [e, k]);
  useEffect(() => { window.scrollTo({ top: 0 }); }, [bab, butir]);

  const secs = useMemo(() => {
    if (!e) return [];
    const list = e.bagian.map((s, i) => ({ s, i })).filter(({ s }) => {
      if (s.key === 'gambar') return (s.blok || []).some((b) => b.t === 'img');
      if (mode === 'cepat') return CEPAT.has(s.key);
      return true;
    });
    // Latihan singkat (dibangun dari isi catatan) disisipkan sebelum kasus/tanya jawab/sumber.
    const at = ['vinyet', 'skenario', 'faq', 'jebakan', 'sumber'].map((key) => list.findIndex(({ s }) => s.key === key)).find((x) => x >= 0);
    const tambahan = [{ s: { key: 'latihan', judul: 'Latihan singkat' }, i: 'latihan' }];
    if (soal > 0) tambahan.push({ s: { key: 'ukmppd', judul: 'Soal UKMPPD' }, i: 'ukmppd' });
    list.splice(at ?? list.length, 0, ...tambahan);
    return list;
  }, [e, mode, soal]);
  const ids = useMemo(() => secs.map(({ i }) => `s-${i}`), [secs]);
  const aktif = useScrollSpy(ids);
  const glosData = useDmGlosarium().data;
  const glos = useGlosarium(glosData, k);

  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  if (!e) return <ErrorState>Butir catatan tidak ditemukan.</ErrorState>;

  const stase = idx?.stase.find((s) => s.bab.some((b) => b.id === bab));
  const babIdx = stase?.bab.find((b) => b.id === bab);
  const xIdx = babIdx?.butir.find((x) => x.id === butir);
  const tingkat = tingkatBaku({ ...(xIdx || {}), tingkat: e.meta.tingkat || e.meta.skdi2012 || xIdx?.tingkat, gawat: e.gawat }, e.jenis);
  const sumber = e.bagian.find((s) => s.key === 'sumber')?.items || [];
  const sebelum = idxE > 0 ? data.butir[idxE - 1] : null;
  const sesudah = idxE < data.butir.length - 1 ? data.butir[idxE + 1] : null;
  const paham = !!p.paham[k];
  const info = tingkatInfo(e.meta.tingkat || e.meta.skdi2012, e.jenis);
  const tampil = new Set(secs.map(({ i }) => i));
  const pemandu = new Set();

  return (
    <SumberProvider value={sumber}>
      <GlosProvider value={glos}>
      <article className="pa-chapter dm-entry">
        <nav className="pa-bar" aria-label="Lokasi">
          <Link to={DM} className="pa-bar-l">Catatan DM</Link>
          {stase && <><ChevronRight size={14} aria-hidden className="pa-bar-sep" /><Link to={`${DM}/stase/${stase.kode.toLowerCase()}`} className="pa-bar-l">{stase.singkatan}</Link></>}
          <ChevronRight size={14} aria-hidden className="pa-bar-sep" />
          <Link to={`${DM}/${bab}`} className="pa-bar-t">{babIdx?.judul || bab.toUpperCase()}</Link>
        </nav>

        <header className="pa-chap-head">
          <Link to={`${DM}/${bab}`} className="pa-back"><ArrowLeft size={16} aria-hidden /> Semua butir bab ini</Link>
          <p className="eyebrow mt-3">{e.jenis === 'keterampilan' ? 'Keterampilan klinis' : 'Penyakit'}{stase ? ` · ${stase.nama}` : ''}</p>
          <h1 className="page-title">{e.judul}</h1>
          <div className="dm-entry-chips">
            <TingkatChip tingkat={e.meta.tingkat || e.meta.skdi2012 || tingkat} jenis={e.jenis} />
            {e.gawat && <span className="chip chip-danger"><Siren size={12} aria-hidden /> Gawat darurat</span>}
            {e.meta.skdi2026 && <span className="chip" title="Kategori SKDI 2026">SKDI 2026: {e.meta.skdi2026}</span>}
            {e.sistem && !e.sistem.startsWith('(') && <span className="chip">{e.sistem}</span>}
            {e.meta.id && <span className="chip dm-id">{e.meta.id}</span>}
          </div>
          {info && <p className="page-lead dm-info">{info}</p>}
        </header>

        {videos ? <VideoSection key={butir} videos={videos} place={stase?.nama || 'Catatan DM'} notesId="isi-catatan" mascot={e.jenis === 'keterampilan' ? 'nilo' : 'kila'} /> : adaVideo && <VideoSkeleton />}

        <Kompetensi e={e} k={k} tingkat={tingkat} ke={(i) => tampil.has(i)} />

        {e.catatan?.length > 0 && <aside className="pa-box pa-box-gold"><p className="pa-box-h"><span aria-hidden>📌</span> Catatan penyusun</p><div className="pa-rich">{e.catatan.map((c, i) => <p key={i}><Teks text={c} /></p>)}</div></aside>}

        <div className="pa-depth">
          <p className="meta">Cara membaca</p>
          <Segmented label="Cara membaca" items={MODE} value={mode} onChange={dmAct.mode} />
          <p className="meta dm-mode-note">
            {mode === 'lengkap' && 'Semua bagian. Cocok untuk belajar pertama kali.'}
            {mode === 'cepat' && 'Hanya inti: ringkasan, banding, tatalaksana, jebakan, dan tanya jawab. Cocok sebelum jaga atau ujian.'}
            {mode === 'hafalan' && 'Jawaban dan isi tabel ditutup. Coba ingat dulu, lalu ketuk untuk membuka.'}
          </p>
        </div>

        <div className="pa-mtoc">
          <button type="button" className="btn-secondary btn-sm" onClick={() => setTocOpen(true)}><ListTree size={16} aria-hidden /> Daftar isi</button>
          <span className="meta pa-mtoc-now">{judulOf(secs.find(({ i }) => `s-${i}` === aktif)?.s || secs[0]?.s || { judul: '' })}</span>
        </div>
        {tocOpen && <Modal open size="md" title="Daftar isi" onClose={() => setTocOpen(false)}><Toc secs={secs} aktif={aktif} onPick={() => setTocOpen(false)} /></Modal>}

        <div id="isi-catatan" className="pa-layout dm-isi">
          <nav className="pa-toc" aria-label="Daftar isi butir">
            <p className="pa-toc-h">Daftar isi</p>
            <Toc secs={secs} aktif={aktif} />
          </nav>
          <div className="pa-parts">
            {secs.length === 0 && <p className="meta">Bagian ini belum memiliki isi pada mode ini.</p>}
            {secs.map(({ s, i }, n) => {
              const tanda = TANDA[s.key];
              const pandu = !pemandu.has(s.key) && ['vinyet', 'banding', 'tilik', 'latihan'].includes(s.key);
              if (pandu) pemandu.add(s.key);
              return (
                <section key={i} id={`s-${i}`} className={clsx('pa-part dm-part', `dm-sec-${s.key}`)} aria-labelledby={`s-${i}-h`}>
                  <header className="pa-part-head">
                    <div className="pa-part-title">
                      <span className="pa-part-n" aria-hidden>{n + 1}</span>
                      <h2 id={`s-${i}-h`} className="section-title">{judulOf(s)}</h2>
                    </div>
                    {tanda && <div className="pa-part-chips"><span className={clsx('chip', tanda.c)}><span aria-hidden>{tanda.e}</span> {tanda.l}</span></div>}
                  </header>
                  <div className="pa-part-body">
                    {pandu && <Pemandu sk={s.key} mode={mode} />}
                    {s.key === 'ukmppd' ? <SoalUkmppd key={butir} bab={bab} butir={butir} jumlah={soal} /> : <Isi sec={s} k={k} mode={mode} e={e} tingkat={tingkat} />}
                    {s.key !== 'latihan' && s.key !== 'ukmppd' && <AlatBagian sec={s} judulButir={e.judul} k={k} />}
                  </div>
                </section>
              );
            })}
            {e.bagian.length === 0 && !e.catatan?.length && <p className="meta"><AlertTriangle size={14} aria-hidden /> Butir ini belum punya isi.</p>}

            <section className="pa-end" aria-label="Langkah berikutnya">
              {paham
                ? <MascotTip mascot="nilo" mood="cheer" size={72}>Butir ini sudah kamu pahami. Kunci ingatanmu dengan kartu ulang, lalu lanjut ke butir berikutnya.</MascotTip>
                : <MascotTip mascot="kila" mood="happy" size={72}>Sudah selesai membaca? Tandai paham, lalu centang target kompetensi di bawah ini yang sudah benar-benar kamu kuasai.</MascotTip>}
              <Kompetensi e={e} k={k} tingkat={tingkat} ke={(i) => tampil.has(i)} terbuka />
              <div className="pa-soal-actions">
                <button type="button" className={clsx(paham ? 'btn-primary' : 'btn-secondary')} aria-pressed={paham} onClick={() => dmAct.paham(k, !paham)}><Check size={16} aria-hidden /> {paham ? 'Sudah paham' : 'Tandai sudah paham'}</button>
                <Link to={`${DM}/kartu/${bab}/${butir}`} className="btn-secondary"><Layers size={16} aria-hidden /> Kartu ulang butir ini</Link>
              </div>
            </section>
            <nav className="pa-pager" aria-label="Butir lain">
              {sebelum ? <Link to={`${DM}/${bab}/${sebelum.id}`} className="card-link"><span className="meta">Sebelumnya</span><b>{sebelum.judul}</b></Link> : <span />}
              {sesudah ? <Link to={`${DM}/${bab}/${sesudah.id}`} className="card-link is-next"><span className="meta">Berikutnya</span><b>{sesudah.judul}</b></Link> : <Link to={`${DM}/${bab}`} className="card-link is-next"><span className="meta">Selesai</span><b>Kembali ke bab</b></Link>}
            </nav>
          </div>
        </div>
      </article>
      </GlosProvider>
    </SumberProvider>
  );
}
export { Alur };
