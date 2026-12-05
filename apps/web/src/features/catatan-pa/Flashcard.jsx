// Flashcard per bab: daftar bab dan dek kartu (memakai FlashcardDeck MEDCOEL). "Hafal" tersimpan di peramban per kumpulan kartu.
import { ArrowLeft, RotateCcw } from 'lucide-react';
import { useMemo } from 'react';
import { Link, useParams, useSearchParams } from 'react-router-dom';
import FlashcardDeck from '@/components/FlashcardDeck';
import MascotTip from '@/components/MascotTip';
import { EmptyState, ErrorState, PageLoader } from '@/components/ui';
import { usePaChapter, usePaIndex, useSubject } from './paApi';
import { tt } from './paText';

const knownIn = (key) => { try { return Object.keys(JSON.parse(localStorage.getItem(`medcoel.kartu.hafal.${key}`) || '{}') || {}).length; } catch { return 0; } };

export function FlashcardList() {
  const S = useSubject();
  const { data, error, loading, reload } = usePaIndex();
  if (loading) return <PageLoader />;
  if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
  const bab = data.bab.filter((b) => b.jumlahKartu > 0);
  return (
    <div className="pa-home">
      <header className="page-head">
        <Link to={S.base} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt(S.nama)}</Link>
        <h1 className="page-title mt-2">Flashcard</h1>
        <p className="page-lead mt-2">{bab.reduce((n, b) => n + b.jumlahKartu, 0)} kartu dari {bab.length} bab.</p>
      </header>
      <ol className="pa-chap-grid">
        {bab.map((b) => {
          const known = knownIn(`pa.${b.id}`);
          return (
            <li key={b.id}>
              <Link to={`${S.base}/flashcard/${b.id}`} className="card-link pa-chap-card">
                <span className="pa-chap-no" aria-hidden>{b.no}</span>
                <span className="min-w-0 flex-1">
                  <b className="card-title block">{b.judul}</b>
                  <span className="pa-chap-stats meta">{b.jumlahKartu} kartu{known ? ` · ${known} hafal` : ''}</span>
                </span>
              </Link>
            </li>
          );
        })}
      </ol>
    </div>
  );
}

export function FlashcardBab() {
  const S = useSubject();
  const { id } = useParams();
  const [sp, setSp] = useSearchParams();
  const bagian = sp.get('bagian') || '';
  const { data, error, loading, reload } = usePaChapter(id);
  const parts = useMemo(() => (data?.bagian || []).filter((p) => (p.flashcard || []).length), [data]);
  const cards = useMemo(() => parts.filter((p) => !bagian || p.id === bagian)
    .flatMap((p) => p.flashcard.map((c, i) => ({ id: `${id}#${p.id}#${i}`, front: c.depan, back: c.belakang, ctx: p.judul }))), [parts, bagian, id]);
  if (loading) return <PageLoader />;
  if (error || !data) return <ErrorState onRetry={reload}>{error?.message || tt('Bab belum bisa dimuat.')}</ErrorState>;
  return (
    <div className="pa-home">
      <header className="page-head">
        <Link to={`${S.base}/flashcard`} className="pa-back"><ArrowLeft size={16} aria-hidden /> {tt('Semua flashcard')}</Link>
        <p className="eyebrow mt-3">Bab {data.bab.no}</p>
        <h1 className="page-title">{data.bab.judul}</h1>
        <label className="pa-field mt-4 max-w-md"><span className="label">{tt('Bagian')}</span>
          <select className="input" value={bagian} onChange={(e) => { const n = new URLSearchParams(sp); if (e.target.value) n.set('bagian', e.target.value); else n.delete('bagian'); setSp(n, { replace: true }); }}>
            <option value="">Semua bagian ({parts.reduce((n, p) => n + p.flashcard.length, 0)} kartu)</option>
            {parts.map((p) => <option key={p.id} value={p.id}>{p.judul} ({p.flashcard.length})</option>)}
          </select>
        </label>
      </header>
      {cards.length === 0 ? (
        <EmptyState title={tt('Belum ada flashcard')}>{tt('Bab ini belum punya flashcard. Baca catatannya dulu, atau coba latihan soal.')}</EmptyState>
      ) : (
        <FlashcardDeck key={`${id}|${bagian}`} cards={cards} chapterKey={bagian ? `pa.${id}.${bagian}` : `pa.${id}`}
          finish={({ restart, total }) => (
            <div className="card-quiet p-4 text-center">
              <MascotTip mascot="kila" mood="cheer" size={72} layout="stack">Semua {total} kartu sudah hafal. Hebat!</MascotTip>
              <button type="button" className="btn-secondary btn-sm mt-3" onClick={restart}><RotateCcw size={15} aria-hidden /> {tt('Ulangi dari awal')}</button>
            </div>
          )} />
      )}
    </div>
  );
}
