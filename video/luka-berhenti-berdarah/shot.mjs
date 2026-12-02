// node video/nyamuk-bentol-gatal/shot.mjs <keluaran.png> <t> [<t2> ...]   (NOCAP=1 tanpa takarir; EXTRA="a=1" parameter uji)
import { createRequire } from 'node:module';
import { openStage } from './tools/page.mjs';
const { chromium } = createRequire(import.meta.url)('playwright');
const [out, ...ts] = process.argv.slice(2);
const b = await chromium.launch();
const qs = [process.env.NOCAP ? 'nocap=1' : '', process.env.EXTRA || ''].filter(Boolean).join('&');
const p = await openStage(b, qs);
for (const t of ts) { await p.evaluate((t) => window.renderFrame(t), +t); await p.screenshot({ path: ts.length > 1 ? out.replace(/(\.\w+)$/, `_${t}$1`) : out }); }
await b.close(); console.log('ok');
