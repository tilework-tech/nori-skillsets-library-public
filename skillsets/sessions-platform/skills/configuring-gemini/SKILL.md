---
name: configuring-gemini
description: Use to configure or verify an organization Gemini API key in Nori.
---

# Verify Gemini API access

Check the Gemini entry and required fields with `nori-sessions agents registry`. Use a paid-tier Gemini API key for the approved billing project. Workspace OAuth and Antigravity subscriptions serve different purposes. Never use a personal key as a shared one.

With org admin approval, use the private Token providers form or follow `{{skills_dir}}/configuring-token-providers/SKILL.md` for a protected JSON file with the required `apiKey` field. The registry command `nori-sessions integrations agent-credentials set --agent-id gemini --json-body-file <file>` persists an org credential. Remove the file. Configured status alone cannot establish credit. Recheck the registry and verify a minimal approved Gemini turn. Check billing eligibility, quota and key restrictions before rotating.
