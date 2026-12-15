---
name: sessions-agents-and-customization
description: Use when someone asks which Nori agent to choose, how to change a model or skillset for one task, or how to configure a personal or shared agent.
---

# Agents and customization

A Nori agent is a saved set of choices about how work gets done and which
connections it can use. For a routine task, start with your organization's
default agent. For a review that needs a particular repository and your
team's review checklist, pick a shared agent set up for that work.

## Change one conversation

In **New chat**, select the agent's name above the message box before
sending your first message. Where offered, choose **Customize** beside
an agent to change settings for this conversation. For example, keep the
review agent's repository access and try another model on a difficult bug.

- The **model** generates the responses. The connected model account
  determines which models you can run.
- The **harness** is the program that runs the model and tools, such as
  Claude Code or Codex. Your organization controls which combinations
  are available.
- A **skillset** bundles instructions and reusable procedures called
  skills. A review skill can explain which tests to run. Access to the
  repository comes from a [connection](../sessions-integrations-and-tools/SKILL.md).

Quick overrides leave the saved agent unchanged. A saved agent can't be
combined with a separate machine size or model account selection.
After launch, you can still change settings such as the model or skillset
where offered. Machine size stays fixed. To switch agents on the web,
start a new chat.

## Save your own defaults

In web chat, open **Settings** and choose **Edit** on your
**Personal agent**. Name it, choose a model and skillset, then **Save**.
Select it by name in a new chat. Only you can direct your personal agent.
Organization admins and owners can still read the conversation.

If your organization assigns connections by agent, your personal agent
gets your personal connections by default. Starting a shared agent
doesn't automatically give it those accounts.

## Set up a shared specialist

An admin or owner can open **Agents** in the sidebar and select
**+ New agent**.

1. Start from **Blank** to pick tools individually. Name the agent
   “Review” and check its handle, for example `review`.
2. If **Integrations** appears, review the selected tools. Starting
   from **Org defaults** copies today's organization connections.
   **Inherit all org connections** includes future connections too.
   **Copy another agent** keeps its list or inheritance setting. Reconnect
   accounts specific to the original agent.
3. Pick a model your team can use. Under **Skills**, choose
   **Use a skillset** for your review instructions. **Customize** here
   publishes a skillset for the agent. It's unavailable without a
   registry or with the new Git-backed registry.
4. If **Who can use it** appears, choose **Only people you pick** to
   restrict access. Admins and owners can edit restrictions without a
   grant, but need one to use the agent. An empty list locks everyone out.
5. Choose **Create agent**. Start a new chat with it and ask it to read
   a specific change and list the checks it would run. Verify both the
   files it can see and the checklist it follows.

Even **Blank** can retain organization GitHub access that the builder
doesn't show. The agent can also have a model account, its own or
shared connections and temporary grants. Check
[which account it uses](../sessions-integrations-and-tools/SKILL.md)
before asking it to make changes.

In a connected Slack channel, mention the bot followed by `+review` in a
new thread. If the agent has a Slack user group, you can mention that
group instead. In a released Slack thread, explicitly selecting another
agent can resume the same conversation with that agent's access.

Review access before choosing **Make org default**. The default agent
must be unrestricted and inherits organization connections while it's
the default. Changing the default leaves existing conversations with
their chosen agent.
