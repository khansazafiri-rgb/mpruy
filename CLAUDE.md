# MEDCOEL monorepo — notes for Claude Code sessions

- Default/integration branch: `claude/focused-wozniak-1ayrxa` (contains Anatomy Atlas, PocketBase, Hermes). `main` is a separate line. Never push to either without explicit approval.
- Apps: `apps/web` (React/Vite site), `apps/pocketbase`, `apps/hermes-agent`, `apps/anatomy` (Atlas viewer at `/anatomy/viewer/`), `apps/4d-lab` (Anatomy Live 4D Lab at `/anatomy/4d-lab/`, framed by `/anatomy/live`).
- Working on the 4D Lab: read `apps/4d-lab/CLAUDE.md` and `apps/4d-lab/PHASE_STATUS.md` first.
- The 4D Lab loads the Atlas models at runtime from `/anatomy/viewer/models/`, `/anatomy/viewer/draco/` and `/anatomy/viewer/data/atlas-catalog.json`. Keep those paths stable (or update `apps/4d-lab/src/app/atlasLayer.js`); after changing atlas GLBs, rebuild the lab's atlas-derived dataset (`npm run atlas:dataset --prefix apps/4d-lab`).
- Local staging preview of `/anatomy/live` + `/anatomy/4d-lab/` + `/anatomy/viewer/` (production URL layout, read-only, no backend): `npm run preview:4d-lab` → http://127.0.0.1:4173/anatomy/live. Release gates: `apps/4d-lab/RELEASE_READINESS.md`.
- Tests: `npm test` (web + pocketbase format), `npm run test:anatomy-integration`, `npm run test:4d-lab`. UI language is Indonesian.
- Never commit secrets, restricted medical datasets (e.g. CTACardio), licence keys or model weights.
- Video hasil render (MP4): jangan hanya kirim tautan PR atau file lampiran. Pengguna tidak bisa mengunduh dari chat, jadi publikasikan setiap MP4 final sebagai halaman pemutar pribadi dengan alat Artifact (halaman HTML berisi `<video controls>` dan MP4 sebagai berkas pendamping lewat `files`, judul pendek seperti "Sambal Dingin TRPV1"), lalu beri tautannya di pesan yang sama dengan laporan. MP4 tetap tidak di-commit ke git. Kirim file MP4 lewat chat hanya jika pengguna memintanya.
- Catatan Dokter Muda (`/catatan-dm`): konten di `apps/pocketbase/content/catatan-dm` (dibangun dari docx lewat `tools/catatan-dm/build_dm.py`, lihat README di sana), UI di `apps/web/src/features/catatan-dm`, hook `pb_hooks/catatan-dm.pb.js`.
