// Lab tracks: belajar per sistem tubuh / per keterampilan klinis, di atas konten yang SUDAH ada
// (Atlas 3D, kuis Atlas, Live 4D Lab, modul Lab terbit). Definisi: shared/lab-tracks.json.
// Ketersediaan dihitung saat dibuka: langkah "planned", sistem Atlas yang ditahan lisensi, dan modul yang belum
// terbit tampil sebagai "belum tersedia" dan TIDAK dihitung dalam progres atau status selesai.
import data from '../../../../../shared/lab-tracks.json' with { type: 'json' };
import { UNAVAILABLE_SYSTEMS } from '../anatomy/registry.mjs';
import { authoredExplore, datasetFor } from './labDiscovery.js';
import { SHOW_ATLAS } from '../../lib/visibility.js';

export const TRACK_GROUPS = data.groups;
export const TRACKS = data.tracks;
export const KIND_LABEL = { atlas: 'Atlas 3D', quiz: 'Kuis Atlas', live: 'Live 4D Lab', module: 'Modul Lab', page: 'Modul interaktif', planned: 'Segera hadir' };

export const groupOf = (key) => TRACK_GROUPS.find((g) => g.key === key);
export const trackHref = (t) => `${groupOf(t.group).path}${t.key}`;
export function findTrack(group, key, tracks = TRACKS) { return tracks.find((t) => t.key === key && t.group === group) || null; }

const ATLAS_KINDS = new Set(['atlas', 'quiz', 'live']);
// Deskripsi jalur menyebut anatomi 3D, USG, dan auskultasi dari atlas; ini versi untuk langkah yang tersisa.
const SUMMARY_NO_ATLAS = {
  'dada-pernapasan': 'Membaca foto toraks: normal dan pneumonia.',
  'jantung-kardiovaskular': 'Konduksi jantung dan dasar EKG.',
  'saraf-otak': 'Neuroanatomi dan indra, mulai dari OCT retina.',
  'abdomen-cerna': 'Histologi kolorektal.',
  'darah-imun': 'Mengenali sel darah perifer.',
};
/** Jalur yang boleh tampil. Atlas disembunyikan: langkahnya dibuang, dan jalur yang tersisa hanya rencana ikut hilang. */
export function visibleTracks(showAtlas = SHOW_ATLAS) {
  if (showAtlas) return TRACKS;
  return TRACKS.map((t) => ({ ...t, summary: SUMMARY_NO_ATLAS[t.key] || t.summary, steps: t.steps.filter((s) => !ATLAS_KINDS.has(s.kind)) }))
    .filter((t) => t.steps.some((s) => s.kind !== 'planned'));
}

/** Steps with `available`, `href` and, when unavailable, a readable `reason`. */
// features: what the server released for this user (e.g. { ecg: false } until clinical review); live: Live 4D Lab
// availability on this server ('ready' | 'missing'; the 4D build is a separate static release that can be absent).
export function resolveSteps(track, { catalog = null, pathways = [], unavailableSystems = UNAVAILABLE_SYSTEMS, features = {}, live = 'ready' } = {}) {
  const modules = new Map(authoredExplore(catalog).map((m) => [m.moduleKey, m]));
  return track.steps.map((s) => {
    if (s.kind === 'planned') return { ...s, available: false, reason: s.reason || 'Belum tersedia.' };
    if (s.review && !features[s.review]) return { ...s, available: false, reason: 'Sedang ditinjau pendidik klinis; akan dibuka setelah review selesai.' };
    if (s.kind === 'live' && live === 'missing') return { ...s, available: false, reason: 'Live 4D Lab belum terpasang di server ini.' };
    if (s.system && unavailableSystems[s.system]) return { ...s, available: false, reason: unavailableSystems[s.system] };
    if (s.kind === 'module') {
      const m = modules.get(s.moduleKey);
      if (m) return { ...s, available: true, href: m.href };
      const p = pathways.find((x) => datasetFor(x)?.dataset === s.dataset);
      if (p) return { ...s, available: true, href: `/lab/jalur/${p.slug}` };
      return { ...s, available: false, reason: catalog ? 'Modul ini belum terbit di MEDCOEL Lab.' : 'Ketersediaan modul belum bisa diperiksa. Coba muat ulang halaman.' };
    }
    return { ...s, available: true };
  });
}

/** Progress over available steps only. status: soon (nothing available) | new | active | done. */
export function trackSummary(steps, progress) {
  const avail = steps.filter((s) => s.available);
  const doneKeys = new Set(progress?.completed || []);
  const done = avail.filter((s) => doneKeys.has(s.key)).length;
  const status = !avail.length ? 'soon' : done >= avail.length ? 'done' : done || progress?.lastStep ? 'active' : 'new';
  return { available: avail.length, total: steps.length, done, status, partial: avail.length < steps.length };
}

/** The step to continue with: the last opened one if not finished, else the first available unfinished. */
export function nextStep(steps, progress) {
  const done = new Set(progress?.completed || []);
  const last = steps.find((s) => s.key === progress?.lastStep && s.available && !done.has(s.key));
  return last || steps.find((s) => s.available && !done.has(s.key)) || null;
}
