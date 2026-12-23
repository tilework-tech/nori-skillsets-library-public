---
name: structuring-agent-legible-repos
description: Use when someone wants to set up, restructure, or audit a repo's or monorepo's layout and documentation so it stays high-quality, self-maintaining, and legible to AI coding agents - produces a gap report against an opinionated playbook, a prioritized set of recommendations, and optional scaffolding. To edit a single instruction file, use writing-repo-agent-instructions instead.
---

<required>
CRITICAL: Add the following steps to your task tracker: TaskCreate (claude), update_plan (codex), etc.

1. Pin down the target, the goal, and the deliverable
2. Read the bundled playbook and layout references
3. Survey the repository with a script
4. Fan out subagents to audit each playbook section
5. Write the gap report with prioritized recommendations
6. Get my approval on which recommendations to act on
7. Scaffold only the approved changes on a feature branch
8. Propose docs gardening automations
</required>

# Overview

Make the repo give any agent the minimum context to orient. Then give it one well-known pointer to everything else. An agent cannot use anything it cannot reach from its context window.

This skill applies two bundled references:

- `{{skills_dir}}/structuring-agent-legible-repos/references/playbook.md` - the
  opinionated recommendations, grouped by section.
- `{{skills_dir}}/structuring-agent-legible-repos/references/monorepo-layout.md` -
  a worked layout for a top-level workspace repo that holds many product repos.

Recommend first. If a step changes files, REQUIRE my approval first. Propose a few high-signal recommendations, never a long list of churn.

# 1. Pin down the target, the goal, and the deliverable

Ask me only for what you cannot infer. Ask one question at a time.

- The path: a single repo, a monorepo, or a workspace of many repos.
- The goal: a new layout, a restructure, or an audit of an existing layout.
- The deliverable: a report only, or a report plus scaffolding. The default is a report only.
- The agent harnesses the team uses, such as Claude Code, Codex, Cursor, or Gemini CLI. The harnesses decide which fencing and instruction files apply.
- The human-owned docs. Never let an agent edit them.

# 2. Read the bundled references

Read both reference files in full with the Read tool. Do not work from memory.

# 3. Survey the repository with a script

Write and run one script. Do not explore by hand. Write the findings to one file, for example `.local/agent-legibility-survey.md`. Collect:

- Every agent instruction file (`AGENTS.md`, `CLAUDE.md`, `GEMINI.md`,
  `.cursor/rules/`, `.github/copilot-instructions.md`) with its path and line count.
- Root instruction files that duplicate or contradict each other.
- The documentation tree: its directories, and whether each directory has one purpose and audience.
- Cached external references and the command that refreshes them.
- Generated docs (schemas, CLI help, types) and any CI drift check.
- The `.gitignore` strategy, and what is tracked versus ignored. Use `git ls-files` and `git check-ignore`.
- Committed skills, personas, and other per-workstream agent context.
- The docs with the oldest last commit (`git log -1 --format=%cs -- FILE`).
- The code directories with the most commits in the last 90 days and no nearby docs.
- Existing `CODEOWNERS` entries, harness deny rules, and hooks that protect files.

# 4. Fan out subagents to audit each playbook section

Spawn one subagent per playbook section, in parallel. Give each subagent the survey file, its playbook section text, and the repo path. Ask each subagent to return these fields for every recommendation in its section:

- Status: met, partly met, or missing.
- Evidence: exact `path:line` references.
- The smallest change that meets it.

Tell subagents never to edit files.

# 5. Write the gap report

Write the report to a file. Share its path with me. Use this structure:

1. A one-paragraph summary of how agent-legible the repo is today.
2. The top five recommendations, ranked by value to the team divided by effort.
3. A table of every playbook recommendation with its status and evidence.
4. The recommendations you skip, each with its reason.

Treat the playbook as guidance, not a checklist. If a recommendation does not fit the team, say so and skip it. Mark every "Advanced" item as optional.

# 6. Get my approval

Present the top recommendations. Ask me which ones to act on. Wait for my yes before you change any file.

# 7. Scaffold only the approved changes

Work on a feature branch. Make one commit per recommendation. Use these common scaffolds:

- A root `AGENTS.md` that routes, not explains, plus scoped instruction files. Write them with the `writing-repo-agent-instructions` skill. If that skill is absent, use the root file shape in `references/monorepo-layout.md`, keep the file under about 150 lines, and symlink `CLAUDE.md` and `GEMINI.md` to `AGENTS.md`.
- Purpose-based doc directories with names that fit the project. Give each a short index.
- A one-command reference refresh script. The script writes verbatim snapshots and an index of file, source URL, and description.
- An allowlist `.gitignore` for workspace repos, as shown in
  `references/monorepo-layout.md`.
- Fencing for human-owned docs: an in-file marker, a harness deny rule for each harness the team uses, and a `CODEOWNERS` entry with required review.

Never move or rewrite human-owned docs. Never edit vendored reference snapshots.

# 8. Propose docs gardening automations

Propose recurring gardening runs. Use the gardening types in the playbook's "Self-maintaining docs" section. For each run, state the type, the schedule, the scope, and the reviewer.

If the `gardening-docs` skill is available, point the automations at it. If it is not, write each automation prompt so the agent proposes a few focused fixes as one pull request for human review.

If you write a gardening prompt, REQUIRE it to state that proposing no changes is a valid and desirable outcome. Agents strongly bias toward action and invent low-value edits without it.

Wait for my yes on each automation. Then set it up with the scheduling mechanism the environment provides.
