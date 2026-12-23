---
name: polishing-ui-details
description: Use after the first working version of a UI component or page exists, or when someone asks to touch up, polish, or do a detail pass on one - audits it in a real browser across input modes, viewports, color modes, and content states, fixes the safe details, and offers a ranked list of the next 5 to 10 small details that matter most for ergonomics.
---

<required>
*CRITICAL* Add the following steps to your task tracker: TaskCreate (claude), update_plan (codex), etc.

1. Name the component and get it rendering in a debuggable Chrome with realistic content states. (§1)
2. Read `axes.md` and every file in `patterns/` that matches the component. (§2)
3. Capture the `before` matrix with `capture-matrix.mjs`. (§3)
4. Audit: read the probe report, look at every screenshot, and exercise the component by hand. (§4)
5. Rank the findings. Fix the safe ones now. Offer the rest as a numbered list of 5 to 10. (§5)
6. Implement what I pick, then capture the `after` matrix and compare. (§6)
7. Deliver the contact sheet, the list of changes, and what you did not verify. (§7)
8. Record each new non-obvious detail as a pattern. (§8)
</required>

# Polishing UI details

Audit in the browser, never from the code. Back every finding with a screenshot, a probe result, or an interaction you ran. Back every fix with an `after` capture.

Bundled files live in `{{skills_dir}}/polishing-ui-details/`:

- `capture-matrix.mjs` captures screenshots and runs DOM probes across the matrix.
- `axes.md` lists the checks for each axis.
- `patterns/` holds one file per component type with the details that are easy to miss.

If the repo or your skillset has a design system or theming guide, read it too. If a pattern file conflicts with it, follow the design system.

## 1. Render the component

- State the scope in one sentence: which component, on which page. Polish that component only. Report defects you see elsewhere. Do not fix them.
- Start a Chrome with remote debugging on `http://127.0.0.1:9222`. In a Nori session, use the session browser (`nori-browser`, see the `using-a-web-browser` skill). Elsewhere, start Chrome with `--remote-debugging-port=9222`, or pass a different endpoint with `--cdp`.
- Use a view that needs no backend when the repo has one: a fixture page, a Storybook story, or a test harness. Otherwise run the dev server.
- Make one URL per content state. Required states: typical, empty, one item, overflow (many items and long strings), loading, and error. Skip a state only when the component cannot be in it. Tell me which states you skipped.
- Use fake data. Make it awkward: a 60-character name, a 7-digit number next to a 1-digit number, a negative value, a missing value, a non-Latin string.

## 2. Read the references

Read `axes.md` in full. List `patterns/` and read each file whose name matches a part of the component. A data table with a tab bar above it needs both `numeric-tables.md` and `scrolling-tabs.md`.

## 3. Capture the before matrix

```bash
TOOLS=~/.cache/polishing-ui-details
mkdir -p "$TOOLS" && (cd "$TOOLS" && [ -d node_modules/playwright-core ] || npm install --silent playwright-core)

OUT=REPO/.local/polish/COMPONENT   # a gitignored scratch folder inside the repo, not committed
NODE_PATH="$TOOLS/node_modules" node {{skills_dir}}/polishing-ui-details/capture-matrix.mjs \
  --url typical=http://localhost:5173/fixture?state=typical \
  --url empty=http://localhost:5173/fixture?state=empty \
  --url overflow=http://localhost:5173/fixture?state=overflow \
  --selector '[data-testid=my-component]' \
  --out "$OUT" --label before
```

The script writes `$OUT/before/*.png`, `$OUT/before/report.json`, and `$OUT/index.html`. Defaults:

| Axis | Values |
|---|---|
| Widths | 360, 390, 768, 1280, 1920. Widths up to 820 run with touch and mobile emulation. |
| Color | light and dark, every state at every width |
| Extras | forced colors, reduced motion, and 200% zoom, first state at the first desktop width |
| Keyboard | Tab walk of up to 40 stops, first state at the first desktop width |

Probes in `report.json`, per capture:

| Key | Meaning |
|---|---|
| `pageOverflowX` | The page scrolls sideways. |
| `smallTargets` | Interactive element under 44px on touch or 24px on desktop. |
| `smallText` | Text under 12px. |
| `lowContrast` | Text under 4.5:1, or 3:1 for large text. Skips text over images and gradients. |
| `clippedText` | Text cut off by `overflow: hidden`, with whether a `title` exists. |
| `scrollersWithoutScrollbar` | A scroll container, and whether its scrollbar is hidden. |
| `numericCells` | Numeric table cell without tabular figures or right alignment. |
| `keyboard` | Focus order, and stops that are off-screen, covered by another element, or show no focus style. |

Look at each probe result in the screenshot before you report it. Drop results that are not defects. A 20px icon button inside a 44px row can pass.

The script does not open menus, hover, drag, or scroll. For those states, write a short Playwright script against the same browser and save its screenshots in `$OUT/before/`.

## 4. Audit

Work through `axes.md` one axis at a time. For each axis:

1. Read the probe results for that axis.
2. Open the screenshots with the Read tool. Look at every width in both color modes. Do not sample.
3. Run the interactions the axis lists: hover, focus, press, scroll to both ends, resize across each breakpoint, open and dismiss every popup.

Write each finding as one line: what is wrong, where you saw it (capture name or interaction), who it affects.

## 5. Rank, fix, offer

Score each finding by reach (how many users and devices hit it) times severity (blocked, slowed, or unpolished), against cost and risk.

A fix is safe when it meets all of these: it changes one component, it changes no layout outside that component, it changes no behavior, copy, or data, and the repo's tests still pass. Examples: tabular figures, a missing focus ring, a 44px hit area added with padding, a `title` on truncated text, a contrast step.

- Fix every safe finding now, without asking.
- Offer every other finding. Send one numbered list of 5 to 10 items, highest value first. Write each item as: the change, who it helps, the cost (S, M, or L), and the risk if any.
- Put layout changes, new controls, changed interactions, and anything that touches shared styles in the offer list.
- If you found fewer than 5, send what you found. Never pad the list.
- If you found more than 10, send the top 10 and state how many remain.

Stop. Wait for my pick. If I say "all", implement every item.

## 6. Implement and re-capture

- Use the repo's own tokens, components, and test conventions. Add no dependency without asking.
- Write a test for each behavior change, per the repo's TDD rules. A pure style change needs the `after` capture, not a unit test.
- Run the same capture command with `--label after`. Add `--label round2` and later labels for more rounds.
- Compare each `after` capture with its `before`. Every fixed finding must be gone from the probe report or visibly fixed in the screenshot. No capture may get worse.
- Re-run the hand interactions from step 4 for every item you changed.

## 7. Deliver

Serve `$OUT` and link `index.html`. It shows each label as a column and each capture as a row, with probe counts and the keyboard walk.

```bash
cd "$OUT" && nohup python3 -m http.server 4310 >/dev/null 2>&1 &
```

Link the page through the URL I can open. In a Nori session that is `$NORI_SESSION_URL/port/4310/?t=$(date +%s)`, resolved before you send it. Locally it is `http://localhost:4310/`.

Report, in this order:

1. What you fixed without asking.
2. What you implemented from the offer list.
3. What remains on the list.
4. What you did not verify. The script emulates touch and runs only Chrome. For each change that depends on them, list real iOS Safari, real Android, a screen reader, and other browsers as unverified.

Attach two or three before/after pairs that show the largest difference.

## 8. Record the pattern

Add a pattern when a detail took feedback or more than one attempt to get right, or when it would surprise a competent engineer.

- Add to the matching file in this skill's `patterns/` folder, in the source of the skillset you installed it from. Or create `COMPONENT-TYPE.md` with the same headings as the existing files.
- Write each detail as: the rule, the reason, and the check that proves it.
- Record only details you verified in a browser. Mark the source.
- Ask me before you publish the updated skill. Then publish it the way your skillset is maintained (in a Nori org, the `maintaining-org-skillset` skill).
