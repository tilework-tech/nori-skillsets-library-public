---
name: configuring-claude
description: Use for Claude subscriptions, setup tokens, API keys, skipped onboarding or a Claude account that needs reconnecting.
---

<required>

1. Check `nori-sessions integrations accounts list --all-scopes`. Ask which account, who should use it, and subscription or API billing. Accept a skipped connection. Confirm the scope and cost first. Never share personal credentials to solve an access problem.
2. Prefer sign-in from the private Integrations page. Inspect `nori-sessions integrations claude connect-start --help` for scope options. Choose personal explicitly where allowed. Service defaults are org-wide. Check `nori-sessions config features`. With `agentFirstAccess` assign an eligible personal or org connection. New agent credentials are rejected even for admins. Maintain existing ones in their original scope by account ID. For a machine needing elevation, have the person request `!admin`, end the turn and reload `$HOME/.nori/env.d/broker-auth.sh` after approval. Use `--account-id` for reconnects.
3. Have the person open the official authorization URL privately. The matching `connect-finish` needs the same state and code within ten minutes. CLI finish requires code arguments. Complete sign-in in the private browser instead. Never relay codes through chat or logs. A long-lived setup token has its own `setup-token-start` and `setup-token-finish`. Use `nori-sessions integrations claude setup-token-cancel` to abandon that flow.
4. For an API key or existing Claude Code credentials prefer the private form. Follow `{{skills_dir}}/receiving-secrets-from-chat/SKILL.md` before any file handoff. Only for an approved **org** onboarding upload use `nori-sessions onboarding handoff-provider --provider claude --type oauth-json --credentials-file <private-file>`. It has no scope selector or API key file option. Delete the temporary file. Never paste a key or credentials JSON.
5. Verify the saved account and `nori-sessions integrations credential-health`. Try a minimal authorized turn with that account. During onboarding filter `nori-sessions onboarding status` to `claude.configured` and `onboarded` before display. Raw output can contain secret install links. Check `state.setup.phase` separately with `nori-sessions onboarding start get` for guided setup.

</required>
