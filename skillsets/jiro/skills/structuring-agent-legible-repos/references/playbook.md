# Playbook: An Agent-Legible, Self-Documenting Codebase

Opinionated recommendations for keeping documentation high-quality, fresh, and
legible to both humans and AI coding agents. Treat these as guidance to steer
toward, not a checklist to enforce.

## Structure & scope

- **The root `AGENTS.md` is a table of contents, not an encyclopedia.** It orients
  and points, and never inlines detail. This keeps every context window lean.
- **Grow the instruction set through skills and progressive disclosure, not by
  appending lines to a root file.** Every line in a root file taxes every context
  window. Push specifics into skills and on-demand docs that load only when relevant.
- **Put rules where the agent will actually look.** Use scoped `AGENTS.md` or
  `CLAUDE.md` files in the relevant directory, not a global file or a wiki.
- **Group docs by purpose.** Separate docs into directories with distinct
  audiences and lifecycles, such as design decisions, operating procedures, and
  per-module architecture notes. Choose names that fit the project. Do not force a
  fixed taxonomy.
- **Single source of truth: duplication is divergence.** State each fact once and
  link to it. An agent cannot adjudicate contradictions.
- **Quarantine externally-owned references in a cache** with a one-command refresh
  and a "not maintained by us" banner. This stops contributors from "fixing" vendor
  docs that the next refresh overwrites.

## Code-as-docs

- **Generate everything derivable**: schemas, CLI help, config, types.
  Hand-maintained facts are stale facts.
- **Detect drift in CI** by diffing generated truth against committed docs, as a
  hard gate.
- **Execute your docs so examples cannot lie**: doctest, `cargo test --doc`. A
  rename breaks the build through its own example.
- **Inject code snippets from real, compiled, tested source.** Never paste them.

## Self-maintaining docs (the piece most teams skip)

Run docs gardening agents on scheduled or event triggers. The main types:

- **Freshness**: a recurring pass over hand-written internal docs that flags what
  no longer matches reality.
- **References**: refresh cached upstream docs on a schedule and diff what changed.
- **Programmatic regeneration**: re-derive schemas, CLI help, and types, then open
  the update.
- **Quality checks**: fan out many subagents to spot-check for inconsistencies,
  contradictions, and broken cross-references.
- **New growth**: fan out subagents to find undocumented surface area, prioritizing
  areas with the most recent git churn.
- **Weeding**: fan out subagents over the oldest and stalest docs to recommend
  deletion or rewrite.

**Gardeners recommend; they do not churn.** Every pass produces high-signal pull
requests for a human reviewer, never silent auto-commits. Low signal-to-noise
trains reviewers to rubber-stamp. Half the value is for the human: review surfaces
drift, gaps, and hot spots to maintainers and keeps their mental model fresh.

**If a trigger goes noisy, make "no changes" an explicit option.** Agents bias hard
toward action. A gardener with nothing worth saying will manufacture low-value
edits. State plainly in the prompt that proposing no changes is a valid and
desirable outcome.

Split gardening by concern and schedule. For example, refresh references on
Monday and check internal-doc freshness on Friday. Run each on a branch and send
the result to a channel where the right reviewers see it.

## Close the loop (verification)

- **Treat verification status as first-class, and default new work to unverified.**
  Force agents to prove completion instead of self-declaring it. Each code repo's
  `AGENTS.md` should end with concrete steps for exercising the real application
  end to end: which commands, which ports, which tool to drive it with, and what
  to look for.

## Human-owned docs (slop-free zones)

Some content must stay human-drafted, human-edited, and human-understood. Vital
business logic, the specs that govern it, and core product information are where a
confident-but-wrong agent edit does the most damage, and where the team's own
understanding is the asset. Mark these explicitly off-limits to agents, then fence
them with layered enforcement. Each mechanism trades coverage against reliability:

- **In-file markers plus instruction rules: broad but non-deterministic.** A
  `DO NOT EDIT - human-authored` header (echoing Go's `// Code generated ... DO NOT
  EDIT.` convention) plus a "never modify files matching X" rule in `AGENTS.md`,
  `CLAUDE.md`, or `.cursor/rules`. Works on nearly every harness because it is
  plain text, but a model can ignore it.
- **Harness-enforced blocks: deterministic but narrow.** Claude Code
  `permissions.deny: ["Edit(/docs/specs/**)"]` plus a `PreToolUse` hook that exits
  non-zero on protected paths; Cursor `.cursorignore`; aider `/read-only`; Codex
  sandbox read-only roots. Fully effective, but only on the harness that
  implements it. Most `*ignore` files block reading, not writing. Verify per tool.
- **Git and CI backstop: deterministic and agent-agnostic.** `CODEOWNERS` plus
  required human review on protected paths, plus a CI check that fails when a bot
  author touched them. This is the only fence that holds regardless of which agent
  made the change.

Layer all three: the marker for universal reach, harness deny rules for the tools
you mandate, and the git and CI gate as the catch-all. Terminal, MCP, and
subprocess paths bypass most ignore files, which is why the backstop matters.

## Writing instruction files

Use the `writing-repo-agent-instructions` skill for the rules on writing
`AGENTS.md` and scoped instruction files. If that skill is absent, write
imperative, checkable rules with their reasons, point at stable `path:line`
locations, and keep the root file under about 150 lines.

## Advanced (worth trying, ahead of where most teams are)

- **Use structured formats (JSON) for files that agents both read and write**, to
  prevent clobbering. Markdown keeps human readability for most teams.
- **Keep a short "core beliefs" doc**: a repo constitution of agent-first
  principles, distinct from per-module docs.
