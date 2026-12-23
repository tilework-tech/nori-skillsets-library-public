import { after, before, describe, test } from 'node:test';
import assert from 'node:assert/strict';
import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { FRAME, ROOT, frameAt, mismatch, openVideo, serve } from './harness.mjs';

const copy = JSON.parse(await readFile(join(ROOT, 'component/copy.json'), 'utf8'));
const config = JSON.parse(await readFile(join(ROOT, 'component/config.json'), 'utf8'));

// The short cut is the default deliverable. A full cut is optional.
const CUTS = [
  { cut: 'short', edits: copy.short, min: 15, max: 30 },
  { cut: 'full', edits: copy.full ?? [], min: 30, max: 90 },
].filter((entry) => entry.edits.length > 0);

for (const { cut, edits, min, max } of CUTS) describe(`polish video, ${cut} cut`, () => {
  let server;
  let video;
  let exact;

  before(async () => {
    server = await serve();
    video = await openVideo({ url: server.url, cut });
    exact = await openVideo({ url: server.url, cut, referenceScale: true });
  });

  after(async () => {
    await video?.browser.close();
    await exact?.browser.close();
    server?.close();
  });

  test('opens on the component exactly as the real one rendered before the polish pass', async () => {
    const actual = await frameAt({ page: exact.page, t: 0, selector: '#component' });
    const result = await mismatch({ actual, reference: config.refs.first });
    assert.ok(result.sizeDelta <= 2, `component size differs from the reference by ${result.sizeDelta}px`);
    assert.ok(result.ratio < 0.007, `${(result.ratio * 100).toFixed(2)}% of pixels differ from the real component`);
  });

  test('ends on the component exactly as the real one renders after the polish pass', async () => {
    const duration = await exact.page.evaluate(() => window.__duration);
    const actual = await frameAt({ page: exact.page, t: duration, selector: '#component' });
    const result = await mismatch({ actual, reference: config.refs.last });
    assert.ok(result.sizeDelta <= 2, `component size differs from the reference by ${result.sizeDelta}px`);
    assert.ok(result.ratio < 0.007, `${(result.ratio * 100).toFixed(2)}% of pixels differ from the real component`);
  });

  test(`runs for ${min} to ${max} seconds`, async () => {
    const duration = await video.page.evaluate(() => window.__duration);
    assert.ok(duration >= min && duration <= max, `duration is ${duration}s`);
  });

  test('gives every edit in the storyboard between 1 and 5 seconds on screen', async () => {
    const beats = await video.page.evaluate(() => window.__beats);
    for (const edit of edits) {
      const beat = beats.find((candidate) => candidate.id === edit.id);
      assert.ok(beat, `no beat for "${edit.id}"`);
      const seconds = beat.end - beat.start;
      assert.ok(seconds >= 1 && seconds <= 5, `"${edit.id}" is on screen for ${seconds.toFixed(2)}s`);
    }
    const duration = await video.page.evaluate(() => window.__duration);
    const starts = edits.map((edit) => beats.find((candidate) => candidate.id === edit.id).start);
    assert.deepEqual(starts, [...starts].sort((a, b) => a - b), 'edits play out of storyboard order');
    assert.ok(beats.every((beat) => beat.start >= 0 && beat.end <= duration), 'a beat runs past the video');
  });

  test('shows each edit its own label, readable at phone size and clear of the component', async () => {
    const beats = await video.page.evaluate(() => window.__beats);
    for (const edit of edits) {
      const beat = beats.find((candidate) => candidate.id === edit.id);
      assert.ok(beat, `no beat for "${edit.id}"`);
      await video.page.evaluate((time) => window.__render(time), (beat.start + beat.end) / 2);
      const label = video.page.locator('[data-role="label"]');
      assert.equal((await label.innerText()).trim(), edit.label);
      const box = await label.boundingBox();
      const fontSize = await label.evaluate((el) => parseFloat(getComputedStyle(el).fontSize));
      const stage = await video.page.locator('[data-role="component-area"]').boundingBox();
      const opacity = await label.evaluate((el) => {
        let value = 1;
        for (let node = el; node != null; node = node.parentElement) value *= parseFloat(getComputedStyle(node).opacity);
        return value;
      });
      assert.ok(fontSize >= 40 && box.height >= 40, `"${edit.id}" label is ${fontSize}px`);
      assert.ok(opacity > 0.99, `"${edit.id}" label is not fully visible mid-beat`);
      assert.ok(box.y >= 0, `"${edit.id}" label starts above the frame`);
      assert.ok(box.x >= 0 && box.x + box.width <= FRAME.width, `"${edit.id}" label leaves the frame`);
      assert.ok(box.y + box.height <= stage.y, `"${edit.id}" label overlaps the component`);
    }
  });

  test('draws the same frame for the same time, whatever was drawn before it', async () => {
    // Times in holds and in the middle of morphs and camera moves.
    const duration = await video.page.evaluate(() => window.__duration);
    for (const share of [0.05, 0.096, 0.13, 0.176, 0.25, 0.3, 0.366, 0.45, 0.52, 0.6, 0.701, 0.8, 0.9, 0.97]) {
      const t = duration * share;
      const first = await frameAt({ page: video.page, t });
      await frameAt({ page: video.page, t: duration * 0.59 });
      const second = await frameAt({ page: video.page, t });
      await frameAt({ page: video.page, t: duration * 0.04 });
      const third = await frameAt({ page: video.page, t });
      assert.ok(first.equals(second), `frame at ${t}s changed after seeking forward and back`);
      assert.ok(first.equals(third), `frame at ${t}s changed after seeking backward and forward`);
    }
  });

  test('holds the camera still while the component changes', async () => {
    const changes = await video.page.evaluate(() => window.__changes);
    assert.ok(changes.length > 0, 'the cut has no changes');
    const frame = async (t) => {
      await video.page.evaluate((time) => window.__render(time), t);
      return video.page.locator('#component').boundingBox();
    };
    for (const change of changes) {
      const atStart = await frame(change.start);
      const atEnd = await frame(change.end);
      assert.deepEqual(atEnd, atStart, `the camera moves during the change at ${change.start.toFixed(2)}s`);
    }
  });

  test('changes the picture during every edit', async () => {
    const beats = await video.page.evaluate(() => window.__beats);
    for (const edit of edits) {
      const beat = beats.find((candidate) => candidate.id === edit.id);
      assert.ok(beat, `no beat for "${edit.id}"`);
      const area = '[data-role="component-area"]';
      const start = await frameAt({ page: video.page, t: beat.start, selector: area });
      let changed = false;
      for (const share of [0.25, 0.5, 0.75, 0.99]) {
        const later = await frameAt({
          page: video.page,
          t: beat.start + (beat.end - beat.start) * share,
          selector: area,
        });
        if (!start.equals(later)) changed = true;
      }
      assert.ok(changed, `nothing changes on screen during "${edit.id}"`);
    }
  });
});
