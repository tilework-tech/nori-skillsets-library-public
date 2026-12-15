---
name: sessions-overview
description: Use when someone asks what Nori does, whether to use Sessions or the local Nori CLI, or where to start.
---

# Overview

## What is Nori?

Nori is a platform for working with AI coding agents such as Claude Code
and Codex. In a session, you describe a task in a conversation. The
agent runs commands in your team's workspace on a remote machine. Your
team's agent is called Jiro by default.

## What can I do with it?

- **Investigate a bug.** Paste a failing example and ask the agent to reproduce
  it, explain the cause and test a fix.
- **Prepare a pull request.** Ask the agent to change code in a connected
  repository, run the relevant tests and open a draft for review.
- **Repeat a check.** Set up an automation to summarize open pull requests
  every Monday or investigate a failure when a webhook arrives. You may
  need an administrator's approval before it can run.

Your team's setup determines which repositories and tools the agent can use.
You can also give it work in Slack or Discord if your team has connected them.

## When should I use Sessions vs the local CLI?

Choose **Sessions** to use your team's tools or keep work running after
you close your laptop. After Nori releases the machine, a conversation
can resume in a fresh workspace without your previous files.

Use the **local Nori CLI** (`nori`) when the agent needs files on your
computer, such as edits you haven't pushed.

From a terminal, `nori cloud` connects to Sessions through `nori-handroll`.
The CLI looks for it at `NORI_HANDROLL_BIN` if set, otherwise on your
`PATH`. If needed, run `nori-handroll login` to sign in and choose your
organization.

## How do I get started?

You'll need access to a Nori organization and permission to use an agent
with a working model connection.

[Sign in to Nori](https://login.norisessions.com/) and select **Chat** in
your organization's dashboard. Describe the task and how to check the
result, or try the [Quickstart](../sessions-quickstart/SKILL.md) to fix a
bug without connecting a repository.
