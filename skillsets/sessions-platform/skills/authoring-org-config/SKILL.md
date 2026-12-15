---
name: authoring-org-config
description: Use when exporting, editing, validating, or applying organization configuration YAML with nori-sessions config, or when tracking settings and automations in Git.
---

# Authoring organization configuration

<required>

1. Confirm the target Nori organization and configuration directory. Use the CLI version that ships with that organization.
2. Export live configuration to a temporary file. Review the fields you intend to track before committing them.
3. Validate your YAML and review the preview with `nori-sessions config diff`.
4. When authorized to apply the preview, run `nori-sessions config apply`. Re-run `config diff` to verify the result.

</required>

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
