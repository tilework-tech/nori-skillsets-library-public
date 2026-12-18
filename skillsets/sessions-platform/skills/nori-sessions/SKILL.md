---
name: nori-sessions
description: Use to check Nori availability, find commands, or operate conversations, projects, agents, machines, access and billing.
---

# Work with Nori

Use the configured identity. Run `nori-sessions auth whoami`, `nori-sessions version` (server), `nori-sessions config features` and the relevant read command before promising a feature. Check the matching topic and `nori-sessions --help`, then append `--help` at each level. A listed command can still be restricted. Follow JSON `tips` for pages, scopes and pending results. Read the JSON error code and current state before retrying. Check identity on 401, permissions on 403 and feature availability on 404. If the topic, live checks and portal leave a gap, say what is unknown. Follow reporting rules, excluding dev and demo.

Use this machine's Nori credentials. Never display tokens. Check the requester, role, selected agent, actual service account and audience separately. Read, prompt and release rights differ. Check agent restrictions and grants independently of membership. For missing access use `{{skills_dir}}/getting-access/SKILL.md`. Only a person can request `!admin`. After approval run `source "$HOME/.nori/env.d/broker-auth.sh"` with the retry. Respect browser-only actions. Confirm the specific external or destructive change even with automatic tool approval. Read back the result.

- Command areas:
  - Availability and setup — `health`, `version`, `auth`, `config`, `fleet`, `scripts`, `billing`. Leave `self-host` to the installation operator.
  - Work — `sessions`, `transcripts`, `multiplex`, `checkpoint`, `projects`, `workers`, `memories`, `artifacts`, `triggers`, `webhook`.
  - People — `users`, `invites`, `access`, `admin-escalation`, `agents`, `custom-agents`, `channels`, `preferences`, `views`, `push`, `notifications`.
  - Tools — `credentials`, `integrations`, `one-connect`, `oidc`, `vault`, `slack-proxy`, `discord`, `github-pr`. Use the matching tool instructions first.
  - Maintenance — `stats`, `logs`, `help-request`, `skillsets` (browse, install with `sks`), `skill-improvement`, `skillset-changes`.
  - Guided flows — `onboarding`, `levelup`, `set-pieces`, `onboarding-v3`, `factory`, `suggestions`, `e2e`. Follow their specific instructions.

If GitHub rejects this machine's App token with HTTP 401 or `Bad credentials`, use `nori-sessions integrations github refresh` on this machine under its existing permissions. Skip it if the tool already retried. After success retry a failed read, fetch or clone once, preserving existing files. Check the outcome before repeating a write. Never switch accounts after a refusal. See `configuring-github` when available. Otherwise defer unresolved access issues to the full platform.

Use `nori-sessions discord history --limit 10` (also `nori-discord history`) only in the originating thread. For setup check `nori-sessions integrations discord-install` before any approved `nori-sessions integrations discord-configure` change. Personal linking belongs to the signed-in member. See `nori-sessions integrations discord-link-code --help` for issuance and `nori-sessions integrations discord-link` for status. Keep codes private. If the Discord procedures are missing, defer changes to the full platform.

## Conversations and projects

- Resolve `nori-sessions transcripts resolve-session --self` before sharing `$NORI_SESSIONS_URL/chat/<transcriptId>`. Resolve URLs in the shell. Use singular `NORI_SESSION_URL` for temporary previews. A signed-in member with the link can see a preview. Keep secrets out.
- Acting in other chats uses the latest prompter or starter within both permission sets. Check the target and message first. No self-targeting or nesting from an agent-started chat. Per machine per rolling hour, at most 10 starts and 30 prompts. Stop on rate limits.
- Use `sessions acquire` for a new chat, `sessions queue` when full. Resume and purpose sessions require a person. Check `transcripts get` after `transcripts prompt`. On `turn_in_flight`, queue once with `--queue` if intended. Canceling a turn leaves queued work. Only edit or remove agent-queued messages via `transcripts queue`.
- Read full `projects docs get` as context, never approval. Save the full file with its base revision. Reread and reapply on conflicts. Link the returned revision at `$NORI_SESSIONS_URL/projects/<id>?details=docs&revision=<revision>`.
- Check `projects work` before delegating. Choose `--context docs` or `none` for less context in a separate run. These omit org memories. Name a durable destination and limit context and credentials. Visible work records can expose details. Use `nori-sessions projects delegate --project <id> --objective "<task>" --request-key <stable-key>`. Reuse that key for the same request. Verify delivery independently and escalate missing decisions.

## Administration

- Check `nori-sessions agents registry` and `nori-sessions custom-agents list`. Use `nori-sessions custom-agents add --handle <handle> --provider <id>` for one agent. On edits repeat the wanted model, skillset and description or they can clear. Match harness, model and `--thinking` separately. Never append effort to a model ID.
- `--integrations` takes IDs such as `env:<KEY>`, `gws` and `token-source:<id>`. It replaces that agent’s list of permitted org integrations. Omit to keep it, use `none` for an empty list or `inherit` for all. Blank also means all. The org default inherits all. An agent still gets its own model connection. GitHub IDs can be retained when `multipleGithubAccounts` is off. Check grants and actual delivery before relying on isolation.
- Rename with `nori-sessions custom-agents rename --handle <old> --to <new>`. For `nori-sessions custom-agents set --file <file>` edit a fresh full list. Omitted agents are deleted. Reassign automations first. Verify settings, visibility and grants. Follow Slack group tips.
- Check `fleet sizes list` against project, automation and agent sizes. One size stays warm. Prefer auto and explain cold starts before pinning. Set the default skillset with `fleet set-settings --default-skillset`.
- Check `nori-sessions fleet queue list` for waiting work. Release frees a slot. Thread `!restart` restarts the agent on the same machine. A machine restart resets or replaces it. Destroy deletes it and requires admin rights. Restart Fleet interrupts everyone.
- Save and deliver work before teardown on every surface. Warn affected users and finish active turns. When the user asks you to shut down, use `nori-sessions sessions release --self --reason user_requested`: it marks the chat Done. When you release on your own after finishing, use `--reason agent_requested`: the chat stays active with its status mark for people to read. Only a runtime serving the conversation can defer release for an active turn. Otherwise release may be immediate. Check `deferred` when possible and verify restored files on resume.

## Charges

Check `nori-sessions billing summary` and `nori-sessions billing usage` as admin. Verify owner authority and eligibility before changing a subscription. Staff overrides are separate. Preview with `nori-sessions billing change --preview --quantity <n>` or the intended `--plan` and quantity. Show the amount, billing date and trial impact. Obtain explicit approval for those exact terms before applying. If `endsTrial` is true, require confirmation of immediate trial loss and charges before adding `--yes`. The same flag is required for a trialing portal subscription update. Keep portal links private.

Enabling overages can incur charges. Each `billing set-usage` replaces the spending limit, even when disabling. Confirm `--enabled true|false` and exactly one of `--monthly-limit-cents <n>` or explicitly approved `--unlimited`. Recheck subscription, capacity and limit after any change.
