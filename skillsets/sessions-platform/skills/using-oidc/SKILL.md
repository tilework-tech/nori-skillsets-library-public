---
name: using-oidc
description: Use for short-lived workload identity from Nori to AWS, Google Cloud, Vault, JFrog or a trusted API.
metadata:
  nori-feature-flag: session-oidc-tokens
---

# Use the approved trust relationship

Check `nori-sessions config features` for `sessionOidcTokens` and `nori-sessions credentials list` (`aws-oidc`, `gcp-oidc`) first. Stop on `session_oidc_tokens_disabled`, `session_oidc_tokens_machine_only`, or `session_oidc_tokens_unclaimed`. Use a claimed session machine with its own credential matching the current claim.

For AWS or Google Cloud, inspect `nori-sessions integrations aws-oidc get` or `nori-sessions integrations gcp-oidc get` before running per-session setup. When configured under Integrations (`$NORI_SESSIONS_URL/integrations#integration-aws-oidc` or `$NORI_SESSIONS_URL/integrations#integration-gcp-oidc`), Nori distributes credential files to every session automatically; check `staticKeysPresent` on AWS because static `AWS_ACCESS_KEY_ID` overrides OIDC. An org admin can save and verify with `nori-sessions integrations aws-oidc set` / `test` or `nori-sessions integrations gcp-oidc set` / `test`.

For custom profiles, per-automation subjects, Vault, or JFrog, confirm the relying service, issuer, audience, subject claims, and narrow role with the operator, then inspect `nori-sessions oidc --help` (`setup-aws`, `setup-gcp`, `setup-vault`, `setup-jfrog`). Match `--subject-keys` to the trust policy and never broaden a trust policy to fix a mismatch.

`nori-sessions oidc token --audience <audience>` returns JSON with `token` and `expiresAt`. Pass only the 15-minute token to the trusted consumer through a protected stream. Keep the entire result out of arguments, chat, traces and logs. Verify the resulting principal with a minimal identity read such as `aws sts get-caller-identity`. Verify resource access separately. A token alone proves neither.
