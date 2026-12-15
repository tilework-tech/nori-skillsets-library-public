---
name: using-aws
description: Use to select and verify AWS credentials for the AWS CLI or SDKs on a Nori machine.
---

# Check AWS access

1. Check `nori-sessions credentials list` (`aws-oidc`, `aws`) and `nori-sessions integrations mcp list --all-scopes`. When `sessionOidcTokens` is on (`nori-sessions config features`), check `nori-sessions integrations aws-oidc get` and prefer AWS (OIDC) under Integrations (`$NORI_SESSIONS_URL/integrations#integration-aws-oidc`) or `{{skills_dir}}/using-oidc/SKILL.md` over static IAM keys. Confirm the intended account, role, region and resource.
2. For static access, inspect `aws` in `nori-sessions integrations cli presets`. It supplies environment variables only. Check `aws --version` separately. Provision the CLI only with approval. Follow `{{skills_dir}}/configuring-new-cli/SKILL.md` for installation and scope. Use the AWS integration form for the access key ID and secret access key, plus the matching session token for temporary credentials. Verify the region even if the form suggests us-east-1. Never print credentials.
3. Run `aws sts get-caller-identity` in the intended environment and match Account and Arn. Static `AWS_ACCESS_KEY_ID` / `AWS_SECRET_ACCESS_KEY` environment variables override OIDC and profile selection; if `staticKeysPresent` is true or the returned identity differs, stop and resolve the account. Test read access to just the requested resource before proposing changes. Confirm the exact change and cost before writing.
