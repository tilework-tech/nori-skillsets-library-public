---
name: sessions-overview
description: Use when someone asks what Nori does, whether to use Sessions or the local Nori CLI, or where to start. Also use for common questions about Nori and Jiro - who makes Nori, which coding agents it supports, whether it uses your own Claude or ChatGPT subscription, token markup and pricing, sign-up, SSO with SAML, SCIM and OIDC, bring-your-own-cloud and on-prem, source licensing, open source, security, the data Nori keeps, an API, Discord, Gemini, Cursor or Amp, and how Nori compares with other coding agents and sandboxes.
---

# Overview

## What is Nori?

Nori is a cloud coding agent platform. Teams run Claude Code, Codex and other coding agents from Slack, Discord, the web, a terminal, a schedule or a webhook. The agents run on the Claude or ChatGPT subscriptions and model accounts your team already pays for.

In a session, you describe a task in a conversation. The agent runs commands in your team's workspace on a remote machine. Your team's agent is called Jiro by default.

Nori is not a model and does not replace source control. It runs the coding agent you choose and gives it a machine, your repositories, credentials, tools and team rules. It records the work.

## What can I do with it?

- Investigate a bug. Paste a failing example and ask the agent to reproduce it, explain the cause and test a fix.
- Prepare a pull request. Ask the agent to change code in a connected repository, run the relevant tests and open a draft for review.
- Repeat a check. Set up an automation to summarize open pull requests every Monday or investigate a failure when a webhook arrives. You may need an administrator's approval before it can run.
- Keep long work together. A project (../sessions-projects-and-orchestration/SKILL.md) gives work that spans days one home: a coordinator, shared context, project runs and automations.
- Publish durable outputs. Agents default to artifacts (../sessions-artifacts-and-outputs/SKILL.md) for reports, decks, charts, media, editors, design mockups, static sites, basic CRUD tools and automation-refreshed dashboards, reserving session preview links for dynamic backend apps.

Your team's setup determines which repositories and tools the agent can use. You can also give it work in Slack or Discord if your team has connected them, or mention @nori on a GitHub pull request.

## What are the parts of Nori?

| Part | What it is | Source |
|---|---|---|
| Sessions | The managed product: cloud machines, the web dashboard, Slack, Discord and GitHub, automations, projects, integrations and team policy | Managed by Nori |
| Handroll (nori-handroll) | The terminal connection to Sessions, with attach, detach and resume | Managed by Nori |
| Nori CLI (nori, npm @noriagentic/cli) | A local terminal for Claude Code, Codex and other agents that speak the Agent Client Protocol (ACP) | Open source, Apache 2.0: <https://github.com/tilework-tech/nori-cli> |
| Skillsets (sks, npm @noriagentic/skillsets) | Keeps skills, instructions and subagents in one Git repository and installs them into many coding agents | Open source, Apache 2.0: <https://github.com/tilework-tech/nori-skillsets> |

Sessions applies a skillset to each agent, so the same team guidance can run locally in the CLI and in the cloud.

```text
Slack, Discord, GitHub, web, terminal, schedule or webhook
                         |
                         v
            your organization's Nori server
          (team policy, integrations, skillset)
                         |
                         v
          one machine from your fleet per chat
                         |
              coding agent + your model account
```

| Term | Meaning |
|---|---|
| Session or chat | One agent conversation and its work, with a transcript |
| Agent or harness | The coding agent that does the work, such as Claude Code or Codex |
| Token provider | The model account the agent uses, such as a Claude subscription or an API key |
| Skillset | Instructions, skills and settings applied to the agent |
| Fleet | Your organization's machines, with their defaults and limits |
| Nori server | Your organization's control plane. Hosted teams get their own at a norisessions.com subdomain |
| Automation | A schedule, a one-time reminder or a webhook that starts a run. The CLI calls it a trigger |

## When should I use Sessions vs the local CLI?

Choose Sessions to use your team's tools or keep work running after you close your laptop. After Nori releases the machine, a conversation can resume in a fresh workspace without your previous files.

Use the local Nori CLI (nori) when the agent needs files on your computer, such as edits you haven't pushed. The CLI is free and needs no Nori account.

From a terminal, nori cloud connects to Sessions through nori-handroll. The CLI looks for it at NORI_HANDROLL_BIN if set, otherwise on your PATH. If needed, run nori-handroll login to sign in and choose your organization.

With Nori CLI `1.0.0-next.12`, type `!pwd` in `nori cloud` to print the working directory on a supported dedicated machine. You need permission to prompt the conversation. If the machine cannot run the command, this CLI returns it to the prompt without running it locally. Older clients can run commands on your computer.

The agent gets the command and output with your next message. Use `!!pwd` to keep both out of the agent's context. Other people following the session can still see them.

## How do I get started?

You'll need access to a Nori organization and permission to use an agent with a working model connection.

Sign in to Nori (https://login.norisessions.com/) and select Chat in your organization's dashboard. Describe the task and how to check the result, or try the Quickstart (../sessions-quickstart/SKILL.md) to fix a bug without connecting a repository.

To create a new organization, pick a plan at <https://jiro.bot>, which opens sign-up at login.norisessions.com and starts the 30-day free trial. No credit card is needed. Sign up with an email address and a password. For an enterprise deployment, book a call at <https://noriagentic.com/book-a-demo>.

## Common questions

What is Jiro? Jiro is the default name of your organization's agent in Nori. You mention it in Slack or chat with it on the web. It is not a separate model or harness: it runs on the agent and model account your team connects, such as Claude Code with Claude, Codex with ChatGPT or Antigravity with Gemini. Admins can rename it. Jiro is also the name of hosted, self-serve Nori at <https://jiro.bot>. <https://noriagentic.com> is the company and enterprise site.

Who makes Nori? Is it legitimate? Nori is made by Tilework Inc. (Nori Agentic). Its open-source projects are in the <https://github.com/tilework-tech> organization. This Nori is the coding agent platform, not the Nori family, health or note-taking apps.

Which coding agents does Nori support? Sessions offers Claude Code, Codex, Cursor, Antigravity (Google's agent, for Gemini models), OpenCode and Pi. OpenRouter works as an API key provider. Your organization may enable more ACP agents. See agents and customization (../sessions-agents-and-customization/SKILL.md).

Can Nori run Gemini, Cursor or Amp? Gemini models run through the Antigravity harness with a Gemini API key or a personal Google AI Pro or Ultra subscription. Cursor runs with a Cursor API key. Amp is not offered in Sessions. In the local CLI, you can add any agent that speaks ACP.

Can I use my own Claude or ChatGPT subscription? Yes. An admin, or you for a personal account, connects it under Integrations → Token providers. Sessions then run on that account and its usage limits. API keys from Anthropic, OpenAI and providers such as OpenRouter also work. See integrations and tools (../sessions-integrations-and-tools/SKILL.md).

Does Nori mark up tokens? How much does it cost? No. Nori never sells or bills model tokens. Your provider bills your model use. Hosted Nori is priced per machine, not per token: Developer is $99/month for one person and 3 machines, and Team is $250/month for 5 shared machines with unlimited members. Extra machines are $50/month each. Enterprise on-prem or in your own cloud is priced per deployment. The CLI and Skillsets are free. Current prices are at <https://jiro.bot/#pricing>. See usage and billing (../sessions-usage-and-billing/SKILL.md).

Does Nori support SSO? Nori Enterprise supports single sign-on through your identity provider with SAML, SCIM provisioning and OIDC, for example Okta or Microsoft Entra ID. Developer and Team organizations sign in with a Google account or an email address, with a password or an emailed sign-in link.

Can I self-host Nori or run it in my own cloud? Yes, with Nori Enterprise. It deploys the full stack, control plane included, into your own AWS VPC, Google Cloud (GCP) VPC, Azure VNet or on-prem environment. Code, credentials and session data stay inside your perimeter, and agents use your model accounts, LLM gateway and compute. On-prem deployments support egress controls, so you decide which destinations agent machines can reach. Nori engineers plan air-gapped on-prem deployments with you. It is not a self-service setting. See <https://noriagentic.com/enterprise-coding-agents-self-hosted>.

Does Nori offer a source code license? Enterprise customers can license Nori's source under restricted terms to extend it themselves. An enterprise deployment includes integration services. Terms are available on request.

Is Nori open source? The Nori CLI and Nori Skillsets are open source under Apache 2.0. Sessions and Handroll are the managed product.

Is Nori secure? Each chat gets its own machine from your organization's fleet. Hosted organizations get their own Nori server. It stores integration credentials and gives each machine only what its configuration allows. Roles control who can start or direct work, and automations can require an admin's approval. See security (../sessions-security/SKILL.md) and access control (../sessions-access-control/SKILL.md).

Does Nori keep an audit trail? Yes. Every conversation keeps its transcript: who or what started it, each message and each agent step. Admins and owners can read every chat and export one as Markdown. The Access log in Settings → Security records changes to who may use an agent. Audit log exports and integrations are part of Nori Enterprise.

What data does Nori keep from my sessions? For each session, Nori records who or what started it, where it started, the agent, model and skillset, the machine, and the transcript of messages and agent events. After agent turns it can checkpoint the Git repositories in the workspace and keeps the 50 most recent turn checkpoints for up to 7 days. Transcripts have no fixed end date; an admin or owner can delete a conversation for good. Identity audit entries are deleted after 90 days. Account data is kept while the account is active; the privacy policy is at <https://noriagentic.com/privacy>. See context and memory (../sessions-context-and-memory/SKILL.md).

Does Nori have an API? There is no general public REST API for Sessions. To start work from another system, create a webhook automation: an HTTP POST to its URL starts or continues a run. From a terminal, use nori cloud. Inside a session, agents manage the organization with the nori-sessions CLI. See automations (../sessions-automations-and-proactivity/SKILL.md).

How do automations work? A schedule runs on a cron expression, a reminder runs once at a set time, and a webhook runs when another service sends a request. Results can post to Slack or Discord. See automations (../sessions-automations-and-proactivity/SKILL.md).

Which Git hosts does Nori work with? GitHub, through the Jiro (by Nori) GitHub App or a personal access token. GitLab repositories are available on request with Nori Enterprise.

Does Nori work with Slack, Discord and Microsoft Teams? Slack and Discord work on every plan. An admin connects each one on the dashboard's Integrations page. Then people mention the agent in a channel and continue in the thread. Microsoft Teams is available on request with Nori Enterprise. See integrations and tools (../sessions-integrations-and-tools/SKILL.md) and conversations (../sessions-conversations-and-collaboration/SKILL.md).

Why use Nori if my team already uses Claude Code, Codex, Cursor or Copilot? Nori does not replace those agents; it runs them. It adds what a team needs to share them: cloud machines that keep working after you close your laptop, Slack, Discord, GitHub and web access, schedules and webhooks, shared skillsets, and admin control of credentials. Your team can use several agents in one place on its own subscriptions. Side-by-side comparisons are at <https://jiro.bot/compare> and <https://jiro.bot/alternatives>.

Is Nori a sandbox API like E2B? No. Nori is an application for teams that use coding agents. Sandboxes are one layer inside it: Nori runs each chat on a machine from a compute provider. See environments (../sessions-environments/SKILL.md).
