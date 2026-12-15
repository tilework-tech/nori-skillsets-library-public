---
name: sessions-access-control
description: Use when inviting or removing people, assigning roles, checking who can read or direct a chat, restricting an agent or deciding what an outside Slack participant can do.
---

# Access control

A teammate can read a chat and still be unable to send a message.
Check their organization role, their part in the conversation and
their permission to use the agent.

## Choose a role

- **Members** can start chats, create projects and propose automations.
- **Admins** also manage people, security, shared connections and the
  fleet. They can read every chat and release its machine, even when
  they can't send a message.
- **Owners** have admin access and can also grant or remove ownership,
  change plans and set [paid capacity](../sessions-usage-and-billing/SKILL.md).

Open **Fleet settings** from the account menu.
In **Users → Invitations**, an admin can use **Add by Email**
to assign a role. An address awaiting first sign-in appears under
**Invitations**. Choose **Revoke** to cancel it. To admit several
people as members, choose **New Invite** and limit the link's uses,
lifetime and email domain. The owner-only Developer plan blocks
invitations and new members.

In **Members**, use **Check access** to verify an account and its Slack
or Discord match. Use the member's menu to change roles or remove them.
Removing ownership leaves the person an admin. Nori blocks removing
or demoting the last active owner, or the last active admin if there
is no owner. When someone leaves, also review Slack exceptions, agent
grants and [credentials](../sessions-security/SKILL.md).

## Check who can direct a conversation

By default, members can read chats they participate in or follow and
shared project chats. Their agents can read the same conversations.
In **Settings → Security → Member access**, admins can limit members
to their own chats and separately limit agents to the current chat.

Following alone gives read access. Contributors can send messages if
they can use the agent. With default visibility, any member with agent access
can direct a shared [project assistant](../sessions-projects-and-orchestration/SKILL.md).
Other project chats still require permission to reply. **Chat access**,
where available, lets admins choose whether they can send messages in
other people's chats. It doesn't let them take over someone else's
personal run or bypass an agent restriction.

## Limit a shared agent

Where grants are available, an admin can open **Agents → Access** on
a shared agent.
Choose another organization default first if this agent is the default.
Restrict it and use **Add grant** for specific email addresses, all
members or all admins and owners. Even owners need a matching grant.
Review the agent's connections first. Anyone you admit can direct it
to use those accounts.

An agent changing these permissions needs temporary admin approval,
even in an admin's chat. Request it with `/admin` on the web or
`!admin` in a thread. A signed-in admin or owner can approve or deny
the request. Approval elevates the session for 30 minutes.

## Let a partner use one agent in Slack

Under **Integrations → Slack → Who the bot answers**, check the
workspace policy.

- **Open** admits anyone in the Slack workspace.
- **Guarded** admits members and listed exceptions. Other replies can
  still provide context for the agent.
- **Restricted** admits admins, owners and listed exceptions.

Under Guarded or Restricted, you can let a partner use just one
restricted agent. In **Agents → Access**, select the partner's listed
Slack email and choose **Add grant**. They can now address that agent
and reply in its thread. Each agent they address needs a matching
individual grant. A group grant won't work for this exception.

The grant alone gives no access to the default agent, thread commands
or dashboard. Developer blocks outsiders even with a grant.
Review stored exceptions before switching back to Team.

For broader Slack access, **Settings → Users → Outside users → Allow**
adds an email exception. **Invite** offers membership and **Dismiss**
just hides the entry.

To withdraw access, choose **Remove** beside the email on each agent
and **Disallow** any separate Slack exception. Reopen **Access** to
verify the grants are gone and the agent is still restricted. Check
membership and Open mode too. Changes apply on the next launch or
prompt. End any [conversation grants](../sessions-security/SKILL.md)
and save work before releasing machines that still hold credentials.

## Check channel access separately

**Settings → Security → Channel reach** governs which Slack channels
the agent can use. With **Public channels it has joined**, starting in
Slack Connect doesn't open your other public channels. Check the
agent's own channel assignments, automation permissions and temporary
admin access too. Everyone in the thread can see results posted there.

Discord has its own **Open** or **Members only** setting. Developer
requires Members only. Choose **Integrations → Discord → Link my
Discord account**, follow the prompts and confirm the account.
Even linked users can't prompt a restricted agent from Discord. Only
verified admins and owners can direct admin-only threads on either
service.
