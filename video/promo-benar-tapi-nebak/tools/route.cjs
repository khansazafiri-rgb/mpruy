// Menyajikan berkas repo ke Chromium lewat route Playwright (tanpa membuka port jaringan): http://repo.local/<path-dari-akar-repo>
const fs = require('fs'), path = require('path');
const ROOT = path.resolve(__dirname, '..', '..', '..');
const MIME = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.mjs': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.woff2': 'font/woff2', '.webp': 'image/webp', '.png': 'image/png', '.svg': 'image/svg+xml', '.jpg': 'image/jpeg' };
module.exports.BASE = 'http://repo.local';
module.exports.attach = async (ctx) => ctx.route('http://repo.local/**', (r) => {
  const p = path.join(ROOT, decodeURIComponent(new URL(r.request().url()).pathname));
  if (!p.startsWith(ROOT) || !fs.existsSync(p) || fs.statSync(p).isDirectory()) return r.fulfill({ status: 404, body: 'nf' });
  r.fulfill({ status: 200, contentType: MIME[path.extname(p)] || 'application/octet-stream', body: fs.readFileSync(p) });
});
