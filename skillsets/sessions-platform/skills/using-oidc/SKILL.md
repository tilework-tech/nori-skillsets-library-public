---
name: using-oidc
description: Use for short-lived workload identity from Nori to AWS, Google Cloud, Vault, JFrog or a trusted API.
---

# Use the approved trust relationship

Use a claimed session machine with its own credential matching the current claim. Stop on `session_oidc_tokens_machine_only` or `session_oidc_tokens_unclaimed`. Check `nori-sessions auth whoami` and `nori-sessions oidc --help`. Confirm the relying service, issuer, audience, subject claims and narrow role with the operator. Stop on `session_oidc_tokens_disabled`. Never broaden a trust policy to fix a mismatch.

After approval inspect the matching setup command's help. Use `setup-aws` with the role ARN and a separate profile, `setup-gcp` for the workload identity provider, `setup-vault` for the Vault address and JWT role, or `setup-jfrog` for the JFrog URL and provider. Check which local files will change. Match `--subject-keys` to the trust policy. For AWS compare the role’s configured issuer, audience and subject conditions with the intended Nori claims before exchanging a token. Avoid overwriting other profiles.

`nori-sessions oidc token --audience <audience>` returns JSON with `token` and `expiresAt`. Pass only the 15-minute token to the trusted consumer through a protected stream. Keep the entire result out of arguments, chat, traces and logs. Downstream credentials have their own expiry. Check the resulting principal with a minimal identity read such as `aws sts get-caller-identity --profile <profile>`. Verify resource access separately. A token alone proves neither.
