// Penjelasan tingkat kompetensi SKDI (penyakit) dan tingkat Miller (keterampilan) supaya lencana mudah dipahami.
import clsx from 'clsx';

const PENYAKIT = {
  '4A': 'Tingkat 4A: lulusan dokter mampu mendiagnosis dan menatalaksana penyakit ini secara mandiri dan tuntas.',
  '4B': 'Tingkat 4B: mampu mendiagnosis dan menatalaksana secara mandiri, dengan syarat tertentu.',
  '3A': 'Tingkat 3A: mampu mendiagnosis, memberi terapi awal, lalu merujuk (bukan gawat darurat).',
  '3B': 'Tingkat 3B: gawat darurat. Beri terapi awal yang menyelamatkan nyawa, lalu rujuk.',
  '2': 'Tingkat 2: mengenali gambaran klinis dan merujuk tanpa terapi awal.',
  '1': 'Tingkat 1: mengetahui dan menjelaskan.',
};
const MILLER = {
  '4A': 'Miller 4A: mampu melakukan secara mandiri di praktik (does) dengan kompetensi lulus.',
  '4': 'Miller 4: mampu melakukan secara mandiri di praktik (does).',
  '3': 'Miller 3: pernah melakukan di bawah supervisi (shows how).',
  '3A': 'Miller 3A: mampu mendemonstrasikan di lingkungan simulasi (shows how).',
  '2': 'Miller 2: mengetahui cara melakukan dan pernah melihat (knows how).',
  '1': 'Miller 1: mengetahui teorinya (knows).',
};

const norm = (t) => String(t || '').replace(/tingkat\s*/i, '').replace(/miller\s*/i, '').trim();

export function tingkatInfo(t, jenis) {
  const k = norm(t);
  return (jenis === 'keterampilan' ? MILLER : PENYAKIT)[k] || '';
}

export function TingkatChip({ tingkat, jenis, className }) {
  const k = norm(tingkat);
  if (!k) return null;
  const warna = k === '4A' || k === '4B' || k === '4' ? 'chip-brand' : k === '3B' ? 'chip-danger' : k.startsWith('3') ? 'chip-info' : '';
  return <span className={clsx('chip', warna, className)} title={tingkatInfo(k, jenis) || undefined}>{jenis === 'keterampilan' ? 'Miller' : 'Tingkat'} {k}</span>;
}
