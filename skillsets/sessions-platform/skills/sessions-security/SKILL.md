---
name: sessions-security
description: Use when asking whether Nori is secure, how organizations and session machines are isolated, sharing a preview or the live browser, checking network access, deciding what an agent can do automatically, connecting Slack, signing in to a service, adding custom environment variables or secrets, approving credential requests, reaching AWS, Google Cloud, Vault, JFrog or your own API with session OIDC tokens instead of stored keys, asking about single sign-on, checking what data Nori keeps, or revoking credentials.
---

# Security

Before asking an agent to try a change, check who can direct the conversation, what the machine can reach and which accounts it can use. For example, to test a checkout page, use sample orders, a test account and a payment service in test mode.

## Is Nori secure?

Nori separates your organization, the session machine, the agent and each connected service. Access comes from organization settings and approvals, never from a prompt.

- Organization isolation. Each hosted organization has its own single-tenant dashboard and server at https://<org>.norisessions.com. It holds your members, fleet settings, integrations, conversation records and credentials, and sends credentials only to your own machines.
- Machine isolation. One claimed machine serves one active conversation. The isolation depends on the compute backend, such as a gVisor sandbox or a VM. See environments (../sessions-environments/SKILL.md) for each backend.
- Separate grants. Repository access, MCP servers, cloud credentials and custom environment variables are independent. Connecting one service doesn't authorize another. An agent can only use what reaches its machine.
- Temporary machines. A machine is wiped when its conversation is released.

Before a regulated or customer-specific deployment, check which backends and agents your plan supports. For security reviews, contracts and deployment terms, contact Nori at <https://noriagentic.com/book-a-demo>.

## Who can open a running app?

On a Nori machine with authenticated previews, any signed-in member of your organization with the link can open the app, even if they can't read the chat. The app can still accept writes. Keep customer data and administrative controls out of a demo. For outputs that don't need a dynamic server, prefer artifacts (../sessions-artifacts-and-outputs/SKILL.md), which run in a no-network sandbox with per-person sharing and roles.

| Viewer | Preview | Browser and Shell |
|---|---|---|
| Members allowed to direct the chat and use its agent | Yes | Yes |
| Any other signed-in member | Yes | No |

Open the preview link in your browser. If asked to sign in, check the organization's dashboard address. After authentication, Nori redirects you back with a single-use ticket valid for one minute. A machine link opened outside the dashboard, such as one copied from Slack, goes through the dashboard's /open page first. Share the original link, never the sign-in redirect, ticket or browser cookie. Links work only while the machine runs; if the session has ended, /open shows "This session is no longer running."

Opening the machine's shell or controlling its browser requires permission to direct the chat (../sessions-access-control/SKILL.md), including access to its agent. Even admins can have preview access alone. Chat readers can view permitted text files on a live machine, in the chat file viewer or with nori-sessions transcripts machine-file. Only text files under the workspace and the Antigravity artifact folder are readable, up to 512 KiB. Nori resolves symlinks first and blocks secret files and folders such as .env, .ssh, .aws, .git, .nori, credentials.json, *.pem and *.key. Keep secrets out of ordinary files too.

Preview sign-in controls incoming requests. Outgoing requests follow the sandbox and network (../sessions-environments/SKILL.md) settings. A machine may be able to send data to internet services even when the preview requires login. Some deployments restrict which domains an agent can contact. With Nori Enterprise in your own cloud, your firewall rules and egress proxy apply to agent machines, and on-prem deployments support egress controls. Ask the operator which destinations are allowed before working with sensitive data.

## Preview and live browser

In web chat, the side panel's Preview and Browser tabs show the machine:

- Preview shows the latest machine link the agent posted, or the machine's root URL. Open in new tab pops it out.
- Browser shows the session's shared Chrome live. It reads "Browser needs a running machine" when no machine runs, and "Browser is unavailable for this conversation" when the backend has no live browser.

| URL | Serves |
|---|---|
| https://<session>/ | The most recently started app on a non-reserved port |
| https://<session>/port/<N>/ | The app on port N |

Ports 2019, 8080–8089, 6901 and 9222 are reserved for the machine's own services and are never previewed. To pin an app, link /port/<N>/. In Slack or Discord, !urls lists the chat, shell and browser links and every exposed port.

Agents start the browser with nori-browser. Every agent and script on the machine shares one browser and its live view. nori-browser --cdp-url prints the endpoint for Playwright's chromium.connectOverCDP(). Whenever the agent hits a human gate — signing in, a 2FA code, a CAPTCHA or human verification, or a consent screen — it flags the gate, ends its turn, and offers to try going through it for you (for up to 5 minutes if you approve) or lets you take over in Browser and reply. If the agent’s attempt fails, it returns to you to handle it in Browser. Sign-ins stay in the browser profile for the rest of the session.

Where the local browser bridge is enabled for your organization, anyone who can prompt a conversation can also pair their own local Chrome through the Browser tab (Connect local browser) or `nori-sessions local-browser start`. Traffic stays encrypted over WebSockets through your organization's own Nori server — never a third-party relay — and defaults to an isolated local Chrome profile (`~/.nori/local-browser-profile`). Because Chrome DevTools Protocol exposes every tab and local/VPN origin in that browser profile to whoever can prompt the chat, shared conversations show a warning before pairing. Closing the browser window, pressing Ctrl+C, shutting down the computer, or releasing the session disconnects the bridge automatically.

## What needs approval?

In auto mode, Nori can approve tool requests such as shell commands and file edits without stopping for each one. “Show me the proposed changes and wait for approval” is an instruction the agent can miss. For a read-only inspection, use credentials that can't make changes.

Tool approval doesn't grant account or admin rights. Before approving access, check the task, the account and everyone who can direct the agent. Anyone directing the chat can use a granted credential.

- Account access. Check Who can approve on the request. Members can grant their own accounts. For organization connections, check whether any member can approve or an admin is required. If any member can approve, Nori may grant the request automatically for the starter's personal agent. A session token can't approve a request, even with admin rights.
- Credential requests. When credentials are scoped per conversation, an agent can ask for a named credential it doesn't hold. Web chat shows a card titled Credentials: with the names; Slack, Discord and the CLI get a link. The Credential request page shows the names, the agent's reason and who can approve each. Choose Approve selected or Decline. The agent writes the reason, and it may be wrong. A grant stays with the conversation, across machines, until the Credential grant lifetime set in Settings → Security ends or someone ends it.
- Temporary admin access. A signed-in admin or owner decides whether to elevate the session. This can widen access beyond the requested task.

Unattended runs can't request a missing credential. Confirm an automation's access (../sessions-automations-and-proactivity/SKILL.md) in advance.

## Where credentials go

Credentials are saved in your organization's dashboard, not in chat. Nori delivers them differently by type:

- For a connected service, start sign-in from Integrations. Check the account and permissions at the service, then return to Nori and verify the connection. If a tool requires a localhost redirect, follow Nori's sign-in instructions on your own computer. Never paste a callback URL, key or password into chat.
- Slack normally goes through a proxy. Nori checks the requested action and channel while keeping the bot token off the machine. An approved !admin request can temporarily widen channel access. If the organization sends the raw bot token instead, it bypasses the proxy and a copy can still work after the approval expires. Revoking that token requires reinstalling the Slack app.
- Other tools can read credentials on the machine. GitHub App tokens are short-lived and scoped to the installation. Prefer them over broad personal tokens. Nori can send fresh Google Workspace access tokens while keeping the refresh token off the machine. A Google Workspace connection is Read-only or Read and write. MCP servers use the access mode of their connection. API keys and custom environment variables are written to protected files on the machine. Static keys can last until rotated. Where cloud identity federation is available, a 15-minute Nori OIDC token can be exchanged for credentials with their own lifetime.

To see which credential names a web conversation holds, and from which scope, open the side panel's Credentials tab. It shows names only, never values. A personal account can become usable by everyone directing a shared chat. See integrations and tools (../sessions-integrations-and-tools/SKILL.md) for who gets each credential.

## Connect Slack

An org admin connects Slack once for the organization.

1. Open Integrations and find the Slack card.
2. Choose the install button and approve the app in Slack. There is no token to paste.
3. Check that the card says Slack App installed and configured.
4. Invite the bot to the channels it should use.

From a session, an admin can run nori-sessions onboarding slack install for an install link and nori-sessions onboarding slack readiness to verify. If the Slack workspace already belongs to another Nori organization, an admin of that organization approves the transfer first.

Settings → Security has two Slack controls. Inbound access (Open, Guarded or Restricted) controls who may prompt the bot. Restricted agents also require a grant, even for admins. Guarded is the default. Channel reach controls which channels the agent can read or post in through the proxy: Originating channel only, Public channels it has joined (the default) or Every channel the bot is in, which includes private channels. At the default, shared automations that run as a standalone session can also use private and Slack Connect channels the bot is in. Personal ones can't: a personal agent posts only in its owner's DM. Shared agents can send a new message or file to a member's DM but never read DMs. Prefer Originating channel only. CLI: nori-sessions fleet set-setup --slack-agent-reach channel-only (newer versions also accept --chat-agent-reach). The same setting covers Discord: at both wider choices, any session can use the channels and threads everyone in the server can view. Private Discord channels stay out at every choice. To post there or message a member, everyone directing the turn must be a linked member of your organization, or it must be an automation. See access control (../sessions-access-control/SKILL.md) for outside Slack users.

## Custom environment variables and secrets

Use custom environment variables for services without a dedicated integration. Each one is exported on the machines allowed to have it.

1. Open Integrations → Nori Integrations → Custom environment variables.
2. Check Who gets it and who can direct that agent.
3. Enter the Variable name and Value. For an org value that needs admin approval, select Admin only before Add variable.
4. Check delivery in the intended chat without printing the value.

From a session, a personal variable takes its value from a private file outside the workspace. This needs a signed-in person or an approved !admin request. Always pass --scope: personal keeps it to you, org shares it with the whole organization. The default depends on how your organization assigns connections.

```sh
nori-sessions integrations list-custom --all-scopes
nori-sessions integrations set-custom --scope personal --key MY_API_KEY --value-file "$HOME/key.txt"
nori-sessions integrations delete-custom --scope personal --key MY_API_KEY
```

An admin removing someone else's personal entry adds --owner person@example.com. Admins can remove it but can't edit its value. To restrict an existing org entry, an admin runs nori-sessions integrations update-custom --key MY_API_KEY --admin-only true. Create it as Admin only instead when you can, so it is never exposed.

- Names use uppercase letters, digits and _, and can't start with a digit. Names Nori sets, such as ANTHROPIC_API_KEY, GITHUB_TOKEN, GH_TOKEN, SLACK_BOT_TOKEN, the AWS credential variables, PATH and HOME, are reserved. Use a prefix, such as MY_GITHUB_TOKEN.
- Values are masked in the dashboard and CLI. Anyone who can direct a machine that received a value can read or copy it. An admin can grant an Admin only key to a member's conversation; check that audience first.
- Delivery. Nori updates running machines without a fleet restart. Open a fresh shell, or run source ~/.nori/env.d/custom.sh. Sourcing doesn't clear removed keys; restart processes that hold old values.
- One-time secrets. Never paste a secret into chat; messages are stored in the transcript. Ask the agent for a secure upload form. It serves a one-time form behind the session login and reads the value from a private file.

## Cloud access without stored keys

Nori can act as an OpenID Connect (OIDC) identity provider for your sessions. A session gets a short-lived token and exchanges it through your cloud's workload identity federation. You store no long-lived cloud key in Nori. Nori turns the feature on per organization; while it is off, Nori publishes no issuer and refuses token requests. Ask Nori to enable it.

- Issuer: your dashboard URL, such as https://<org>.norisessions.com, with /.well-known/openid-configuration and /.well-known/jwks.json. Your cloud must be able to reach them.
- Token: an RS256-signed JWT for one audience that lives 15 minutes. Only a running session machine can request one, and only for its current session.
- Claims: Nori sets every claim from its own record. The session picks only the audience and which claims form the subject.

| Claim | Value |
|---|---|
| org_id, account_id | Your organization's ID |
| session_id | The conversation's ID |
| trigger | webapp, automation, project, subworker, or a surface such as slack, cli or discord |
| requesting_user_id, requesting_user_email | The member who started the session, if any |
| service_user_id | The organization's service identity, when it started the session |
| automation_id | The automation's ID, in automation runs only |
| environment_id | The custom agent the session runs as |

sub defaults to org_id:<org>, which matches every session in your organization. To limit a cloud role to one automation, require trigger == 'automation' and its automation_id, in your cloud's conditions or with --subject-keys trigger,automation_id. Find the ID with nori-sessions triggers list. environment_id alone is weak: anyone who can chat with that custom agent matches it. A person who replies in an automation's conversation runs with its claims.

Trust the issuer in your cloud, then run the matching command, ideally in the org setup script:

| Target | Command |
|---|---|
| Google Cloud | nori-sessions oidc setup-gcp --workload-identity-provider <provider> [--service-account <sa>] |
| AWS | nori-sessions oidc setup-aws --role-arn <arn> (audience sts.amazonaws.com) |
| HashiCorp Vault | nori-sessions oidc setup-vault --vault-addr <url> --role <role> |
| JFrog | nori-sessions oidc setup-jfrog --jfrog-url <url> --provider-name <name> |
| Your own API | nori-sessions oidc token --audience <url> |

Run each with --help for options. Static AWS keys and a VAULT_TOKEN variable take precedence, so remove them. A subject error means a --subject-keys claim is missing, such as automation_id outside an automation run.

## Single sign-on for people

Session OIDC tokens are identity for agents, not sign-in for people. Nori Enterprise supports SAML single sign-on, SCIM provisioning and OIDC sign-in. See access control (../sessions-access-control/SKILL.md).

## What data Nori keeps

Nori keeps conversation messages, recent workspace checkpoints and memories in your organization. The machine and anything not saved elsewhere is wiped on release. Credentials stay in the organization's dashboard until removed. See context and memory (../sessions-context-and-memory/SKILL.md) for what each one keeps and for how long.

## Withdraw access

In Credentials → Given in this chat, the grant owner or an admin can choose End. Ending means removal is still in progress. Conversation grants (../sessions-integrations-and-tools/SKILL.md) can survive a machine release. Ending one can restore a previous account.

If a secret leaked, revoke or rotate it at the issuing service and check recent activity. Removing access can't erase copies or undo actions. A preview cookie can remain valid after someone leaves the organization. Stop the preview server if it must go offline immediately. Release finished conversations so their machines are wiped.
