---
name: sessions-quickstart
description: Use when someone wants to run a first task in Nori and check the result without connecting a repository.
---

# Quickstart

Ask a coding agent to find out why a list of delivery times puts 120 minutes
ahead of 5. You'll check the fix against the original input.

## Start a conversation

You'll need access to a coding agent in your Nori organization. The example
uses Node.js in the agent's workspace. You don't need GitHub or Slack.

[Sign in to Nori](https://login.norisessions.com/) and open your organization's
dashboard. Choose **Not now** for optional tools and follow any prompts
to connect a model. If you can't use an agent or its model, ask your
administrator for access.

To leave the setup tour, choose **Skip** then **Skip setup** if offered.
Select **Chat** in the sidebar or **New chat** if you're already in a
conversation.

## Send the task

Paste this message and select the up arrow (**Send message**).

```text
These delivery times should appear shortest first. Run this in Node.js.

console.log([30, 5, 120].sort().join(", "))

Explain what went wrong, fix the sort and run it again. Show me the code
and both outputs. Use only this example. Do not edit any files.
```

**Waiting for a free machine** means the task will start automatically.
If Nori says new sessions are paused and your message didn't run,
resend it once sessions resume.

## Check the result

The first run should print `120, 30, 5`. JavaScript's default sort compares
the numbers as strings, so the first digit of `120` puts it ahead of `30`.

Look for a numeric comparison such as `.sort((a, b) => a - b)` and a second
run that prints `5, 30, 120`. If the reply only predicts the output, ask
the agent to run both versions and show the terminal output.

If Node.js is unavailable, ask the agent to run both versions with another
installed JavaScript runtime, such as Bun.
