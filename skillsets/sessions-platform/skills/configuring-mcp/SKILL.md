---
name: configuring-mcp
description: Use when a user wants to connect an MCP server integration (Linear, Notion, Sentry, a custom or self-hosted server) or a static-token CLI integration to the org so its tools reach every session.
---

<required>
CRITICAL Add the following steps to your Todo list using TodoWrite:

- Identify the server. Search the built-in catalog for a known provider with
  `nori-sessions integrations mcp catalog --search NAME`; each hit returns its
  serverUrl and authType. For a server that is not in the catalog, get its
  remote URL from the user and confirm it advertises OAuth with
  `nori-sessions integrations mcp probe --server-url SERVER_URL`.

- Connect an OAuth server and hand the auth link to the user. Run
  `nori-sessions integrations mcp connect --provider ID --name HANDLE --server-url SERVER_URL`
  (use the catalog entry's id, or `custom` for a server not in the catalog; a
  server without Dynamic Client Registration also needs `--client-id` and
  `--client-secret` from a client you pre-registered with it).
  The response carries an authUrl. Post that URL into the thread as plain text
  with no formatting around it. When the user opens it and approves, Nori
  finishes the connection and adds it to the org integrations — you run nothing
  else.

- Handle a refused registration. If `connect` fails because the server's
  authorization server refused client registration (for example a Keycloak
  "Trusted Hosts" policy), Nori has already tried a Client ID Metadata
  Document where the server supports one. Relay the error's two options to the
  user for the server's administrator: trust the Nori host shown in the error,
  or issue a pre-registered OAuth client for the redirect URI shown in the
  error (`mcp probe` also returns it as redirectUri). When `connect` returns a
  notice with its authUrl, Nori fell back to a Client ID Metadata Document;
  if the sign-in page then rejects the client, relay that notice instead. With a pre-registered
  client, rerun `connect` with `--client-id` (and `--client-secret` for a
  confidential client), obtaining any secret with the
  `receiving-secrets-from-chat` skill. Do not contact the provider yourself.

- Handle the localhost fallback. If `connect` returns needsLocalhost instead of
  an authUrl, the server requires a local redirect. Give the user the returned
  scriptUrl to run on their own machine, then poll
  `nori-sessions integrations mcp localhost-status --session-id SESSION_ID`
  until the status is completed.

- Connect a static-token server instead of OAuth when the server only takes an
  API key or bearer token. Do not ask the user to paste the secret into chat;
  obtain it with the `receiving-secrets-from-chat` skill, then run
  `nori-sessions integrations mcp connect --provider ID --name HANDLE --bearer-token TOKEN`.
  A managed CLI tool that only needs static env vars uses
  `nori-sessions integrations cli connect --name HANDLE --provider ID --env-vars '{"KEY":"value"}'`.

- Verify. `nori-sessions integrations mcp list` should show the server with a
  connected status. To confirm the credential is live, list its tools with
  `nori-sessions integrations mcp tools --name HANDLE`.
</required>

<system-reminder> A connected server reaches the next new chat or automation run, because its config is written when a machine is claimed; no fleet restart is needed. The chat you are running in does not gain the server's tools, so tell the user to start a new chat to use them. Its token is also refreshed on running machines, which matters for a reauth. </system-reminder>

<system-reminder> With access control enabled, signed-in members create personal connections by default. Service credentials default to org scope. Use `--scope personal` or `--scope org` to choose explicitly. Give a second account its own `--connection-name`. Find its runtime name with `mcp list --all-scopes`. The signed-in owner can assign the connection to agents in the builder or with `nori-sessions integrations mcp share --name NAME --agents HANDLE,HANDLE`. That replaces the whole list and lets everyone who uses those agents use the connection. Only its owner can move it to the org with `mcp promote --name NAME`. Existing agent-scoped entries can still be managed with `--scope agent --agent HANDLE`. From a session, personal and legacy agent scopes require an approved `!admin` request. After approval re-source `$HOME/.nori/env.d/broker-auth.sh` before retrying. </system-reminder>

<system-reminder> Manage a server later with `nori-sessions integrations mcp update --name HANDLE ...` (integration mode, env var name, disabled tools) and `nori-sessions integrations mcp delete --name HANDLE`. Reconnect an expired credential in place with `nori-sessions integrations mcp reauth --name HANDLE` rather than deleting and re-adding it — add `--bearer-token TOKEN` for a static-token server, or for an OAuth server post the fresh authUrl it returns just like connect. </system-reminder>
