---
name: configuring-custom-env
description: Use to store, verify or remove a Nori custom environment variable with the narrowest scope.
---

<required>

1. Run `nori-sessions integrations list-custom --all-scopes`. Values are masked. Check owner, agent and onThisMachine. A listed key may be withheld by agent assignments or require a conversation grant. Check `nori-sessions credentials list` before requesting access. Never ask for a duplicate secret.
2. Confirm who needs access and permission to persist it. Check `nori-sessions config features`. With `agentFirstAccess` choose personal or org and assign the eligible connection. New agent credentials are refused. Rotate existing agent keys in place with `--scope agent --agent <handle>`. Anyone using the recipient agent may use the value. If access control is off, never widen personal to org. Use the signed-in user's Integrations form or, where permitted, a human-approved `!admin` elevation for scoped writes. Reload `$HOME/.nori/env.d/broker-auth.sh` before the retry.
3. Prefer the private form. For file input follow `{{skills_dir}}/receiving-secrets-from-chat/SKILL.md` first. Use `nori-sessions integrations set-custom --key <KEY> --value-file <private-file> --scope personal` for the intended person only. One trailing newline is dropped. For `invalid_key` use uppercase letters, digits and underscores, beginning with a letter or underscore. On `reserved_key` use the owning integration. Never inline secrets.
4. Remove temporary input. Recheck the masked list and verify with a narrow account read in a fresh shell. On rotation reload `~/.nori/env.d/custom.sh` if delivered. Confirm owner and scope before `nori-sessions integrations delete-custom --key <KEY> --scope personal`. Substitute `--scope org` or `--scope agent --agent <handle>` for those records. Only an authorized admin may target another personal owner with `--owner <email>`. Verify absence. The generated file can disappear. Explicitly unset the removed key in open shells and restart consumers. Sourcing a new file cannot clear old exports. Revoke exposed secrets at the issuer.

</required>
