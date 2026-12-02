// Membuat cover/bg.png (hook tanpa teks: goresan dan tetes darah kecil di jari Raka) lalu cover.png + cover-360px.png. node video/luka-berhenti-berdarah/cover/make_cover.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openStage } from '../tools/page.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch(); const p = await openStage(b, 'nocap=1');
await p.evaluate(() => window.renderFrame(0.9)); await p.evaluate(() => { document.getElementById('U').innerHTML = ''; });
await p.screenshot({ path: path.join(here, 'bg.png') });
await p.goto('http://127.0.0.1:8135/video/luka-berhenti-berdarah/cover/cover.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(here, 'cover.png') });
await b.close();
