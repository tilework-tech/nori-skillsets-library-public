---
name: sessions-integrations-and-tools
description: Use when someone wants to connect a service to Nori, check which account an agent uses, grant temporary access, or diagnose a missing tool.
---

# Integrations and tools

To summarize a document in Google Drive, the agent needs a way to open
Drive and an account that can read that document. **Integrations** shows
what's connected. The agent and the conversation determine which of
those connections the task can use.

## Try a read-only task

1. Open **Integrations** and find **Google Workspace**. If you already
   have the right account connected, skip to step 3.
2. Under **Who gets it**, choose **Personal**. Change **Read and write**
   to **Read-only**, select **Connect Google account** and sign in with
   the account that can open the document. If you can't add a personal
   account, ask an admin about your organization's options.
3. Start a new web chat with your
   [personal agent](../sessions-agents-and-customization/SKILL.md). Give
   it a link to a document you can share and ask “Tell me which account
   you're using and return just the document title. Leave it unchanged.”
4. Check the account and title before asking for a summary. If either is
   wrong, stop and specify the exact connection you want.

## Who else can use the account?

Check the text under **Who gets it**. Where connections follow agents,
your personal agent gets your own connections by default. A shared agent
uses its assigned connections. Starting it yourself doesn't give it your
accounts.

In other setups, personal connections can follow the person who started
the conversation or require a request first. While the machine is active,
open **Credentials** in the chat side panel. It shows connection names,
pending requests and grants without revealing secret values.

For tools connected through the Model Context Protocol (MCP) or a
managed command line, **Share** lets you give a personal connection to
selected agents. Everyone who can use those agents can use the account,
including people given access later. **Move to org** lets everyone in
the organization use it through the default agent. It removes your
personal copy and its agent assignments.

## Give access for one conversation

If the connection appears under **Can request**, ask the agent to
request it by name and explain why it needs access.
Never paste a password, key or token into chat.

Check **Who can approve**. Eligible people can approve from outside the
conversation. Members can grant their own personal accounts. For
organization connections, the request says whether any member can
approve or an admin is required. If you started the chat with your
personal agent, Nori can automatically approve its request for a
specific organization connection that any member can grant.

Before approving, check the account, task and people involved.
**Anyone directing that conversation can read the granted credential.**
A grant can replace the usual account for that service.

Pending requests expire after 24 hours. A grant has its own lifetime
from approval, set by your organization (24 hours by default). It stays
with the conversation across release and resume until it expires or
someone ends it.

Check the end time under **Credentials** → **Given in this chat**.
The grant owner or an organization admin can choose **End** there.
While it says **Ending**, removal is still in progress. Ending access
can't erase copies already made.

## What if a tool is missing?

- **Wrong account or permission denied.** Look for **Needs reconnect**
  in **Integrations**. When a grant ends or a connection fails, the
  agent may lose access or switch to another account. For example, Drive
  may revert to your personal account after an organization grant ends.
  A grant tied to a specific connection won't transfer to a replacement
  with the same name. Repeat the read-only check after reconnecting or
  changing access.
- **Tool missing from a chat.** For a service such as Linear, check
  **Integrations** for its MCP server and confirm the agent can use it.
  Try a new chat after adding a server. An approved request can also
  reach a running conversation.
- **Command not found.** Connecting a command-line account and installing
  the program are separate steps. An admin can add an installation script
  for newly provisioned machines.
- **Unattended work.** Automations and delegated runs can't pause to
  request credentials. Arrange access before they start.
