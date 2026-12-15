---
name: configuring-gws
description: Use for Google Workspace sign-in, gws account selection, Drive, Docs, mail, calendar, YouTube and scope errors in Nori.
---

# Verify the Google account before reading data

Check `nori-sessions integrations gws connections` and `nori-sessions credentials list`. Match the account and agent, including temporary grants. Use `{{skills_dir}}/getting-access/SKILL.md` on a mismatch. Never substitute a shared mailbox or use gcloud as a fallback.

- Use the signed-in Google Workspace card. Finish in the same browser. Choose read-only explicitly unless writes are approved. Check `nori-sessions config features`. With `agentFirstAccess` assign an eligible personal or org account to the agent. Explain who can use it. Existing agent entries can still be removed with approval. Google consent counts as creation even on reconnect, so it cannot recreate an agent entry after migration.
- For org access have the authorized admin sign in privately. The legacy `nori-sessions integrations gws-connect-link` returns an org consent URL with write scopes. It contains an installation secret. Keep the link and raw onboarding status out of chat, logs and arguments. Verify the exact configured Nori host and `accounts.google.com` consent destination privately. Stop if secure delivery to that admin is unavailable. End the turn. A missing OAuth client requires operator setup.
- After consent use a fresh shell or reload `~/.nori/env.d/gws-credentials.sh` if delivered. Check `gws drive about get --params '{"fields":"user(emailAddress)"}'` and then just the requested title. Account selection can change after approval, expiry or revocation. Stop on mismatch. Read-only access cannot send mail. Confirm recipients and content before sending, using HTML for formatted messages.
- For YouTube use the authorized Google token only with the intended Google API over HTTPS. Keep it out of URLs, arguments, logs and responses. Check granted scopes and the channel for the signed-in account. For missing scopes check eligibility before reconnecting the same account. Quota exhaustion, disabled service or no channel need different remedies.
