---
name: handoff
description: Compact the current conversation into a handoff document for another agent to pick up.
argument-hint: "What will the next session be used for?"
---

Write a handoff document summarising the current conversation so a fresh agent can continue the work.

Persist it by pushing it to a git branch, so it survives this machine or session ending. Before writing, ask the user which repo and branch to use. Suggest a default: the current feature branch if the work is on one, otherwise a new `handoff/<slug>` branch in the repo the work happened in. Never push to the default or a protected branch. Save it as `HANDOFF.md` at the repo root, commit, push, and report the repo, branch, and path. If the user declines to push, say plainly that the file will not survive the session.

Include a "suggested skills" section in the document, which suggests skills that the agent should invoke.

Mark anything that will not survive this session as `NOT DURABLE`: unpushed commits, uncommitted changes, running servers, localhost or preview URLs. Approvals given in this conversation do not carry over; the next agent must ask again before deploying, sending, or changing production.

Do not duplicate content already captured in other artifacts (PRDs, plans, ADRs, issues, commits, diffs). Reference them by path or URL instead.

Redact any sensitive information, such as API keys, passwords, or personally identifiable information.

If the user passed arguments, treat them as a description of what the next session will focus on and tailor the doc accordingly.
