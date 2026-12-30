---
name: sessions-agents-and-customization
description: Use when someone asks which Nori agent to choose, how to change a model or skillset for one task, or how to configure a personal or shared agent. Also use for which coding agent harnesses Nori supports (Claude Code, Codex, Cursor, Gemini through Antigravity, OpenCode, Pi, plus more agents such as GitHub Copilot or Factory Droid, and whether Amp runs), using your own Claude or ChatGPT subscription or API keys, whether Nori marks up tokens, token providers such as OpenRouter, Fireworks AI, Cloudflare Workers AI or a custom API, Bedrock or Vertex, default models, thinking levels, harness policy, choosing which account a chat uses, switching model or provider mid-chat, custom agent handles, access and CLI, and org agent preferences.
---

# Agents and customization

A Nori agent is a saved set of choices about how work gets done and which connections it can use. For a routine task, start with your organization's default agent. For a review that needs a particular repository and your team's review checklist, pick a shared agent set up for that work.

Nori runs the coding agents your team already uses: Claude Code, Codex, Cursor, Antigravity (for Gemini models), OpenCode and Pi. They run on your own Claude or ChatGPT subscription, an API key, or an API key provider such as OpenRouter. Nori does not bill or mark up model tokens.

## Change one conversation

In New chat, select the agent's name above the message box before sending your first message. Where offered, choose Customize beside an agent to change settings for this conversation. For example, keep the review agent's repository access and try another model on a difficult bug.

```diagram
[you | pick an agent] --> [agent: [model] [harness] [skillset]]
                      --> [conversation | with its connections]
```

- The model generates the responses. The connected model account determines which models you can run.
- The harness is the program that runs the model and tools, such as Claude Code or Codex. Your organization controls which combinations are available.
- A skillset bundles instructions and reusable procedures called skills. A review skill can explain which tests to run. Access to the repository comes from a connection (../sessions-integrations-and-tools/SKILL.md).

A skillset is sometimes called a personality in the product. It can hold agent instructions and rules, skills with their supporting files, MCP configuration, and agent-specific files generated from one source. In Slack, !skillsets switch <name> changes the skillset of a thread. An automation can pin a skillset for unattended runs.

Quick overrides leave the saved agent unchanged. A saved agent can't be combined with a separate machine size or model account selection. After launch, you can still change settings such as the model or skillset where offered. Machine size stays fixed. To switch agents on the web, start a new chat.

At start, Nori picks the agent (your choice or the default), checks that its harness is enabled, resolves a valid model and model account, applies the skillset, then launches the harness on the machine. The harness and model decide what runs. Where the machine runs is a separate choice.

## Supported harnesses

| Harness | Credentials | Interactive terminal |
|---|---|---|
| Claude Code | Claude subscription, Anthropic API key, Claude Code credentials, or an API key provider that speaks Anthropic Messages | Yes |
| Codex | ChatGPT subscription, OpenAI API key, Codex auth JSON, or an API key provider that speaks Responses | Yes |
| Cursor | Cursor API key | No, chat only |
| Antigravity (Gemini) | Paid-tier Gemini API key or a personal Google AI Pro/Ultra subscription, listed as Google Gemini | No, chat only |
| OpenCode | ChatGPT subscription or an API key provider | No, chat only |
| Pi | ChatGPT subscription or an API key provider | No, chat only |

Claude Code, Codex, Cursor and Antigravity are preinstalled. OpenCode and Pi install when first launched. Admins enable or disable harnesses under Integrations → Harnesses.

- Gemini: Gemini models run only on Antigravity, so enabling the Gemini provider also enables Antigravity. If an admin later turns Antigravity off while Gemini stays enabled, Nori keeps that choice. A Google AI Pro or Ultra login is personal only, never shared org-wide or with a custom agent.
- Rolling out: Unreal Agent (on a ChatGPT subscription), Grok Build, Kimi Code, Goose, Snowflake Cortex Code and GitHub Copilot are available for some organizations.
- ACP registry: where enabled, admins can add more harnesses from the Agent Client Protocol registry, for example Factory Droid with a Factory API key. nori-sessions agents registry lists harnesses, token providers and their credential fields. Entries marked available are listed only.
- Not supported: Sessions can't launch Amp.

nori-sessions agents usable lists the custom agents you can start. The local Nori CLI has its own agent list and configuration, and runs any agent that speaks ACP: <https://docs.noriagentic.com/cli/guides/agents/#bring-your-own>.

## Use your own model account

Open Integrations → Token providers and choose the Claude, ChatGPT or Google Gemini card. Members connect personal accounts. Admins and owners connect org-wide accounts, set default models and enable or hide providers.

| Method | Notes |
|---|---|
| Claude subscription / ChatGPT subscription / Google AI Pro/Ultra subscription | Recommended. Sign in in a browser. Sessions use that plan's usage limits. A Google subscription is always personal |
| Anthropic API key / OpenAI API key / Gemini API key | Pay per use. No usage bars |
| Claude Code credentials JSON / Codex auth JSON | Advanced. Paste an existing credential file |

From the CLI, nori-sessions integrations claude connect-start (approve in a browser, then pass the code to claude connect-finish --state <state> --code <code> within 10 minutes), nori-sessions integrations codex connect-start (device code), or nori-sessions integrations gemini set --api-key-file <file> (Gemini API key). Check --help and pick the scope explicitly. For setup details, load the configuring-claude, configuring-codex, configuring-gemini or configuring-antigravity skill.

- Add account connects another account. Use for new sessions makes it the default. Running sessions keep their account. An account in use can't be removed until those sessions end.
- Each subscription shows Usage remaining per window, such as 5-hour and Weekly, with the reset time. See usage and billing (../sessions-usage-and-billing/SKILL.md).
- Nori checks Claude, OpenAI, Gemini and Cursor keys when you save them. The error says whether the provider rejected the key or the key lacks API permission.

## Token providers

| Provider | API formats |
|---|---|
| Claude | Claude subscription or Anthropic API key |
| ChatGPT | ChatGPT subscription or OpenAI API key |
| Cursor | Cursor API key |
| Google Gemini | Google AI Pro/Ultra subscription or Gemini API key |
| OpenRouter | Chat Completions, Responses, Anthropic Messages |
| Fireworks AI | Chat Completions, Responses, Anthropic Messages |
| Subconscious | Chat Completions, Responses, Anthropic Messages |
| Cloudflare Workers AI | Chat Completions |
| Custom API | The one format you set, at your own Base URL |

The API format decides which harnesses can use an API key connection:

| Format | Harnesses |
|---|---|
| Chat Completions | Pi, OpenCode |
| Responses | Codex, Pi, OpenCode |
| Anthropic Messages | Claude Code, Pi, OpenCode |

Subconscious is narrower: Chat Completions on Pi or OpenCode, Responses on Codex, Anthropic Messages on Claude Code. There is no dedicated Amazon Bedrock or Google Vertex AI provider. Use Custom API for an endpoint that speaks one of these formats.

1. Under Available providers, choose Enable provider or Add connection.
2. Enter the API key, plus Base URL or Cloudflare account ID where asked, and pick the API format.
3. Choose Refresh models and select models, or add a model ID by hand. Models must support tool use. Manual IDs aren't verified.
4. Pick the Default model for new sessions and choose Save connection.

You can disable a provider and keep its credentials, but not the last enabled one. nori-sessions integrations token-providers list, set and delete manage connections.

## Harness policy and defaults

Admins set the Harness policy under Integrations → Harnesses (nori-sessions integrations harnesses get / set):

| Policy | Effect |
|---|---|
| Prefer the token provider’s harness | Use the provider's own harness. Model routers use the fallback harness. Custom agents can pin one; people can't pick per chat |
| Always use one harness | Every new conversation uses this harness when the provider supports it |
| Let people choose a harness | People pick a compatible enabled harness in chat or in a custom agent |

New sessions use the org default provider, marked Org default. An admin chooses Set as org default on another card, or runs nori-sessions config set-provider --provider <id>. A new organization's first provider with a usable org-wide credential becomes the default. If Claude is the default and loses its org credential, Nori switches to an enabled provider that has one. Personal and agent credentials never set the org default.

Built-in default models, used until the org picks one on the card:

| Harness | Default model |
|---|---|
| Claude Code | Claude Opus 5.5 |
| Codex | GPT-6.2 Sol |
| Cursor | Auto |
| Antigravity | Gemini 4 Argon |

Pi, OpenCode and API key connections use the connection's default model. Once a provider is connected, its default is saved, so later changes to Nori's built-in defaults don't move it. Nori validates models against each harness's catalog. The account or plan can still limit what runs.

ChatGPT Free and Go plans can run only GPT-6 Luna in Codex. On those accounts Nori offers only GPT-6 Luna and runs it whatever model the org default or agent names, and an org whose default ChatGPT account is Free or Go doesn't save a Codex default, so upgrading the plan moves new sessions to GPT-6.2 Sol.

Admins set Default thinking per harness under Integrations → Harnesses, with overrides per provider or model. A model override wins over a provider override, which wins over the harness default.

| Harness | Levels |
|---|---|
| Claude Code | Low, Medium, High, Extra high, Maximum |
| Codex | Low, Medium, High, Extra high, Maximum, Ultra (not for GPT-6 Luna) |
| Pi | Off, Minimal, Low, Medium, High, Extra high |
| OpenCode | None, Minimal, Low, Medium, High, Extra high, Maximum |
| Cursor | Pick a thinking-capable model variant |

On Pi, levels work with ChatGPT and with OpenRouter or Subconscious over Chat Completions. There, Off isn't available and Minimal runs as Low. Pi ignores the level on other API key providers.

## Choose the model account for a chat

In web chat, open the model picker. When more than one account can serve a model, a source button shows its scope (Org, Personal or Agent) and name. You see only your own personal accounts.

| Where | How |
|---|---|
| Before the first message | Pick the model and source in the model picker |
| Mid-chat, web | Pick another source and confirm Switch token provider, or send !account <id>. !account default returns to the default |
| Mid-chat, web, new model | !provider <id> <model> <accountId> |
| Mid-chat, Slack | Send !provider and press Switch on the card for your account or token provider |
| CLI | --account <id> on nori-sessions sessions acquire, sessions queue or projects coordinator acquire |

nori-sessions integrations accounts list --all-scopes shows account IDs. The chat keeps its account across resumes. If the account is removed, disabled or belongs to someone who left, Nori refuses to run on it. In a project, a personal account lets other project members run on it.

To switch model or provider mid-chat:

| Surface | Model | Provider |
|---|---|---|
| Web chat | /model or the model picker | /provider or /harness |
| Slack, GitHub | !model <name> | !provider <id> |

!provider accepts claude or anthropic, and codex, chatgpt or openai. Discord has no model or provider commands. On the web, the new harness starts on the same machine with the history, so files stay. In GitHub, the switch releases the machine. In Slack it does too, unless only the account changes or the thread already used that provider. Save work to a remote first, including local commits.

## Save your own defaults

In web chat, open Preferences and choose Edit on your Personal agent. Name it, choose a model and skillset, then Save. Select it by name in a new chat. Only you can direct your personal agent. Organization admins and owners can still read the conversation.

If your organization assigns connections by agent, your personal agent gets your personal connections by default. In Slack it posts only in your own DM, so nothing it can see reaches a channel others read. Ask a shared agent to post elsewhere. Starting a shared agent doesn't automatically give it those accounts. You can always choose your own personal token provider in a chat, whichever agent you use.

To let everyone who can use a custom agent run on one of your personal connections, share it with that agent. Add a personal MCP server or CLI to the agent in the agent builder, or choose your personal token provider as the agent's model provider. A warning badge on the connection lists the agents it is shared with. Anyone who can direct those agents' chats can read the key on the machine, so restrict the agent to the people you trust. Choosing another provider or removing the connection from the agent stops sharing it.

## Set up a shared specialist

An admin or owner can open Agents in the sidebar and select
+ New agent. The page is marked Early access.

1. Start from Blank to pick tools individually. Name the agent “Review” and check its handle, for example review.
2. If Integrations appears, review the selected tools. Starting from Org defaults copies today's organization connections. Inherit all org connections includes future connections too. Copy another agent keeps its list or inheritance setting. Reconnect accounts specific to the original agent.
3. Pick a model your team can use. Under Skills, choose Use a skillset for your review instructions. Customize here publishes a skillset for the agent. It's unavailable without a registry or with the new Git-backed registry.
4. If Who can use it appears, choose Only people you pick to restrict access. Admins and owners can edit restrictions without a grant, but need one to use the agent. An empty list locks everyone out.
5. Choose Create agent. Start a new chat with it and ask it to read a specific change and list the checks it would run. Verify both the files it can see and the checklist it follows.

Other builder choices start on org defaults:

| Choice | Options |
|---|---|
| Harness | A harness, or Use organization policy |
| Thinking | Starting level, where the harness has levels |
| Machine size | Org default or an enabled size, where offered |
| Personality (when editing) | Focus and Style, or Same as the org |
| Conversation reply mode | Org default, All thread replies or Tag only (Slack only) |

Handles are 1–21 lowercase letters, digits, ., _ or -, starting with a letter or digit. Names allow 80 characters and descriptions 140. An agent allows up to 200 integrations; GitHub accounts don't count. Automations that use an agent pick up its later edits.

Even Blank can retain organization GitHub access that the builder doesn't show. The agent can also have a model account, its own or shared connections and temporary grants. Check which account it uses (../sessions-integrations-and-tools/SKILL.md) before asking it to make changes.

| Surface | Start a chat with review |
|---|---|
| Web chat | /agent @review or the agent picker. Shift+Tab cycles agents |
| Slack | Mention the bot with +review in a new thread, or mention the @review user group |
| GitHub | Comment @nori +review first in the pull request's conversation |
| Automations | Run with → Custom agent |
| Projects | Project assistant in New project |

In a released Slack thread, explicitly selecting another agent can resume the same conversation with that agent's access. Slack mention pending on the Agents page means Slack blocked the user group. The organization default answers the Slack app's own mention instead. Allow user group creation in Slack, then run nori-sessions custom-agents sync. +handle works either way.

| Command | What it does |
|---|---|
| nori-sessions custom-agents list | List agents |
| nori-sessions custom-agents add --handle <h> --provider <p> | Add or replace one agent |
| nori-sessions custom-agents rename --handle <old> --to <new> | Change a handle and keep settings, access and automations |
| nori-sessions custom-agents set | Replace all agents from JSON. Omitted handles are deleted |
| nori-sessions access restrict / grants add --agent <h> | Restrict an agent and grant use |

Removing an agent stops it at once and disables its Slack user group. If Slack refuses, the old @handle keeps pinging and appears under Pending Slack cleanup on the Agents page; a Slack admin can tick Member for Deactivate user groups in Slack permissions (Account types), or disable the group by hand in Slack. Existing threads keep running. Reassign its automations before you delete it, and lift a restriction first.

Review access before choosing Make org default. The default agent must be unrestricted and inherits organization connections while it's the default. Changing the default leaves existing conversations with their chosen agent.

## Save an organization skillset

Agents save the organization skillset with nori-sessions-upload.sh after editing ~/org/sessions. The script checks nori-sessions config features and picks the registry itself. If it can't tell which registry the organization uses, it saves nothing and exits with an error.

On an organization with the new Git-backed registry ("skillsetsV2": true), Nori saves and releases the skillset. Publishing needs an admin or owner; in a member's session, ask for !admin first. Machines keep no editable copy there, and the script only publishes a copy pulled from the registry, so a stale copy can't overwrite newer edits:

```bash
nori-sessions skillsets pull --name sessions --dir ~/org/sessions
# edit the files
nori-sessions-upload.sh
```

Publish another organization skillset with nori-sessions skillsets publish --name <name> --dir <dir>. The folder replaces the whole skillset. Approved skill-improvement proposals and the onboarding cleanup save to the same registry. The dashboard's registry pages can't upload to it.

## Org agent preferences

Admins set the organization agent under Settings → Sessions → Agent: its Name (default Jiro), what it Mostly helps with, Areas of work and Response style (Concise or Explanatory). Custom agents set to Same as the org follow it. Saving publishes a new skillset version. Running sessions keep their current instructions.
