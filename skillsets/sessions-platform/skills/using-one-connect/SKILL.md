---
name: using-one-connect
description: Use to identify personal, organization and admin-shared apps delivered through One Connect.
---

# Which account will act?

1. Check `nori-sessions one-connect status`. On a machine it reports reachable apps and grant errors while hiding account details. `nori-sessions one-connect catalog --help` describes discovery. Catalog presence alone proves nothing about access.
2. Compare the requested app with `one_list_connections` when offered. Match the connection and verify identity with a narrow read in that app. A shared app can act as the admin who shared it. A personal grant may belong to the person who gave the conversation access. Never choose another grant to get past a refusal. Salesforce must use `{{skills_dir}}/using-salesforce/SKILL.md` exclusively.
3. If unavailable, check `nori-sessions credentials list` and follow `{{skills_dir}}/getting-access/SKILL.md`. Required One policy blocks direct personal MCPs, even previously saved ones. Organization and agent connections are separate. Check agent assignments too.
4. Authorization and disconnection require a signed-in person. Use Integrations and official consent. For organization access, an admin can connect the organization or share selected apps from their own account.

Only the signed-in sharing admin can change their own selection. A signed-in admin can separately disconnect another admin’s share with explicit approval. A session machine can do neither. Review existing shares and confirm the complete list before `nori-sessions one-connect share-apps --platform <id>`. Repeat `--platform` for every app to keep. This replaces the list. Use `--none` alone only to withdraw that admin’s entire selection. Verify the intended account again in the target conversation.
