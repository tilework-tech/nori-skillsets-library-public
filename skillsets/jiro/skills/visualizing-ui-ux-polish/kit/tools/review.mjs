// Review stills: one frame per beat, taken at a share of the beat's length.
//   node tools/review.mjs [share=0.85] [outDir=/tmp/review]     CUT=short|full
// Run it at 0.38 (marks drawn, before the morph) and at 0.9 (after the morph).
import { mkdir } from 'node:fs/promises';
import { chromium } from 'playwright';
import { serve } from '../test/harness.mjs';

const share = Number(process.argv[2] ?? 0.85);
const out = process.argv[3] ?? '/tmp/review';
await mkdir(out, { recursive: true });
const server = await serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
page.on('pageerror', (error) => console.log('pageerror', String(error.stack ?? error).slice(0, 600)));
await page.goto(`${server.url}index.html?cut=${process.env.CUT ?? 'short'}`);
await page.waitForFunction(() => window.__ready === true, null, { timeout: 120_000 });
const beats = await page.evaluate(() => window.__beats);
for (const [index, beat] of beats.entries()) {
  await page.evaluate((time) => window.__render(time), beat.start + (beat.end - beat.start) * share);
  const path = `${out}/${String(index + 1).padStart(2, '0')}-${beat.id}.jpg`;
  await page.screenshot({ path, type: 'jpeg', quality: 82 });
  console.log(path, `${beat.start.toFixed(2)}-${beat.end.toFixed(2)}s`);
}
await browser.close();
server.close();
