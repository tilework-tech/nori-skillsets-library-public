---
name: producing-feature-demo-videos
description: Produce a short feature demonstration video by driving the actual product, with real or verified mock data. Covers the brief, storyboard, capture, composition, and final review.
---

<required>
Add these steps to your task tracker:

1. Establish the brief and available tools.
2. Outline the scenes in a beat table.
3. Drive and capture the actual product.
4. Compose the timeline and review stills.
5. Render, verify, and deliver the video and editable sources.
</required>

## 1. Establish the brief

Use the requirements already given. Ask only for missing choices that materially
change the video: audience, demonstrated outcome, duration, aspect ratio, or
narration. When unspecified, propose a 30–60 second, landscape, caption-led video.

Use the supplied repository, screenshots, recordings, notes, and assets; a meeting
transcript is optional. Record source references and uncertainties. Follow the
product's visual identity; otherwise use simple, readable styling.

Check available capture and rendering tools. Follow the runtime's browser and
installation policies, including any requirement to use its managed browser.
If tooling is missing, report the blocker and complete the storyboard or assets
that can be prepared without it.

## 2. Storyboard

Write a beat table: time, surface, action, caption. Show the useful outcome, the
steps to achieve it, and the result. Choose only surfaces that explain the feature:
browser, terminal, mobile view, or desktop application.

If the audience, story, or demonstrated outcome is unresolved, show the storyboard
and ask for that decision before capture. Otherwise proceed from the supplied brief.

## 3. Capture the actual product

Drive the product itself. When a frontend repository is available, run and capture
that frontend with its actual components, styling, navigation, and interactions.
For recently changed or demonstrated features, identify the matching code revision.
Do not recreate the interface as an HTML mock or replace it with lookalike screens.

Choose the data setup:

- Run the backend locally when it is straightforward and verified isolated from
  production data, real recipients, and external side effects. Check its configuration
  and integrations; a localhost URL alone does not establish isolation.
- Otherwise run the real frontend with mock data or API responses through its fixture
  or test boundaries. This is often the simplest way to stage the requested story.

In either setup, verify that unmocked requests cannot fall through to live services;
block or intercept side-effecting calls before exercising the flow.

Before mocking, trace the relevant source: data shapes, permissions, state changes,
and the interactions the scene needs. Check assumptions against the actual feature
and supplied demo. Exercise the flow with those fixtures; fix mismatches instead
of changing the UI or inventing functionality to make the story work.

Find every on-screen string in the source, and trace how a user reaches each
control, not just that it exists. Never show features the sources describe as
unbuilt, even when the real screen has a place for them; hide that section and
record the gap for the final report.

Script repeatable capture, stabilize data and timestamps, and wait for assets to
load. Keep credentials and private data out of frame. If the actual application
cannot run or be accessed, report the blocker and ask about an alternative;
do not silently substitute a reconstruction.

## 4. Compose and review

Keep clips, captions, assets, and the timeline editable. Make every visual a pure
function of time `t`, so any frame can be rendered on demand, and render by seeking
frame by frame. Drive live application state forward only, so render sequentially
from the start, even for stills.

Draw icons and symbols (⋯, ✓, emoji) as inline SVG; headless Chromium often renders
those glyphs as empty boxes. Serve compositions over HTTP, since modules and fonts
may not load from `file://`. Hide each element until its beat.

Crop or zoom to the relevant action, keep labels legible, and allow time to read.
Use sound effects or requested narration where useful; add music only when asked.
Use appropriately licensed assets.

Inspect stills from the opening, key actions, transitions, and ending. Fix clipping,
missing glyphs, incorrect state, caption overlap, and accidental private data before
the full render.

## 5. Render and deliver

Honor the requested format; otherwise default to 30 fps MP4 with H.264, yuv420p,
and fast-start metadata. Use higher frame rates when the captured motion warrants
them, and AAC when audio is present.

For FFmpeg with libx264 and a sequential PNG render:

```bash
ffmpeg -n -framerate 30 -start_number 0 -i frames/frame-%06d.png \
  -c:v libx264 -crf 18 -threads 2 -pix_fmt yuv420p -movflags +faststart demo.mp4
ffprobe -v error -show_entries format=duration:stream=codec_name,width,height,avg_frame_rate \
  -of json demo.mp4
```

Match numbering and frame rate to the capture. Use even pixel dimensions and
explicit holds for still images; the example consumes 30 frames per second.

Before returning to the requester, verify the encoded file: extract a contact sheet
(`ffmpeg -i demo.mp4 -vf "fps=1/2,scale=480:-2,tile=4x4" sheet-%02d.png`) and a few
mid-transition frames, and inspect them. Check readability, transitions, duration,
dimensions, and audio synchronization. Deliver it with editable sources through
the agreed destination and verify the link or attachment. Report partial work as
unfinished; do not publish externally unless authorized.

Close with a short list:

- Real captures versus mocked surfaces.
- Every invented detail: names, emails, data, adapted lines.
- Unbuilt features omitted from the video.
- Product gaps found while verifying the source.
