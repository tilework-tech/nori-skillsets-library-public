---
name: sessions-projects-and-orchestration
description: Use when choosing or creating a project, deciding who can see and direct work, delegating project runs with limited context or credentials, editing a project's docs.md, turning a Slack thread into a project with !project, archiving, clearing or deleting a project, running several coding agents in parallel on one repository, or verifying a run's outcome.
---

# Projects and orchestration

Keep a single investigation in a chat. Use a **project** when several
tasks contribute to one outcome. The **Project assistant** is your
coordinator. It can delegate tasks to separate agents in **project runs**
and bring the results together.

A project holds:

- The **Project assistant** (the coordinator): a conversation that
  remembers the goal, starts work and receives updates on runs.
- **Docs**: one shared `docs.md` with revision history.
- **Project runs** (subworkers): separate agent sessions, each for one
  objective.
- **Automations** grouped under the project, which can wake the assistant.
- **Chats** moved in from the sidebar.

```mermaid
flowchart LR
  You -->|goal| A[Project assistant]
  A -->|delegate| R1[Project run]
  A -->|delegate| R2[Project run]
  R1 & R2 -->|outcome| A
  D[(docs.md)] --- A & R1 & R2
  T[Automation] -->|wake| A
```

The project page opens on the assistant's conversation, with a chip for
each run. Its tabs are **Work** (runs, outcomes, **Start a project run**
and held work), **Automations**, **Artifacts** (where artifacts are
enabled), **Docs** and **Settings** (**Name**, **Desired outcome**,
**Project runs**, **Slack channels**, **Project assistant** and
**Lifecycle**). Links to a Project assistant open the project page. Use
**Open full session** to open a run as a chat. The **Projects** index
groups **Pinned**, **Your projects**, **Other projects** and **Archived**.
Pins are private to you.

## Start with the decision you need

In **Projects** → **New project**, enter a name and a **Desired outcome**.
For example, “Can we launch the new checkout on Friday? Have one run
check the latest test results and another review the rollback plan.
List blockers with links. Leave the release decision to me.”

Choose the Project assistant before you select **Create project**.
**Start now** sends the outcome as its first message. Turn it off if
you want to add background first.

- For shared work, choose the organization default or a custom agent.
  Members can open the project and edit **Docs**.
- Choosing your personal agent makes the project yours alone. You can't
  link automations or use project Slack channels. Switching to a shared
  assistant opens the project to the organization. Earlier personal
  chats stay private. Review Docs and past work before switching.

After the first message, choose **Clear assistant conversation** in the
project menu before changing agents. This keeps Docs. By default it
also clears pending coordinator reminders you can see. Another member's
reminders may remain.

From the CLI, a project doesn't start its assistant until you acquire it:

```bash
nori-sessions projects create --name "Checkout redesign"
nori-sessions projects coordinator acquire --project <id> --provider claude --model <model>
```

`--agent`, `--provider`, `--harness`, `--model`, `--skillset`, `--size`
and `--account` apply only when `acquire` starts a new conversation.

### Choose the agents

- **Project assistant.** Pick it in the **New project** form, or in its
  composer before the first message. With no pick it uses the
  organization defaults and the built-in coordinator skillset. Members
  who can direct a shared assistant can later switch its provider, model
  or skillset with the composer pickers or `/provider`, `/model` and
  `/skillset`. The switch applies to everyone and keeps the conversation.
- **Project runs.** **Settings** → **Project runs** sets the agent for new
  runs, unless a delegation picks another. CLI:
  `nori-sessions projects defaults get|set|clear`.

### Start from an existing conversation

- **Move chats.** In the sidebar, open a chat's row menu → **Move to
  project…**. To move several, tick them (shift-click selects a range),
  then choose a project, or type a name under **New project** and choose
  **Create and move**. You can move up to 200 chats you contributed to.
  Runs and assistants can't be moved. **Remove from project** takes one
  out. CLI: `nori-sessions projects chats add` and
  `nori-sessions projects chats remove`.
- **Slack thread.** Send `!project [name]` in a channel thread. The
  thread becomes a project whose assistant answers there. Without a name,
  it takes the first line of the thread's root message. It doesn't work in
  direct messages or at a channel's top level. Admins choose who can use
  it under **Security** → **Slack !project command**: **Off**, **Any
  member** (default) or **Admins only**. This feature is still rolling
  out, so it may not be enabled for your organization.
- **Slack channel.** Admins can bind a whole channel to a project's
  assistant in the Slack integration's **Channel bindings** → **A project
  coordinator**.

## Who can see and direct the work?

- **Read a run.** Once a run has a [chat](../sessions-conversations-and-collaboration/SKILL.md),
  **Work** shows its task and outcome to people who can read that chat.
  Followers can read a chat, but following alone doesn't let them prompt it.
- **Direct a shared assistant.** By default any member can prompt it.
  If your organization limits members to their own chats, contributors
  to the assistant's chat, admins and owners can still prompt it.
  This permission doesn't extend to every chat in the project.
- **Read project chats.** Admins set this under **Security** → **Member
  access**. **Their own chats and project chats** (default) lets members
  read every chat in a shared project. **Only their own chats** limits
  project chats to the people taking part in or following them.
- **Direct a worker.** You need write access to send feedback on a live
  run. Read-only observers can't control runs. For restricted agents,
  even admins need a grant for each agent they direct, whether prompting
  the assistant, delegating work or sending a worker feedback.

| Action | Who |
|---|---|
| Create a project or start a run | Members with access to the selected agent |
| Edit Docs, archive | Project members and the project's own sessions |
| Clear assistant conversation | Any member, while the assistant isn't mid-turn |
| Pause the project's other automations while clearing | Admins |
| Choose the Slack channels project runs may use (up to 50) | Admins |
| Delete a project or restore a deleted one | Admins |

## Give each run what it needs

Save decisions, constraints and references in **Docs**. People and agents
edit the same `docs.md`. Saves take effect immediately without approval.
If someone else saved first, reconcile your edits with the latest version.
**History** shows each revision as a diff with the editor's name, and
**Restore this version** restores one as a new revision. If someone saved
while you edited, you can choose **Keep my version**. An entry in Docs
doesn't authorize a release.

| Command | What it does |
|---|---|
| `nori-sessions projects docs get --project <id>` | Print `docs.md` and its revision |
| `nori-sessions projects docs save --project <id> ...` | Replace `docs.md`; fails if someone saved after the revision you read |
| `nori-sessions projects docs history --project <id>` | List revisions and who saved them |
| `nori-sessions projects docs preview --project <id>` | Print a short preview |

An admin can set `coordinatorInstructions` in a shared project's YAML to
guide the assistant on every turn, for example to delegate investigations
into the original Slack thread. Updates preserve **Docs** and chat history.

Ask the assistant to delegate, or open **Work** → **Start a project run**.
Name the task, where to save the result and where to stop. For example,
“Check the checkout tests for commit 2a7c91. In the run outcome, link
the build and list failed and skipped tests. Change nothing.”

Check **Settings** → **Project runs** for the default agent. A delegation
can pick another. Arrange access first. Unattended runs can't request it.

- Where [access follows agents](../sessions-integrations-and-tools/SKILL.md),
  the worker uses its own agent's connections. The assistant can't
  pass along a temporary grant.
- In older setups, check whether Settings names a person the project
  runs as. Otherwise a delegated run may use the requester's accounts.
  Where credentials are scoped to conversations, workers get defaults
  and attached project credentials. Only the coordinator can pass on
  specific additional grants it still holds when the run starts.
  `nori-sessions projects run-as get`, `nori-sessions projects run-as me`
  and `nori-sessions projects run-as clear` show or change whose
  personal integrations such a project uses. It is refused where access
  follows agents.

By default a run can use Docs and organization memories. For an
independent assessment, ask the assistant to delegate with
`--context docs` to omit memories or `--context none` to omit both.
Either requires a separate run outside Slack (no `--into-channel`) and
prevents that worker from delegating, retrying or resuming work. A
`none` run also can't read or save Docs. Retries and resumes keep the
setting. The worker can still read the project's details, work list and
automations.

| Command | What it does |
|---|---|
| `projects delegate --project <id> --objective <task> --request-key <key>` | Start a run, optionally with its own agent, `--context`, or in a project Slack channel |
| `projects message` | Interrupt a running run and send it a message |
| `projects stop` | Stop a running run; its outcome is recorded as cancelled |
| `projects resume` | Continue a finished run as a new run with the same agent, history and thread |
| `projects retry` | Run the same objective again as a new run |
| `projects work` | Read runs, outcomes and held work |

Run `nori-sessions projects --help` for the full list.

## Check the evidence

In **Work**, **Waiting for capacity** means the run hasn't started.
**Worker completed** confirms only that the worker finished. Read the
outcome, which survives machine release, and choose **Inspect session**
if available. Check the build's commit and skipped tests. Verify a
claimed merge on the pull request and a deployment against the revision
running in the target environment.

Use **Request stop** for work in progress. After failure, interruption
or cancellation, **Retry as new attempt** normally starts fresh.
For a follow-up, ask the assistant to resume a finished run with its
history. Retrying a failed resume keeps that conversation.

The assistant can receive updates when delegated runs finish, fail or
are interrupted. Cancellations don't prompt an update. If an automation
starts a separate project run, only a failure can trigger an update.
Check **Work** directly. The assistant may stay silent even in a linked
Slack channel or thread. A released assistant doesn't need a running
machine: it brings its conversation back when you message or open it.

For a Friday check without another message, schedule an
[automation](../sessions-automations-and-proactivity/SKILL.md) to wake
the assistant directly in a shared project. If delivery fails, there's
no separate **Work** entry or work update. Open the automation and check
**Recent activity** for the latest run's time and status.

To set this up, create a cron or reminder automation in the project and
set **Deliver to** → **Project coordinator**, or run
`nori-sessions triggers create --project <id> --deliver-to coordinator ...`.
Each run wakes the assistant with the automation's instructions for one
turn. It runs at most once an hour and has no agent, Slack, admin or
personal settings of its own; otherwise it is refused. Move automations
in or out with `nori-sessions projects triggers add` or
`nori-sessions projects triggers remove`. Without review, the
assistant can set itself up to 3 future reminders, each 1 hour to 14 days
out and at least 1 hour apart.

## Archive, clear or delete a project

Use the **⋯** project actions menu.

- **Archive project** stops new work. Running sessions may finish;
  history and automation settings are kept. **Restore project** brings it
  back.
- While a project is archived or paused, its assistant takes no new
  messages, schedules are skipped and not replayed, reminders are held,
  and webhooks are refused. Resume the project, then choose **Run held
  work** or **Discard held work** for each item under **Held work
  requiring review**. CLI: `nori-sessions projects resume-execution`.
- **Clear assistant conversation** starts the assistant over. The old
  conversation moves to the project's chats. Docs and everything else are
  kept. By default the new assistant stops seeing the **Old
  conversation**, **Linked chats** and **Past work**, and **Pending
  reminders** are deleted. Untick any to keep it. CLI:
  `nori-sessions projects coordinator reset [--keep conversation|chats|runs|reminders] [--pause-automations]`.
- Admins delete a project in **Settings** → **Lifecycle** → **Delete
  project**. It, its conversations and its automations disappear for
  everyone, and its work stops. `nori-sessions projects restore` brings
  it back archived, with its work held. Members can archive but not
  delete.

## Run several coding agents on one repository

Every conversation and project run gets its own machine and checkout, so
agents never edit the same files on disk. Concurrent work is limited by
fleet size; later tasks wait in the queue (see
[fleet management](../sessions-fleet-management/SKILL.md)).

1. Split the work into tasks that touch different parts of the code, so
   the pull requests don't conflict at merge time.
2. Start one conversation per task: a top-level Slack mention, a new web
   chat, or one project run per task from **Work** → **Start a project
   run** or the assistant's delegation.
3. In each prompt, name the branch and the boundary, for example "work on
   branch `agent/billing-tests`; change only files under `billing/`".
4. Ask each agent to rebase on `main` and open a pull request.
5. Merge the pull requests one at a time. If one conflicts, ask its agent
   to rebase on `main` and resolve the conflicts.

Send `!fleet-status` in Slack to see one machine per running
conversation, or `!status` in a thread to check one agent without
interrupting it. On your own computer, the Nori CLI can give each session
its own Git worktree under `<repo>/.worktrees/`: set
`auto_worktree = "automatic"` (or `"ask"`; default `"off"`) under `[tui]`
in `~/.nori/cli/config.toml`. Remove worktrees with `git worktree remove`
after merging.
