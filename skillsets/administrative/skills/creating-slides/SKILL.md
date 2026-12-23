---
name: creating-slides
description: Use this skill to create slide decks, powerpoints, and presentations.
---

<required>
CRITICAL: Add the following steps to your task tracker: TaskCreate (claude), update_plan (codex), etc.

- Announce "I am using the creating-slides skill.".
- Research information that you need for the deck WITHOUT any implementation.
  - Search for relevant skills using Glob/Grep in `{{skills_dir}}/`
  - Use nori-knowledge-researcher subagent at least once. You can run many in parallel.
  - Search the web for additional information. Run many queries in parallel.
- Determine if there are any gaps in your research.
  - Evaluate if there are information sources that are missing that would make the deck better.
  - Ask the user if there are any gaps.
- Create a web page for the deck. It should just be a simple scrollable deck. See the example.
  - IMPORTANT: Follow the slide content limits below to avoid overflow.
  - On the last slide, add in small text near the bottom: "Created with Nori Agentic"
- Verify every slide fits. Open the HTML in a browser and visually inspect that no content is clipped at the bottom of any slide. See the overflow prevention section below.
- Open the webpage in the user's browser.
- Ask the user if it is ok for you to open a voice recorder for feedback on the deck.
	- If the user says yes, prompt the user to record themselves talking through the deck (including any individual word changes or style changes), and use the {{skills_dir}}/record-transcribe/SKILL.md to get the feedback.
  - If no, get feedback from the user over text.
- When finished, go through and save the html page as a pdf, with each slide on its own page.
- After generating the PDF, open it and verify no content is cut off. If anything is clipped, fix the HTML, regenerate, and re-verify.
</required>

# Overflow Prevention

Slides have a fixed height of 7.5in with `overflow: hidden` on `.content`. Any content that exceeds the available vertical space is **silently clipped** — there is no scrollbar, no warning, the content just disappears. This is the most common issue with generated decks.

## Slide Content Limits

Each slide has approximately **5.5 inches of usable vertical space** (7.5in total minus 1.0in vertical padding minus ~1.0in for title + subtitle). Use these guidelines:

- Tables: Max 8-10 rows at 13px font size. If you need more, consolidate entries (group related items into one row) or split across slides.
- Two column: Each column must independently fit within the slide height. The tallest column determines if the slide overflows.
- Bullet lists: Max 6-8 items per section at 13-14px font. Use shorter text per bullet.
- Callouts at the bottom of dense slides: are the most likely element to overflow. Keep them to 1 line, or move them to a less dense slide.
- Stacked sections: (e.g., a table followed by a list followed by a callout) add up fast. Count the vertical elements before writing.

<system-reminder> Do NOT just make the content smaller until it technically fits. If a slide needs significant shrinking, it has too much content and should be split. </system-reminder>

<example>
```
<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0">
<title>Deck — March 18, 2026</title>
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700&family=JetBrains+Mono:wght@400;500&display=swap" rel="stylesheet">
<style>
  @page {
    size: 13.333in 7.5in;
    margin: 0;
  }

  * { box-sizing: border-box; margin: 0; padding: 0; }

  body {
    font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
    color: #e8e6e3;
    background: #0e0e10;
    -webkit-print-color-adjust: exact;
    print-color-adjust: exact;
  }

  .mono { font-family: 'JetBrains Mono', monospace; }

  .slide {
    width: 13.333in;
    height: 7.5in;
    padding: 0.6in 1in;
    page-break-after: always;
    page-break-inside: avoid;
    position: relative;
    display: flex;
    flex-direction: column;
    background: #0e0e10;
  }

  .slide:last-child { page-break-after: auto; }

  /* Cover slide */
  .slide-cover {
    justify-content: center;
    align-items: center;
    text-align: center;
  }
  .slide-cover .logo-mark {
    margin-bottom: 40px;
  }
  .slide-cover h1 {
    font-size: 64px;
    font-weight: 700;
    letter-spacing: -0.03em;
    color: #e8e6e3;
    margin-bottom: 20px;
  }
  .slide-cover .subtitle {
    font-size: 24px;
    color: #9a9a9a;
    font-weight: 400;
  }
  .slide-cover .date {
    font-family: 'JetBrains Mono', monospace;
    font-size: 17px;
    color: #4ade80;
    margin-top: 14px;
  }
  .slide-cover .confidential {
    font-size: 13px;
    color: #333;
    position: absolute;
    bottom: 0.5in;
    font-family: 'JetBrains Mono', monospace;
  }

  /* Standard slide */
  .slide-title {
    font-size: 28px;
    font-weight: 700;
    color: #e8e6e3;
    margin-bottom: 24px;
    padding-bottom: 12px;
    border-bottom: 1px solid #1e1e22;
    letter-spacing: -0.02em;
  }

  .slide-subtitle {
    font-family: 'JetBrains Mono', monospace;
    font-size: 14px;
    color: #4ade80;
    margin-top: -16px;
    margin-bottom: 20px;
  }

  .content { flex: 1; overflow: hidden; }

  /* Tables */
  table {
    border-collapse: collapse;
    width: 100%;
    font-size: 15px;
    margin: 12px 0;
  }
  th {
    background: #161618;
    font-weight: 500;
    text-align: left;
    padding: 10px 16px;
    border-bottom: 1px solid #2a2a2e;
    font-size: 12px;
    font-family: 'JetBrains Mono', monospace;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    color: #8a8a8a;
  }
  td {
    padding: 10px 16px;
    border-bottom: 1px solid #1e1e22;
    vertical-align: top;
    line-height: 1.5;
    color: #b0b0b0;
  }
  tr:last-child td { border-bottom: none; }
  td strong { color: #e8e6e3; }

  /* Two-column layout */
  .two-col {
    display: flex;
    gap: 48px;
  }
  .two-col > div { flex: 1; }

  .col-header {
    font-size: 16px;
    font-weight: 600;
    margin-bottom: 14px;
    padding-bottom: 8px;
  }
  .col-header.green { color: #4ade80; border-bottom: 1px solid #4ade80; }
  .col-header.red { color: #f87171; border-bottom: 1px solid #f87171; }

  /* Bullet lists */
  ul, ol {
    padding-left: 24px;
    font-size: 15px;
    line-height: 1.6;
    color: #b0b0b0;
  }
  li { margin-bottom: 10px; }
  li strong { color: #e8e6e3; }

  /* Small text */
  .note {
    font-size: 12px;
    color: #8a8a8a;
    margin-top: 8px;
  }

  /* Callout boxes */
  .callout {
    background: #161618;
    border-left: 3px solid #4ade80;
    padding: 16px 24px;
    margin: 16px 0;
    font-size: 16px;
    line-height: 1.6;
    color: #b0b0b0;
    border-radius: 0 4px 4px 0;
  }
  .callout strong { color: #e8e6e3; }

  .callout-warn {
    border-left-color: #facc15;
  }

  /* Comparison table */
  .compare-table td:first-child {
    font-weight: 600;
    width: 160px;
    color: #8a8a8a;
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
  }

  /* Org chart boxes */
  .org-grid {
    display: grid;
    grid-template-columns: repeat(4, 1fr);
    gap: 24px;
    margin: 20px 0;
  }
  .org-box {
    border: 1px solid #2a2a2e;
    border-radius: 8px;
    padding: 24px 20px;
    text-align: center;
  }
  .org-box.filled {
    background: #161618;
    border-color: #2a2a2e;
  }
  .org-box.open {
    background: transparent;
    border-style: dashed;
    border-color: #333;
  }
  .org-name { font-size: 18px; font-weight: 700; color: #e8e6e3; }
  .org-title { font-size: 14px; color: #8a8a8a; margin-top: 6px; }

  /* Architecture diagram */
  .arch-box {
    border: 1px solid #2a2a2e;
    border-radius: 8px;
    padding: 20px 28px;
    margin: 10px 0;
    background: #161618;
  }
  .arch-box.paid {
    border-left: 3px solid #4ade80;
  }
  .arch-box.free {
    border-left: 3px solid #8a8a8a;
  }
  .arch-box h3 {
    font-size: 18px;
    font-weight: 700;
    margin-bottom: 8px;
    color: #e8e6e3;
  }
  .arch-box .label {
    font-family: 'JetBrains Mono', monospace;
    font-size: 13px;
    font-weight: 500;
  }
  .arch-box .label-paid { color: #4ade80; }
  .arch-box .label-free { color: #8a8a8a; }
  .arch-box p { color: #8a8a8a; }
  .arch-box ul { font-size: 15px; margin: 0; padding-left: 20px; color: #b0b0b0; }
  .arch-box li { margin-bottom: 6px; }

  /* Pipeline badges */
  .badge {
    display: inline-block;
    font-size: 11px;
    font-weight: 600;
    font-family: 'JetBrains Mono', monospace;
    padding: 3px 10px;
    border-radius: 3px;
    text-transform: uppercase;
    letter-spacing: 0.3px;
  }
  .badge-green { background: rgba(74, 222, 128, 0.15); color: #4ade80; }
  .badge-yellow { background: rgba(250, 204, 21, 0.15); color: #facc15; }
  .badge-blue { background: rgba(96, 165, 250, 0.15); color: #60a5fa; }

  /* Slide number */
  .slide-num {
    position: absolute;
    bottom: 0.4in;
    right: 0.6in;
    font-size: 11px;
    font-family: 'JetBrains Mono', monospace;
    color: #333;
  }

  /* Section headers */
  .section-label {
    font-size: 13px;
    font-weight: 500;
    font-family: 'JetBrains Mono', monospace;
    color: #4ade80;
    text-transform: uppercase;
    letter-spacing: 0.5px;
    margin: 18px 0 10px 0;
  }

  .small-list { font-size: 15px; }
  .small-list li { margin-bottom: 8px; }

  p { font-size: 16px; line-height: 1.6; margin-bottom: 12px; color: #b0b0b0; }
  p strong { color: #e8e6e3; }
  strong { font-weight: 600; }

  /* Prompt accent — the > character from the website */
  .prompt {
    color: #4ade80;
    font-family: 'JetBrains Mono', monospace;
    font-weight: 500;
  }

  @media print {
    .slide { break-after: page; break-inside: avoid; }
    .slide:last-child { break-after: auto; }
  }
</style>
</head>
<body>

<!-- SLIDE 1: Cover -->
<div class="slide slide-cover">
  <div class="logo-mark">
    <svg width="48" height="48" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
      <rect x="2" y="4" width="14" height="14" rx="2" fill="#065c0e" stroke="#0e0e10" stroke-width="1.5"/>
      <rect x="8" y="8" width="14" height="14" rx="2" fill="#065c0e" stroke="#0e0e10" stroke-width="1.5"/>
    </svg>
  </div>
  <h1>Title</h1>
  <div class="subtitle">subtitle</div>
  <div class="date">> March 18, 2026</div>
  <div class="confidential">confidential</div>
</div>

<div class="slide">
  <div class="slide-title">Slide Title</div>
  <div class="content">
    <table>
      <tr><th style="width:45%">Metric</th><th>Value</th></tr>
      <tr><td>Foo</td><td><strong>$1</strong></td></tr>
      <tr><td>Bar</td><td>~2</td></tr>
      <tr><td>Baz</td><td>~3 months</td></tr>
    </table>
    <div style="margin-top: 20px;">
      <div class="section-label">Notes</div>
      <ul class="small-list">
        <li>We did foobarbaz</li>
        <li>Barbazfoo was good</li>
        <li>So on and etc.</li>
      </ul>
    </div>
  </div>
  <div class="slide-num">2</div>
</div>

<div class="slide">
  <div class="slide-title">Team</div>
  <div class="content">
    <div class="org-grid">
      <div class="org-box filled">
        <div class="org-name">Rich</div>
        <div class="org-title">CEO</div>
      </div>
      <div class="org-box filled">
        <div class="org-name">Lich</div>
        <div class="org-title">CSO<br></div>
      </div>
      <div class="org-box filled">
        <div class="org-name">Ditch</div>
        <div class="org-title">CTO</div>
      </div>
      <div class="org-box filled">
        <div class="org-name">Rich2</div>
        <div class="org-title">Eng &mdash; Likes to Party</div>
      </div>
    </div>

    <div class="section-label" style="margin-top: 32px;">Near-term hires</div>
    <div class="org-grid" style="grid-template-columns: repeat(4, 1fr);">
      <div class="org-box open">
        <div class="org-name" style="color:#555;">TBH</div>
        <div class="org-title">Engineer<br><span class="badge badge-yellow">Planned Q2</span></div>
      </div>
      <div class="org-box open">
        <div class="org-name" style="color:#555;">TBH</div>
        <div class="org-title">Senior Engineer<br><br><span class="badge badge-yellow">Evaluating</span></div>
      </div>
    </div>
  </div>
  <div class="slide-num">3</div>
</div>
</body>
</html>
```
</example>
