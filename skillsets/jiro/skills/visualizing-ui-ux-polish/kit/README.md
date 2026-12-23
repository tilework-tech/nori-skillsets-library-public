# UI polish video kit

A working video of a polish pass on a sample notification preferences card.
`fixture/before.html` and `fixture/after.html` are the two versions it was
captured from. Copy this folder, replace `component/` (and drop `fixture/`),
and follow the `visualizing-ui-ux-polish` skill. The field reference is
`../reference.md`.

```bash
npm install && npx playwright install chromium
npm test                 # frames against the real component, timing, labels
node tools/review.mjs    # one still per chapter
node render.mjs          # polish-short.mp4; CUT=full for the long cut
```
