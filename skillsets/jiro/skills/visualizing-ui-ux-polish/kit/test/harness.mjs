// Serves this folder over HTTP and opens the video page in headless Chromium.
import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { extname, join, normalize } from 'node:path';
import { chromium } from 'playwright';
import pixelmatch from 'pixelmatch';
import { PNG } from 'pngjs';

export const ROOT = new URL('..', import.meta.url).pathname;
export const FRAME = { width: 1080, height: 1920 };

const TYPES = {
  '.html': 'text/html',
  '.js': 'text/javascript',
  '.mjs': 'text/javascript',
  '.css': 'text/css',
  '.json': 'application/json',
  '.png': 'image/png',
  '.svg': 'image/svg+xml',
  '.woff2': 'font/woff2',
};

export const serve = async () => {
  const server = createServer(async (request, response) => {
    const path = normalize(decodeURIComponent(new URL(request.url, 'http://x').pathname));
    try {
      const body = await readFile(join(ROOT, path === '/' ? 'index.html' : path));
      response.writeHead(200, { 'content-type': TYPES[extname(path)] ?? 'application/octet-stream' });
      response.end(body);
    } catch {
      response.writeHead(404).end();
    }
  });
  await new Promise((resolve) => server.listen(0, '127.0.0.1', resolve));
  return { url: `http://127.0.0.1:${server.address().port}/`, close: () => server.close() };
};

export const openVideo = async (args) => {
  const { url, referenceScale, cut } = args;
  const browser = await chromium.launch();
  const open = async (deviceScaleFactor) => {
    const context = await browser.newContext({ viewport: FRAME, deviceScaleFactor });
    const page = await context.newPage();
    await page.goto(`${url}index.html?cut=${cut}`);
    await page.waitForFunction(() => window.__ready === true, null, { timeout: 120_000 });
    return page;
  };
  const page = await open(1);
  if (!referenceScale) return { browser, page };
  // Reference screenshots are 2x. Reopen at the device scale that puts the
  // component, drawn at its resting scale, on the same pixel grid.
  const scale = await page.evaluate(() => window.__scale);
  await page.context().close();
  return { browser, page: await open(2 / scale) };
};

export const frameAt = async (args) => {
  const { page, t, selector } = args;
  await page.evaluate((time) => window.__render(time), t);
  return selector == null ? page.screenshot() : page.locator(selector).screenshot();
};

// Share of pixels that differ between a rendered PNG and a reference PNG.
export const mismatch = async (args) => {
  const actual = PNG.sync.read(args.actual);
  const expected = PNG.sync.read(await readFile(join(ROOT, args.reference)));
  const width = Math.min(actual.width, expected.width);
  const height = Math.min(actual.height, expected.height);
  const crop = (image) => {
    const out = new PNG({ width, height });
    PNG.bitblt(image, out, 0, 0, width, height, 0, 0);
    return out;
  };
  const differing = pixelmatch(crop(actual).data, crop(expected).data, null, width, height, { threshold: 0.2 });
  return {
    ratio: differing / (width * height),
    sizeDelta: Math.max(Math.abs(actual.width - expected.width), Math.abs(actual.height - expected.height)),
  };
};
