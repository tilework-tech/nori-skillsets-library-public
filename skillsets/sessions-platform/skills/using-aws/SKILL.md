---
name: using-aws
description: Use to select and verify AWS credentials for the AWS CLI or SDKs on a Nori machine.
---

# Check AWS access

1. Check `nori-sessions credentials list` and `nori-sessions integrations mcp list --all-scopes`. Confirm the intended account, role, region and resource. Prefer an existing trusted role via `{{skills_dir}}/using-oidc/SKILL.md` if configured.
2. For static access, inspect `aws` in `nori-sessions integrations cli presets`. It supplies environment variables only. Check `aws --version` separately. Provision the CLI only with approval. Follow `{{skills_dir}}/configuring-new-cli/SKILL.md` for installation and scope. Use the AWS integration form for the access key ID and secret access key, plus the matching session token for temporary credentials. Verify the region even if the form suggests us-east-1. Never print credentials.
3. Run `aws sts get-caller-identity` in the intended environment and match Account and Arn. Inherited keys can override profile selection. If they differ, stop and resolve the account. Test read access to just the requested resource before proposing changes. Confirm the exact change and cost before writing.
