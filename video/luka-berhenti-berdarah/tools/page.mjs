// Membuka panggung (stage/index.html) di Chromium tanpa server terpisah: berkas dibaca dari akar repo lewat page.route.
// URL tetap http://127.0.0.1:8135/... sehingga hasilnya sama bila Anda menyalakan `python3 -m http.server 8135` dari akar repo.
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../../..');
const MIME = { '.html': 'text/html', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml' };
export async function openStage(browser, query = '') {
  const ctx = await browser.newContext({ viewport: { width: 1080, height: 1920 } });
  const page = await ctx.newPage();
  await page.route('http://127.0.0.1:8135/**', (route) => {
    const u = new URL(route.request().url()); const f = path.join(ROOT, decodeURIComponent(u.pathname));
    if (!f.startsWith(ROOT) || !fs.existsSync(f) || fs.statSync(f).isDirectory()) return route.fulfill({ status: 404, body: 'tidak ada' });
    route.fulfill({ status: 200, contentType: MIME[path.extname(f)] || 'application/octet-stream', body: fs.readFileSync(f) });
  });
  page.on('pageerror', (e) => console.log('pageerror', e.message));
  page.on('console', (m) => { if (m.type() === 'error') console.log('console', m.text()); });
  await page.goto('http://127.0.0.1:8135/video/luka-berhenti-berdarah/stage/index.html' + (query ? '?' + query : ''));
  await page.waitForFunction(() => window.__ready, null, { timeout: 60000 });
  await page.evaluate(() => document.fonts.ready);
  return page;
}
