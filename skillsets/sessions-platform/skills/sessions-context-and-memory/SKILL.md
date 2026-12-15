---
name: sessions-context-and-memory
description: Use when someone asks what Nori remembers, where to keep instructions or files, how to correct a memory, or what survives release and resume.
---

# Context and memory

Reopen a conversation to finish yesterday's fix. Save a memory to tell
Nori how you like fixes reviewed. Push a branch to give your team the
code.

## Continue where you left off

Open the original conversation in **Chat** and send a follow-up, or choose
**Resume session** if offered. Closing a tab lets work continue. Releasing
a session frees the machine and keeps the conversation in history.

The history you can read may be longer than the context the agent gets
when it resumes. Point out any earlier decision it must follow. A useful
first message is “Before editing, check the branch, show me the changed
files and confirm whether the failing test from yesterday is still here.”

What comes back depends on the last successful save.

- Nori can save a **workspace checkpoint** when the agent finishes a
  turn. It restores files up to that point.
  A machine started from a filesystem snapshot can already have the
  workspace in place.
- With conversation history alone, Nori can start in a fresh workspace
  with recent messages. **Resume without files** takes that path. If the
  problem is temporary, choose **Try again** first.
- Check any notice about skipped repositories. Restart servers and
  check dependencies before rerunning tests. A link to a running preview
  can stop working when you release the machine.

## Keep files you need

For a Git workspace, keep work inside a repository. Checkpoints include
local branches, staged and unstaged edits and untracked files. They
normally skip ignored files and build and dependency directories such as
`dist` and `node_modules`. Ignored files in linked worktrees or under
`.worktrees/` can be saved, including `.env` files.

If the workspace has no Git repositories, Nori can save a file archive.
It can include files like `.env.local` even if listed in `.gitignore`.
Keep secrets out of the workspace.

Checkpoints can fail or exceed the size limit. They never push changes
to Git. Before release, push important changes to a branch or save the
result in a shared location.

A new chat normally starts without your checkpoint. Where available,
**Fork from here** copies the history through a saved turn and that
turn's workspace into a separate chat. Members who can read the original
can fork it even if they can't direct it. Agent permissions still apply.

## Carry a preference into other conversations

Try “Remember for me that reviews in `acme/api` should list breaking
changes first.” In a new conversation, ask “What do you remember
about my review preferences for `acme/api`?”

Agents can save useful preferences or lessons as they work. A memory
can apply to one person or the whole organization and to specific
repositories. **Organization members can read, edit and delete even
personal memories.** Keep confidential details out.

- **Find a missing preference.** Ask the agent to include your verified
  email or member ID for personal memories and a matching repository
  for memories limited to repositories. For the example above, use both.
  Search returns up to three matches. Delegated work limited to project
  docs or given no context can't read memories.
- **Correct or forget a preference.** Ask the agent to update or delete
  it. Both require the current revision. If someone changed it, review
  the latest text and reconcile the changes before trying again.
  Deletion removes it from searches but keeps its revision history.

Use project docs for decisions shared across related conversations. Put
rules that must apply every time in repository or organization instructions.
A memory can inform a decision, but current instructions take precedence
and a memory never grants approval.
