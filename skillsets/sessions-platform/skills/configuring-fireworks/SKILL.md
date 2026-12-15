---
name: configuring-fireworks
description: Use to connect Fireworks AI and check protocol and harness compatibility in Nori.
---

# Verify Fireworks model access

Check `nori-sessions integrations token-providers list --all-scopes` for the Fireworks preset. Confirm the account, scope and spend before entering its API key in the private form. Follow `{{skills_dir}}/configuring-token-providers/SKILL.md` for discovery and cleanup.

For example, copy a returned model’s exact `id` into `<model>`, keeping the saved connection ID in `<id>`. Check `nori-sessions integrations harnesses get --provider token-source:<id> --model <model>`. Bearer-authenticated Messages supports Claude Code, Pi and OpenCode. Unreal Agent cannot send that header for Messages. Fireworks also offers Chat Completions and Responses. Check model support and policy before selecting either. Verify one approved response through a compatible harness. Never send the key to an alternate endpoint to diagnose a refusal.
