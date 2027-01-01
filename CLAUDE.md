# MEDCOEL monorepo — notes for Claude Code sessions

- Default/integration branch: `claude/focused-wozniak-1ayrxa` (contains Anatomy Atlas, PocketBase, Hermes). `main` is a separate line. Never push to either without explicit approval.
- Apps: `apps/web` (React/Vite site), `apps/pocketbase`, `apps/hermes-agent`, `apps/anatomy` (Atlas viewer at `/anatomy/viewer/`), `apps/4d-lab` (Anatomy Live 4D Lab at `/anatomy/4d-lab/`, framed by `/anatomy/live`).
- Working on the 4D Lab: read `apps/4d-lab/CLAUDE.md` and `apps/4d-lab/PHASE_STATUS.md` first.
- The 4D Lab loads the Atlas models at runtime from `/anatomy/viewer/models/`, `/anatomy/viewer/draco/` and `/anatomy/viewer/data/atlas-catalog.json`. Keep those paths stable (or update `apps/4d-lab/src/app/atlasLayer.js`); after changing atlas GLBs, rebuild the lab's atlas-derived dataset (`npm run atlas:dataset --prefix apps/4d-lab`).
- Local staging preview of `/anatomy/live` + `/anatomy/4d-lab/` + `/anatomy/viewer/` (production URL layout, read-only, no backend): `npm run preview:4d-lab` → http://127.0.0.1:4173/anatomy/live. Release gates: `apps/4d-lab/RELEASE_READINESS.md`.
- Tests: `npm test` (web + pocketbase format), `npm run test:anatomy-integration`, `npm run test:4d-lab`. UI language is Indonesian.
- Never commit secrets, restricted medical datasets (e.g. CTACardio), licence keys or model weights.
- Catatan Dokter Muda (`/catatan-dm`): konten di `apps/pocketbase/content/catatan-dm` (dibangun dari docx lewat `tools/catatan-dm/build_dm.py`, lihat README di sana), UI di `apps/web/src/features/catatan-dm`, hook `pb_hooks/catatan-dm.pb.js`.
- Praktikum video Patologi Klinik (`/catatan-pa/patologi-klinik/praktikum`): modul = folder di `apps/pocketbase/content/catatan-pk-praktikum/modul/<id>/` (video + materi + post-test + flashcard); tanpa ubah kode. Format: `README_FORMAT.md` di folder itu, alat bantu `apps/pocketbase/scripts/praktikum-video.mjs`, dokumentasi `docs/CATATAN_PK.md`.
- Video pembelajaran BAB preklinik dan butir Catatan DM: `docs/VIDEO_PEMBELAJARAN.md` (koleksi `subject_videos`, `dm_videos`, `video_mappings`, `video_progress`; pemutar `apps/web/src/features/video/MedPlayer.jsx`; admin `/admin/video`). Berkas video tidak pernah masuk repo, hanya tautannya.
