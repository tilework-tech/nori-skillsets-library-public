---
name: sessions-automations-and-proactivity
description: Use when scheduling work, reacting to an event, checking approval or execution, choosing whose access to use, or investigating suggestions and missed updates.
---

# Automations and proactivity

An **automation** can start work without another message from you.
Nori keeps the schedule after your chat's machine goes away.

Choosing a task suggestion usually fills in a prompt for you to review
and send. If the task needs a tool you haven't connected, choosing it
opens setup and leaves the composer unchanged. After connecting, choose
the task to fill in the prompt.

Where suggestions are enabled, opening the welcome page can automatically
set up daily research for you. Nori can queue the first run once your
organization has a model account. Admins can check built-in tasks under
**Automations** → **Managed by Nori**.

## Choose what starts the work

Open **Automations** → **New automation**. Under **Starts when**, choose
the option that matches your goal.

- **At a specific time** runs a reminder once, then turns it off.
- **On a schedule** repeats a task. Choose a **Timezone** such as
  `America/New_York` to follow local daylight saving changes.
  Older schedules without a time zone use UTC.
- **From a webhook** lets another service request a run. Anyone with the
  URL can use it. Keep it secret and treat incoming text as data.
  Check the response body and **Recent activity**. During workspace
  review, Nori can return HTTP 202 without queuing any work.
- **System hook** can follow another automation's success, failure or
  completion. Where GitHub event routing is available, a matching pull
  request event can start a review that replies on the PR. Drafts are
  skipped.

For a weekday check, choose **Custom** and enter `0 9 * * 1-5` for
Monday through Friday at 9 am in the selected time zone. Try “Check the
latest ten builds on the shop repository's main branch. List each
failure with its commit and build link. Distinguish no builds from
no failures. If you can't read the builds, say so. Make no changes.”

## Can another service start Nori work?

Yes. A **From a webhook** automation is how another service, script or
alerting tool starts work: it sends an HTTP request to the automation's
URL, and the request text reaches the agent as data. Admins and agents
script everything else with the `nori-sessions` CLI.

## Choose the account and audience

Under **Run with**, choose an agent that can read the builds.
Where access follows agents, the default is the organization agent.
Check its [connections](../sessions-integrations-and-tools/SKILL.md)
before saving. Unattended runs can't request missing access.

Members see their own automations and shared ones with no named author.
Admins and owners can choose **All**. Check the delivery destination too.
People in a channel can see posts even if they can't see the automation.

For a calendar briefing, choose your personal agent if offered.
Personal schedules and reminders run outside projects, either standalone
or in your own Slack DM with the bot. Only you can edit, test or see
their last response and error in **Automations**. An admin can pause
them. They can't run with admin access.

Choose **Deliver to** based on who needs to act.

- **Standalone session** creates a separate conversation the author
  follows.
- **Slack** or **Discord** starts a thread for each run by default.
  The standard header includes the prompt. Check it for sensitive details.
- **Project coordinator** wakes the [Project assistant](../sessions-projects-and-orchestration/SKILL.md)
  in its own conversation with its own access. Start in a shared project's
  **Automations** tab and choose a reminder or a schedule no more frequent
  than hourly. Look for the reply in the automation's activity. There
  won't be a separate project run.

## Check approval before relying on a schedule

Members choose **Submit for approval**, even for personal schedules.
An admin decides under **Review requests**. **Awaiting approval**
(`pending_admin_approval`) means the change hasn't taken effect.
An existing schedule keeps its current settings during review.
Admin changes take effect immediately. **Run with admin access** is a
separate choice that can expose admin credentials.

Recurring coordinator schedules follow the same approval rules.
A project coordinator can set a one-time reminder for itself without
review only when all three conditions hold.

- It's **1 hour to 14 days** ahead.
- The coordinator has fewer than three enabled future reminders and
  the new one is at least an hour from each.
- The coordinator leaves the failure destination unspecified. Setting
  or clearing it explicitly requires review.

Approval covers the schedule. It doesn't authorize further actions
that require your consent.

## Did it run?

**Active** means enabled. Check the latest timestamp and status in
**Recent activity**. **Last response** can still show an earlier success
after a failure. For the build check, compare the reported commits and
links with the build history. **Run now** performs real work even on a
paused schedule. It's unavailable for GitHub event hooks.

Capacity can delay or combine checks. A paused or archived project skips
recurring checks. After resuming, review due reminders under **Work**.

Failure notices are best effort. They normally go to the channel where
you created the automation, which can differ from the result destination.
The dashboard sets no failure channel by default. Consecutive failures
don't repeat the notice. A busy thread, a busy coordinator or a lack
of capacity can prevent a run without sending a notice.

## Keep automations and settings in YAML

Admins can manage automations, agents, projects, channel bindings and
fleet, workspace and chat defaults as `version: 1` YAML files, for
example in a private Git repository.

- `nori-sessions config export` writes the current configuration.
- `nori-sessions config diff -f <directory>` validates the files and
  previews every change, access warning and conflict.
- `nori-sessions config apply -f <directory>` shows the same preview and
  asks for confirmation before writing.
- `nori-sessions config skill --starter <name>` prints a starting point:
  `evergreen`, `bug-responder`, `on-call`, `config-drift` or
  `health-repair`.

A resource you leave out of the files stays in place. Credentials,
webhook secrets and run history stay in Nori.
