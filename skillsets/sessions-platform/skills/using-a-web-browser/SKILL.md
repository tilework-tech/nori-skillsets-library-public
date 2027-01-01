---
name: using-a-web-browser
description: Use whenever a task needs a real web browser - logging in to a website, clicking through or testing a web app, filling in forms, scraping a JavaScript-rendered page, or taking page screenshots. The session has one always-headed Chrome that the user can watch and take over live.
---

<required>
CRITICAL: Add the following steps to your task tracker (TaskCreate, update_plan, or your harness's equivalent; if your harness has none, a markdown checklist in a local task.md file in your scratch directory), then work them in order:

- Run nori-browser. It starts the session's headed Chrome, or reuses it if it is already running, and prints connection instructions and the live view link.
  - If the shell blocks local network connections, request approval for the browser operation through the harness’s permission mechanism.
  - If nori-browser is missing or reports that this machine has no built-in browser, tell the user instead of installing one.
- Drive that browser with Playwright over CDP (see below). Never launch your own browser, never pass headless, and never install a virtual display or VNC software -- the display and the live view already exist.
- In your first reply after you start browsing, give the user the live view link so they can follow along or take over. Resolve it to the actual URL first.
  - Users can also reach it themselves: the Browser button in the web chat header, or !urls in Slack or Discord.
- <system-requirement> Whenever you hit a human gate -- signing in, a 2FA code, a CAPTCHA or human verification, a consent screen, or a payment -- flag it to the user, share the live view link so they can handle it themselves, and offer to try going through the gate for them. End your turn and wait for their reply (do not type or click in the browser while they are using it). If the user approves you trying, attempt to go through the gate for up to 5 minutes; if it fails after that, return to the user and ask them to handle it in the live view. </system-requirement>
<system-reminder> Do not poll -- an open turn never reaches the user so they would never see the link. </system-reminder>
- When they reply, reconnect and continue. Their sign-in is already in the browser profile.
- Leave the browser running when you finish.
</required>

<system-note> To keep a sign-in for future sessions, follow {{skills_dir}}/connecting-an-app-without-an-api/SKILL.md. </system-note>

# Driving the browser

Playwright only needs its library here, not a browser download:

```bash
mkdir -p ~/.nori/browser-scripts && cd ~/.nori/browser-scripts
[ -d node_modules/playwright-core ] || npm install --silent playwright-core
```

```js
// ~/.nori/browser-scripts/task.mjs
import { execFileSync } from 'node:child_process';
import { chromium } from 'playwright-core';

const launcher = process.env.NORI_BROWSER_COMMAND || 'nori-browser';
const endpoint = execFileSync(launcher, ['--cdp-url'], { encoding: 'utf8' }).trim();
const browser = await chromium.connectOverCDP(endpoint).catch(() => {
  // Playwright includes the private endpoint in its connection error.
  throw new Error('Could not connect to the session browser. Run nori-browser to check access.');
});
// The default context is the persistent profile the user sees in the live
// view; new contexts would not share its sign-ins.
const context = browser.contexts()[0];
const page = context.pages()[0] ?? (await context.newPage());

await page.goto('https://example.com');
await page.screenshot({ path: 'page.png' });

// Disconnects only; Chrome and its pages stay up for the next step.
await browser.close();
```

- Keep the CDP address inside the script. Share only the Live view link printed by nori-browser.
- Older hosted worker images print connection instructions even with --cdp-url. On those images, pass the control address from those instructions to connectOverCDP.
- Every page and tab is visible in the live view, so keep work in one tab when the user is watching.
- page.pdf() works on this browser too.

# Using the user's local browser

When a task needs the user's own local Chrome (for example, corporate VPN access, residential IP, passkeys, or a machine without a built-in browser) and the organization has the `local-browser-bridge` feature enabled:

1. Run `nori-sessions local-browser start` (defaults to `--mode dedicated`, an isolated profile at `~/.nori/local-browser-profile`; pass `--mode attach` only if the user asks to attach to an existing Chrome 144+ window via `chrome://inspect/#remote-debugging`).
2. Share the returned `command` (`curl '<scriptUrl>' | bash`) with the user and end your turn so they can run it locally. Never poll in an open turn.
   - If `isSharedConversation` is `true`, warn the user that anyone who can prompt this conversation can drive the connected browser while the bridge is open.
3. Once the user replies, verify connection with `nori-sessions local-browser status`.
4. Obtain the loopback CDP endpoint with `nori-browser --local --cdp-url` (or run `nori-sessions local-browser proxy` directly on older worker images).
5. Drive the connected browser with Playwright's `chromium.connectOverCDP(endpoint)` using the same pattern above. Disconnect when done with `nori-sessions local-browser stop` (closing the local browser window, pressing Ctrl+C, or releasing the session also closes the bridge automatically).
