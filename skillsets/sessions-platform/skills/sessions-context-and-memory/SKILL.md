---
name: sessions-context-and-memory
description: Use when someone asks what Nori remembers or keeps from agent sessions, where to keep instructions or files, what a workspace checkpoint saves and its limits, how to resume after a failed restore, how to search, correct or forget a memory with nori-sessions memories, or what survives release and resume.
---

# Context and memory

Reopen a conversation to finish yesterday's fix. Save a memory to tell
Nori how you like fixes reviewed. Push a branch to give your team the
code.

## What Nori keeps

| Data | What it holds | How long |
|---|---|---|
| Conversation history | Messages in **Chat**, Slack or Discord | Stays after you release the machine |
| Workspace checkpoints | Saved workspace files after agent turns | By default the 50 most recent turns, for up to 7 days; older ones are pruned |
| Memories | Short preferences and lessons | Every revision is kept, even after deletion |
| [Artifacts](../sessions-artifacts-and-outputs/SKILL.md) | Published pages, files, media, static/CRUD sites, editors and their store data | Stays after release (newest 50 versions; 30-day restore after delete) |

The session machine itself is temporary. Anything not in an artifact, a
checkpoint, a pushed branch or another shared location is lost on release.

## Continue where you left off

Open the original conversation in **Chat** and send a follow-up, or choose
**Resume session** if offered. In Slack or Discord, mention the bot again
in the thread after `!done`. Slack also has a `!resume` picker.
Closing a tab lets work continue. Releasing a session frees the machine and keeps the conversation in history.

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

Check the restore notice, branch, commit and working files before you
edit. If only the conversation came back, recover files from your saved
copy first.

## When files cannot be restored

You can still have the conversation when the file restore fails.

| Failure | Web chat | Slack or Discord |
|---|---|---|
| The checkpoint can never be restored (its commit is gone from the remote, or it is damaged or missing) | **Resume without files** or **New session** | Resumes without the files on its own and says why |
| The restore was interrupted ("Couldn't restore your workspace just now") | **Try again** | Reply to try again |
| Nori can no longer access a repository | Check the GitHub app installation, then **Try again** | Same |
| Nothing to resume | **New session** | Start a new thread |

**Resume without files** continues on a fresh workspace. The agent still
has the conversation history.

## Keep files you need

For a Git workspace, keep work inside a repository. Nori saves each
repository separately, including nested repositories, submodule
checkouts and linked worktrees outside the workspace.

| Kept | Skipped |
|---|---|
| Local branches, the checked-out commit, staged and unstaged edits, untracked files | Other ignored files |
| Ignored files under `.worktrees/` and in linked worktrees, such as `.env` | Files outside any repository |
| | Stashes and tags |
| | Build, dependency and cache folders such as `node_modules`, `dist`, `target` and `.venv` |

If the workspace has no Git repositories, Nori can save a file archive.
It can include files like `.env.local` even if listed in `.gitignore`.
Keep secrets out of the workspace.

Checkpoints can fail or exceed the size limit. By default a checkpoint
over 512 MiB is flagged and one over 2 GiB is rejected. Keep large files
in Git remotes or other storage. Checkpoints never push changes to Git.
They move work between cloud machines, not between your terminal and
the cloud. Before release, push important changes to a branch or save the
result in a shared location.

A new chat normally starts without your checkpoint. Where available,
**Fork from here** copies the history through a saved turn and that
turn's workspace into a separate chat. It is offered on any turn whose
checkpoint is still kept, including older turns. Members who can read the
original can fork it even if they can't direct it. Agent permissions still apply.
Forking a web chat only you worked in can start faster from a saved machine snapshot.

## Carry a preference into other conversations

Try “Remember for me that reviews in `acme/api` should list breaking
changes first.” In a new conversation, ask “What do you remember
about my review preferences for `acme/api`?”

Memories are always on; there is no setting to turn them off. Agents
search them at the start of a substantive task and when they change
repository or workflow. They save useful preferences or lessons as
they work. A memory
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
  To undo a bad edit, list the revisions and update with the earlier
  text.

Use project docs for decisions shared across related conversations. Put
rules that must apply every time in repository or organization instructions.
A memory can inform a decision, but current instructions take precedence
and a memory never grants approval.

## Memory fields and limits

| Field | Meaning | Limit |
|---|---|---|
| Content | One fact or lesson | 1200 characters |
| Kind | `preference` or `process` | |
| Person | Set: applies to that member. Empty: whole organization | |
| Repositories | Set: applies only in those repositories. Empty: everywhere | 8 |
| Keywords | Extra search words | 12, each up to 80 characters |
| Capture mode | `automatic` (the agent chose) or `user_requested` | |
| Verified at | Optional time the lesson was confirmed | |

Search returns at most 3 memories ranked by relevance, for a query of up
to 1000 characters. A search without a person skips personal memories.
A search without a repository skips memories limited to repositories,
so use the same repository identity, for example `github.com/acme/api`.
A run with no session-bound credentials also can't read memories.

## Manage memories from the command line

There is no settings page. Ask the agent, or use these commands:

| Command | What it does |
|---|---|
| `nori-sessions memories search --query <text> [--user-email <e>] [--repo <r>]` | Find matching memories |
| `nori-sessions memories add --content <text> --kind preference\|process [--user-email <e>] [--repos <r,...>]` | Save one; omit the person for org-wide |
| `nori-sessions memories get --id <id>` | Read one |
| `nori-sessions memories update --id <id> --expected-revision <n> ...` | Change it; omitted fields stay. `--clear-user` makes it org-wide and `--clear-repos` applies it everywhere |
| `nori-sessions memories revisions --id <id>` | List its revisions |
| `nori-sessions memories delete --id <id> --expected-revision <n>` | Remove it from future searches |
| `nori-sessions memories stats [--days N]` | Usage counts for org admins |

`stats` covers 30 days by default, up to 365. It shows stored memories
by kind, capture mode and scope, never-retrieved memories, empty
searches, who searched and the most-retrieved memories. It records IDs
and counts only, never memory content or search text.

Keep maintained rules, reusable skills and runtime setup in the
organization skillset or instructions, not in memories. Agents don't
save the same fact in both. If the memory service is unavailable, they
don't fall back to the organization skillset.
