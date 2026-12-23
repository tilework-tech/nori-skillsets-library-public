---
name: visualizing-ui-ux-polish
description: Use after a round of UI polish on a feature, component, or page, or when someone asks to see, review, or show polish work as a video - makes a silent vertical video under 30 seconds that morphs the real component from before to after, with one labelled chapter per group of related edits.
---

<required>
*CRITICAL* Add the following steps to your task tracker: TaskCreate (claude), update_plan (codex), etc.

1. Pin the round: the before commit, the after commit, and the list of every visible edit. (§1)
2. Copy the kit and capture the real component at both commits. (§2)
3. Group the edits into at most 10 chapters and write the labels. (§3)
4. Build the states: the two real ends and every step between them. (§4)
5. Write the timeline. (§5)
6. Run the tests and review two stills per chapter. (§6)
7. Render the video and check frames from the MP4. (§7)
8. Deliver the video, the storyboard, the source, and the list of what is real. (§8)
</required>

# Visualizing UI/UX polish

Make one video per polish round. I review the round from the video, not from the diff.

Do not ask me to approve a storyboard. Send the storyboard with the video. Ask me only when you cannot tell which commits bound the round.

Copy the kit in `{{skills_dir}}/visualizing-ui-ux-polish/kit/` and replace its `component/` folder. The kit holds a working video of a sample notification preferences card, built from `kit/fixture/`. Read `{{skills_dir}}/visualizing-ui-ux-polish/reference.md` before you edit `component/`.

## The format

Use this format for every video. If I ask for a format change, change the kit.

| Property | Value |
| --- | --- |
| Frame | 1080×1920, 60fps, silent |
| Length | 15 to 30 seconds, before any branding |
| Stage | Plain off-white. The component alone, centred, with no device frame |
| Labels | Red, sans, lowercase, 2 to 7 words, above the component. One per chapter |
| Chapter name | One word in small grey capitals above the label |
| Each chapter | Mark the problem in red, morph in place, hold |
| Camera | Zoom for details smaller than a button. Stay at full view for layout changes. Never move during a mark or a morph |
| Pointer | A cursor, a touch dot, or a Tab keycap, only in chapters about interaction |
| Close | The dark-mode reveal when the component has a dark theme. Otherwise hold on the final state |
| Opening | Start on the before state. No title card and no logo |

## 1. Pin the round

- Find the commit before the first polish change and the commit after the last. Read the PRs and `git log` on the component's files. If `polishing-ui-details` ran, read its offer list.
- List every visible edit between the two commits: layout, type, color, controls, copy, states, motion. Read the diff of the component and of each shared component it uses.
- Record the exact before and after string for every copy change.
- If the round spans several PRs, make one video for all of them.

## 2. Copy the kit and capture the real component

```bash
cp -r {{skills_dir}}/visualizing-ui-ux-polish/kit REPO/docs/proof/NAME-polish-video
cd REPO/docs/proof/NAME-polish-video
npm install && npx playwright install chromium
```

- Work on a branch named `docs/NAME-polish-video`.
- Serve the component at both commits from the repository's no-backend fixture page. If the fixture does not exist at the before commit, copy it onto a checkout of that commit.
- Use fake data only. Never point a fixture at a deployed backend.
- If both checkouts share `node_modules`, run one dev server at a time. Two servers on one dependency cache break each other.
- Set the size, scroll container, capture selector, and shots in `component/config.json`.
- Capture both ends:

```bash
node tools/capture-real.mjs before=http://127.0.0.1:4174/FIXTURE.html after=http://127.0.0.1:4173/FIXTURE.html
```

- Open both `-top.png` files. Confirm each one shows the component you expect.

## 3. Group the edits into chapters

- Use at most 10 chapters. Put edits in one chapter when they touch the same region or serve the same purpose.
- Give each chapter 1.8 to 3 seconds. Keep the total under 30 seconds, close included. If the cut runs long, cut an edit. Never shorten a chapter below 1.8 seconds.
- Order the chapters top to bottom through the component. Put behaviour last.
- Cut an edit that needs a setup beat before the fix. Stress content needs one: a very long name, 14 items, a huge count.
- Cut an edit the viewer cannot see at phone size with a zoom.
- Write one label per chapter in `component/copy.json`. Say what changed in the viewer's words: "badge + button become one switch". Never name files, tokens, or CSS properties.
- If I ask for the full cut, add a `full` list with one beat per edit. Aim for 60 to 75 seconds.

## 4. Build the states

- Use the captured markup and CSS for the first and last states. Never redraw them by hand.
- Build each state between them from those two documents. Follow the `states.js` rules in `reference.md`.

## 5. Write the timeline

- Add one entry per chapter to `component/timeline.js`. Start from the timing table in `reference.md`.
- Draw the mark before the morph. Box an element. Strike text that changes.
- If a chapter holds two edits, use two steps. The viewer then sees them in order.
- If a chapter removes a control, add a callout after the morph. The callout shows where the control's job went.
- End every step at least 0.3 seconds before the beat ends. The camera travels in that gap.

## 6. Test and review

```bash
npm test
node tools/review.mjs 0.38 /tmp/review-marks
node tools/review.mjs 0.9 /tmp/review-after
```

- If a test fails, fix the states or the timeline. Never raise a limit in a test.
- Open every still with Read. Use the symptom table in `reference.md`.
- Repeat until the tests pass and every still is clean.

## 7. Render

```bash
node render.mjs out/NAME-polish-short-v1.mp4
```

- Extract a contact sheet from the MP4 and open it:

```bash
node_modules/ffmpeg-static/ffmpeg -y -loglevel error -i out/NAME-polish-short-v1.mp4 -vf "fps=1/1.9,scale=300:-1,tile=7x2" -frames:v 1 /tmp/sheet.jpg
```

## 8. Deliver

- Upload the MP4 to the conversation. In a Slack thread from a Nori session, use `nori-slack upload` with the thread's root `ts`.
- Commit the folder. Push the branch and open a draft PR. Never merge it.
- Report in short lists:
  1. The storyboard: each chapter's label and length.
  2. What is real: the first and last frames, with the pixel difference the test measured.
  3. What you assembled: every state between them.
  4. Every edit you cut and all stress content you added.
  5. What you did not check. You cannot judge easing or pacing from stills.
- If I ask for a public cut, ask which brand intro, outro, and destination to use. Follow any brand or publishing skill in your skillset. Never publish without my approval.
