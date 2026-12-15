---
name: sessions-fleet-management
description: Use when a chat is queued, a machine is idle or unresponsive, or someone needs to free capacity, choose a restart or recover work after release. Also covers fleet size and its limits, the Queue page, machine sizes, the organization image, session inactivity and idle timeouts, machine states, machine lifetime, setup failures that pause provisioning, and releasing a session.
---

# Fleet management

In a fleet, each running conversation claims a machine. Web chats,
Slack threads and automations share the available capacity. Closing a
tab leaves the work running.

## Fleet size

**Running conversations** (the fleet size) sets how many conversations
can hold a machine at once. The default is 5 and the maximum is 10.
Admins can lower it under **Fleet settings → Fleet → Capacity**. Only
owners can raise it.

```bash
nori-sessions fleet status
nori-sessions fleet set-size --size 4
```

On a paid plan, the fleet size can't go above the machines your plan
pays for. When an owner buys more machines, the fleet size goes up with
them. Machines Nori gives your organization for free count on top of
paid ones, and the Billing page shows them. Prices and plan changes are
in [usage and billing](../sessions-usage-and-billing/SKILL.md).

Ready machines are set up in advance so new chats start faster. They
don't add slots. With
[usage-based pricing](../sessions-usage-and-billing/SKILL.md),
the fleet can use the full included allowance and start extra machines.

## Get a queued task started

If **All agents are busy** shows a position, you can close the dialog.
The message starts automatically. **Unqueue** withdraws it. Freeing a
machine does not move your message ahead of older tasks. A task
awaiting review needs a decision even if a machine is free.

In Slack, the bot replies "I've queued this task" with its position, an
**Unqueue** button and up to three **End idle session** buttons.
`!free-oldest` frees the oldest idle machine in the fleet. Its thread
picks back up on the next reply. A direct API request to a full fleet
can return HTTP `529`.

Open **Queue** from the **Queue · N waiting** chip on the welcome
screen, or run `nori-sessions fleet queue list`. Filter with **All**,
**Ready** and **Held**. Each row's **⋯** menu has **Open chat** and
**Cancel task…** (CLI: `nori-sessions fleet queue cancel --id <id>`).
You see only tasks you can access, but positions count every task.
Admins also see the **Task queue** card in **Settings → Fleet**.

| Status | Meaning |
| --- | --- |
| **Next up** | Starts when the next machine frees. |
| **Waiting** | In line behind older ready tasks. |
| **Retry at** *time* | Failed to start and retries then. |
| **Awaiting review** | Held until someone reviews it. |

If yesterday's chat is still holding a machine, save anything you need
and choose **Release session** there, or send `!done` in its Slack or
Discord thread. A contributor or admin can release it for everyone.
You can also choose **End session** and **End it** for an idle chat
listed in the dialog. The next eligible task gets the slot, even if
someone else queued it.

By default, a queued automation can reclaim a machine from a session
idle for at least 10 minutes. It never ends a session in the middle of
a turn. To make an automation wait in the queue instead, turn off
reclamation under **Execution policy**, or run
`nori-sessions triggers update --id <id> --interrupt-to-run false`.

## Machine sizes

Where machine sizes are enabled, pick a size for a new chat with `/size`
in the composer.

| Size | vCPU | RAM |
| --- | --- | --- |
| Small (default) | 1 | 2 GiB |
| Medium | 2 | 4 GiB |
| Large | 4 | 8 GiB |
| X-Large | 8 | 16 GiB |

A size is guaranteed and can burst up to four times it, within the
provider's maximum. Admins choose enabled sizes and the default under
**Settings → Environment → Machine sizes**, or with
`nori-sessions fleet sizes set` (`nori-sessions fleet sizes list` shows them). Larger sizes use more of the **Machine
RAM budget**, which is 2 GiB per paid machine. Some sandbox providers
ignore sizes, and the card says so. Larger machines may take longer to
start.

## Organization image

Where available, Nori builds an image of a machine already set up for
your organization, so new machines skip setup. **Settings →
Environment** shows the image in use, when it was built and the median
time to ready. Admins can choose **Rebuild now** or **View history**,
or run `nori-sessions fleet org-image`. Saving a change to the setup
script rebuilds the image.

## Decide whether to interrupt work

A conversation with no activity for the **Session inactivity timeout**
goes idle. Its machine can then be paused or freed, and the next
message picks up where it left off. A running turn never counts as
inactive. **Reserved** means an idle conversation still holds a
machine. Admins can change the inactivity timeout under **Fleet →
Capacity** (minimum 1 minute) and check **Claimed idle timeout** under
**Settings → Sessions**.

| Timeout | Default | What happens |
| --- | --- | --- |
| Session inactivity | 60 min | The conversation goes idle and its machine can be paused or freed. |
| Claimed idle | 12 h | An idle conversation releases its machine. |
| Ready machine age | 4 h | An unused ready machine is replaced. |
| Provision | 30 min | A machine that hasn't come up is abandoned and retried. |
| Automation run | 6 h (max 24 h) | A standalone or new-thread automation run stops. |

Admins can set each of these with `nori-sessions fleet set-settings`,
for example `--session-inactivity-ms 3600000`. Organizations that saved
settings under an older default keep their saved value.

A machine is `bootstrapping` while it is set up, `ready` while it waits
in the pool, and `claimed` while a conversation owns it (`active`, or
`idle` after the inactivity timeout). A released or removed machine is
`dead`, or `preserved` when kept for diagnostics. During a lifetime
move, the old machine is `retiring`.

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

## When machines keep failing to set up

Five undismissed failures during initial machine setup within two hours
pause provisioning. Existing sessions continue, and healthy ready
machines can still take work. A **Fleet scaling paused** alert appears
at the top of **Settings → Fleet** and in notifications.

Nori investigates and sends the org owner a short email and Slack
message that says who must act.

| Notice says | What to do |
| --- | --- |
| your setup script needs a fix | Fix the [setup script](../sessions-environments/SKILL.md), then choose **Dismiss & Retry**. |
| an integration needs attention | Fix the integration, then choose **Dismiss & Retry**. |
| this one's on us | Nothing. If sessions haven't resumed in a couple of hours, choose **Dismiss & Retry**. |

**Dismiss & Retry** clears the failures so new machines can start. Nori
sends "New sessions are working again" when a machine sets up cleanly.

## Release a session

Save important work outside the machine first. Releasing ends the
session and frees capacity. The conversation can resume.

| Where | How |
| --- | --- |
| Slack or Discord thread | `!done` or `!release` |
| Web chat | **Release session** in the composer settings, or **Release** in the sidebar row menu |
| Inside the session | `nori-sessions sessions release --self` |

## Recover your work

Push important changes before release. On Modal, a machine ends 24
hours after it starts. Before that, Nori may try to move a live chat to
a fresh machine, but the move can fail. Running processes and preview
links don't carry over to a new machine.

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
