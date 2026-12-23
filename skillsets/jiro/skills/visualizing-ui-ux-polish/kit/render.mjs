// Renders the video: seeks the page frame by frame and pipes JPEGs to ffmpeg.
//   node render.mjs [out.mp4]      CUT=short|full (short by default), FPS=60
import { spawn } from 'node:child_process';
import { once } from 'node:events';
import ffmpegPath from 'ffmpeg-static';
import { chromium } from 'playwright';
import { serve } from './test/harness.mjs';

const fps = Number(process.env.FPS ?? 60);
const cut = process.env.CUT ?? 'short';
const out = process.argv[2] ?? `polish-${cut}.mp4`;
const server = await serve();
const browser = await chromium.launch();
const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
await page.goto(`${server.url}index.html?cut=${cut}`);
await page.waitForFunction(() => window.__ready === true, null, { timeout: 120_000 });
const duration = await page.evaluate(() => window.__duration);
const frames = Math.round(duration * fps);

const ffmpeg = spawn(
  ffmpegPath,
  ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '16', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out],
  { stdio: ['pipe', 'inherit', 'inherit'] },
);
for (let frame = 0; frame <= frames; frame += 1) {
  await page.evaluate((time) => window.__render(time), Math.min(frame / fps, duration));
  const image = await page.screenshot({ type: 'jpeg', quality: 95 });
  if (!ffmpeg.stdin.write(image)) await once(ffmpeg.stdin, 'drain');
  if (frame % 300 === 0) console.log(`frame ${frame}/${frames}`);
}
ffmpeg.stdin.end();
const [code] = await once(ffmpeg, 'close');
if (code !== 0) throw new Error(`ffmpeg exited with code ${code}`);
await browser.close();
server.close();
console.log(`wrote ${out} (${duration.toFixed(1)}s at ${fps}fps)`);
