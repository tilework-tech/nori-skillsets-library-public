---
name: configuring-codex
description: Use to connect or reconnect a ChatGPT subscription or OpenAI API account for Codex and check which account pays.
---

<required>

1. Check `nori-sessions integrations accounts list --all-scopes`. Agree on subscription or API billing, account, scope and audience. Allow skipping. Service calls default to org. Prefer a signed-in personal connection. Never widen access to fix a refusal.
2. After confirmation use the private Integrations form or `nori-sessions integrations codex connect-start --scope personal` where enabled. Check `nori-sessions config features`. With `agentFirstAccess` assign an eligible personal or org connection. New agent credentials are refused. Maintain existing ones in their original scope. Reconnect with `--account-id` for the saved account. If elevation is required, have the person request `!admin` and reload `$HOME/.nori/env.d/broker-auth.sh` after approval.
3. For device sign-in give only the intended person the official verificationUri and short-lived userCode privately. End the turn. After they finish use `nori-sessions integrations codex connect-status --flow-id <id>` with that flowId. On `pending` end the turn. On `idle` stop polling and check the original caller and flow ID. Start a new private flow if lost or expired. Report failure without exposing codes. Never request their login, token or auth file in chat.
4. Prefer the private form for API keys. Only for an approved **org** onboarding upload follow `{{skills_dir}}/receiving-secrets-from-chat/SKILL.md` and use `nori-sessions onboarding handoff-provider --provider codex --type oauth-json --auth-json-file <private-file>`. There is no scope selector or API key file option. Delete the temporary file. Keep secrets out of arguments.
5. Verify the saved account, `nori-sessions integrations credential-health` and model compatibility. ChatGPT uses the Responses protocol. Confirm a minimal authorized turn in the intended agent. During onboarding filter `nori-sessions onboarding status` to `codex.configured` and `onboarded` before display. Raw output can contain secret install links. Check `state.setup.phase` separately with `nori-sessions onboarding start get` for guided setup.

</required>
