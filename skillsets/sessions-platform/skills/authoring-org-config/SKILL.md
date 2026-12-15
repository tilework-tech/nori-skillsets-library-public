---
name: authoring-org-config
description: Use for Nori configuration YAML, settings backups or drift, ongoing Slack projects, bug responders, on-call alerts, and recurring CI or platform health checks.
---

# Authoring organization configuration

## Match the request

Offer the workflow in the user's words. Load only the starting points you need from `templates/<name>/config.yml` beside this file or run `nori-sessions config skill --starter <name>`. Adapt the YAML once. The resulting settings belong to the team.

- **evergreen** — “Have someone own security in this channel.” Choose a shared project key and replace `topic`, `TOPIC` and `CHANNEL_ID` consistently. Confirm the bot is a member and check existing bindings. The org default agent and coordinator defaults handle every top-level Slack message. Binding the channel also allows delegated posts there. Keep substantive work in the request thread. Offer a heartbeat only for proactive work.
- **bug-responder** — “Give us a bug investigator.” Reuse a suitable agent or select the repository and diagnostic connection IDs this responder needs alongside Slack. Replace `github:ACCOUNT_ID` with the actual selection or remove it when GitHub access is inherited. Verify access as that agent.
- **on-call** — “Triage alerts in our on-call channel.” Combine evergreen, bug-responder and on-call in one preview. Use the same project key, agent key and channel throughout. The webhook starts a responder thread per incident. In the coordinator instructions, direct manual bug reports to the same responder. Confirm the alert source, who receives results and how to connect the webhook privately.
- **health-repair** — “Keep CI green.” Tailor the first sentence to the requested repositories, open PRs, nightly fuzzing, E2E suites, Nori health or a combination. Check for existing managed checks. Start with ordinary access. Offer standalone admin execution only for a verified need.
- **config-drift** — “Back up our settings in Git.” Confirm the private repository, org and tracked directory. Replace `PRIVATE_REPO`, `TARGET_ORG` and `CONFIG_DIR`. Establish a reviewed baseline first. Explain the admin access required to read config and confirm PR publication separately.

## Preview and apply

1. Check the organization and matching CLI version. Use a private temporary directory. Offer Git storage only when the user asks for configuration as code, persistence or backup.
2. With admin access, inspect `nori-sessions config export` privately. Preserve existing keys and unrelated settings. Choose unused keys for new resources. Replace all placeholders. For automations, follow `{{skills_dir}}/configuring-triggered-runs/SKILL.md` and check for duplicates and pending proposals. Set the intended enabled state, timing and destination before preview. Examples start paused.
3. Run `nori-sessions config diff -f <directory>`. Show the concrete changes, access, warnings and expected effects. Get approval for this preview.
4. Run `nori-sessions config apply -f <directory>` with the approved inputs. Repeat the diff and check for zero changes and warnings. If the preview changes, review it again.

Project `coordinatorInstructions` guide each coordinator turn. Omit the field to preserve it or set it to `null` to clear it. Keep evolving notes in project Docs.

## Connect editor validation

From the repository root, generate a JSON Schema using the matching CLI.

```sh
mkdir -p .nori
nori-sessions config schema > .nori/config.schema.json
```

For a manifest at `.nori/dev/automations.yml`, add this comment on the first line to enable schema-aware editors.

```yaml
# yaml-language-server: $schema=../config.schema.json
version: 1
automations:
  sample-check:
    prompt: Review the release notes.
    enabled: false
    on:
      cron: "0 9 * * 1"
      timezone: Etc/UTC
```

Resolve the schema path from the YAML file's location. The editor schema checks document structure. `config diff` checks schedules, resource references, permissions, and conflicts against live configuration.

## Work with live configuration

```sh
snapshot="$(mktemp)"
nori-sessions config export > "$snapshot"
nori-sessions config diff -f .nori/dev/
```

Keep the export in a temporary file until you review it. Prompts and setup scripts are plain text and can contain sensitive data. Pick the fields the repository should track. Leave credential values, webhook secrets, personal resources, and run history in Nori.

Use one `version: 1` YAML document per file. Group related resources together. File order and names carry no meaning. Pass the target environment's directory to `-f` or repeat `-f` for individual files. References can point to resources defined in another supplied file or already present in the target organization.

Use the exported keys to update existing resources. Provide complete definitions for declared agents and automations. The settings sections and project details update only declared fields. Omitting a resource leaves the live resource in place. Compare resource keys in a fresh export against Git to detect live resources missing from the repository.

Treat a change to an admin-run automation as a privileged change. Preserve `runAsAdmin` from the export unless you intend to change its execution policy. Review the warnings and apply using an account with the required access. `--yes` skips the CLI confirmation prompt. Nori still checks authorization.
