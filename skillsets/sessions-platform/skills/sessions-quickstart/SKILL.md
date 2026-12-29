---
name: sessions-quickstart
description: Use when someone wants to run a first task in Nori and check the result without connecting a repository. Also use when someone asks how to sign up or start a free trial, join an organization from an invite, switch accounts, what Jiro is, what happens during onboarding with Jiro, how to skip, replay or reset onboarding, what Jiro does in its first week (the jiro-onboarding channel and morning updates), the Level up your sessions flow, which coding agents Nori supports, or whether to start with managed Sessions, the open-source Nori CLI or Skillsets.
---

# Quickstart

Ask a coding agent to find out why a list of delivery times puts 120 minutes ahead of 5. You'll check the fix against the original input.

Jiro is Nori's default coding agent: the name and persona your team talks to in Slack, Discord and web chat.

## Sign up

Pick a plan at jiro.bot (https://jiro.bot/#pricing), which opens sign-up at login.norisessions.com (https://login.norisessions.com/). Check current trial terms and prices there.

1. Create an account with email and password. If the email is already in use, sign-in opens with the email filled in.
2. Verify your email.
3. Choose Start 30-day trial. No card is needed. Complete the short human check first ("Complete the human check above, then try again.").

If the workspace address is taken, choose Sign in to this workspace to open it with an account that belongs to it. To create a new workspace, enter a different address and try again. If you sign in without a workspace, choose Continue signup to return to the form.

| Rule | What you see |
|---|---|
| Disposable email addresses are refused. Relay addresses such as Apple's Hide My Email, DuckDuckGo and Firefox Relay are allowed. | "Please sign up with a permanent email address." |
| One account can start one trial organization. | "This account already owns a Nori workspace. Sign in to use it instead of starting another trial." |
| Signups from one network are rate-limited. | "Too many signups, try again later." |

After the trial starts, Creating your workspace shows progress ("This can take a few minutes") and opens the workspace when it is ready. You can close the tab; Nori also emails you when it is ready. If setup fails, the page keeps updating and links to contact@noriagentic.com.

## Join an existing organization

Open your organization's dashboard or sign in to Nori (https://login.norisessions.com/) with the invited account. Choose the organization if prompted and check its name before opening Chat. If it is missing, check the email address with the person who invited you before you create a new workspace.

An invite link opens Create your Nori account (email and a password of at least 8 characters), or lets you sign in to an existing account. If the invite is limited to a company domain, use an address on that domain ("Use your @example.com email address to accept this invite."). You may need to Verify your email to join first. Admins manage invite links in Fleet settings → Users → Invitations (see access control (../sessions-access-control/SKILL.md)).

### Use a different account

- During signup: choose Use a different account. You sign in again and your organization details are kept.
- At login.norisessions.com: an account with one organization goes straight to it. Taking you to your workspace… shows Signed in as and Use a different account. To stop the redirect, open <https://login.norisessions.com/?switch=1>.
- In the workspace: Sign out in the menu under your name also signs you out of login.norisessions.com.

## Onboarding with Jiro

Everyone gets onboarding on their first sign-in to an organization, admins and members alike. If Jiro guesses the wrong company, choose Not company? before you select a tool or model. You can search and browse tools while that option is visible.

1. Choose tools. If your organization has no tools connected, check one or more tools on the shortlist. You can also search by name or category or choose Browse all tools. Clearing the search keeps your picks. Choose Continue to review them or Not now to skip this step.
2. Connect your picks. Choose Connect to sign in directly or Set up to open the tool in Integrations in a new tab. For a One Connect app, choose the app in the filtered results to start setup. Checking a box alone gives Jiro no access.
3. Connect a model. If the organization has no model provider, choose Claude (Claude Pro or Max sign-in, or an Anthropic API key), ChatGPT (ChatGPT Plus or Pro sign-in, or an OpenAI API key), Google Gemini or Subconscious. Other providers lists OpenRouter, Fireworks AI, Cloudflare Workers AI, Custom API and Cursor. You see only the providers your organization allows. How do I get one? explains each choice, and ← Back to providers returns to the list. Agents need a provider to run.
4. Jiro onboards himself. Jiro may ask where you keep your information if you skipped connecting tools. He brings in the sidebar one part at a time, showing your chats, the onboarding-jiro project where he learns about the company, its workers and the page tabs.
5. Pick a first job. When onboarding ends, choose a suggested task to start it or Something else to tell Jiro what to work on.

Can I start onboarding before I connect a model? Yes. If a hosted organization has no model provider yet, Nori supplies the model for onboarding and step 3 is skipped. This covers onboarding only and has a limit for each organization. Any other chat, Slack or Discord thread, or automation shows "Stop and connect a token provider" until you connect Claude, ChatGPT, Gemini or an API key. The same message appears if onboarding reaches the limit. After you connect, everything runs on your account.

The organization has one onboarding-jiro project. The first person to onboard opens it; later people join it, and Jiro starts from what he already knows instead of researching the company again. Each connected tool is analyzed once per organization.

Steps the organization already finished are skipped. Slack, GitHub and Google Workspace connect in a new tab that then returns to setup.

| Action | Where | Effect |
|---|---|---|
| Skip | Skip, then Skip setup (shows once a model is ready, including the one Nori supplies) | Leaves onboarding for you only. Conversations and connections stay. Connect your own model before you start other chats. |
| Exit | Settings → Fleet → Onboarding → Exit Onboarding (during onboarding, open /settings directly by URL) | Leaves onboarding for you only. |
| Replay | Replay onboarding and tours in personal Settings (menu under your name); admins also find it in Settings → Fleet → Onboarding under Just for you | Restarts your own onboarding and page tours. Organization setup and the onboarding-jiro project stay. |
| Reset | Settings → Fleet → Onboarding → Reset onboarding for everyone, then Reset for everyone (admins) | Resets organization setup and every member's onboarding and tours. Connections, automations and conversations stay. |

After onboarding, Jiro tours each main page (Chat, Projects, Agents, Automations, Integrations, Factory, Artifacts, Multiplex and Settings) the first time you open it, plus a project's Settings tab and the first project worker chat you open. A Jiro mark shows pages you haven't toured; hover over or focus it for a one-line hint. To replay a page's tour, open Settings and choose Show me around. Tours are only for people who went through onboarding.

People Jiro's onboarding doesn't cover may see the older /start checklist while setup is unfinished. Admins pick providers, connect Slack and GitHub (or choose "We don't use Slack" / "I don't have GitHub") and can create an invite link. Members see Waiting for an admin; Chat opens when an admin finishes.

## Start a conversation

You'll need access to a coding agent in your Nori organization. The example uses Node.js in the agent's workspace. You don't need GitHub or Slack.

Sign in to Nori (https://login.norisessions.com/) and open your organization's dashboard. Choose Not now for optional tools and follow any prompts to connect a model. If you can't use an agent or its model, ask your administrator for access.

To leave the setup tour, choose Skip then Skip setup if offered. Select Chat in the sidebar or New chat if you're already in a conversation.

## Send the task

Paste this message and select the up arrow (Send message).

```text
These delivery times should appear shortest first. Run this in Node.js.

console.log([30, 5, 120].sort().join(", "))

Explain what went wrong, fix the sort and run it again. Show me the code
and both outputs. Use only this example. Do not edit any files.
```

Waiting for a free machine means the task will start automatically. If Nori says new sessions are paused and your message didn't run, resend it once sessions resume.

## Check the result

The first run should print 120, 30, 5. JavaScript's default sort compares the numbers as strings, so the first digit of 120 puts it ahead of 30.

Look for a numeric comparison such as .sort((a, b) => a - b) and a second run that prints 5, 30, 120. If the reply only predicts the output, ask the agent to run both versions and show the terminal output.

If Node.js is unavailable, ask the agent to run both versions with another installed JavaScript runtime, such as Bun.

If nothing appears, check whether work is queued, whether the agent has a model account and whether you may use it.

## Connect agents, repositories and chat

Open Integrations in the dashboard to add more.

- Agents: Nori runs Claude Code, Codex, Cursor, Gemini (through the Antigravity CLI), OpenCode and Pi. A Claude subscription works for Claude Code and a ChatGPT subscription for Codex. Each agent needs its own credential; see agents and customization (../sessions-agents-and-customization/SKILL.md).
- GitHub: connect it and choose which repositories sessions can use. See environments (../sessions-environments/SKILL.md).
- Slack or Discord: invite the installed app to a channel, then @mention it with your request. In tag-only threads, mention it again for each request. Save your work before you reply !done to release the machine. See integrations and tools (../sessions-integrations-and-tools/SKILL.md).

## Jiro's first week

After setup, Jiro runs onboarding conversations as Nori-managed automations. They post in #jiro-onboarding in Slack or Discord. If no chat client is connected within 30 minutes, they start as web chats for the owner. With both connected, Slack is used unless an admin runs nori-sessions fleet set-settings --default-chat-client discord (undo with --clear-default-chat-client).

| Conversation | When |
|---|---|
| Read back the codebase | once, after a model and GitHub are connected |
| Learn how the team ships | once |
| Set up the workspace (repositories, setup script) | once, after the previous one |
| Set up automations | Slack or Discord only; starts a day later, runs up to twice |
| Morning updates | 09:00 weekdays in the team's timezone, 5 runs |

Each morning update opens with "Morning. Here's what I got done yesterday." Reply in the thread to start suggested work. An admin can ask Jiro to stop the updates early.

In Discord, Nori adopts or creates #jiro-onboarding (creating it needs the bot's Manage Channels permission). Each conversation is a private thread for org admins who linked their Discord account with !link. If the organization has no default automation timezone, Jiro asks for one and saves it.

## Level up your sessions

/levelup (admins only) pairs a chat with three optional steps. Admins may also see a Level up your sessions banner in Chat; Get started opens the same page and Dismiss hides it for the whole organization.

| Step | CLI name | What the agent does |
|---|---|---|
| Custom environment setup | setup-script | drafts the org setup script from your repos, saved once you approve |
| An agent for your workflow | skills | builds a custom agent: a skillset paired with a model and provider |
| Create an automation | triggers | sets up recurring work on a schedule or from a webhook |

Each step offers Do it with your agent or Skip. From the CLI, use nori-sessions levelup status, levelup mark <step>, levelup skip <step> and levelup dismiss.

## Other ways to start

| Need | Start with |
|---|---|
| Delegate agent work from Slack, Discord or a browser, or run work on schedules or webhooks | Managed Sessions (this page) |
| Use a coding agent in a local terminal | Nori CLI: npm install -g @noriagentic/cli, then nori, then /agent to pick an ACP agent. It is free and needs no Nori account |
| Reuse instructions and tool setup across agents | Skillsets: npm install -g @noriagentic/skillsets, then follow <https://docs.noriagentic.com/skillsets/start/install/> |

See overview (../sessions-overview/SKILL.md) for how these fit together.
