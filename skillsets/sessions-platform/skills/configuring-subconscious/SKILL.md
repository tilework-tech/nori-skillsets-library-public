---
name: configuring-subconscious
description: Use to verify a Subconscious API connection and its model and protocol in Nori.
---

# Check the protocol

Use `nori-sessions integrations token-providers list --all-scopes` to locate the Subconscious preset and saved account. Confirm who can spend its credits. Use the private API key form following `{{skills_dir}}/configuring-token-providers/SKILL.md`. Avoid the legacy inline key option.

Verify the exact model ID from discovery. The harness can select a different runtime protocol from the saved one. Check `nori-sessions integrations harnesses get --provider token-source:<id> --model <model>` before selecting a harness. Use Chat Completions with Pi or OpenCode, Responses with Codex or an enabled Unreal Agent, and bearer Messages with Claude Code only. Unreal Agent lacks this gateway’s session correlation headers. A model's display name alone cannot establish compatibility. Confirm an approved minimal turn under the selected account.
