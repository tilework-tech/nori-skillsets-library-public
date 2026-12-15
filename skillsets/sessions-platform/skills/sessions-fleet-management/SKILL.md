---
name: sessions-fleet-management
description: Use when a chat is queued, a machine is idle or unresponsive, or someone needs to free capacity, choose a restart or recover work after release.
---

# Fleet management

In a fleet, each running conversation claims a machine. Web chats,
Slack threads and automations share the available capacity. Closing a
tab leaves the work running.

## Get a queued task started

If **All agents are busy** shows a position, you can close the dialog.
The message starts automatically. **Unqueue** withdraws it. Open **Queue**
or run `nori-sessions fleet queue list` to check its status. Positions
include tasks you may not be allowed to see. A task awaiting review
needs a decision even if a machine is free.

If yesterday's chat is still holding a machine, save anything you need
and choose **Release session** there, or send `!done` in its Slack or
Discord thread. A contributor or admin can release it for everyone.
You can also choose **End session** and **End it** for an idle chat
listed in the dialog. The next eligible task gets the slot, even if
someone else queued it.

Admins can open **Fleet settings** from the account menu and lower
**Running conversations** under **Fleet → Capacity**. Only owners
can raise it. Ready machines speed up starts without adding slots.
Larger machines may need more memory or time to start.
With [usage-based pricing](../sessions-usage-and-billing/SKILL.md),
the fleet can use the full included allowance and start extra machines.

## Decide whether to interrupt work

After the **Session inactivity timeout**, a machine can be paused or
freed. **Reserved** means an idle conversation still holds a machine.
Admins can check **Claimed idle timeout** under **Settings → Sessions**.
An automation can reclaim an eligible idle machine sooner.

| Situation | Action and consequence |
| --- | --- |
| The web chat disconnected | Choose **Reconnect now** if offered. The task may still be running. |
| The agent stopped responding in a thread | `!restart` restarts the agent on the same machine. It can interrupt the current turn. |
| One machine needs a reset | A contributor or admin can restart a claimed machine with `nori-sessions sessions restart --id <id>`. This ends the session and resets or replaces the machine. |
| You need a slot now | Members can run `nori-sessions fleet restart-oldest-idle`. It can end a colleague's session even if another machine is ready. |
| Every machine needs replacing | **Restart Fleet** interrupts everyone. Coordinate with the team first. |

In **Settings → Fleet**, admins can choose **Restart** for one machine,
**Restart Oldest Idle** or **Restart Fleet**.
Only admins can choose **Destroy**, which deletes the machine.

**Restart Oldest Idle** skips active turns, paused (parked) claims and
extra machines billed by usage. It takes unused reservations for unsent
prompts first and project coordinators last. Within each group, the
least recently active goes first.

Five undismissed failures during initial machine setup within two hours
pause provisioning.
Healthy ready machines can still take work. Ask an admin to check the
alert in **Fleet**, fix the [setup](../sessions-environments/SKILL.md)
or connection problem and choose **Dismiss & Retry**.

## Recover your work

Push important changes before release. Nori may try to move a chat
before its machine reaches its lifetime limit, but the move can fail.
Running processes and preview links don't carry over to a new machine.

Reopen the chat and send a message or choose **Resume session**.
A [checkpoint](../sessions-context-and-memory/SKILL.md) can restore
files from a completed turn. Git checkpoints normally skip ignored
files, build output and dependency folders. Check the restore notice
even when the chat opens. Nori may skip changes for inaccessible
repositories. A queued web chat may continue automatically without
files Nori can't recover.

If the restore stops, the choices depend on what failed.

- **Try again** retries a temporary failure. Restore missing repository
  access first if prompted.
- **Resume without files** keeps the conversation in a fresh workspace.
  Choose it if you can recover the work elsewhere.
- **New session** starts separately. It may be the only option if the
  conversation can't resume.

For example, ask “Run `git status` in the app repository and show me the
current branch and changed files before continuing.” Restart any preview
server and get its new link.
