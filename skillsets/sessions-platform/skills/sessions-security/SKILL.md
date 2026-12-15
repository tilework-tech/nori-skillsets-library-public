---
name: sessions-security
description: Use when sharing a preview, checking network access, deciding what an agent can do automatically, signing in to a service or revoking credentials.
---

# Security

Before asking an agent to try a change, check who can direct the
conversation, what the machine can reach and which accounts it can
use. For example, to test a checkout page, use sample orders, a test
account and a payment service in test mode.

## Who can open a running app?

On a Nori machine with authenticated previews, **any signed-in member
of your organization with the link can open the app**, even if they
can't read the chat. The app can still accept writes. Keep customer
data and administrative controls out of a demo.

Open the preview link in your browser. If asked to sign in, check the
organization's dashboard address. After authentication, Nori redirects
you back with a single-use ticket valid for one minute. Share the
original link, never the sign-in redirect, ticket or browser cookie.

Opening the machine's shell or controlling its browser requires
[permission to direct the chat](../sessions-access-control/SKILL.md),
including access to its agent. Even admins can have preview access
alone. Chat readers can view permitted text files on a live machine.
The file viewer blocks paths outside approved folders and sensitive
files such as `.env`. Keep secrets out of ordinary files too.

Preview sign-in controls incoming requests. Outgoing requests follow
the [sandbox and network](../sessions-environments/SKILL.md) settings.
A machine may be able to send data to internet services even when the
preview requires login. Some deployments restrict which domains an
agent can contact. Ask the operator which destinations are allowed
before working with sensitive data.

## What needs approval?

In auto mode, Nori can approve tool requests such as shell commands and
file edits without stopping for each one. “Show me the proposed changes
and wait for approval” is an instruction the agent can miss. For a
read-only inspection, use credentials that can't make changes.

Tool approval doesn't grant account or admin rights. Before approving
access, check the task, the account and everyone who can direct the
agent. Anyone directing the chat can use a granted credential.

- **Account access.** Check **Who can approve** on the request. Members
  can grant their own accounts. For organization connections, check
  whether any member can approve or an admin is required. If any member can approve, Nori may
  grant the request automatically for the starter's personal agent.
  A session token can't approve a request, even with admin rights.
- **Temporary admin access.** A signed-in admin or owner decides whether
  to elevate the session. This can widen access beyond the requested task.

## Where credentials go

- For a connected service, start sign-in from **Integrations**. Check
  the account and permissions at the service, then return to Nori and
  verify the connection. If a tool requires a localhost redirect, follow
  Nori's sign-in instructions on your own computer. Never paste a
  callback URL, key or password into chat.
- Slack normally goes through a proxy. Nori checks the requested action
  and channel while keeping the bot token off the machine. An approved
  `!admin` request can temporarily widen channel access. If the
  organization sends the raw bot token instead, it bypasses the proxy
  and a copy can still work after the approval expires. Revoking that
  token requires reinstalling the Slack app.
- Other tools can read credentials on the machine. GitHub App tokens
  are short-lived. Nori can send fresh Google Workspace access tokens
  while keeping the refresh token off the machine. Static keys can last
  until rotated. Where cloud identity federation is available, a
  15-minute Nori OIDC token can be exchanged for credentials with their
  own lifetime.

## Withdraw access

In **Credentials → Given in this chat**, the grant owner or an admin
can choose **End**. **Ending** means removal is still in progress.
[Conversation grants](../sessions-integrations-and-tools/SKILL.md)
can survive a machine release. Ending one can restore a previous account.

If a secret leaked, revoke or rotate it at the issuing service and
check recent activity. Removing access can't erase copies or undo
actions. A preview cookie can remain valid after someone leaves the
organization. Stop the preview server if it must go offline immediately.
