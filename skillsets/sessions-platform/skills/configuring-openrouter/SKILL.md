---
name: configuring-openrouter
description: Use to verify an OpenRouter model connection, spending limit or key rejection in Nori.
---

# Check credits before changing the key

Inspect `nori-sessions integrations token-providers list --all-scopes` for the OpenRouter preset and `nori-sessions agents registry` for the built-in registry credential. A saved token source has its own ID and models. Check which one the agent uses. Confirm the billing account, scope and model. Saving can issue a small billable completion. Obtain approval first. Use a model access key through the private form as described in `{{skills_dir}}/configuring-token-providers/SKILL.md`.

Check available models and `nori-sessions integrations harnesses get --provider token-source:<id> --model <model>`. A management key, zero credits or an account spending limit can all prevent turns. A 402 with `Retry-After` indicates a temporary budget hold. Wait for that interval. Without it check credits. A transient outage or hold can still allow an unverified save. Verify an approved minimal response in the selected model before declaring success.
