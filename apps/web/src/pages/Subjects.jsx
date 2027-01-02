import clsx from 'clsx';
import { translate, useLanguage } from '@/i18n';
import { ArrowUpRight, BookOpen, Search, Star } from 'lucide-react';
import { useMemo, useState } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Illustration from '@/components/Illustration';
import CampusMaterials from '@/components/CampusMaterials';
import { Alert, EmptyState, PageLoader, ProgressBar } from '@/components/ui';
import { toneClass } from '@/lib/tone';
import { useApi } from '@/lib/useApi';
import { useAuth } from '@/context/AuthContext';
import Mascot from '@/components/Mascot';
import { FACULTIES, facultyOf, facultyOfUser, hasOwnSubjects, subjectsFor } from '@/features/app/faculties';
import '@/styles/faculty-switch.css';

const CLINIC = ['ilmu-bedah', 'ilmu-bedah-ortopedi', 'ilmu-kesehatan-anak', 'ilmu-penyakit-dalam', 'kehamilan-persalinan', 'ginekologi-payudara', 'psikiatri-kesehatan-jiwa', 'multisistem-kegawatdaruratan'];
const groupOf = (s) => (s.slug?.startsWith('sistem-') ? 'sistem' : CLINIC.includes(s.slug) ? 'klinik' : 'dasar');
const GROUPS = [['semua', 'Semua'], ['dasar', 'Dasar'], ['klinik', 'Klinik'], ['sistem', 'Sistem organ']];

export default function Subjects() {
  const { data, error, loading } = useApi('subjects');
  const [q, setQ] = useState('');
  const [group, setGroup] = useState('semua');
  const [params, setParams] = useSearchParams();
  const onlyReady = params.get('soal') === '1'; // disimpan di alamat supaya tetap ada saat kembali dari BAB
  const setOnlyReady = (on) => setParams((p) => { const n = new URLSearchParams(p); if (on) n.set('soal', '1'); else n.delete('soal'); return n; }, { replace: true });
  // Bawaan mengikuti fakultas akun; materi fakultas lain tetap bisa dibuka kapan saja.
  const { me } = useAuth();
  const own = facultyOfUser(me);
  const faculty = facultyOf(params.get('fakultas')) || own || FACULTIES[0];
  const full = useMemo(() => data?.items || [], [data]);
  const all = useMemo(() => subjectsFor(faculty, full), [full, faculty]);
  const pickFaculty = (key) => { setGroup('semua'); setParams((p) => { const n = new URLSearchParams(p); n.set('fakultas', key); return n; }, { replace: true }); };
  const borrowed = faculty.slugs && !hasOwnSubjects(faculty, full);
  const ownGroups = useMemo(() => [...new Set(all.map((s) => s.groupName).filter(Boolean))], [all]);
  const groups = ownGroups.length ? [['semua', 'Semua'], ...ownGroups.map((g) => [g, g])] : GROUPS;
  const counts = useMemo(() => all.reduce((c, s) => ({ ...c, [s.groupName || groupOf(s)]: (c[s.groupName || groupOf(s)] || 0) + 1 }), { semua: all.length }), [all]);
  const { language } = useLanguage();
  const items = useMemo(() => all.filter((s) => (!onlyReady || s.questionCount > 0) && (group === 'semua' || (s.groupName || groupOf(s)) === group) && `${s.name} ${translate(s.name, language)}`.toLowerCase().includes(q.trim().toLowerCase())), [all, q, group, onlyReady, language]);
  const total = all.length;
  const filtered = !!q.trim() || group !== 'semua' || onlyReady;
  return (
    <div className="space-y-8">
      <header className="page-head flex flex-wrap items-end justify-between gap-5">
        <div className="min-w-0">
          <p className="eyebrow mb-3">Ruang belajarmu</p>
          <h1 className="page-title">Mata kuliah</h1>
          <p className="mt-3 max-w-lg text-[17px] leading-relaxed text-ink-muted">{total ? `${total} mata kuliah ${faculty.label}.` : 'Dari ilmu dasar sampai klinis.'} Pilih satu, lalu kerjakan per BAB.</p>
        </div>
        <label className="subject-search">
          <Search size={18} className="text-ink-muted" aria-hidden />
          <input type="search" placeholder="Cari mata kuliah..." value={q} onChange={(e) => setQ(e.target.value)} aria-label="Cari mata kuliah" />
        </label>
      </header>
      <Alert>{error?.message}</Alert>
      <CampusMaterials />
      {full.length > 0 && (
        <div className="faculty-switch" role="radiogroup" aria-label="Materi fakultas">
          {FACULTIES.map((f) => (
            <button key={f.key} type="button" role="radio" aria-checked={faculty.key === f.key} onClick={() => pickFaculty(f.key)}>
              <Mascot name={f.mascot} size={52} still={faculty.key !== f.key} label="" />
              <span><b>{f.label}</b><small>{own?.key === f.key ? 'Fakultasmu' : 'Boleh diintip juga'}</small></span>
            </button>
          ))}
        </div>
      )}
      {borrowed && full.length > 0 && <p className="text-[15px] text-ink-muted">Mata kuliah khusus {faculty.label} sedang disiapkan. Sementara ini tampil ilmu dasarnya.</p>}
      {loading ? <PageLoader /> : <>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="filter-pills" role="group" aria-label="Kelompok mata kuliah">
            {groups.filter(([k]) => k === 'semua' || counts[k]).map(([k, label]) => (
              <button key={k} type="button" aria-pressed={group === k} onClick={() => setGroup(k)}>{label}<span>{counts[k] || 0}</span></button>
            ))}
            <button type="button" aria-pressed={onlyReady} onClick={() => setOnlyReady(!onlyReady)}>Ada latihan soal<span>{all.filter((s) => s.questionCount > 0).length}</span></button>
          </div>
          <p className="flex flex-wrap items-baseline gap-x-3 text-sm text-ink-muted" role="status">
            <span><b className="text-ink">{items.length}</b> mata kuliah{q.trim() ? ` untuk “${q.trim()}”` : ''}</span>
            {!q.trim() && group === 'semua' && !onlyReady && <span className="hand text-[22px] text-brand" aria-hidden>semua terbuka untukmu ✓</span>}
          </p>
        </div>
        {items.length ? <div className="subject-wall">
          {items.map((s) => (
            <Link key={s.id} to={`/mata-kuliah/${s.slug}${onlyReady ? '?ada=soal' : ''}`} className={clsx('subject-tile card-chunky tone-surface group', toneClass(s.illustrationKey || s.slug))}>
              {s.studying && <span className="subj-flag"><Star size={12} aria-hidden /> Dipelajari</span>}
              <span className="sticker-tone subject-tile-art"><Illustration subject={s} className="h-full w-full" /></span>
              <span className="mt-3.5 flex items-start justify-between gap-2">
                <span className="font-display text-[18px] font-bold leading-snug text-ink">{s.name}</span>
                <span className="subject-go" aria-hidden><ArrowUpRight size={16} /></span>
              </span>
              {s.description && <span className="mt-1 line-clamp-2 block text-[14px] leading-relaxed text-ink/75">{s.description}</span>}
              <span className="mt-3 flex flex-wrap items-center gap-2 text-[13px] font-semibold text-[rgb(var(--tone-fg))]">{s.chapterCount !== undefined && <span className="subject-meta">{s.chapterCount} BAB</span>}<span><b>{s.answeredCount || 0}</b>/{s.questionCount || 0} soal</span></span>
              <ProgressBar value={s.answeredCount} max={s.questionCount || 1} className="tone-track mt-2.5 !h-2" color="tone-fill" label={`Progres ${s.name}`} />
            </Link>
          ))}
        </div> : <EmptyState icon={BookOpen} title={filtered ? 'Mata kuliah belum ditemukan' : 'Mata kuliah sedang disiapkan'}>{filtered ? 'Coba kata lain atau pilih kelompok Semua.' : 'Materi baru akan muncul di sini setelah tersedia.'}{filtered && <button type="button" className="btn-secondary mt-4" onClick={() => { setQ(''); setGroup('semua'); setOnlyReady(false); }}>Tampilkan semua</button>}</EmptyState>}
      </>}
    </div>
  );
}
