---
name: configuring-gemini
description: Use to configure or verify a Gemini API key in Nori at org, personal or agent scope.
---

# Verify Gemini API access

Check the Gemini entry and required fields with nori-sessions agents registry. Use a paid-tier Gemini API key for the approved billing project. Workspace OAuth and Antigravity subscriptions serve different purposes; a Google AI Pro/Ultra login uses {{skills_dir}}/configuring-antigravity/SKILL.md. Never use a personal key as a shared one.

Prefer the private Google Gemini card under Integrations → Token providers. From the CLI, write the key to a protected file and run nori-sessions integrations gemini set --api-key-file <file> with an explicit --scope (org needs admin approval; personal is the caller's own; agent needs --agent). Remove the file. Nori checks the key with Google before saving and refuses a key Google rejects. Saved keys are accounts: list them with nori-sessions integrations accounts list and remove one with nori-sessions integrations accounts update --id <id> --disable true. Configured status alone cannot establish credit. Recheck the registry and verify a minimal approved Gemini turn. Check billing eligibility, quota and key restrictions before rotating.
