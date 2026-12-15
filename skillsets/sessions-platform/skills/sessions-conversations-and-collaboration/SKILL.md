---
name: sessions-conversations-and-collaboration
description: Use when someone wants to find, steer, share or resume a Nori conversation, work together in a thread, or understand who can read and reply.
---

# Conversations and collaboration

Keep work on one task in the same conversation. If two people need to
direct the agent together, start in a Slack or Discord thread where both
can use Nori. To send a teammate the result, choose **Copy link** in the
web chat header. They'll need permission to read the conversation.

## Work together in a thread

Mention your team's bot in a connected channel. Give it the task and say
where to stop. For example, “Find the first failing test in this build.
Wait for Maya to confirm the expected behavior before editing anything.”
Maya can reply in the thread with the missing detail and mention the bot
to continue. Each person needs permission to use the bot and the chosen
agent.

In Slack channels, ordinary replies can also prompt the agent. The
`!tagonly` command toggles whether a mention is required in that thread.
Check the bot's confirmation. It can still use untagged replies as context.
If you open a live Slack or Discord conversation on the web,
your message and the reply can appear in the original thread too.
Keep private discussions elsewhere.

## Give feedback while work is running

Open the conversation in **Chat** and check the send button before
sending a correction.

- **Steer this turn** sends the message into the work in progress.
- **Queue after this turn** saves it for later.
- **Stop** interrupts the current turn. Remove unwanted queued messages
  first. Pending messages can run as soon as the turn stops or return to
  the message box unsent. Check before sending again.

Where side questions are available, try `/btw What does that test cover?`
on the web. The exchange starts unshared. You, organization admins and
owners, and authorized Nori staff can see it. Sharing lets other readers
see it too. **In Slack and Discord, `!btw` starts shared.** The answer
appears in the thread.

## Why can someone read but not reply?

Copying a link leaves dashboard permissions unchanged.

- People who start a conversation or send a prompt are contributors.
  They can normally send more messages. Followers can read and get
  updates. Following alone gives no permission to send.
- By default, members can read shared project chats and prompt the
  coordinator. Other chats still have their own rules for sending.
  This shared access excludes personal and Nori-managed projects.
  Sharing a project leaves earlier personal chats unchanged. Your
  organization can limit members to their own chats.
- Admins and owners can read all chats. Without access control, they can
  also prompt someone else's ordinary chat. With access control, that
  permission is off by default. Neither setting lets them use your
  personal agent or direct your personal automation.
- Everyone who sends needs access to any restricted
  [agent](../sessions-agents-and-customization/SKILL.md), including admins.

If you want the agent to consult another conversation, give it the link.
Your organization can limit it to the current conversation even when
you can read both. In that case, share only the relevant details you're
allowed to bring into this conversation.

## Come back later

Search the sidebar by title or first prompt. Load more conversations if
the one you need is missing. **Yours** shows conversations you started.
Try **Following** for one you joined. Check **Archived** if it has
disappeared. **Unfollow** stops your updates.
**Archive** hides the conversation from everyone's usual list.

Contributors, admins and owners can release the machine even without
permission to use the agent. Choose **Release** from the live chat's
sidebar menu or use `!done` in the thread. The conversation stays in
history.

To continue, mention the bot again in the same thread or reopen the web
chat and send a message. Choose **Resume session** if shown. Check
[what came back](../sessions-context-and-memory/SKILL.md) before relying
on local changes.
