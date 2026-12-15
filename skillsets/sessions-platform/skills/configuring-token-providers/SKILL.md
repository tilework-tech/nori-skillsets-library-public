---
name: configuring-token-providers
description: Use to verify a token provider, custom model API, registry credential or harness assignment and its billing account.
---

# Choose the account before the model

Use `nori-sessions agents registry` for native credentials and `nori-sessions integrations accounts list --all-scopes` for provider accounts. In `nori-sessions integrations token-providers list --all-scopes` distinguish available presets from saved connections. Confirm the owner, who can spend and the endpoint. Get approval before any billable check. Saving an OpenRouter key can issue a paid completion.

Check `nori-sessions config features`. With `agentFirstAccess`, assign an eligible personal or org connection to the agent instead of creating an agent credential. Maintain an existing agent entry by ID in its original scope (`--scope agent --agent <handle>`). Never convert a personal key to shared use. Discovery and save both require credential write permission, including admin rights for org scope. Personal and legacy agent scopes require a signed-in person or an approved `!admin` session. On 403 check caller and scope before blaming the provider. Stop or have the authorized owner use the signed-in form.

## API connections

Prefer the signed-in form. For approved file input follow `{{skills_dir}}/receiving-secrets-from-chat/SKILL.md` and delete the file afterward. Verify the exact destination before sending a key. For a custom endpoint use a trusted HTTPS base URL without credentials, query or fragment.

1. Discover with `nori-sessions integrations token-providers models --scope personal --json-body-file <private-file>` for a personal connection. Supply `preset`, `protocol` and `apiKey`, plus `baseUrl` for custom or `accountId` for Cloudflare. Use the actual scope. Add `--id <id>` for a saved connection. Only a matching preset and endpoint can reuse its key.
2. Include 1–500 models and select a listed ID as the default. Replace the example values privately.

```json
{
  "preset": "custom",
  "protocol": "openai-completions",
  "baseUrl": "https://example.invalid/v1",
  "apiKey": "placeholder",
  "models": [{ "id": "example-model" }],
  "defaultModel": "example-model"
}
```

3. Confirm the full configuration before `nori-sessions integrations token-providers set --id new --scope personal --json-body-file <private-file>`. A saved ID replaces the connection. Preserve the name and all wanted models. Check the returned ID and scope.
4. Check `nori-sessions integrations harnesses get --provider token-source:<id> --model <model>`. Adding `--agent-id <id>` requires admin access. Check enabled harnesses before changing policy. Verify a minimal approved turn in a new conversation and the billed account. Discovery and saving cannot prove usable credit.

## Native credentials

Use the matching subscription procedure for Claude or ChatGPT. Native Codex uses `codex`. The onboarding file handoff targets the org only. For manifest credentials follow the registry schema exactly. `nori-sessions integrations agent-credentials set --agent-id <id> --json-body-file <private-file>` is an org admin write, even though it names an agent. Stop on missing schema. Remove temporary input and verify `nori-sessions integrations credential-health`.
