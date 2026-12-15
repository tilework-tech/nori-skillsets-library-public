---
name: configuring-cursor
description: Use to connect or troubleshoot Cursor API access for the Nori Cursor harness.
---

# Check the Cursor key

Inspect `nori-sessions agents registry` for the Cursor credential schema and availability. Confirm org scope and spend with an admin. A personal editor login cannot stand in for the organization's Cursor API key. Use the private form or `{{skills_dir}}/configuring-token-providers/SKILL.md` for protected file input.

`nori-sessions integrations agent-credentials set --agent-id cursor --json-body-file <file>` reads the `apiKey` field to save the organization key and can contact Cursor to validate it. Never put the key in chat or arguments. Remove temporary input. Check the saved registry state and verify a small approved Cursor turn. An explicit key rejection blocks saving. An outage can leave a saved key unverified.
