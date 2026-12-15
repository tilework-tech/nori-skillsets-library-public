---
name: using-gcp
description: Use to select and verify Google Cloud credentials via Workload Identity Federation (OIDC) for gcloud or Google Cloud SDKs on a Nori machine.
metadata:
  nori-feature-flag: session-oidc-tokens
---

# Check Google Cloud access

1. Check `nori-sessions credentials list` for `gcp-oidc` and `nori-sessions integrations gcp-oidc get`. Confirm the intended project, Workload Identity Provider, and service account. Prefer org-wide Google Cloud (OIDC) configured under Integrations (`$NORI_SESSIONS_URL/integrations#integration-gcp-oidc`) or `{{skills_dir}}/using-oidc/SKILL.md` over long-lived service-account JSON keys.
2. When Google Cloud (OIDC) is configured, Nori distributes `~/.nori/oidc/gcp-credentials.json` and exports `GOOGLE_APPLICATION_CREDENTIALS`, `CLOUDSDK_AUTH_CREDENTIAL_FILE_OVERRIDE`, and `GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES=1` into fresh shells. Google Cloud client libraries use these automatically. `gcloud` is not pre-installed in base images; check `gcloud --version` and install it in the workspace setup script only with approval.
3. Verify the active identity and project with a narrow read before proposing changes. Never print OIDC tokens or access tokens. Confirm exact changes and cost before writing.
