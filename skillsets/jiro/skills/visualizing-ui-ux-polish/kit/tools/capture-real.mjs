// Captures the real component (screenshot, markup, CSS) from running pages of
// the "before" and "after" builds, into component/ref/.
//   node tools/capture-real.mjs before=http://127.0.0.1:4174/fixture.html after=http://127.0.0.1:4173/fixture.html
// Give one side only to refresh just that side. Selector, viewport and the
// list of shots (id plus query string) come from component/config.json.
import { mkdir, readFile, writeFile } from 'node:fs/promises';
import { chromium } from 'playwright';

const ROOT = new URL('..', import.meta.url).pathname;
const config = JSON.parse(await readFile(`${ROOT}component/config.json`, 'utf8'));
const { selector, viewport, shots } = config.capture;
const sources = Object.fromEntries(process.argv.slice(2).map((pair) => pair.split(/=(.*)/s).slice(0, 2)));
const out = `${ROOT}component/ref/`;

await mkdir(out, { recursive: true });
const browser = await chromium.launch();
for (const [name, url] of Object.entries(sources)) {
  for (const shot of shots) {
    const context = await browser.newContext({ viewport, deviceScaleFactor: 2, reducedMotion: 'reduce' });
    const page = await context.newPage();
    await page.goto(`${url}${url.includes('?') ? '&' : '?'}${shot.query}`);
    const target = page.locator(selector);
    await target.waitFor({ timeout: 90_000 });
    await page.evaluate(() => document.fonts.ready);
    await page.waitForTimeout(1200);
    const id = `${name}-${shot.id}`;
    await target.screenshot({ path: `${out}${id}-top.png` });
    const dump = await page.evaluate((query) => {
      const css = [...document.styleSheets]
        .map((sheet) => {
          try {
            return [...sheet.cssRules].map((rule) => rule.cssText).join('\n');
          } catch {
            return '';
          }
        })
        .join('\n');
      return { html: document.querySelector(query).outerHTML, css };
    }, selector);
    await writeFile(`${out}${id}.html`, dump.html);
    await writeFile(`${out}${id}.css`, dump.css);
    console.log(id, `${dump.html.length} bytes of markup, ${dump.css.length} bytes of CSS`);
    await context.close();
  }
}
await browser.close();
