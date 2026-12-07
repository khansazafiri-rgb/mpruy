// Permainan belajar Catatan DM: latihan singkat pilihan ganda, pasangkan, urutkan langkah, dan flashcard per bagian.
// Semua dibangun otomatis dari isi catatan (lihat latihan.js); bukan simulasi ujian.
import clsx from 'clsx';
import { ArrowRight, Check, Layers, ListOrdered, Puzzle, RotateCcw, X } from 'lucide-react';
import { useMemo, useState } from 'react';
import FlashcardDeck from '@/components/FlashcardDeck';
import MascotTip from '@/components/MascotTip';
import { acak, barisLabel, buatLatihan, kartuBagian, langkahUrut } from './latihan';
import { polos } from './teks';

// ---------------------------------------------------------------------------
// Latihan singkat: satu soal per layar, umpan balik langsung, skor di akhir
// ---------------------------------------------------------------------------
export function LatihanSingkat({ e, tingkat }) {
  const [putaran, setPutaran] = useState(0);
  const soal = useMemo(() => buatLatihan(e, tingkat, String(putaran)), [e, tingkat, putaran]);
  const [i, setI] = useState(0);
  const [pilih, setPilih] = useState(null);
  const [skor, setSkor] = useState(0);
  if (!soal.length) return <p className="meta">Belum ada latihan otomatis untuk butir ini.</p>;
  const selesai = i >= soal.length;
  const ulang = () => { setPutaran(putaran + 1); setI(0); setPilih(null); setSkor(0); };
  if (selesai) {
    const pct = Math.round((skor / soal.length) * 100);
    return (
      <div className="dm-quiz dm-quiz-end">
        <p className="dm-quiz-skor"><b>{skor}</b>/{soal.length} benar</p>
        {pct >= 80
          ? <MascotTip mascot="nilo" mood="cheer" size={64}>Keren! {pct}% benar. Kamu sudah siap untuk soal yang lebih sulit.</MascotTip>
          : <MascotTip mascot="kila" mood="think" size={64}>{pct}% benar. Baca lagi bagian yang tadi salah, lalu coba putaran baru (soal dan pilihannya diacak ulang).</MascotTip>}
        <button type="button" className="btn-primary" onClick={ulang}><RotateCcw size={16} aria-hidden /> Putaran baru</button>
      </div>
    );
  }
  const q = soal[i];
  const jawab = (o) => { if (pilih) return; setPilih(o); if (o === q.benar) setSkor(skor + 1); };
  return (
    <div className="dm-quiz">
      <div className="dm-quiz-top">
        <span className="chip">{q.jenis}</span>
        <span className="meta">Soal {i + 1} dari {soal.length} · skor {skor}</span>
      </div>
      <div className="dm-quiz-bar" aria-hidden><span style={{ width: `${(i / soal.length) * 100}%` }} /></div>
      <p className="dm-quiz-q">{q.tanya}</p>
      <ul className="dm-quiz-opsi">
        {q.opsi.map((o, k) => {
          const st = pilih && (o === q.benar ? 'is-benar' : o === pilih ? 'is-salah' : 'is-redup');
          return (
            <li key={o}>
              <button type="button" className={clsx('dm-opsi', st)} disabled={!!pilih} onClick={() => jawab(o)}>
                <span className="dm-opsi-k" aria-hidden>{pilih && o === q.benar ? <Check size={15} /> : pilih && o === pilih ? <X size={15} /> : String.fromCharCode(65 + k)}</span>
                <span>{o}</span>
              </button>
            </li>
          );
        })}
      </ul>
      {pilih && (
        <div className={clsx('dm-quiz-fb', pilih === q.benar ? 'is-benar' : 'is-salah')} role="status">
          <p className="font-semibold">{pilih === q.benar ? 'Benar!' : `Belum tepat. Jawabannya: ${q.benar}.`}</p>
          {q.bahas && <p>{q.bahas}</p>}
          <button type="button" className="btn-primary btn-sm" onClick={() => { setI(i + 1); setPilih(null); }}>{i + 1 < soal.length ? 'Soal berikutnya' : 'Lihat skor'} <ArrowRight size={15} aria-hidden /></button>
        </div>
      )}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Pasangkan: ketuk label, lalu ketuk isinya
// ---------------------------------------------------------------------------
export function Pasangkan({ rows, seed }) {
  const [putaran, setPutaran] = useState(0);
  const isi = useMemo(() => acak(rows.map((r, i) => ({ i, x: r.isi })), `${seed}${putaran}`), [rows, seed, putaran]);
  const [aktif, setAktif] = useState(null);
  const [cocok, setCocok] = useState({});
  const [salah, setSalah] = useState(null);
  const [keliru, setKeliru] = useState(0);
  const n = Object.keys(cocok).length;
  const ambil = (j) => {
    if (aktif == null || cocok[aktif]) return;
    if (j === aktif) { setCocok({ ...cocok, [j]: true }); setAktif(null); } else { setSalah(j); setKeliru(keliru + 1); setTimeout(() => setSalah(null), 600); }
  };
  return (
    <div className="dm-game">
      <p className="dm-game-h"><Puzzle size={16} aria-hidden /> Pasangkan: ketuk judul di kiri, lalu isinya di kanan</p>
      <div className="dm-pair">
        <ul className="dm-pair-l">
          {rows.map((r, i) => (
            <li key={i}><button type="button" className={clsx('dm-pair-btn', cocok[i] && 'is-ok', aktif === i && 'is-on')} disabled={!!cocok[i]} aria-pressed={aktif === i} onClick={() => setAktif(i)}>{r.label}</button></li>
          ))}
        </ul>
        <ul className="dm-pair-r">
          {isi.map((x) => (
            <li key={x.i}><button type="button" className={clsx('dm-pair-btn is-isi', cocok[x.i] && 'is-ok', salah === x.i && 'is-no')} disabled={!!cocok[x.i]} onClick={() => ambil(x.i)}>
              {cocok[x.i] && <b className="dm-pair-tag">{rows[x.i].label}</b>}{polos(x.x)}
            </button></li>
          ))}
        </ul>
      </div>
      {n === rows.length
        ? <MascotTip mascot="nilo" mood="cheer" size={56}>Semua pasangan benar{keliru ? ` (${keliru} kali keliru)` : ' tanpa keliru'}!</MascotTip>
        : <p className="meta">{n}/{rows.length} pasangan · {keliru} keliru</p>}
      {n > 0 && <button type="button" className="btn-ghost btn-sm" onClick={() => { setPutaran(putaran + 1); setCocok({}); setAktif(null); setKeliru(0); }}><RotateCcw size={14} aria-hidden /> Ulangi</button>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Urutkan: ketuk langkah sesuai urutan yang benar
// ---------------------------------------------------------------------------
export function Urutkan({ steps, seed }) {
  const [putaran, setPutaran] = useState(0);
  const acakan = useMemo(() => acak(steps.map((x, i) => ({ i, x })), `${seed}${putaran}`), [steps, seed, putaran]);
  const [sudah, setSudah] = useState([]);
  const [salah, setSalah] = useState(null);
  const [keliru, setKeliru] = useState(0);
  const ketuk = (i) => {
    if (i === sudah.length) setSudah([...sudah, i]);
    else { setSalah(i); setKeliru(keliru + 1); setTimeout(() => setSalah(null), 600); }
  };
  const beres = sudah.length === steps.length;
  return (
    <div className="dm-game">
      <p className="dm-game-h"><ListOrdered size={16} aria-hidden /> Urutkan: ketuk langkah sesuai urutan yang benar</p>
      {sudah.length > 0 && (
        <ol className="dm-urut-ok">{sudah.map((i) => <li key={i}><span className="pa-chain-n" aria-hidden>{i + 1}</span><span>{polos(steps[i])}</span></li>)}</ol>
      )}
      {!beres && (
        <ul className="dm-urut-pool">
          {acakan.filter((x) => !sudah.includes(x.i)).map((x) => (
            <li key={x.i}><button type="button" className={clsx('dm-pair-btn is-isi', salah === x.i && 'is-no')} onClick={() => ketuk(x.i)}>{polos(x.x)}</button></li>
          ))}
        </ul>
      )}
      {beres
        ? <MascotTip mascot="nilo" mood="cheer" size={56}>Urutannya benar{keliru ? `, dengan ${keliru} kali keliru` : ' tanpa keliru'}. Mantap!</MascotTip>
        : <p className="meta">Langkah ke-{sudah.length + 1} dari {steps.length} · {keliru} keliru</p>}
      {sudah.length > 0 && <button type="button" className="btn-ghost btn-sm" onClick={() => { setPutaran(putaran + 1); setSudah([]); setKeliru(0); }}><RotateCcw size={14} aria-hidden /> Ulangi</button>}
    </div>
  );
}

// ---------------------------------------------------------------------------
// Alat di kaki tiap bagian: flashcard bagian ini, pasangkan, urutkan
// ---------------------------------------------------------------------------
export function AlatBagian({ sec, judulButir, k }) {
  const [buka, setBuka] = useState('');
  const kartu = useMemo(() => kartuBagian(sec, judulButir), [sec, judulButir]);
  const rows = useMemo(() => (sec.key === 'alur' ? null : barisLabel(sec)), [sec]);
  const steps = useMemo(() => langkahUrut(sec), [sec]);
  const alat = [
    kartu.length >= 2 && { id: 'kartu', ic: Layers, l: `Flashcard bagian ini (${kartu.length})` },
    rows && { id: 'pasang', ic: Puzzle, l: 'Main pasangkan' },
    steps && { id: 'urut', ic: ListOrdered, l: 'Main urutkan langkah' },
  ].filter(Boolean);
  if (!alat.length) return null;
  const toggle = (id) => setBuka(buka === id ? '' : id);
  return (
    <div className="dm-alat">
      <div className="dm-alat-bar">
        {alat.map((a) => (
          <button key={a.id} type="button" className={clsx('btn-sm', buka === a.id ? 'btn-primary' : 'btn-secondary')} aria-expanded={buka === a.id} onClick={() => toggle(a.id)}>
            <a.ic size={15} aria-hidden /> {buka === a.id ? 'Tutup' : a.l}
          </button>
        ))}
      </div>
      {buka === 'kartu' && (
        <FlashcardDeck cards={kartu} chapterKey={`dm.${k}.${sec.key}.${sec.judul}`}
          finish={({ restart, total }) => (
            <div className="card-quiet p-4 text-center">
              <MascotTip mascot="kila" mood="cheer" size={60} layout="stack">Semua {total} kartu sudah hafal. Hebat!</MascotTip>
              <button type="button" className="btn-secondary btn-sm mt-3" onClick={restart}><RotateCcw size={15} aria-hidden /> Ulangi</button>
            </div>
          )} />
      )}
      {buka === 'pasang' && rows && <Pasangkan rows={rows} seed={`${k}${sec.judul}`} />}
      {buka === 'urut' && steps && <Urutkan steps={steps} seed={`${k}${sec.judul}`} />}
    </div>
  );
}
