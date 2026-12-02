// Membuat cover/bg.png (hook tanpa teks: nyamuk baru lepas dari bentol di lengan Raka) lalu cover.png + cover-360px.png. node video/nyamuk-bentol-gatal/cover/make_cover.mjs
import { createRequire } from 'node:module';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { openStage } from '../tools/page.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const here = path.dirname(fileURLToPath(import.meta.url));
const b = await chromium.launch(); const p = await openStage(b, 'nocap=1');
await p.evaluate(() => window.renderFrame(0.45)); await p.evaluate(() => { document.getElementById('U').innerHTML = ''; });
await p.screenshot({ path: path.join(here, 'bg.png') });
await p.goto('http://127.0.0.1:8135/video/nyamuk-bentol-gatal/cover/cover.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
await p.screenshot({ path: path.join(here, 'cover.png') });
await b.close();
