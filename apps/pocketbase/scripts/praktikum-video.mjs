#!/usr/bin/env node
// Alat bantu modul Praktikum video Patologi Klinik (lihat content/catatan-pk-praktikum/README_FORMAT.md).
//   node scripts/praktikum-video.mjs init <id-modul> <video.mp4>   buat folder modul dari template + salin video + isi durasi + buat poster
//   node scripts/praktikum-video.mjs thumbs [id-modul ...] [--force]   buat thumbs.jpg + thumbs.vtt (pratinjau garis waktu, 1 bingkai / 5 detik); tanpa id = semua modul yang belum punya
//   node scripts/praktikum-video.mjs validate [id-modul ...]        periksa semua modul (atau yang disebut); keluar dengan kode 1 bila ada galat
import { spawnSync } from 'node:child_process';
import { copyFileSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync, writeFileSync } from 'node:fs';
import { createRequire } from 'node:module';
import { tmpdir } from 'node:os';
import { basename, join } from 'node:path';
import { THUMB, thumbPlan, thumbVtt } from './praktikum-thumbs.mjs';

const require = createRequire(import.meta.url);
const pv = require('../pb_hooks/lib/praktikumVideoCore.js');
const PACK = new URL('../content/catatan-pk-praktikum/', import.meta.url).pathname;
const PK = new URL('../content/catatan-pk/', import.meta.url).pathname;
const MB = 1024 * 1024;

const babIds = () => new Set(readdirSync(PK + 'content').filter((d) => /^bab-\d\d-/.test(d)).map((d) => JSON.parse(readFileSync(`${PK}content/${d}/bab.json`, 'utf8')).id));
const soalIds = (skip) => {
  const ids = new Set();
  for (const n of readdirSync(PK + 'content/soal').filter((x) => /^\d\d-.*\.json$/.test(x) && !/\.en\.json$/.test(x))) JSON.parse(readFileSync(`${PK}content/soal/${n}`, 'utf8')).soal.forEach((q) => ids.add(q.id));
  // soal modul lain juga tidak boleh bentrok (modul yang sedang diperiksa dilewati)
  if (existsSync(PACK + 'modul')) for (const d of readdirSync(PACK + 'modul')) {
    if (d === skip || !existsSync(`${PACK}modul/${d}/modul.json`)) continue;
    try { JSON.parse(readFileSync(`${PACK}modul/${d}/modul.json`, 'utf8')).posttest.soal.forEach((q) => ids.add(q.id)); } catch { /* modul lain rusak: dilaporkan saat modul itu diperiksa */ }
  }
  return ids;
};
function ffprobeDuration(file) {
  const r = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', file], { encoding: 'utf8' });
  const n = Math.round(parseFloat(String(r.stdout || '').trim()));
  return r.status === 0 && n > 0 ? n : 0;
}

/** Buat thumbs.jpg + thumbs.vtt di folder modul. Satu bingkai per selang (tengah rentang), dirapatkan jadi satu sprite JPEG. */
function makeThumbs(dir) {
  const video = dir + 'video.mp4';
  const real = spawnSync('ffprobe', ['-v', 'error', '-show_entries', 'format=duration', '-of', 'csv=p=0', video], { encoding: 'utf8' });
  const durasi = parseFloat(String(real.stdout || '').trim());
  if (real.status !== 0 || !(durasi > 0)) return { ok: false, why: 'ffprobe gagal membaca durasi video.mp4' };
  const plan = thumbPlan(durasi);
  const tmp = mkdtempSync(join(tmpdir(), 'pvthumb-'));
  try {
    // satu bingkai per rentang, diambil di TENGAH rentang (rentang terakhir bisa lebih pendek). Satu ffmpeg per bingkai: pasti, juga untuk video sangat pendek.
    const vf = `scale=${THUMB.w}:${THUMB.h}:force_original_aspect_ratio=decrease,pad=${THUMB.w}:${THUMB.h}:(ow-iw)/2:(oh-ih)/2:color=black`;
    let last = null;
    for (let i = 0; i < plan.n; i += 1) {
      const out = join(tmp, `${String(i + 1).padStart(4, '0')}.jpg`);
      const at = Math.max(0, Math.min((i * plan.interval + Math.min((i + 1) * plan.interval, durasi)) / 2, durasi - 0.05));
      spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', at.toFixed(3), '-i', video, '-frames:v', '1', '-vf', vf, '-q:v', '5', out]);
      if (existsSync(out)) last = out; else if (last) copyFileSync(last, out); // bingkai gagal diambil: ulangi yang sebelumnya
      else return { ok: false, why: `ffmpeg gagal mengambil bingkai pada detik ${at.toFixed(1)}` };
    }
    const b = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-framerate', '1', '-i', join(tmp, '%04d.jpg'), '-vf', `tile=${plan.cols}x${plan.rows}`, '-frames:v', '1', '-q:v', '5', dir + 'thumbs.jpg']);
    if (b.status !== 0 || !existsSync(dir + 'thumbs.jpg')) return { ok: false, why: 'ffmpeg gagal menyusun sprite: ' + String(b.stderr || '').slice(0, 200) };
    writeFileSync(dir + 'thumbs.vtt', thumbVtt(plan));
    return { ok: true, plan, bytes: statSync(dir + 'thumbs.jpg').size };
  } finally { rmSync(tmp, { recursive: true, force: true }); }
}

function thumbs(args) {
  const force = args.includes('--force');
  const ids = args.filter((a) => !a.startsWith('--'));
  const all = existsSync(PACK + 'modul') ? readdirSync(PACK + 'modul', { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name).sort() : [];
  const list = ids.length ? ids : all;
  let bad = 0; let made = 0;
  for (const d of list) {
    const dir = `${PACK}modul/${d}/`;
    if (!existsSync(dir + 'video.mp4')) { console.log(`✗ ${d}: video.mp4 tidak ada`); bad++; continue; }
    if (!force && existsSync(dir + 'thumbs.jpg') && existsSync(dir + 'thumbs.vtt')) { if (ids.length) console.log(`- ${d}: thumbs sudah ada (pakai --force untuk membuat ulang)`); continue; }
    const r = makeThumbs(dir);
    if (r.ok) { made++; console.log(`✓ ${d}: ${r.plan.n} bingkai tiap ${r.plan.interval} dtk, thumbs.jpg ${(r.bytes / 1024).toFixed(0)} KB`); } else { bad++; console.log(`✗ ${d}: ${r.why}`); }
  }
  console.log(bad ? `\n${bad} modul gagal.` : `\n${made} modul diberi pratinjau garis waktu.`);
  return bad ? 1 : 0;
}

function validate(ids) {
  const all = existsSync(PACK + 'modul') ? readdirSync(PACK + 'modul', { withFileTypes: true }).filter((d) => d.isDirectory() && !d.name.startsWith('_')).map((d) => d.name).sort() : [];
  const list = ids.length ? ids : all;
  if (!list.length) { console.log('Belum ada modul di content/catatan-pk-praktikum/modul/.'); return 0; }
  const bab = babIds();
  const nos = new Map();
  let bad = 0;
  for (const d of list) {
    const base = `${PACK}modul/${d}/`;
    const errs = []; const warns = [];
    if (!existsSync(base + 'modul.json')) { console.log(`✗ ${d}: modul.json tidak ada`); bad++; continue; }
    let mod;
    try { mod = JSON.parse(readFileSync(base + 'modul.json', 'utf8')); } catch (e) { console.log(`✗ ${d}: modul.json bukan JSON valid (${e.message})`); bad++; continue; }
    const files = new Set(readdirSync(base));
    const images = new Set(existsSync(base + 'gambar') ? readdirSync(base + 'gambar') : []);
    errs.push(...pv.validateModul(mod, d, { files, images, babIds: bab, otherSoalIds: soalIds(d) }));
    if (files.has('video.mp4')) {
      const size = statSync(base + 'video.mp4').size;
      if (size > pv.MAX_VIDEO_BYTES) errs.push(`video.mp4 ${(size / MB).toFixed(1)} MB melebihi batas ${pv.MAX_VIDEO_BYTES / MB} MB; kompres dengan ffmpeg (lihat README_FORMAT.md)`);
      else if (size > 30 * MB) warns.push(`video.mp4 ${(size / MB).toFixed(1)} MB (anjuran ≤ 30 MB)`);
      const real = ffprobeDuration(base + 'video.mp4');
      if (real && mod.video && Math.abs(real - mod.video.durasiDetik) > 2) warns.push(`video.durasiDetik=${mod.video.durasiDetik} tetapi durasi asli ±${real} detik`);
    }
    if (files.has('thumbs.jpg') !== files.has('thumbs.vtt')) warns.push('thumbs.jpg dan thumbs.vtt harus ada berdua; pratinjau garis waktu tidak dipakai');
    else if (!files.has('thumbs.jpg')) warns.push('belum ada pratinjau garis waktu: jalankan `node scripts/praktikum-video.mjs thumbs ' + d + '`');
    else if (statSync(base + 'thumbs.jpg').size > 1024 * 1024) warns.push(`thumbs.jpg ${(statSync(base + 'thumbs.jpg').size / 1024).toFixed(0)} KB (anjuran ≤ 1 MB)`);
    for (const g of images) if (statSync(`${base}gambar/${g}`).size > 800 * 1024) warns.push(`gambar/${g} ${(statSync(`${base}gambar/${g}`).size / 1024).toFixed(0)} KB (anjuran ≤ 800 KB)`);
    if (mod && Number.isInteger(mod.no)) { if (nos.has(mod.no)) errs.push(`no ${mod.no} sudah dipakai modul "${nos.get(mod.no)}"`); else nos.set(mod.no, d); }
    if (errs.length) { bad++; console.log(`✗ ${d}`); errs.forEach((e) => console.log(`    - ${e}`)); } else console.log(`✓ ${d}  (${mod.materi.length} bagian materi, ${mod.posttest.soal.length} soal, ${mod.flashcard.length} kartu)`);
    warns.forEach((w) => console.log(`    ! ${w}`));
  }
  console.log(bad ? `\n${bad} modul bermasalah.` : '\nSemua modul valid.');
  return bad ? 1 : 0;
}

function init(id, video) {
  if (!pv.isId(id)) { console.error('id modul harus kebab-case huruf kecil, mis. hitung-jenis-leukosit'); return 1; }
  if (!video || !existsSync(video)) { console.error('Beri jalur video: node scripts/praktikum-video.mjs init <id> <video.mp4>'); return 1; }
  const dir = `${PACK}modul/${id}/`;
  if (existsSync(dir + 'modul.json')) { console.error(`modul/${id}/modul.json sudah ada; tidak ditimpa.`); return 1; }
  mkdirSync(dir + 'gambar', { recursive: true });
  copyFileSync(video, dir + 'video.mp4');
  const dur = ffprobeDuration(dir + 'video.mp4');
  const poster = spawnSync('ffmpeg', ['-y', '-loglevel', 'error', '-ss', String(Math.min(3, Math.max(0, dur / 10))), '-i', dir + 'video.mp4', '-frames:v', '1', '-vf', 'scale=1280:-2', '-c:v', 'libwebp', '-quality', '80', dir + 'poster.webp']);
  const hasPoster = poster.status === 0 && existsSync(dir + 'poster.webp');
  const th = makeThumbs(dir);
  const tpl = JSON.parse(readFileSync(PACK + '_template/modul.json', 'utf8'));
  const used = existsSync(PACK + 'modul') ? readdirSync(PACK + 'modul', { withFileTypes: true }).filter((d) => d.isDirectory()).flatMap((d) => { try { return [JSON.parse(readFileSync(`${PACK}modul/${d.name}/modul.json`, 'utf8')).no]; } catch { return []; } }) : [];
  tpl.id = id; tpl.no = Math.max(0, ...used.filter(Number.isInteger)) + 1;
  tpl.judul = `TODO: judul praktikum (${basename(video)})`;
  tpl.ringkas = 'TODO: satu atau dua kalimat tentang praktikum ini.';
  tpl.video = { file: 'video.mp4', durasiDetik: dur || 60, ...(hasPoster ? { poster: 'poster.webp' } : {}) };
  tpl.bab = [];
  // template memuat contoh gambar dan subtitle yang belum ada: buang rujukannya supaya validator tidak mengeluh
  tpl.materi.forEach((s) => { s.blok = s.blok.filter((b) => b.tipe !== 'gambar'); });
  tpl.materi[0].id = 'pengantar'; tpl.materi[1].id = 'langkah-kerja';
  tpl.materi[0].detik = 0; tpl.materi[1].detik = Math.floor((dur || 60) / 2);
  tpl.posttest.soal[0].id = `${id}-q1`;
  writeFileSync(dir + 'modul.json', JSON.stringify(tpl, null, 2) + '\n');
  console.log(`Folder modul/${id}/ dibuat: video.mp4 (${dur || '?'} detik)${hasPoster ? ', poster.webp' : ''}${th.ok ? ', thumbs.jpg + thumbs.vtt' : ''}, modul.json berisi kerangka dengan penanda TODO.`);
  console.log('Langkah berikutnya: isi modul.json (materi, post-test, flashcard), taruh gambar materi di gambar/*.webp, lalu:');
  console.log(`  node scripts/praktikum-video.mjs validate ${id}`);
  return 0;
}

const [cmd, ...args] = process.argv.slice(2);
if (cmd === 'validate') process.exit(validate(args));
else if (cmd === 'init') process.exit(init(args[0], args[1]));
else if (cmd === 'thumbs') process.exit(thumbs(args));
else { console.error('Pemakaian:\n  node scripts/praktikum-video.mjs init <id-modul> <video.mp4>\n  node scripts/praktikum-video.mjs thumbs [id-modul ...] [--force]\n  node scripts/praktikum-video.mjs validate [id-modul ...]'); process.exit(2); }
