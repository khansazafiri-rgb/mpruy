// Setelah masuk: pilih fakultas, lalu mata kuliah yang mau difokuskan. Hanya menanyakan yang belum ada di akun.
import { useEffect, useMemo, useState } from 'react';
import { Navigate, useNavigate } from 'react-router-dom';
import { Alert, PageLoader } from '@/components/ui';
import { useAuth } from '@/context/AuthContext';
import { api, errorText } from '@/lib/api';
import pb from '@/lib/pb';
import { facultyByProgram, facultyOf, saveFaculty, savedFaculty, setupSteps, subjectsFor } from './faculties';
import Flow, { Ask } from './Flow';
import { FacultyPicker, FocusPicker } from './Pickers';

export default function Setup() {
  const { me, refresh } = useAuth();
  const nav = useNavigate();
  const [steps] = useState(() => setupSteps(me, savedFaculty(me.id)));
  const [at, setAt] = useState(0);
  const [faculty, setFaculty] = useState(() => (savedFaculty(me.id) || facultyByProgram(me.programName) || savedFaculty('tamu'))?.key || '');
  const [subjects, setSubjects] = useState(null);
  const [picked, setPicked] = useState(new Set(me.studyingSubjects || []));
  const [error, setError] = useState('');
  const [busy, setBusy] = useState(false);
  const load = () => { setError(''); api('subjects').then((d) => setSubjects(d.items)).catch((e) => setError(e.message)); };
  useEffect(load, []);
  const f = facultyOf(faculty);
  const shown = useMemo(() => subjectsFor(f, subjects || []), [f, subjects]);

  if (!steps.length) return <Navigate to="/beranda" replace />;
  const toggle = (id) => setPicked((s) => { const n = new Set(s); if (n.has(id)) n.delete(id); else n.add(id); return n; });
  const finish = async () => {
    setBusy(true); setError('');
    try {
      const ids = shown.filter((s) => picked.has(s.id)).map((s) => s.id);
      if (steps.includes('fokus')) await pb.collection('users').update(me.id, { studyingSubjects: ids });
      if (faculty) saveFaculty(me.id, faculty);
      await refresh();
      nav('/beranda', { replace: true });
    } catch (e) { setError(errorText(e)); setBusy(false); }
  };
  const next = () => (at + 1 < steps.length ? setAt(at + 1) : finish());
  const step = steps[at];
  const count = shown.filter((s) => picked.has(s.id)).length;

  return (
    <Flow step={at + 1} total={steps.length + 1} onBack={at > 0 ? () => setAt(at - 1) : null}>
      {step === 'fakultas' ? (
        <>
          <Ask mood="wave" title="Kamu dari fakultas apa?">Supaya mata kuliah yang pas muncul duluan.</Ask>
          <FacultyPicker value={faculty} onPick={setFaculty} others={[{ key: 'lain', label: 'Fakultas lain', sub: 'Semua mata kuliah ditampilkan' }]} />
          <div className="flow-dock"><button type="button" className="btn-primary app-cta" disabled={!faculty || busy} onClick={next}>Lanjut</button></div>
        </>
      ) : (
        <>
          <Ask mood="happy" title="Mau fokus ke mana dulu?">Pilih satu atau lebih. Yang lain tetap bisa dibuka.</Ask>
          {f?.slugs && <p className="flow-note">Ini ilmu dasar yang juga dipelajari di {f.label}. Mata kuliah khusus {f.label} belum tersedia.</p>}
          {error && !subjects ? <button type="button" className="btn-secondary app-cta" onClick={load}>Muat ulang mata kuliah</button> : !subjects ? <PageLoader /> : <FocusPicker subjects={shown} picked={picked} onToggle={toggle} />}
          <div className="flow-dock">
            <Alert>{error}</Alert>
            <button type="button" className="btn-primary app-cta" disabled={!count || busy} onClick={finish}>{busy ? 'Menyimpan...' : count ? `Mulai dengan ${count} mata kuliah` : 'Pilih minimal satu'}</button>
          </div>
        </>
      )}
    </Flow>
  );
}
