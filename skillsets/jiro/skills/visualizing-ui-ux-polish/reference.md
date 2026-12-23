# Kit reference

The kit draws each frame from its time alone. `render.mjs` seeks the page frame by frame and pipes the frames to ffmpeg.

| Path | Purpose | Edit it? |
| --- | --- | --- |
| `component/config.json` | Size, scroll container, reference screenshots, capture settings | Yes |
| `component/ref/` | Markup, CSS and screenshots captured from the real component | Regenerate with `tools/capture-real.mjs` |
| `component/states.js` | Builds the component's DOM for any point in the round | Yes |
| `component/overrides.css` | `x-*` hold-back classes and the mounting rules | Yes |
| `component/timeline.js` | The storyboard as data | Yes |
| `component/copy.json` | Every on-screen label | Yes |
| `js/engine.js` | Measures states and morphs layers | No |
| `js/main.js` | Compiles the timeline, camera, marks, pointer | No |
| `test/`, `tools/`, `render.mjs`, `stage.css`, `index.html` | Tests, review stills, renderer, stage | No |

To see one frame, serve the folder over HTTP and open `index.html?cut=short&t=12.5`.

## config.json

- `width`, `height`: the component's box in CSS pixels. The stage scales it to fit, up to 1.8x.
- `scroll`: selector of the scroll container inside the component, or `null`.
- `refs.first`, `refs.last`: the screenshots the tests compare with the first and last frames. `refs.last` must match the last state's theme.
- `capture.selector`, `capture.viewport`, `capture.shots`: what `tools/capture-real.mjs` records. Each shot has an `id` and the fixture's query string. Files are named `before-ID` and `after-ID`.
- Capture at 1080px wide. The video page is 1080px wide, and media queries must match. Use a phone width only for a component that exists only on a phone.

## states.js

Export these names:

| Export | Contract |
| --- | --- |
| `BEFORE`, `AFTER` | Flag objects for the first and last states. Every other state is a patch of flags on top |
| `loadTemplates()` | Fetches the captured markup and CSS and adds the CSS to the page |
| `build(flags)` | Returns a new root element for those flags |
| `scrollFor(flags)` | Returns a function that gives the scroll offset for the state |
| `fadesFor({ flags, scrollTop, maxScroll })` | Returns `{ top, bottom }` fade heights in pixels. Return zeros when the component has no scroll fade |

Rules:

- Use one flag per edit.
- Build early states from the before markup and late states from the after markup. Switch documents at the edit that changes the structure most.
- Hold back an edit that has not happened yet with one `x-*` class in `overrides.css`. Take its values from `component/ref/before-*.css`.
- Both versions of a Vue component share one scoped-style hash. Rename `data-v-` to `data-b-` in the before markup and CSS. If the styles are not scoped, nest each version's rules under an attribute on its root.
- If the component uses `position: fixed` or viewport units, add a mounting rule in `overrides.css` that pins it to the measuring box.

Keys:

- `data-k` names a layer. The engine glides layers that share a key and fades the rest. Set the same key on the matching element in both versions: rows, labels, descriptions, badges, buttons, and anything that reorders.
- `data-sec` names a section. The engine keys an element with no `data-k` from its section, tag, first class, and position. Rely on that only where both versions share class names.
- Set `data-k` on an unpainted element to aim a mark, the camera, or the pointer at it. It adds no layer.
- `data-leaf` forces an element and its subtree into one layer.
- Key list items by name, not by position. The engine throws on a duplicate key.

## timeline.js

Export `CUTS`: `{ short: { intro, tempo, beats, payoff }, full: {...} }`. `full` is optional. Times inside a beat are seconds from its start, before `tempo` scales them.

| Field | Meaning |
| --- | --- |
| `id` | Matches an entry in `copy.json` under the cut's name |
| `dur` | Length of the beat |
| `steps` | `[{ at, dur, patch }]`. Each step patches the flags and morphs to the new state. Use `set` in place of `patch` to replace all flags |
| `cam` | `{ key, zoom }`. Omit it for full view |
| `marks` | `{ type: 'box' or 'strike' or 'target' or 'callout', key, of, at, pad, number, size, note }`. A callout draws a box and a red tag with the text from the beat's `callouts` entry in `copy.json`, named by `note`. `of` is the index of the state the mark measures: 0 is the beat's first state, 1 is the state after the first step. The mark fades when that state is left |
| `pointer`, `pointers` | `{ kind: 'cursor' or 'touch', points: [{ at, key, dx, dy } or { at, x, y }], taps: [at], stay, until }` |
| `keycap` | `{ text, presses: [at] }` |
| `rings` | `[{ at, until, key }]`. Draws the focus ring on an element |
| `presence` | `{ out, in, inDur }`. Hides the component and brings it back with a slide |

Steps in one beat must not overlap in time. The last step that started decides the picture.

The camera travels for up to 0.45 seconds in the hold at the end of the previous beat. If that hold is shorter than 0.2 seconds, the travel runs into the beat and the marks wait for it.

## Timing

Start from these values. Times are seconds from the beat's start, before `tempo`.

| Moment | Start | Length |
| --- | --- | --- |
| Label wipes on | 0.04 | 0.38 |
| Mark draws on | 0.12 | 0.34 |
| Morph | 0.7 to 1.0 | 0.5 to 0.8 |
| Mark fades | Morph start + 0.3 | 0.28 |
| Second step in the same beat | First morph end + 0.25 | 0.4 to 0.7 |
| Callout | Last morph end + 0.1 | Until the beat ends |
| Pointer arrives | 0.3 before its tap | Travel 0.5 to 0.75 |
| Hold after the last morph | | At least 0.3 |
| Label fades | Beat end minus 0.2 | 0.2 |

A beat with one mark and one morph lasts 1.8 to 2.2 seconds. Add 0.5 to 0.8 seconds for a second step, a callout, or a pointer.

## When a still looks wrong

| Symptom | Cause | Fix |
| --- | --- | --- |
| The component is one flat colour | A container's z-index lifted its layer above the rest | Remove the z-index in a mounting rule |
| Text disappears halfway through a morph | The element exists in only one of the two states | Give both versions the same `data-k` |
| A border flashes dark during a morph | One side has a border and the other has none | Keep the key and let the engine fade it; check that the hold-back class sets `border: 0` and not a colour |
| An element jumps at the start of a morph | A hold-back class does not reproduce the earlier look | Fix the class from the before CSS |
| The first frame fails the pixel test | The capture and the page differ in fonts, viewport, or theme | Load the same font link as the fixture and match the viewport |
| A label wraps to three lines | The label is too long | Cut it to 7 words |
| The camera test fails | A step starts before the camera settles, or ends too close to the beat's end | Move the step later, or lengthen the beat's hold |
| The camera crops the target | The zoom is too high for the target's width | Lower `zoom` until the target fits |
