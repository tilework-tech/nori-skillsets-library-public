// Compiles the storyboard into a timeline and exposes the page's contract:
//   window.__ready      true once every state is measured
//   window.__duration   length of the video in seconds
//   window.__beats      [{ id, start, end }] in play order
//   window.__render(t)  draws the frame for time t; a pure function of t
import { clamp01, ease, lerp, pair, snapshot } from './engine.js';
import { BEFORE, build, fadesFor, loadTemplates, scrollFor } from '../component/states.js';
import { CUTS } from '../component/timeline.js';

const AREA = { w: 1080, h: 1590 };
const STAGE = { light: [236, 238, 242], dark: [13, 14, 14] };
const INK = { light: [217, 45, 32], dark: [255, 122, 107] };
const QUIET = { light: [107, 114, 128], dark: [150, 156, 166] };
const RING = { light: '#198038', dark: '#42be65' };

const $ = (id) => document.getElementById(id);
const query = new URLSearchParams(location.search);
const cut = query.get('cut') ?? 'short';
const plan = CUTS[cut];
if (plan == null) throw new Error(`No cut named "${cut}" in component/timeline.js`);
const config = await (await fetch('component/config.json')).json();
const DRAWER = { w: config.width, h: config.height };
// The component fills the area at rest, up to 1.8x.
const homeScale = Math.min(1.8, (AREA.w - 120) / DRAWER.w, (AREA.h - 70) / DRAWER.h);
const HOME = { Z: homeScale, x: (AREA.w - homeScale * DRAWER.w) / 2, y: 30 };
for (const id of ['component', 'measure']) Object.assign($(id).style, { width: `${DRAWER.w}px`, height: `${DRAWER.h}px` });
const copy = await (await fetch('component/copy.json')).json();
await loadTemplates();
await document.fonts.ready;
await Promise.all(
  ['400', '500', '600'].flatMap((weight) => [
    document.fonts.load(`${weight} 16px Inter`),
    document.fonts.load(`${weight} 16px "IBM Plex Mono"`),
  ]),
);

// ---- states and transitions -------------------------------------------------

const states = new Map();
const stateFor = (flags) => {
  const id = JSON.stringify(flags);
  if (!states.has(id)) {
    const measured = snapshot({
      host: $('measure'), root: build(flags), theme: flags.theme,
      scroll: scrollFor(flags), scrollSelector: config.scroll,
    });
    measured.fades = fadesFor({ flags, scrollTop: measured.scrollTop, maxScroll: measured.maxScroll });
    measured.id = id;
    states.set(id, measured);
  }
  return states.get(id);
};

const beats = [];
const transitions = [];
let flags = { ...BEFORE };
let clock = plan.intro;
beats.push({ id: 'intro', start: 0, end: plan.intro, states: [stateFor(flags)], steps: [], dur: plan.intro });

const scaled = (beat, tempo) => {
  const time = (value) => (value == null ? value : value * tempo);
  return {
    ...beat,
    dur: time(beat.dur),
    steps: beat.steps.map((s) => ({ ...s, at: time(s.at), dur: time(s.dur) })),
    marks: (beat.marks ?? []).map((m) => ({ ...m, at: time(m.at) })),
    rings: (beat.rings ?? []).map((r) => ({ ...r, at: time(r.at), until: time(r.until) })),
    keycap: beat.keycap == null ? null : { ...beat.keycap, presses: beat.keycap.presses.map(time) },
    pointers: [...(beat.pointers ?? []), ...(beat.pointer == null ? [] : [beat.pointer])].map((pointer) => ({
      ...pointer,
      until: time(pointer.until),
      points: pointer.points.map((p) => ({ ...p, at: time(p.at) })),
      taps: pointer.taps.map(time),
    })),
    presence:
      beat.presence == null ? null : { out: time(beat.presence.out), in: time(beat.presence.in), inDur: time(beat.presence.inDur) },
  };
};

const addBeat = (raw, tempo) => {
  const beat = scaled(raw, tempo);
  beat.start = clock;
  beat.end = clock + beat.dur;
  beat.states = [stateFor(flags)];
  for (const s of beat.steps) {
    const from = stateFor(flags);
    flags = s.set != null ? { ...s.set } : { ...flags, ...s.patch };
    const to = stateFor(flags);
    beat.states.push(to);
    transitions.push({ t0: clock + s.at, t1: clock + s.at + s.dur, from, to });
  }
  clock = beat.end;
  beats.push(beat);
};

for (const raw of plan.beats) {
  const edit = copy[cut].find((entry) => entry.id === raw.id);
  if (edit == null) throw new Error(`component/copy.json has no "${cut}" entry for beat "${raw.id}"`);
  addBeat({ ...raw, label: edit.label, callouts: edit.callouts ?? {}, eyebrow: edit.eyebrow ?? copy.chapters[edit.chapter] }, plan.tempo);
}
for (const raw of plan.payoff) addBeat({ ...raw, label: copy.payoff[raw.copy], eyebrow: '' }, 1);
const duration = clock;

// ---- camera ------------------------------------------------------------------

const camFor = (beat) => {
  if (beat.cam == null) return HOME;
  const source = beat.states[Math.max(0, beat.states.length - 2)];
  const rect = source.rects.get(beat.cam.key) ?? beat.states[beat.states.length - 1].rects.get(beat.cam.key);
  if (rect == null) throw new Error(`Camera target "${beat.cam.key}" is not in beat "${beat.id}"`);
  const Z = HOME.Z * beat.cam.zoom;
  const width = Z * DRAWER.w;
  // Aim at the text when there is some: a heading's box spans the whole row.
  const left = rect.lines.length > 0 ? Math.min(...rect.lines.map((line) => line.x)) : rect.x;
  const right = rect.lines.length > 0 ? Math.max(...rect.lines.map((line) => line.x + line.w)) : rect.x + rect.w;
  const x = width <= AREA.w - 80 ? (AREA.w - width) / 2 : Math.min(60, Math.max(AREA.w - 60 - width, AREA.w / 2 - (Z * (left + right)) / 2));
  const y = Math.min(HOME.y, Math.max(AREA.h - 41 - Z * DRAWER.h, 700 - Z * (rect.y + rect.h / 2)));
  if (Z * DRAWER.h <= AREA.h - 71) return { Z, x, y: HOME.y };
  return { Z, x, y };
};
beats.forEach((beat) => {
  beat.camTarget = camFor(beat);
});

// The camera travels in the hold at the end of the previous beat, after that
// beat's last change, so it is still for every mark and morph. When the hold
// is too short, the travel runs into the beat and the marks wait for it.
const TRAVEL = 0.45;
beats.forEach((beat, index) => {
  const previous = beats[index - 1];
  const lastChange = previous == null ? 0 : Math.max(0, ...previous.steps.map((s) => s.at + s.dur));
  const room = previous == null ? 0 : Math.min(TRAVEL, Math.max(0, previous.dur - lastChange - 0.05));
  beat.travel = { from: beat.start - room, to: room >= 0.2 ? beat.start : beat.start - room + TRAVEL };
  beat.settled = Math.max(0, beat.travel.to - beat.start);
});

const camAt = (t) => {
  let index = 0;
  beats.forEach((beat, n) => {
    if (beat.travel.from <= t) index = n;
  });
  const beat = beats[index];
  const previous = index > 0 ? beats[index - 1].camTarget : HOME;
  const p = ease((t - beat.travel.from) / (beat.travel.to - beat.travel.from));
  return { Z: lerp(previous.Z, beat.camTarget.Z, p), x: lerp(previous.x, beat.camTarget.x, p), y: lerp(previous.y, beat.camTarget.y, p) };
};

// ---- drawing -----------------------------------------------------------------

const views = new Map();
let mounted = null;
const showPair = (from, to, p) => {
  const id = `${from.id}>${to.id}`;
  if (!views.has(id)) views.set(id, pair({ from, to, fades: { from: from.fades, to: to.fades } }));
  const view = views.get(id);
  if (mounted !== view) {
    $('component').replaceChildren(view.view);
    mounted = view;
  }
  view.update(p);
};

const rgb = (from, to, p) => `rgb(${[0, 1, 2].map((n) => Math.round(lerp(from[n], to[n], p))).join(', ')})`;
const svg = (tag, attrs) => `<${tag} ${Object.entries(attrs).map(([k, v]) => `${k}="${v}"`).join(' ')}/>`;
const fade = (t, start, end, edge = 0.22) => clamp01((t - start) / edge) * clamp01((end - t) / edge);

const stateAt = (beat, local) => {
  let index = 0;
  beat.steps.forEach((s, n) => {
    if (local >= s.at + s.dur / 2) index = n + 1;
  });
  return beat.states[index];
};

const pointAt = (beat, point) => {
  if (point.key == null) return { x: point.x, y: point.y };
  const rect =
    (point.at == null ? null : stateAt(beat, point.at).rects.get(point.key)) ??
    beat.states.map((state) => state.rects.get(point.key)).find((found) => found != null);
  if (rect == null) throw new Error(`Pointer target "${point.key}" is not in beat "${beat.id}"`);
  return { x: rect.x + rect.w / 2 + (point.dx ?? 0), y: rect.y + rect.h / 2 + (point.dy ?? 0) };
};

const drawOverlay = (args) => {
  const { beat, local, cam, dark } = args;
  const ink = rgb(INK.light, INK.dark, dark);
  const toArea = (rect) => ({ x: cam.x + cam.Z * rect.x, y: cam.y + cam.Z * rect.y, w: cam.Z * rect.w, h: cam.Z * rect.h });
  const parts = [];

  for (const mark of beat.marks ?? []) {
    const of = mark.of ?? Math.max(0, beat.states.length - 2);
    const rect = beat.states[of].rects.get(mark.key);
    if (rect == null) throw new Error(`Mark target "${mark.key}" is not in beat "${beat.id}"`);
    const start = mark.at ?? Math.max(0.12 * plan.tempo, beat.settled + 0.04);
    const leaving = beat.steps[of];
    const end = leaving != null ? leaving.at + 0.3 : beat.dur - 0.08;
    if (local < start || local > end) continue;
    const drawn = ease((local - start) / 0.34);
    const opacity = clamp01((end - local) / 0.28);
    const stroke = { fill: 'none', stroke: ink, 'stroke-width': 5, 'stroke-linecap': 'round', opacity };
    if (mark.type === 'strike') {
      rect.lines.forEach((line, n) => {
        const at = toArea(line);
        const share = clamp01(drawn * rect.lines.length - n);
        if (share <= 0) return;
        const y = at.y + at.h * 0.56;
        parts.push(svg('line', { ...stroke, x1: at.x - 4, y1: y, x2: at.x - 4 + (at.w + 8) * share, y2: y }));
      });
      continue;
    }
    const size = mark.type === 'target' ? { x: rect.x + rect.w / 2 - mark.size / 2, y: rect.y + rect.h / 2 - mark.size / 2, w: mark.size, h: mark.size } : rect;
    const pad = mark.pad ?? 7;
    const at = toArea(size);
    const frame = { x: at.x - pad, y: at.y - pad, width: at.w + pad * 2, height: at.h + pad * 2, rx: Math.min(18, (at.h + pad * 2) / 2) };
    if (mark.type === 'callout') {
      // A note beside the box: where a removed control went, or what is new.
      const text = beat.callouts[mark.note];
      if (text == null) throw new Error(`component/copy.json has no callout "${mark.note}" for beat "${beat.id}"`);
      // The note sits on a solid tag so it reads over whatever is under it.
      const size = 36;
      const width = text.length * size * 0.54 + 36;
      const below = frame.y + frame.height + 76 < AREA.h;
      const x = Math.min(AREA.w - 24 - width, Math.max(24, frame.x + frame.width - width));
      const y = below ? frame.y + frame.height + 12 : frame.y - 12 - 58;
      const shown = opacity * clamp01((drawn - 0.4) / 0.4);
      parts.push(svg('rect', { ...frame, ...stroke, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 - drawn }));
      parts.push(svg('rect', { x, y, width, height: 58, rx: 12, fill: ink, opacity: shown }));
      parts.push(
        `<text x="${x + 18}" y="${y + 41}" textLength="${width - 36}" lengthAdjust="spacingAndGlyphs" font-family="Inter" font-weight="600" font-size="${size}" fill="#fff" opacity="${shown}">${text}</text>`,
      );
    } else if (mark.type === 'target') {
      parts.push(svg('rect', { ...frame, ...stroke, 'stroke-dasharray': '14 10', opacity: opacity * drawn, fill: ink, 'fill-opacity': 0.08 }));
    } else {
      parts.push(svg('rect', { ...frame, ...stroke, pathLength: 1, 'stroke-dasharray': 1, 'stroke-dashoffset': 1 - drawn }));
      if (mark.number != null && drawn > 0.5)
        parts.push(
          `<text x="${frame.x + frame.width + 16}" y="${frame.y + frame.height / 2 + 15}" font-family="Inter" font-weight="600" font-size="44" fill="${ink}" opacity="${opacity}">${mark.number}</text>`,
        );
    }
  }

  for (const ring of beat.rings ?? []) {
    if (local < ring.at || local >= ring.until) continue;
    const rect = stateAt(beat, local).rects.get(ring.key);
    if (rect == null) throw new Error(`Ring target "${ring.key}" is not in beat "${beat.id}"`);
    const at = toArea({ x: rect.x - 3, y: rect.y - 3, w: rect.w + 6, h: rect.h + 6 });
    const pop = ease((local - ring.at) / 0.14);
    parts.push(
      svg('rect', {
        x: at.x, y: at.y, width: at.w, height: at.h, rx: Math.min((rect.radius + 3) * cam.Z, at.h / 2),
        fill: 'none', stroke: dark > 0.5 ? RING.dark : RING.light, 'stroke-width': 2 * cam.Z, opacity: pop,
      }),
    );
  }

  for (const pointer of beat.pointers ?? []) {
    const { points, taps, kind } = pointer;
    const first = points[0].at;
    const last = pointer.stay ? beat.dur - 0.05 : (pointer.until ?? Math.max(points[points.length - 1].at, ...taps) + 0.75 * plan.tempo);
    if (local >= first - 0.2 && local <= last) {
      let position = pointAt(beat, points[0]);
      for (let n = 1; n < points.length; n += 1) {
        const p = ease((local - points[n - 1].at) / (points[n].at - points[n - 1].at));
        if (local >= points[n - 1].at) {
          const a = pointAt(beat, points[n - 1]);
          const b = pointAt(beat, points[n]);
          position = { x: lerp(a.x, b.x, p), y: lerp(a.y, b.y, p) };
        }
      }
      const x = cam.x + cam.Z * position.x;
      const y = cam.y + cam.Z * position.y;
      const opacity = fade(local, first - 0.2, last, 0.2);
      for (const tap of taps) {
        const age = (local - tap) / 0.45;
        if (age < 0 || age > 1) continue;
        parts.push(svg('circle', { cx: x, cy: y, r: 16 + 44 * ease(age), fill: 'none', stroke: ink, 'stroke-width': 4, opacity: (1 - age) * 0.9 }));
      }
      const press = taps.some((tap) => Math.abs(local - tap) < 0.09) ? 0.86 : 1;
      if (kind === 'touch') {
        parts.push(svg('circle', { cx: x, cy: y, r: 30 * press, fill: 'rgba(60, 64, 72, 0.32)', stroke: 'rgba(255, 255, 255, 0.85)', 'stroke-width': 3, opacity }));
      } else {
        parts.push(
          `<g transform="translate(${x} ${y}) scale(${2.5 * press})" opacity="${opacity}"><path d="M0 0 L0 17 L4.6 12.9 L7.6 19.6 L10.4 18.4 L7.4 11.8 L13.4 11.4 Z" fill="#111" stroke="#fff" stroke-width="1.4" stroke-linejoin="round"/></g>`,
        );
      }
    }
  }
  $('overlay').innerHTML = parts.join('');

  const keycap = $('keycap');
  if (beat.keycap == null) {
    keycap.style.opacity = '0';
  } else {
    const pressed = beat.keycap.presses.some((at) => local >= at && local < at + 0.16);
    keycap.textContent = beat.keycap.text;
    keycap.style.opacity = String(fade(local, 0.1, beat.dur - 0.05, 0.2));
    keycap.style.transform = pressed ? 'translateY(6px)' : 'none';
    keycap.style.boxShadow = pressed ? '0 2px 0 #000, 0 6px 14px rgba(0, 0, 0, 0.25)' : '';
  }
};

const render = (time) => {
  const t = Math.min(Math.max(time, 0), duration);
  let index = beats.findIndex((beat) => t < beat.end);
  if (index === -1) index = beats.length - 1;
  const beat = beats[index];
  const local = t - beat.start;

  // The component: the last transition that has started decides the picture.
  let current = null;
  for (const transition of transitions) if (transition.t0 <= t) current = transition;
  let dark = 0;
  if (current == null) {
    const first = beats[0].states[0];
    showPair(first, first, 1);
  } else {
    const p = ease((t - current.t0) / (current.t1 - current.t0));
    showPair(current.from, current.to, p);
    dark = lerp(current.from.theme === 'dark' ? 1 : 0, current.to.theme === 'dark' ? 1 : 0, p);
  }

  const cam = camAt(t);
  let opacity = 1;
  let shift = 0;
  if (beat.presence != null) {
    const { out, in: back, inDur } = beat.presence;
    if (local >= out && local < back) opacity = 0;
    if (local >= back) {
      const p = ease((local - back) / inDur);
      opacity = p;
      shift = (1 - p) * -34;
    }
  }
  const camera = $('camera');
  // Chrome keeps text rastered at an earlier zoom while a transform changes,
  // which makes a frame depend on the frames drawn before it. Dropping the
  // element out of the tree for one layout gives every frame a fresh raster.
  camera.style.display = 'none';
  void camera.offsetHeight;
  camera.style.display = '';
  camera.style.transform = `translate(${cam.x + shift * cam.Z}px, ${cam.y}px) scale(${cam.Z})`;
  camera.style.opacity = String(opacity);

  const stage = rgb(STAGE.light, STAGE.dark, dark);
  document.documentElement.style.setProperty('--stage', stage);
  document.documentElement.style.setProperty('--ink', rgb(INK.light, INK.dark, dark));
  document.documentElement.style.setProperty('--quiet', rgb(QUIET.light, QUIET.dark, dark));

  const label = $('label');
  const eyebrow = $('eyebrow');
  label.textContent = beat.label ?? '';
  eyebrow.textContent = beat.eyebrow ?? '';
  const shown = beat.label == null ? 0 : fade(local, 0.04, beat.dur, 0.2);
  const wipe = ease((local - 0.04) / 0.38);
  label.style.opacity = String(shown);
  label.style.clipPath = `inset(-10% ${(1 - wipe) * 100}% -10% 0)`;
  const sameChapter = index > 0 && beats[index - 1].eyebrow === beat.eyebrow;
  const nextSame = index < beats.length - 1 && beats[index + 1].eyebrow === beat.eyebrow;
  eyebrow.style.opacity = String(
    Math.min(sameChapter ? 1 : clamp01(local / 0.25), nextSame ? 1 : clamp01((beat.dur - local) / 0.2)),
  );

  drawOverlay({ beat, local, cam, dark });
};

document.documentElement.dataset.theme = 'light';
window.__beats = beats.map((beat) => ({ id: beat.id, start: beat.start, end: beat.end, label: beat.label ?? null }));
window.__duration = duration;
window.__changes = transitions.map((transition) => ({ start: transition.t0, end: transition.t1 }));
window.__scale = HOME.Z;
window.__render = render;
render(Number(query.get('t') ?? 0));
window.__ready = true;
