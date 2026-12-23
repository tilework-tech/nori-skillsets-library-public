#!/usr/bin/env node
// Captures one UI across viewports, color schemes, and input modes, and runs
// DOM probes for ergonomic defects. Writes PNGs, report.json, and index.html.
//
// Usage:
//   node capture-matrix.mjs --url <url> --out <dir> --label before
//     [--url name=<url> ...]      one per content state (empty, overflow, error)
//     [--selector <css>]          crop screenshots and scope probes to this element
//     [--widths 360,390,768,1280,1920]
//     [--schemes light,dark]
//     [--extras forced-colors,reduced-motion,zoom-200]
//     [--cdp http://127.0.0.1:9222]
//     [--tab-stops 40]
//
// Run with NODE_PATH pointing at a node_modules that holds playwright-core.

import { createRequire } from 'node:module';
import fs from 'node:fs';
import path from 'node:path';

const require = createRequire(path.join(process.cwd(), 'noop.js'));
const { chromium } = require('playwright-core');

const args = { url: [], widths: '360,390,768,1280,1920', schemes: 'light,dark', extras: 'forced-colors,reduced-motion,zoom-200', cdp: 'http://127.0.0.1:9222', label: 'before', 'tab-stops': '40' };
for (let i = 2; i < process.argv.length; i += 2) {
  const key = process.argv[i].replace(/^--/, '');
  const value = process.argv[i + 1];
  if (key === 'url') args.url.push(value);
  else args[key] = value;
}
if (!args.url.length || !args.out) {
  console.error('Required: --url <url> --out <dir>. See the header of this file.');
  process.exit(2);
}

const TOUCH_MAX_WIDTH = 820;
const states = args.url.map((entry, index) => {
  const match = entry.match(/^([a-z0-9-]+)=(.+)$/i);
  return match ? { name: match[1], url: match[2] } : { name: index === 0 ? 'default' : `state${index}`, url: entry };
});
const widths = args.widths.split(',').map(Number);
const schemes = args.schemes.split(',');
const extras = args.extras ? args.extras.split(',').filter(Boolean) : [];
const outDir = path.join(args.out, args.label);
fs.mkdirSync(outDir, { recursive: true });

// Runs in the page. Returns findings scoped to `selector` (or the body).
function probe({ selector, touch }) {
  const root = (selector && document.querySelector(selector)) || document.body;
  const describe = (el) => {
    const id = el.id ? `#${el.id}` : '';
    const cls = typeof el.className === 'string' && el.className.trim() ? `.${el.className.trim().split(/\s+/).slice(0, 2).join('.')}` : '';
    const text = (el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40);
    return `${el.tagName.toLowerCase()}${id}${cls}${text ? ` "${text}"` : ''}`;
  };
  const visible = (el) => {
    const r = el.getBoundingClientRect();
    const s = getComputedStyle(el);
    return r.width > 0 && r.height > 0 && s.visibility !== 'hidden' && s.display !== 'none' && Number(s.opacity) > 0;
  };
  const canvas = document.createElement('canvas');
  canvas.width = canvas.height = 1;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  const rgba = (color) => {
    ctx.clearRect(0, 0, 1, 1);
    ctx.fillStyle = '#000';
    ctx.fillStyle = color;
    ctx.fillRect(0, 0, 1, 1);
    const [r, g, b, a] = ctx.getImageData(0, 0, 1, 1).data;
    return [r, g, b, a / 255];
  };
  const over = (top, bottom) => {
    const a = top[3];
    return [0, 1, 2].map((i) => top[i] * a + bottom[i] * (1 - a)).concat(1);
  };
  const luminance = ([r, g, b]) => {
    const f = (v) => { v /= 255; return v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4; };
    return 0.2126 * f(r) + 0.7152 * f(g) + 0.0722 * f(b);
  };
  // Null when a background image or gradient makes the backdrop unknowable.
  const backdrop = (el) => {
    const layers = [];
    for (let node = el; node; node = node.parentElement) {
      const s = getComputedStyle(node);
      if (s.backgroundImage !== 'none') return null;
      const c = rgba(s.backgroundColor);
      if (c[3] > 0) layers.push(c);
      if (c[3] === 1) break;
    }
    const canvasColor = matchMedia('(prefers-color-scheme: dark)').matches && getComputedStyle(document.documentElement).colorScheme.includes('dark') ? [18, 18, 18, 1] : [255, 255, 255, 1];
    return layers.reverse().reduce((acc, layer) => over(layer, acc), canvasColor);
  };

  const all = [root, ...root.querySelectorAll('*')].filter(visible);
  const findings = { pageOverflowX: document.documentElement.scrollWidth > innerWidth + 1, smallTargets: [], smallText: [], lowContrast: [], clippedText: [], scrollersWithoutScrollbar: [], numericCells: [] };

  const interactive = 'a[href],button,input:not([type=hidden]),select,textarea,summary,[role=button],[role=tab],[role=link],[role=menuitem],[role=checkbox],[role=switch],[tabindex]:not([tabindex="-1"])';
  const minTarget = touch ? 44 : 24;
  for (const el of root.querySelectorAll(interactive)) {
    if (!visible(el)) continue;
    const r = el.getBoundingClientRect();
    const inlineLink = el.tagName === 'A' && getComputedStyle(el).display === 'inline' && el.parentElement && el.parentElement.textContent.trim().length > el.textContent.trim().length + 20;
    if (!inlineLink && Math.min(r.width, r.height) < minTarget) findings.smallTargets.push({ el: describe(el), size: `${Math.round(r.width)}x${Math.round(r.height)}`, min: minTarget });
  }

  for (const el of all) {
    const s = getComputedStyle(el);
    const ownText = [...el.childNodes].some((n) => n.nodeType === 3 && n.textContent.trim());
    if (ownText) {
      const size = parseFloat(s.fontSize);
      if (size < 12) findings.smallText.push({ el: describe(el), px: size });
      const bg = backdrop(el);
      if (bg) {
        const fg = over(rgba(s.color), bg);
        const [hi, lo] = [luminance(fg), luminance(bg)].sort((a, b) => b - a);
        const ratio = (hi + 0.05) / (lo + 0.05);
        const large = size >= 24 || (size >= 18.66 && Number(s.fontWeight) >= 700);
        if (ratio < (large ? 3 : 4.5)) findings.lowContrast.push({ el: describe(el), ratio: Number(ratio.toFixed(2)), needs: large ? 3 : 4.5, disabled: el.matches(':disabled,[aria-disabled=true]') });
      }
    }
    if (el.scrollWidth > el.clientWidth + 1) {
      if (['hidden', 'clip'].includes(s.overflowX) && ownText) findings.clippedText.push({ el: describe(el), ellipsis: s.textOverflow === 'ellipsis', hasTitle: el.hasAttribute('title') });
      if (['auto', 'scroll'].includes(s.overflowX)) findings.scrollersWithoutScrollbar.push({ el: describe(el), scrollbarHidden: s.scrollbarWidth === 'none' || el.offsetHeight - el.clientHeight === 0, hiddenPx: el.scrollWidth - el.clientWidth });
    }
  }

  const numeric = /^[\s($€£¥+\-−–]*\d[\d,.\s]*\s*(%|[kKmMbB]|bn|bps|x|[a-z]{1,3})?\)?$/;
  for (const cell of root.querySelectorAll('td,[role=cell],[role=gridcell]')) {
    if (!visible(cell) || !numeric.test(cell.textContent.trim())) continue;
    const s = getComputedStyle(cell);
    const mono = /mono|courier|consolas|menlo/i.test(s.fontFamily);
    const tabular = mono || s.fontVariantNumeric.includes('tabular-nums');
    const right = ['right', 'end'].includes(s.textAlign);
    if (!tabular || !right) findings.numericCells.push({ el: describe(cell), tabular, rightAligned: right });
  }
  for (const key of Object.keys(findings)) if (Array.isArray(findings[key]) && findings[key].length > 25) findings[key] = [...findings[key].slice(0, 25), { truncated: findings[key].length }];
  return findings;
}

// Runs in the page after each Tab press.
function focusStop() {
  const el = document.activeElement;
  if (!el || el === document.body) return null;
  const r = el.getBoundingClientRect();
  const cx = r.left + r.width / 2;
  const cy = r.top + r.height / 2;
  const inViewport = r.top >= 0 && r.left >= 0 && r.bottom <= innerHeight && r.right <= innerWidth;
  const hit = inViewport ? document.elementFromPoint(cx, cy) : null;
  const s = getComputedStyle(el);
  window.__polishStops = window.__polishStops || [];
  window.__polishStops.push(el);
  return {
    el: `${el.tagName.toLowerCase()}${el.id ? `#${el.id}` : ''} "${(el.getAttribute('aria-label') || el.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 40)}"`,
    inViewport,
    obscured: Boolean(hit) && !el.contains(hit) && !hit.contains(el),
    focusStyle: [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.textDecorationLine].join('|'),
  };
}

const browser = await chromium.connectOverCDP(args.cdp);
const context = browser.contexts()[0];
const page = await context.newPage();
const cdp = await context.newCDPSession(page);
const report = { label: args.label, generatedAt: new Date().toISOString(), selector: args.selector || null, captures: [], keyboard: [] };

async function setDevice(width, touch) {
  const height = touch ? 800 : 900;
  await cdp.send('Emulation.setDeviceMetricsOverride', { width, height, deviceScaleFactor: touch ? 2 : 1, mobile: touch });
  await cdp.send('Emulation.setTouchEmulationEnabled', touch ? { enabled: true, maxTouchPoints: 5 } : { enabled: false });
}

async function capture(name, state, width, touch) {
  await page.goto(state.url, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const target = args.selector ? page.locator(args.selector).first() : null;
  const file = `${name}.png`;
  if (target && (await target.count())) await target.screenshot({ path: path.join(outDir, file) });
  else await page.screenshot({ path: path.join(outDir, file), fullPage: true });
  const findings = await page.evaluate(probe, { selector: args.selector || null, touch });
  report.captures.push({ name, file, state: state.name, width, touch, findings });
  console.log(`captured ${name}`);
}

for (const state of states) {
  for (const width of widths) {
    const touch = width <= TOUCH_MAX_WIDTH;
    await setDevice(width, touch);
    for (const scheme of schemes) {
      await page.emulateMedia({ colorScheme: scheme, reducedMotion: 'no-preference', forcedColors: 'none' });
      await capture(`${state.name}-${width}-${scheme}`, state, width, touch);
    }
  }
}

const desktop = widths.filter((w) => w > TOUCH_MAX_WIDTH)[0] || widths[widths.length - 1];
await setDevice(desktop, false);
for (const extra of extras) {
  await page.emulateMedia({ colorScheme: 'light', reducedMotion: extra === 'reduced-motion' ? 'reduce' : 'no-preference', forcedColors: extra === 'forced-colors' ? 'active' : 'none' });
  if (extra === 'zoom-200') await cdp.send('Emulation.setDeviceMetricsOverride', { width: Math.round(desktop / 2), height: 450, deviceScaleFactor: 2, mobile: false });
  await capture(`${states[0].name}-${extra}`, states[0], extra === 'zoom-200' ? Math.round(desktop / 2) : desktop, false);
  if (extra === 'zoom-200') await setDevice(desktop, false);
}

// Keyboard walk at the first desktop width, first state.
await page.emulateMedia({ colorScheme: 'light', reducedMotion: 'no-preference', forcedColors: 'none' });
await page.goto(states[0].url, { waitUntil: 'networkidle' });
if (args.selector) await page.evaluate((sel) => { const el = document.querySelector(sel); if (el) { el.scrollIntoView(); } }, args.selector);
for (let i = 0; i < Number(args['tab-stops']); i += 1) {
  await page.keyboard.press('Tab');
  const stop = await page.evaluate(focusStop);
  if (!stop) break;
  if (report.keyboard.length > 1 && report.keyboard[0].el === stop.el) break;
  report.keyboard.push({ order: i + 1, ...stop });
}
const restStyles = await page.evaluate(() => {
  if (document.activeElement) document.activeElement.blur();
  return (window.__polishStops || []).map((el) => { const s = getComputedStyle(el); return [s.outlineStyle, s.outlineWidth, s.outlineColor, s.boxShadow, s.borderColor, s.backgroundColor, s.textDecorationLine].join('|'); });
});
report.keyboard = report.keyboard.map((stop, i) => ({ order: stop.order, el: stop.el, inViewport: stop.inViewport, obscured: stop.obscured, visibleFocusChange: stop.focusStyle !== restStyles[i] }));

await page.close();
await browser.close();

fs.writeFileSync(path.join(outDir, 'report.json'), JSON.stringify(report, null, 2));

// Contact sheet: one column per label found under --out, one row per capture.
const labels = fs.readdirSync(args.out).filter((d) => fs.existsSync(path.join(args.out, d, 'report.json'))).sort((a, b) => (a === 'before' ? -1 : b === 'before' ? 1 : a.localeCompare(b)));
const reports = Object.fromEntries(labels.map((l) => [l, JSON.parse(fs.readFileSync(path.join(args.out, l, 'report.json'), 'utf8'))]));
const names = [...new Set(labels.flatMap((l) => reports[l].captures.map((c) => c.name)))];
const count = (f) => Object.entries(f).map(([k, v]) => [k, Array.isArray(v) ? v.length : v ? 1 : 0]).filter(([, n]) => n);
const esc = (s) => String(s).replace(/[&<>]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;' })[c]);
const stamp = Date.now();
const html = `<!doctype html><meta charset="utf-8"><title>Polish capture</title>
<style>
:root{color-scheme:light dark}body{font:14px/1.4 system-ui,sans-serif;margin:24px}
table{border-collapse:collapse;width:100%}th,td{border:1px solid color-mix(in srgb,currentColor 20%,transparent);padding:8px;vertical-align:top;text-align:left}
th{position:sticky;top:0;background:Canvas}img{max-width:100%;border:1px solid color-mix(in srgb,currentColor 20%,transparent)}
code{font:12px ui-monospace,monospace}.n{font-variant-numeric:tabular-nums}
</style>
<h1>Polish capture</h1>
<table><thead><tr><th>Capture</th>${labels.map((l) => `<th>${esc(l)}</th>`).join('')}</tr></thead><tbody>
${names.map((name) => `<tr><td><code>${esc(name)}</code></td>${labels.map((l) => {
    const c = reports[l].captures.find((x) => x.name === name);
    if (!c) return '<td></td>';
    const counts = count(c.findings).map(([k, n]) => `<div><code>${k}</code> <span class="n">${n}</span></div>`).join('') || '<div>no probe findings</div>';
    return `<td><a href="${l}/${c.file}?t=${stamp}"><img loading="lazy" src="${l}/${c.file}?t=${stamp}"></a>${counts}</td>`;
  }).join('')}</tr>`).join('\n')}
<tr><td><code>keyboard walk</code></td>${labels.map((l) => `<td>${reports[l].keyboard.map((k) => `<div class="n">${k.order}. ${esc(k.el)}${k.inViewport ? '' : ' <b>off-screen</b>'}${k.obscured ? ' <b>obscured</b>' : ''}${k.visibleFocusChange ? '' : ' <b>no focus style</b>'}</div>`).join('') || 'no tab stops'}</td>`).join('')}</tr>
</tbody></table>`;
fs.writeFileSync(path.join(args.out, 'index.html'), html);
console.log(`report: ${path.join(outDir, 'report.json')}`);
console.log(`contact sheet: ${path.join(args.out, 'index.html')}`);
