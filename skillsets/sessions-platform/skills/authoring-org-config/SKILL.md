---
name: authoring-org-config
description: Use for Nori resource templates and configuration YAML. Choose and adapt one or more of five built-in templates when someone asks to run an evergreen Slack project, create a custom bug responder agent, triage on-call alerts, check CI or Nori platform health and fix failures, or back up settings in Git or detect config drift.
---

# Authoring organization configuration

## Match the request

Describe the workflow in the user’s words. Load only the starters you need from templates/<name>/config.yml beside this file or run nori-sessions config skill --starter <name>. Adapt the YAML once at setup. The team manages the settings from then on.

- evergreen — “Have someone own security in this channel.” Check existing Slack bindings. Confirm the bot is in the channel. Choose a shared project key. Replace topic, TOPIC and CHANNEL_ID consistently. Use the org’s default agent. Keep the coordinator defaults. Route every top-level message to the coordinator. The binding lets workers post there. Keep substantive work in the original thread. Offer a heartbeat only for proactive work.
- bug-responder — “Give us a bug investigator.” Reuse a suitable agent. For a new responder, include Slack. Select the repository and diagnostic connection IDs it needs. Replace github:ACCOUNT_ID with the selected ID. Omit it if the agent inherits GitHub access. Verify access as the responder.
- on-call — “Triage alerts in our on-call channel.” Preview evergreen, bug-responder and on-call together. Match the project key, agent key and channel across files. The webhook starts one responder thread per incident. Tell the coordinator to route manual bugs to that responder. Confirm the alert source, recipients and private webhook setup.
- health-repair — “Keep CI green.” Review existing managed checks. Tailor the opening sentence to the requested repositories, open PRs, nightly fuzzing, E2E suites, Nori health or any combination. Use ordinary access by default. Verify the need for admin access before offering a standalone admin run.
- config-drift — “Back up our settings in Git.” Confirm the private repository, org and tracked directory. Replace PRIVATE_REPO, TARGET_ORG and CONFIG_DIR. Start from a reviewed baseline. Explain that config reads require admin access. Get separate approval to publish PRs.

## Preview and apply

1. Confirm the target org. Use its CLI version. Work in a private temporary directory. Offer Git only if the user asks for configuration as code, persistence or backups.
2. Run nori-sessions config export as an admin. Review the export privately. Preserve unrelated settings. Use the exported keys for updates. Choose unused keys for new resources. Replace all placeholders.
3. For automations, follow {{skills_dir}}/configuring-triggered-runs/SKILL.md. Check for duplicates and pending proposals. Examples start paused. Set the enabled state, timing and destination before previewing.
4. Run nori-sessions config diff -f <directory>. Show the changes, access, warnings and expected effects. If the preview changes, review it again. Get approval for the exact preview before applying it.
5. Run nori-sessions config apply -f <directory> with the approved inputs. Repeat the diff. Verify zero changes and zero warnings.
6. Take live IDs from resources in the apply or diff output. It maps each declared path, such as automations.nightly-sync, to the ID other commands use. An ID is null in a diff until the resource exists. Read one automation with nori-sessions triggers get --config-key <key>. If the installed version has neither, match the name in nori-sessions triggers list --scope all.

Use coordinatorInstructions to guide every coordinator turn. Omit it to keep current instructions. Set it to null to clear them. Keep working notes in project Docs.

## Set up editor validation

Generate the JSON Schema from the repository root with the matching CLI.

```sh
mkdir -p .nori
nori-sessions config schema > .nori/config.schema.json
```

For .nori/dev/automations.yml, put the schema comment on the first line.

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

Resolve the schema path relative to the YAML file. Use the editor to check document structure. Use config diff to check schedules, references, permissions and conflicts against live settings.

## Work with live configuration

```sh
snapshot="$(mktemp)"
nori-sessions config export > "$snapshot"
nori-sessions config diff -f .nori/dev/
```

Keep the export in a private temporary file until you review it. Check prompts and setup scripts for sensitive text. Choose which fields to track in Git. Leave credentials, webhook secrets, personal resources and run history in Nori.

Use one version: 1 YAML document per file. Group related resources. Nori ignores file names and order. Pass the environment directory to -f or repeat -f for individual files. Reference resources in any supplied file or the target org.

Define each agent and automation in full. For settings and projects, include only the fields you want to update. Nori leaves omitted resources in place. Compare keys in a fresh export with Git to find live resources missing from the repository. To remove an automation, delete it from the YAML first, then run nori-sessions triggers delete --id <id>. Applying YAML that still declares it creates it again with a new ID.

Treat edits to admin-run automations as privileged changes. Preserve runAsAdmin unless you intend to change the execution policy. Review the warnings. Apply with an authorized account. --yes skips only the CLI prompt. Nori still checks authorization.
