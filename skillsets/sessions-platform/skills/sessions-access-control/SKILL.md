---
name: sessions-access-control
description: Use when inviting or removing people, assigning roles, checking who can read or direct a chat, restricting an agent, deciding what an outside Slack participant can do, or asking how people sign in to Nori and which single sign-on protocols (SAML, SCIM, OIDC) and identity providers it supports.
---

# Access control

People sign in to Nori with a Google account or an email address. Nori Enterprise adds single sign-on with SAML, SCIM provisioning and OIDC; see How people sign in below.

A teammate can read a chat and still be unable to send a message. Check their organization role, their part in the conversation and their permission to use the agent.

## Choose a role

Each person in an organization has one role.

| Role | Can do |
|---|---|
| Member | Start chats, create projects and propose automations. Read their own chats and, by default, project chats. |
| Admin | Everything a member can, plus manage people, invitations, security, shared connections and the fleet. Read every chat and release its machine, even when they can't send a message. |
| Owner | Everything an admin can, plus grant or remove ownership, change plans and set paid capacity (../sessions-usage-and-billing/SKILL.md). |

An owner can be the only administrator. Every role change asks for confirmation.

## Add people

Open Fleet settings from the account menu, then Users → Invitations. The owner-only Developer plan blocks invitations and new members.

+ Add by Email adds one person with a specific role. Admins can
add members and admins. Owners can also add owners. Email them a sign-in link is on by default. If the person has no account yet, the add waits for their first sign-in with that address. It shows as Awaiting sign-in under Invitations and expires after 7 days. Choose Revoke to cancel it.

+ New Invite creates a link that admits people as members. Admins
and owners can create links.

| Field | Options | Default |
|---|---|---|
| Max Uses | 1 to 1000, or Unlimited uses | 10 |
| Expires | In 1 day, In 1 week, In 30 days, Never | In 1 week |
| Email Domain (optional) | One domain, such as example.com | Any domain |

With a domain set, only addresses on that domain can join.

From the command line:

```bash
nori-sessions users add --email person@example.com --role admin
nori-sessions users pending                  # added, not signed in yet
nori-sessions users revoke-pending --id <id>
nori-sessions invites create --max-uses 10 --email-domain example.com --expires-in-days 7
```

--max-uses 0 means unlimited. Use --never-expires for a link that doesn't expire.

## Change or remove members

In Members, use Check access to verify an account and its Slack or Discord match. A signed-in member can run nori-sessions users check-access for their own account. An agent's session token can't run this self-check. Checking someone else with --uid <uid> requires admin access.

Use the member's menu to change roles or remove them. Only owners can grant or remove ownership. Removing ownership leaves the person an admin. Nori blocks removing or demoting the last active owner, or the last active admin if there is no owner. Promote someone else first. When someone leaves, also review Slack exceptions, agent grants and credentials (../sessions-security/SKILL.md).

## How people sign in

On Developer and Team plans, people sign in with a Google account or an email address, using a password or an emailed sign-in link.

Nori Enterprise adds single sign-on through your identity provider:

| Protocol | What it does |
|---|---|
| SAML | Single sign-on to Nori |
| SCIM | Provisions and deprovisions members from your identity provider's groups. People get access when they join the mapped group and lose it when they leave. |
| OIDC | Single sign-on through an OpenID Connect provider, including a self-hosted one |

It works with any identity provider that speaks these protocols, such as Okta and Microsoft Entra ID. Sign-in and MFA then follow your identity provider. Nori engineers connect your identity provider as part of the Enterprise deploy, under the services contract, and map your groups to Nori roles. Identity work beyond the product, such as custom claim mapping or an internal directory, is delivered the same way. To set it up, contact Nori through <https://noriagentic.com/enterprise>.

Single sign-on is for people. Session OIDC tokens, which let agents reach cloud accounts with short-lived credentials, are a separate feature described in Security (../sessions-security/SKILL.md).

## Check who can direct a conversation

By default, members can read chats they participate in or follow and shared project chats. Their agents can read the same conversations. Admins and owners always read every chat. In Settings → Security → Member access, admins set:

| Setting | Options |
|---|---|
| What members can read | Their own chats and project chats (default), Only their own chats |
| What agents in members' sessions can read | What the member can read (default), Only its own conversation |

Following alone gives read access. Contributors can send messages if they can use the agent. With default visibility, any member with agent access can direct a shared project assistant (../sessions-projects-and-orchestration/SKILL.md). Other project chats still require permission to reply. Chat access, where available, has the toggle Allow admins and owners to send messages in every chat, off by default. It doesn't let them take over someone else's personal run or bypass an agent restriction. Admins, owners and the chat's contributors can release a chat's machine. Following alone doesn't give that right.

## Limit a shared agent

Where grants are available, an admin can open Agents → Access on a shared agent. Choose another organization default first if this agent is the default. Turn on Only people with a grant can use @handle and use Add grant for specific email addresses, all members or all admins and owners. Even owners need a matching grant. Review the agent's connections first. Anyone you admit can direct it to use those accounts. The Access log on the Security page records changes.

```bash
nori-sessions access restrict --agent <handle>
nori-sessions access grants add --agent <handle> --subject user:person@example.com
nori-sessions access audit
```

--subject also accepts all-admins and all-members.

## Approve temporary admin access

An agent changing these permissions needs temporary admin approval, even in an admin's chat. Request it with /admin on the web or !admin in a Slack or Discord thread. Nori posts a single-use link that expires in 30 minutes. In web chat the request also appears as an approval card that shows Copy link to people who can't approve it. A signed-in admin or owner can Approve or Deny it. Agents can't approve. Approval elevates the session for 30 minutes.

The agent that asked sees the decision as an Approval result row naming the admin. After a denial it continues without admin access and tells you what still needs an admin.

## Let a partner use one agent in Slack

Under Integrations → Slack → Who the bot answers, check the workspace policy.

- Open admits anyone in the Slack workspace, including people outside the organization. The dashboard asks you to confirm.
- Guarded (the default) admits members and listed exceptions. Other replies can still provide context for the agent.
- Restricted admits admins, owners and listed exceptions.

Under Guarded or Restricted, you can let a partner use just one restricted agent. In Agents → Access, select the partner's listed Slack email and choose Add grant. They can now address that agent and reply in its thread. Each agent they address needs a matching individual grant. A group grant won't work for this exception.

The grant alone gives no access to the default agent, thread commands or dashboard. Developer blocks outsiders even with a grant. Review stored exceptions before switching back to Team.

For broader Slack access, use Settings → Users → Outside users. It lists people who used a connected chat surface but aren't members.

| Action | Effect |
|---|---|
| Invite | Offer membership |
| Allow | Let them use Nori without joining. Slack only, and needs an email. Allowed outside users don't take a seat. |
| Dismiss | Hide them until they post again |

The CLI equivalents are nori-sessions users outside-users list, nori-sessions users outside-users allow and nori-sessions users outside-users disallow. On the Developer plan, outside users can't be invited or allowed.

To withdraw access, choose Remove beside the email on each agent and Disallow any separate Slack exception. Reopen Access to verify the grants are gone and the agent is still restricted. Check membership and Open mode too. Changes apply on the next launch or prompt. End any conversation grants (../sessions-security/SKILL.md) and save work before releasing machines that still hold credentials.

## Check channel access separately

Settings → Security → Channel reach governs which Slack channels the agent can use. With Public channels it has joined, starting in Slack Connect doesn't open your other public channels, but shared automations that run as a standalone session can use every channel the bot is in. Check the agent's own channel assignments, automation permissions and temporary admin access too. Everyone in the thread can see results posted there.

The same setting covers Discord. Unless it is Originating channel only, every session can read the Discord channels and threads everyone in the server can view, and never a private one. It can post there, or message a linked member, only while everyone directing the turn is a linked member of your organization or the turn comes from an automation. An approved !admin window opens those channels at Originating channel only until it ends. A thread in a channel shared through Slack Connect gets no Discord access. An agent whose integration list leaves Discord out reads only the Discord thread it was asked in.

In an Open Discord server, anyone there can direct the agent, including what it reads and posts in the Slack channels this setting allows. Choose Members only to limit that to your organization.

Discord has its own Open or Members only setting. Developer requires Members only. Choose Integrations → Discord → Link my Discord account, follow the prompts and confirm the account. Even linked users can't prompt a restricted agent from Discord. Only verified admins and owners can direct admin-only threads on either service.

## Turn off help requests to Nori

Agents can file bug reports, feature requests and questions with Nori through nori-sessions help-request. To refuse them, admins turn off Let agents file help requests with Nori under Settings → Security. It is on by default.
