---
name: configuring-mcp
description: Use to discover, connect, share, reconnect or verify catalog and custom MCP servers, including Linear, Notion, Sentry and remote OAuth servers.
---

# Connect the intended account

1. Run `nori-sessions integrations mcp list --all-scopes` and check `nori-sessions credentials list`. Confirm the runtime name, owner, scope, agent and intended tools. Follow `{{skills_dir}}/getting-access/SKILL.md` for missing access. Route managed binaries to CLI setup. Use only the Salesforce relay for Salesforce. If One is required, use One for personal MCP access.
2. Search by display name with `nori-sessions integrations mcp catalog --search <name>`. Follow pagination. Read the entry's URL, parameter instructions and auth type. Verify custom destinations with the owner before `nori-sessions integrations mcp probe --server-url <url>`. Never forward a secret to an unverified endpoint.
3. Explain permissions and confirm the exact change. New connections accept only personal or org. Choose explicitly and assign access separately. With access control, signed-in members default to personal and service calls default to org. Never widen scope on refusal. Use a distinct `--connection-name` for another account. From a machine, scoped personal or legacy agent management requires approved `!admin`. Source `$HOME/.nori/env.d/broker-auth.sh` after approval. Use the signed-in owner for sharing.
4. Select read-only in the signed-in form where offered. The CLI can request all advertised scopes. Use it only if those permissions are approved. For dynamic registration use `nori-sessions integrations mcp connect --scope personal --provider <id> --name <handle> --server-url <url>`. Use the catalog ID or `custom`. Give only the intended person the returned authUrl privately. Verify the official consent destination. End the turn while they sign in. Never request a callback URL or code in chat.
5. On registration refusal, relay the exact trusted host or redirect URI the server admin needs. If Nori reports falling back to a Client ID Metadata Document and login fails, include that notice. Manual registration may require a client ID and secret. For static bearer or confidential clients use the private form. Include the verified server URL even with a static MCP token. Never paste tokens or client secrets into command arguments. If `needsLocalhost` is returned, share only the returned scriptUrl privately for the person to review and run locally. After confirmation check `nori-sessions integrations mcp localhost-status --session-id <id>`.
6. Check the saved row. Live tool discovery sends the stored credential to the server and requires permission to update that connection. On 403 check caller, scope and One policy with the owner before diagnosing a bad token. Never rotate or widen access to test it. If authorized, run `nori-sessions integrations mcp tools --name <name> --scope personal` with the actual scope. Verify the account and a narrow read. Disabled tools or missing OAuth scopes can still block the task. A new chat picks up server configuration without a fleet restart. For a live grant, follow delivery instructions and restart the MCP client if required.

## Recover a connection

Reconnect expired access in place with `nori-sessions integrations mcp reauth --name <name> --scope personal` for a personal OAuth connection. Reauth can reuse stored scopes or request all advertised ones. Review consent before granting and verify identity again.

If missing URL or client details prevent reconnect, record the settings, disabled tools, assignments and grants. Only with explicit removal and replacement approval use `nori-sessions integrations mcp delete --name <name> --scope personal`, reconnect and recheck them. Stop on refusal. Never remove a connection to bypass policy.

## Sharing changes who can act

- Confirm the disabled tool list before `nori-sessions integrations mcp update --name <name> --scope personal --disabled-tools <csv>`.
- The signed-in owner must confirm all recipients before `nori-sessions integrations mcp share --name <name> --agents <csv>`. It replaces assignments. Use `--clear` instead of `--agents` only to revoke every assignment. Everyone using an assigned agent, including future users, can use the account.
- **Move to org** (`nori-sessions integrations mcp promote --name <name>`) gives everyone access through the default agent and removes the personal copy and assignments. Confirm separately before moving or deleting. Verify assignments and effective access afterward. A new row with the same name won't inherit existing grants.
