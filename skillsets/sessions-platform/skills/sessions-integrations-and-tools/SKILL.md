---
name: sessions-integrations-and-tools
description: Use when someone wants to connect a service to Nori, asks which integrations, MCP servers, CLIs or agent harnesses Nori supports, wants to use their own Claude or ChatGPT subscription, connect Slack, Discord, GitHub, Google Workspace or Salesforce, check which account an agent uses, grant temporary access, or diagnose a missing tool.
---

# Integrations and tools

To summarize a document in Google Drive, the agent needs a way to open Drive and an account that can read that document. Integrations shows what's connected. The agent and the conversation determine which of those connections the task can use.

Models run on your own account: a Claude or ChatGPT subscription, a personal Google AI Pro or Ultra subscription for Gemini, an Anthropic, OpenAI, Gemini or Cursor API key, or a token provider such as OpenRouter, Fireworks AI, Subconscious, Cloudflare Workers AI or a Custom API. There is no dedicated Amazon Bedrock or Google Vertex AI provider; use Custom API for a compatible endpoint. See agents and customization (../sessions-agents-and-customization/SKILL.md).

Nori stores each credential on its server and gives each session only what it needs. The service's own permissions still apply: connecting an account grants nothing that account can't already do. For trust boundaries, see security (../sessions-security/SKILL.md).

## What you can connect

The Integrations page ("The tools, accounts, and credentials your sessions can use") has these sections:

| Section | What it holds |
|---|---|
| Connected | Everything already connected, including any that need attention |
| Nori Integrations | Slack, GitHub, Google Workspace, Salesforce, Discord, Custom environment variables, and Custom integrations (your own MCP server, token, or CLI) |
| MCPs | The MCP server catalog, Managed CLI access, One Connect where enabled, and custom servers |
| Token providers | Model accounts: Claude, ChatGPT, Google Gemini, Cursor, and API key providers |
| Harnesses | Which harnesses the organization allows and their default thinking levels. Admins only |

- MCP catalog. Remote servers across project management, observability, analytics, CRM, design, databases, CI/CD, payments and more. Examples: Linear, Atlassian (Jira and Confluence), Asana, ClickUp, Notion, Sentry, Datadog, Grafana, PagerDuty, PostHog, HubSpot, Attio, Figma, Canva, Stripe, Vercel, Netlify, Supabase, Neon, Airtable, Buildkite, GitLab, Zapier, Context7 and Tavily. Some entries appear only for organizations where Nori has enabled them, such as Nori TV (pair a TV in chat and send it pages and images). Entries change between releases. Search the current list with nori-sessions integrations mcp catalog.
- Managed CLI access. Credential presets for AWS, Luma and Snowflake. The AWS preset takes an access key ID, secret access key, optional session token and default region (us-east-1 when blank).
- One Connect. Where enabled, one MCP server, marked Secured by One, connects 1,000+ personal apps such as Gmail, Stripe, HubSpot and Linear. Each app is connected once, scoped, and revocable from Manage. Admins can connect Org apps or Share from my One account, and set the policy in Settings → Security → One Connect: People choose, Required (personal MCP connections are paused), or Off. Salesforce can't be connected through One.
- Other services. Add your own variables and secrets under Custom environment variables. To reach GCP, AWS, Vault, JFrog or your own APIs without stored keys, sessions can use short-lived OIDC tokens.

## Use your own model account

Under Token providers, choose Claude, ChatGPT or Google Gemini, then a sign-in method:

| Method | Billing |
|---|---|
| Claude subscription / ChatGPT subscription (recommended) | Your Claude or ChatGPT plan's usage allowance |
| Anthropic API key / OpenAI API key | Pay per token on that API account |
| Claude Code credentials JSON / Codex auth JSON (advanced) | The account in the file |
| Google AI Pro/Ultra subscription / Gemini API key (Google Gemini) | Your Google plan, which is always personal, or pay per token on the key's Google account |

Choose personal or org under Who gets it before you connect. A Google AI Pro/Ultra subscription is always personal because Google doesn't allow sharing one subscription. You can add more than one account. Other model sources:

- Cursor: a Cursor API key.
- API key providers: OpenRouter, Fireworks AI, Subconscious, Cloudflare Workers AI, or a Custom API that speaks the OpenAI or Anthropic protocol.

The harness is the program that runs the model and tools. Built-in harnesses:

| Harness | Typical model account |
|---|---|
| Claude Code | Claude subscription or Anthropic API key, or a compatible API key provider |
| Codex | ChatGPT subscription or OpenAI API key, or a compatible API key provider |
| Cursor | Cursor |
| Antigravity | Gemini API key or Google AI Pro/Ultra subscription |
| OpenCode, Pi | API key providers and ChatGPT |

Admins can enable more agents that use the Agent Client Protocol (ACP), such as Factory Droid from the ACP registry, under Harnesses where offered. To pick a model and harness for a task, see agents and customization (../sessions-agents-and-customization/SKILL.md).

## Try a read-only task

1. Open Integrations and find Google Workspace. If you already have the right account connected, skip to step 3.
2. Under Who gets it, choose Personal. Change Read and write to Read-only, select Connect Google account and sign in with the account that can open the document. If you can't add a personal account, ask an admin about your organization's options.
3. Start a new web chat with your personal agent (../sessions-agents-and-customization/SKILL.md). Give it a link to a document you can share and ask “Tell me which account you're using and return just the document title. Leave it unchanged.”
4. Check the account and title before asking for a summary. If either is wrong, stop and specify the exact connection you want.

Google Workspace accepts a business Workspace or a personal Google account. It covers Gmail, Drive, Calendar, Docs, Sheets, Slides, Tasks, and the YouTube Data and Analytics APIs. Org connections require an admin.

After a connection finishes, a short page confirms it and returns you to Integrations after 3 seconds. Go now returns at once. Stay here keeps the page. The new card then suggests a next step, such as Try it in chat for Google Workspace.

## Connect Slack or Discord

Starting work from Slack or Discord and giving the agent access to messages are separate settings. Admins choose who can start work and which channels agents can reach in Settings → Security.

Slack (an org admin):

1. Open Integrations → Slack and choose Install Slack App, or the install button for your organization's Slack app.
2. Authorize the app in Slack. There is no token to copy.
3. Invite the bot to the channels it should use. Then mention it in a thread to hand it work. Open in Slack jumps to the workspace.

If the workspace is connected to another Nori organization, an admin of that organization approves the Slack workspace transfer.

Discord (an org admin):

1. Open Integrations → Discord, paste your Discord bot's Bot token and choose Save credentials.
2. Nori finds the app, turns on what the bot needs and gives you the link to add it to your server. It saves the server once the bot joins.
3. Use Check again to confirm the bot has its permissions and the Message Content intent.

Members can link their own Discord account under Your Discord account.

## GitHub

Sessions reach GitHub through the Jiro (by Nori) GitHub App or a personal access token (PAT). GitLab repositories are available on request with Nori Enterprise. The GitLab entry in the MCP catalog connects GitLab's tools. App tokens are short-lived and limited to the repositories the installation allows.

| Who | What they can do |
|---|---|
| Org admins | Install, reinstall or remove the app, save a PAT, change GitHub security settings, set the default agent for PR mentions |
| GitHub organization owners | Change which repositories the installation sees, accept new app permissions, unsuspend the installation |
| Members | Connect their own GitHub account, when the org allows it |

Install. Choose Integrations → GitHub → Install GitHub App, or run nori-sessions integrations github add-url for a one-use install link that expires after 10 minutes. Check nori-sessions onboarding status: github should show installed: true, configured: true. To use a PAT instead, save it on the GitHub card or with nori-sessions integrations set-github-pat.

Connecting GitHub doesn't clone anything. Choose the repositories new machines start with under Settings → Environment (see environments (../sessions-environments/SKILL.md)). Add from connected GitHub accounts lists the repositories each app account can reach.

Health. The GitHub card shows a problem when one exists:

| State | Fix |
|---|---|
| Uninstalled on GitHub | An org admin chooses Reinstall GitHub App or opens a fresh add-url link. Update repository access won't work |
| Suspended on GitHub | A GitHub organization owner unsuspends it on GitHub |
| Token rejected by GitHub | The PAT expired or was revoked. Replace it |

Nori checks PATs about every 45 minutes and when Integrations opens. A rejected PAT stops being used. A GitHub outage doesn't mark it broken. Remove GitHub App disconnects the app from Nori without uninstalling it on GitHub.

Several accounts. Where available, Add another GitHub account connects more app installations and labelled PATs, each given to chosen sessions or agents, with one default. Use nori-sessions integrations github list to see them, and the add-url, add-installation, add-pat, set-scope, remove and health subcommands to change them.

What sessions may do. With the app's grants, sessions can push code and open pull requests, issues, discussions and projects, dispatch existing workflows, and read CI, deployments, packages and security alerts. Two settings in Settings → Security → GitHub widen admin sessions:

| Setting | Default | Effect |
|---|---|---|
| Allow admin sessions to administer GitHub repositories and the organization | Off | Repository settings, collaborators, membership, webhooks, Actions variables, environments, Pages and more |
| Allow admin sessions to edit GitHub Actions workflows | On for new organizations | Push changes under .github/workflows/. The app also needs its Workflows permission |

**Permissions by agent.** With access control on, an org admin can choose exactly what each agent's sessions may do. Open **Integrations → GitHub → Agent permissions**, choose **Edit** on an agent and set each permission to **None**, **Read** or **Write**. The same editor is on the agent's page. **Default for all agents** covers every agent without its own set, personal agents included. Running sessions change at once.

- An agent's set replaces the list above. An approved `!admin` request still adds the admin permissions while it lasts.
- Everyone who can use the agent gets its permissions. [Restrict who can use it](../sessions-access-control/SKILL.md) before you give it **Workflow files** or administration.
- A GitHub App installation caps every choice. Levels no connected account granted are marked **not granted on GitHub**.
- Sessions of an agent with its own set act as the Nori app, never through a person's own GitHub connection. So do sessions on an org default that gives less than Nori's. A session already using a personal connection loses `gh` until it restarts, and the copy it holds expires within 8 hours.
- Return an agent to the default before you delete it.
- Pull request conversations keep their own read-only permissions. Repositories a PAT covers use the PAT's own scopes.

From the CLI, use `nori-sessions access github-permissions list`, `set` and `reset`. `set` replaces the whole list:

```bash
nori-sessions access github-permissions set --agent deployer --permissions contents=write,pull_requests=write,workflows=write
```

Signed commits. nori-git commit and nori-git publish publish commits that GitHub signs. nori-git status shows pending ones. Require signed commits on every push, in the same settings, is off by default. When on, sessions refuse to push unverified commits and print the command that publishes them. A script that commits in a temporary worktree and pushes to another branch should run nori-git publish --to BRANCH in place of git push origin HEAD:refs/heads/BRANCH.

Stacked branches. nori-git publish signs only the commits that are new to GitHub. Commits another branch there already holds stay as they are, signed or not, so a stacked pull request shares history with its parent. Where a GitHub branch rule requires signatures, it signs those too.

Pull requests under your name. By default, sessions act as the Nori app. Where offered, an admin turns on Let members connect their GitHub account so their sessions act on GitHub as them. You then open Integrations → GitHub → Your GitHub account and approve GitHub's consent screen. Your chats and personal automations then act as you, limited to what both you and the app may do. Check with nori-sessions integrations github-user status. Without this, you can store a fine-grained token as the personal environment variable NORI_USER_GITHUB_TOKEN. GH_TOKEN is reserved.

## Which chat opened this pull request?

Commits made on a Nori machine carry a Nori-Chat: trailer with the chat's link. When a pull request is opened or updated, Nori adds an Originating chat line for each chat to the description, plus a Requested in Slack link when the chat came from Slack. This needs GitHub event intake enabled for the installation (nori-sessions integrations github-events enable). Pull requests without the trailer are left unchanged.

## Mention Nori on a pull request

Comment @nori <request>, /nori <request> or /jiro <request> on a pull request, an inline review comment or a review summary. The slash forms don't notify an unrelated GitHub user the way an @ mention can. @jiro does not call Nori. Each pull request has one conversation. A new mention cancels a running turn and runs next. Reactions show progress. The reply posts as a PR comment. Edited comments, bot comments and plain issues don't start work.

Requirements: an admin runs nori-sessions integrations github-events enable, your GitHub account is connected, and you have write, maintain or admin permission on the repository.

| Comment | Effect |
|---|---|
| @nori !provider [id] | Show or switch the model provider for the next mention |
| @nori !model [id] | List or switch the conversation's model |
| @nori +handle <request> | On the first mention, start on that custom agent |

/nori and /jiro accept the same commands, for example /jiro !model. Text after a command runs as a request. Admins set the agent new PR conversations start with using nori-sessions integrations github-events defaults set --agent <handle>.

The PR machine can only read that repository, the pull request and its CI results. It can't merge. When a person explicitly asks for a fix, it publishes through nori-sessions github-pr publish --explicit-fix, pinned to the PR head it inspected. Publication is limited to 200 ordinary files and 500 KB. Workflow, executable, symlink and submodule changes are refused.

## Salesforce and MCP servers

Salesforce. An admin connects one Salesforce org for everyone:

1. Pick the Salesforce environment: Production or Developer Edition, or Sandbox.
2. A Salesforce admin chooses Install app in Salesforce to install the Nori Salesforce Connector package.
3. Choose Connect Salesforce and sign in to the same Salesforce org.

Sessions reach Salesforce through Nori. The login never reaches the session machine.

MCP servers. For a server outside the catalog, choose Add custom server and enter a name, Server URL and Auth Type:

- OAuth with dynamic client registration, or through Client ID Metadata Documents: leave Client ID empty.
- OAuth with a pre-registered client ID and secret.
- Bearer Token. Leave it empty for servers without authentication.

Read the requested scopes before consenting. Some servers offer Read only or Read/write (all scopes). Check the enabled tools after connecting. From the command line:

```sh
nori-sessions integrations mcp catalog
nori-sessions integrations mcp connect --help
nori-sessions integrations mcp list --all-scopes
```

## Who else can use the account?

Check the text under Who gets it. Where connections follow agents, your personal agent gets your own connections by default. A shared agent uses its assigned connections. Starting it yourself doesn't give it your accounts.

In other setups, personal connections can follow the person who started the conversation or require a request first. While the machine is active, open Credentials in the chat side panel, or run nori-sessions credentials list where available. It shows connection names, pending requests and grants without revealing secret values.

For tools connected through the Model Context Protocol (MCP) or a managed command line, Share lets you give a personal connection to selected agents. Everyone who can use those agents can use the account, including people given access later. Move to org lets everyone in the organization use it through the default agent. It removes your personal copy and its agent assignments.

## Pair Nori TV

If your organization offers Nori TV, connect it through **MCPs** in Integrations. In a private web chat, give the agent the one-time code shown by the TV and the name you want the TV to display for the connection. An org administrator can pair with an organization connection. Its TV Settings entry shows the organization and the person who paired it. A personal connection carries the owner's attribution. Already-paired TVs keep their existing Links. To replace an anonymous Link with an attributed one, pair again with a fresh TV code and remove the old Link on the TV when you are ready.

## Give access for one conversation

If the connection appears under Can request, ask the agent to request it by name and explain why it needs access. Never paste a password, key or token into chat.

Check Who can approve. Eligible people can approve from outside the conversation. Members can grant their own personal accounts. For organization connections, the request says whether any member can approve or an admin is required. If you started the chat with your personal agent, Nori can automatically approve its request for a specific organization connection that any member can grant.

Before approving, check the account, task and people involved. Anyone directing that conversation can read the granted credential. A grant can replace the usual account for that service.

Pending requests expire after 24 hours. A grant has its own lifetime from approval, set by your organization (24 hours by default). It stays with the conversation across release and resume until it expires or someone ends it.

Check the end time under Credentials → Given in this chat. The grant owner or an organization admin can choose End there. While it says Ending, removal is still in progress. Ending access can't erase copies already made.

## What if a tool is missing?

- Wrong account or permission denied. Look for Needs reconnect in Integrations, or run nori-sessions integrations credential-health. When a grant ends or a connection fails, the agent may lose access or switch to another account. For example, Drive may revert to your personal account after an organization grant ends. A grant tied to a specific connection won't transfer to a replacement with the same name. Repeat the read-only check after reconnecting or changing access.
- MCP connection needs reconnecting. Nori refreshes OAuth access for managed MCP connections on a schedule. If the server still rejects the sign-in or the OAuth grant was revoked, open Integrations and reconnect that connection. Integrations shows Needs reconnect for a revoked grant even if an environment variable has the same name. After you reconnect, or after you add or update a key the conversation may use, a running agent gets it without a new chat by running nori-sessions credentials refresh. If its MCP servers changed, the agent restarts once its current turn ends and carries on in the same conversation.
- Tool missing from a chat. For a service such as Linear, check Integrations for its MCP server and confirm the agent can use it. Try a new chat after adding a server. A live MCP credential change can restart the agent on its next turn. An approved request can also reach a running conversation. Open a fresh shell to pick up environment changes, or send !restart if the agent cached an old credential.
- Git says Repository not found, but it worked before. The GitHub App may have been uninstalled or suspended. Check the GitHub card.
- Command not found. Connecting a command-line account and installing the program are separate steps. An admin can add an installation script for newly provisioned machines.
- Unattended work. Automations and delegated runs can't pause to request credentials. Arrange access before they start.
