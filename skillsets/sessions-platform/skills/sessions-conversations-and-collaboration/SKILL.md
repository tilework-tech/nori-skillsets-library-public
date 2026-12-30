---
name: sessions-conversations-and-collaboration
description: Use when someone wants to find, steer, share or resume a Nori conversation, work together in a thread, or understand who can read and reply. Also use to connect Slack or Discord to Nori, explain thread commands such as !done, !tagonly, !btw and !resume, reply mode, channel mode, reactions, Slack Connect, web chat and its side panel, side questions, the conversation list, catch-up and Multiplex, the phone app and push notifications, the dashboard pages, or custom home page views.
---

# Conversations and collaboration

Keep work on one task in the same conversation. If two people need to direct the agent together, start in a Slack or Discord thread where both can use Nori. To send a teammate the result, choose Copy link in the web chat header. They'll need permission to read the conversation.

Every conversation has its own web URL (/chat/<id>), whether it started in web chat, Slack, Discord, GitHub, the CLI or an automation. All of them run on your organization's one fleet of machines.

## Connect Slack

An org admin installs the app from the Slack card on Integrations, or runs nori-sessions onboarding slack install and opens the returned link. Check the result with nori-sessions onboarding slack readiness. Then invite the bot to each channel it should use.

| App | Notes |
|---|---|
| Shared Nori app | Install @Jiro. People mention it as @Jiro |
| Dedicated app | For fleets with the dedicated Slack app entitlement. It uses its own name. Admins can request a new name and picture under Integrations → Slack → Agent identity; changes apply overnight, then reinstall the app |

If the workspace is already connected to another Nori organization, an admin of the organization that has it now chooses Approve transfer or Deny transfer on their Slack card.

Admins choose who the bot answers (Open, Guarded or Restricted) under Settings → Security → Inbound access. See access control (../sessions-access-control/SKILL.md). Settings → Security → Slack features turns DMs and group DMs, file uploads and file downloads on or off; all are on by default.

In a DM with the bot, each person talks to their own personal agent. Shared automations can send a message or file there but can't read it. See Can an automation send or read Slack DMs? (../sessions-automations-and-proactivity/SKILL.md). Replying to one of those messages starts a chat with your personal agent.

Only you can continue a conversation with your personal agent. Open your Slack DM conversation on the web, in the CLI or in a connected ACP client with the same Nori account. To continue a private web chat in Slack, use !resume in your DM with the bot. Messages and replies stay in the same conversation and appear in the linked DM. You can't move a personal chat to a channel or group DM.

The bot works in Slack Connect channels too. People from the other organization are admitted by the inbound access mode and appear under Settings → Users → Outside users. Agents can't post into other Slack Connect channels outside the current conversation, even with temporary admin access.

## Connect Discord

Keep the bot token private. Never put it in chat or in command arguments.

1. The Discord app owner creates a bot in the Discord Developer Portal.
2. An org admin pastes the token in Integrations → Discord and saves it. Leave Server ID (optional) blank for guided setup, which checks the token, turns on Message Content and sets install defaults. Nori doesn't save a token Discord rejects.
3. Under Bot install, a server admin chooses Add to server.

The bot answers in exactly one saved server and ignores other servers and direct messages. Nori saves the server automatically when the bot is in only one. If it is in several, confirm the server and ID, then pick it under Bot install or run nori-sessions integrations set-discord-server --guild-id <id>.

If the bot doesn't answer, run nori-sessions integrations discord-install (or Check again). It changes nothing and lists the saved server and missing permissions, with a Re-authorize with every permission link. The bot needs View Channels, Send Messages, Send Messages in Threads, Create Public and Private Threads, Manage Threads, Manage Channels, Read Message History, Add Reactions and Attach Files. integrations discord-configure reapplies the app settings with the saved token. Remove credentials disconnects the bot.

Who the bot answers is Open (anyone in the server, the default) or Members only (nori-sessions fleet set-setup --discord-access-mode open|members). Developer is always members only. To link your account, choose Link my Discord account, send !link <code> to the bot within 10 minutes, then Confirm the username and ID in Nori within 10 minutes. !unlink removes it.

Onboarding conversations open in Discord as private threads that only admins and owners with a confirmed link can drive. Other messages there are kept as context. Elsewhere, linked Discord users never get admin rights; use !admin.

Discord differs from Slack:

- No !model, !provider, !resume, !catchup, !project, DMs, channel mode or link cards. Change model and provider on the web.
- Only image attachments reach the agent, up to 20 MB each.
- Replies over 2,000 characters are split into several messages.
- Threads that run a restricted agent take no prompts from Discord.

## Work together in a thread

Mention your team's bot in a connected channel. Give it the task and say where to stop. For example, “Find the first failing test in this build. Wait for Maya to confirm the expected behavior before editing anything.” Maya can reply in the thread with the missing detail and mention the bot to continue. Each person needs permission to use the bot and the chosen agent. To start with a custom agent, mention its Slack user group or put +handle right after the bot mention.

Settings → Security → Conversation reply mode applies to Slack and Discord threads (nori-sessions fleet set-setup --slack-response-mode all|mentions):

| Mode | Behavior |
|---|---|
| All thread replies (default) | Every plain reply is a prompt |
| Tag only | Only mentions are prompts. Other replies are kept as context. Commands still work |

!tagonly toggles the mode for one thread. A reply that mentions another person, a group, @here or @channel never wakes the agent. In a 1:1 DM, reply mode has no effect. If you open a live Slack or Discord conversation on the web, your message and the reply can appear in the original thread too. Keep private discussions elsewhere.

When you mention the bot in a Slack channel, its reply appears in the thread as it is written and is then replaced by the final formatted answer. In DMs, and for people from another Slack workspace, the reply arrives when it is finished.

While it works, the thread shows a progress card that updates every 10 seconds. Its activity line names what is happening now, such as the running command. The card's ⋯ menu offers Thoughts (a live view of the turn's steps and thinking, refreshed every 5 seconds until the turn ends), Web, Shell, Help and, while the agent works, Cancel. Nori reacts to the message that started each turn: 👋 starting, ⏳ queued, 👀 working, ✅ replied, 🤐 no reply needed, 🛑 stopped, 🏁 released. Admins can change each emoji, including custom ones, under Settings → Sessions → Reaction emoji (fleet set-settings --reaction-overrides). Settings → Sessions → Thread startup card can show the provider, model, skillset, agent and transcript link at the top of new threads; it is off for new organizations.

## Thread commands

Slack reserves /, so thread commands start with !.

| Command | What it does |
|---|---|
| !help, !status | List commands; show state, elapsed time, context use and errors |
| !shell, !chat, !urls | Links into the running machine |
| !cancel | Stop the current turn |
| !interrupt <prompt> | Stop the current turn and start a new prompt |
| !compact [instructions] | Compact the agent's context |
| !thoughts | Snapshot of the turn in progress |
| !restart | Restart the session without releasing the machine |
| !skillsets, !model, !provider | Browse or switch for this thread (Slack only for model and provider) |
| !tagonly [message] | Toggle tag-only replies for this thread |
| !btw <question> | Ask a side question |
| !resume, !catchup | Continue one of your past conversations here; replay this one here (Slack) |
| !project [name] | Turn the thread into a project (Slack) |
| !admin | Request admin elevation; an admin approves with a link valid for 30 minutes |
| !done (!release) | End the conversation and release the machine |
| !fleet-status, !free-oldest | Fleet capacity; free the oldest idle machine |

!provider lists the default providers and a card for each of your own accounts and token providers. Only you can switch to yours; after that, every prompt in the thread runs on it, whoever sends it.

Changing only the account, or returning to a provider the thread already used, keeps the files and history. Any other provider moves the thread to a fresh machine with only a summary and the last 12,000 characters of thread messages, so push your work to a remote branch first.

!catchup replays the last 40 turns. In Slack, replies over 12,000 characters are split, and the agent can download attached files up to 100 MB each.

## Bind a Slack channel

Channel mode makes a channel's top level one ongoing conversation with an agent or a project coordinator. Threads still get their own sessions. Admins set it up under Integrations → Slack → Channel bindings (or nori-sessions channels bind), choose An agent or A project coordinator, and choose Mentions only or Every message. The bot must already be in the channel. !project turns a single thread into a project; Settings → Security → Slack !project command sets who can run it.

## Chat on the web

Web chat is the dashboard home page. Type to start. The + drawer holds Attach files, Commands, the skillset, Effort and Machine size. Press Ctrl+. (⌘.) or type / in an empty message to search every setting and command. Attach by drag, paste or Attach files: 25 MB per file; pastes over 4,000 characters become a file. Changing the model to another provider or account restarts the agent on the same machine with the history; files stay.

When voice calls are available, open Preferences → Voice → Voice settings to choose the voice, speed and supplemental prompt for new calls. In the message box, press + and choose the waveform beside All settings, or type /voice-settings. The waveform keeps your draft.

Each message's More actions menu has Edit, Regenerate and View raw prompt, plus Fork from here on turns with a saved checkpoint. Edit and Regenerate don't undo file changes or the agent's memory. A fork starts your own new chat from that point, with the files as they were then.

Pull request cards start minimized when you reopen a chat or when one reply opens 3 or more. Use the chevron to expand a card; clicking its title opens the pull request in the side panel.

With Claude and Codex, an empty message box can show a suggested next prompt. Press Tab or tap the Tab chip to fill it in and edit it; Escape dismisses it. A suggestion never sends on its own.

Panel (Ctrl/⌘+Alt+B) opens the side panel:

| Tab | Shows |
|---|---|
| Chat Artifacts | Code, tables, images, files and PR links from replies |
| Preview, Browser, Shell | The served app, the live browser, a terminal |
| File | Files the agent links to, read-only, under the workspace, up to 512 KiB; secrets are blocked |
| Export | The conversation as Markdown |
| Side | Side questions |
| Credentials | Credential names this conversation can use, and open requests |

In chat Preferences, Completion alerts play a sound and Push notifications notify this device when a turn finishes and is still unread 10 seconds later. Press ? for keyboard shortcuts.

## Use Nori on your phone

The dashboard installs as an app. On iPhone, use Add to Home Screen from Safari or Chrome. On Android Chrome, use Install. On desktop, use Install app in the menu from your name. On iPhone and iPad, push notifications work only in the installed app. Swipe right for the conversation list, left in a chat for the side panel, and left on the home screen for Multiplex. The app reconnects live chats when you return.

## Give feedback while work is running

Open the conversation in Chat and check the send button before sending a correction.

- Steer this turn sends the message into the work in progress. Admins can make all mid-turn messages queue with nori-sessions fleet set-settings --mid-turn-messages queue.
- Queue after this turn saves it for later.
- Stop interrupts the current turn. Your next message waits until the stopped turn has really ended. Remove unwanted queued messages first. Pending messages can run as soon as the turn stops or return to the message box unsent. Check before sending again.

In Slack, !cancel or Slack's Stop ends the turn; !interrupt <prompt> replaces it.

To ask something without interrupting the work, type /btw What does that test cover? on the web, or !btw in Slack or Discord. The agent answers beside the running turn, and the exchange is never added to the conversation. A side question reads files and runs read-only commands by default. It shares the conversation's files, so it makes changes only if you explicitly ask it to there. It stops after 3 minutes. They work when the agent runs on its own account, such as Claude Code with Claude or Codex with ChatGPT. On an API key provider such as OpenRouter, you see "Side questions aren't supported for this harness yet." Follow up, Share or Close side thread in the Side tab. The exchange starts unshared. You, organization admins and owners, and authorized Nori staff can see it. Sharing lets other readers see it too. In Slack and Discord, !btw starts shared. The answer appears in the thread. CLI: nori-sessions transcripts side-threads --id <id>.

## Why can someone read but not reply?

Copying a link leaves dashboard permissions unchanged. To point at one turn, open the ⋯ menu on its prompt or on the reply and choose Copy link to turn (automation and other system turns have a link button instead). The link opens the conversation at that turn.

- People who start a conversation or send a prompt are contributors. They can normally send more messages. Followers can read and get updates. Following alone gives no permission to send.
- By default, members can read shared project chats and prompt the coordinator. Other chats still have their own rules for sending. This shared access excludes personal and Nori-managed projects. Sharing a project leaves earlier personal chats unchanged. Your organization can limit members to their own chats.
- Admins and owners can read all chats. Without access control, they can also prompt someone else's ordinary chat. With access control, that permission is off by default. Neither setting lets them use your personal agent or direct your personal automation.
- Everyone who sends needs access to any restricted agent (../sessions-agents-and-customization/SKILL.md), including admins.

If you want the agent to consult another conversation, give it the link. Your organization can limit it to the current conversation even when you can read both. In that case, share only the relevant details you're allowed to bring into this conversation.

## Come back later

Search the sidebar (Ctrl+K) by title or first prompt. Lists are sorted by last activity, the latest prompt or reply; renaming a chat or switching its model doesn't move it. Load more conversations if the one you need is missing. Yours shows conversations you started, plus project coordinators you've prompted. Try Following for one you joined. A conversation that has disappeared is probably Done: turn on the Done chip to see done conversations. Unfollow stops your updates and push notifications. The Project filter narrows the sidebar to one project's conversations without leaving your current page. The Show filter picks which kinds are listed: Chats, Projects, Project runs, Artifacts and Automations. Chats and Projects are on by default. Group sorts the list by Date or Status. Your sidebar filters are saved in the browser across reloads.

How do I clear a finished chat? Choose Done from its sidebar menu (Done N for several selected rows). This releases its machine. For one chat, Nori asks you to confirm only if a turn is running or messages are queued. Done N never asks, and it drops queued messages. Choose Reopen, or just reply, to bring it back.

| Action | Who |
|---|---|
| Pin, Follow, Mark read | Participants |
| Rename, Move to project | Contributors |
| Done, Reopen | Contributors, admins and owners |
| Delete (permanent) | Admins and owners |

A project coordinator's row shows a folder icon with its harness in the corner. A mark on a row shows the latest turn: a spinner while Working, ? for Waiting on you, ! for Error, a check for Done, a dot for unread. To tell Waiting on you from Done, the conversation's own agent reads the end of the final reply on its machine, with the agent's credentials, including a Claude or ChatGPT subscription. This works for Claude Code, Codex, Cursor, Antigravity, Pi and OpenCode. When it can't run, a finished turn shows Done, or Error if the turn failed. After the first reply, the agent also writes a short title for the chat the same way. A title you set with Rename is never overwritten. Project worker runs are never marked Waiting on you; their coordinator asks you instead. Nori does not pop up a notice when a conversation you follow starts waiting on you. Instead, a small count of the other chats waiting on you sits on the top edge of the message box; it pulses once when a new one arrives. Click it, or press Alt+I, to answer them one at a time, longest waiting first, without leaving your chat. Previous and Next (Alt+Up and Alt+Down) skip without answering. Dismiss, or Alt+Shift+E (Option+Shift+E on a Mac), marks the chat on screen read and moves on without replying; each chat in the "n of N" list has its own Dismiss too. If something new arrives in a chat after it was shown, Dismiss leaves it waiting and says so; press it again to clear it. Done marks the chat on screen Done for everyone and releases its machine; it appears only if you may mark that chat Done, and is unavailable while a turn is running. Mark all read marks every chat waiting on you read at once, not just the ones in the pane, and closes the pane; Undo next to the count brings them back for a few seconds. Click the chat's title to open the full chat; Back returns you to your own chat and draft. Escape, Close or Back closes the pane and puts you back where you were. On every page except Chat, the Catch up button in the sidebar shows the same count. On a phone, swipe down on the pane's header to close it.

Catch up deals your unread conversations as cards to read, skip or answer: conversations waiting on you first, with a Waiting on you chip, then the rest, each group newest first. Multiplex shows every live conversation as a tile with its own composer. When the fleet is full, View all on the home page opens the queue. CLI: nori-sessions transcripts list, transcripts catch-up and fleet queue.

Contributors, admins and owners can release the machine even without permission to use the agent. Choose Done from the live chat's sidebar menu or use !done in the thread. The chat shows Marked done — machine released, and the conversation stays in history. If the agent releases its own machine, the conversation stays Active and keeps its mark. After !done, plain thread replies are ignored until someone mentions the bot again. Any other ending, such as an idle timeout, keeps reply-to-resume working, and Nori posts a notice in the thread.

To continue, mention the bot again in the same thread or reopen the web chat and send a message. Choose Resume session if shown. In Slack, !resume picks any of your past conversations from any surface. Check what came back (../sessions-context-and-memory/SKILL.md) before relying on local changes.

## Find your way around the dashboard

The sidebar holds Chat, Projects, Agents (admins), Automations, Integrations, Artifacts and, where enabled, Factory (rolling out), then your conversations. The menu from your name holds personal Preferences, Install app, Appearance (light or dark theme) and, for admins, Fleet settings. Admin Settings has Fleet, Environment, Sessions, Appearance, Users, Security and Billing, with a search box. Admins set the organization's Accent color under Settings → Appearance. Anyone signed in can read the public sessions-platform and jiro skillsets at /public/skillsets/<name>.

You can ask the agent to rebuild your own chat home page, for example "make my home page four chats in a grid". Only you see your view. Choose Customize… in the view switcher to start. To get back to the standard page, use the ← Nori pill, Alt+Shift+D, or add ?view=default to the address. Nori keeps the 20 newest versions of each view (nori-sessions views).
