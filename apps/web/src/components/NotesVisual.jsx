// Visual interaktif di catatan materi (blok ```visual). Komponennya sama dengan Catatan FK.
import Visual from '@/features/catatan-pa/Visuals';
import { SubjectProvider } from '@/features/catatan-pa/paApi';
import '@/styles/catatan-pa.css';

const MATERI = { mk: 'materi' };

export default function NotesVisual({ spec }) {
  return <SubjectProvider subject={MATERI}><Visual spec={spec} /></SubjectProvider>;
}
