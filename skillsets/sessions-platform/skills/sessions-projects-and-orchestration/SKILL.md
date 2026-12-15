---
name: sessions-projects-and-orchestration
description: Use when choosing a project, deciding who can see and direct work, delegating with limited context or credentials, or verifying a run's outcome.
---

# Projects and orchestration

Keep a single investigation in a chat. Use a **project** when several
tasks contribute to one outcome. The **Project assistant** is your
coordinator. It can delegate tasks to separate agents in **project runs**
and bring the results together.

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

## Who can see and direct the work?

- **Read a run.** Once a run has a [chat](../sessions-conversations-and-collaboration/SKILL.md),
  **Work** shows its task and outcome to people who can read that chat.
  Followers can read a chat, but following alone doesn't let them prompt it.
- **Direct a shared assistant.** By default any member can prompt it.
  If your organization limits members to their own chats, contributors
  to the assistant's chat, admins and owners can still prompt it.
  This permission doesn't extend to every chat in the project.
- **Direct a worker.** You need write access to send feedback on a live
  run. Read-only observers can't control runs. For restricted agents,
  even admins need a grant for each agent they direct, whether prompting
  the assistant, delegating work or sending a worker feedback.

## Give each run what it needs

Save decisions, constraints and references in **Docs**. People and agents
edit the same `docs.md`. Saves take effect immediately without approval.
If someone else saved first, reconcile your edits with the latest version.
**History** lets you restore a revision as a new one. An entry in Docs
doesn't authorize a release.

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

By default a run can use Docs and organization memories. For an
independent assessment, ask the assistant to delegate with
`--context docs` to omit memories or `--context none` to omit both.
Either requires a separate run outside Slack and prevents that worker
from delegating, retrying or resuming work. It can still see work
records it has permission to read.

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
Slack channel or thread.

For a Friday check without another message, schedule an
[automation](../sessions-automations-and-proactivity/SKILL.md) to wake
the assistant directly in a shared project. If delivery fails, there's
no separate **Work** entry or work update. Open the automation and check
**Recent activity** for the latest run's time and status.
