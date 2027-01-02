// Membuat cover/bg.png (adegan hook tanpa takarir dan tanpa teks) lalu cover/cover.png + cover-360px.png. Berkas disajikan lewat route Playwright (tools/route.cjs).
const { chromium } = require('playwright'); const path = require('path'); const { attach, BASE } = require('../tools/route.cjs');
(async () => {
  const b = await chromium.launch(); const ctx = await b.newContext({ viewport: { width: 1080, height: 1920 } }); await attach(ctx); const p = await ctx.newPage();
  await p.goto(BASE + '/video/promo-benar-tapi-nebak/stage/index.html?nocap=1'); await p.waitForFunction(() => window.__ready); await p.evaluate(() => document.fonts.ready);
  await p.evaluate(() => window.renderFrame(4.7)); await p.evaluate(() => { document.getElementById('U').innerHTML = ''; });
  await p.screenshot({ path: path.join(__dirname, 'bg.png') });
  await p.goto(BASE + '/video/promo-benar-tapi-nebak/cover/cover.html'); await p.evaluate(() => document.fonts.ready); await p.waitForTimeout(300);
  await p.screenshot({ path: path.join(__dirname, 'cover.png') });
  await b.close();
})();
