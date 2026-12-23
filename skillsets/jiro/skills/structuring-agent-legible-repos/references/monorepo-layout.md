# Worked Layout: A Top-Level Workspace Repo

This layout fits a team that works across many independent product repos. A thin
workspace repo sits above them and holds only durable, cross-repo knowledge. A
single repo can use the same tiers with the product code in place of sub-repos.

## Progressive disclosure tiers

An agent reads the minimum to orient, then follows pointers only as deep as the
task needs.

| Tier | Files | Job |
|------|-------|-----|
| 0 | Root `AGENTS.md`, with `CLAUDE.md` and `GEMINI.md` mirroring it | Index. Opens with "This is the table of contents, not the encyclopedia." |
| 1 | `ARCHITECTURE.md` | System diagram and service boundaries. Each boundary ends in a "Details:" link instead of inlining internals. |
| 2 | `docs/` with `docs/docs.md` as its index | Purpose-based directories (for example specs, operating procedures, an infrastructure catalog) plus cached references. |
| 3 | Per-repo `AGENTS.md`, `README.md`, `docs.md` | Repo-local detail, owned by each repo, including the close-the-loop verification steps. |

If you generate `llms.txt` or `llms-full.txt` from the docs tree, generate it from
these same files so agents see the same structure humans do.

## Root file shape

Keep the root file to orientation and pointers:

1. One line stating it is a table of contents, plus a note on what the repo backs up.
2. **Organization**: who the team is and a one-line summary of each product.
3. **Workspace layout**: a table of directory, language, and runtime.
4. **CLIs and cloud services**: a table of tool, scope, and notes. Point to an
   infrastructure doc for credentials and domains instead of inlining them.
5. **Key references**: the cached upstream docs and the command that refreshes them.
6. **Deeper documentation**: links to `ARCHITECTURE.md`, `docs/`, and per-repo docs.

## Cached external references

Store upstream `llms.txt` and full-docs bundles verbatim in `docs/references/`.
Index them in `docs/references/README.md` with file, source URL, and description.
Refresh them with one command, for example `just update-refs`, that runs a script
holding a map of file to URL and fetches each verbatim. Mark the directory as not
maintained by the team. Agents get offline, in-context vendor docs without a web
search.

## What the workspace repo tracks

Use an allowlist `.gitignore` so new top-level directories are ignored by default:

```gitignore
# Ignore every top-level directory by default
/*/
# Then track only the workspace-owned directories
!/docs/
!/scripts/
!/tools/
!/.github/
# Scratch space
/.local/
```

Loose root files (`AGENTS.md`, `ARCHITECTURE.md`, `justfile`) stay tracked.

The workspace repo tracks durable, repo-shaped knowledge: architecture,
infrastructure, specs, references, and build scripts. It does not track:

- **Sub-repos.** Each product repo is its own git repo.
- **Per-workstream agent context.** Skills, playbooks, personas, and harness
  directories such as `.claude/` and `.codex/` change with whatever skillset is
  active. Install them from a skillset or package manager at setup time instead of
  committing them. If a tool writes managed blocks into a tracked root file, treat
  those blocks as generated and own only the human-authored text around them.
- **Scratch.** `.local/` holds throwaway work.

## Docs gardening for the workspace repo

Run gardening as scheduled agent runs outside the repo, not as repo code. A proven
split:

- **References (weekly, Monday)**: run the refresh command, commit the generated
  diff verbatim, and add a second focused commit only when an upstream change must
  flow into the team's own docs. Report breaking changes first.
- **Internal freshness (weekly, Friday)**: one subagent per root doc tests whether
  its claims still hold against the current code and links. Fix only what is
  stale, misleading, or broken, one file per commit.

Both runs work on a branch, open a pull request for human review, and report to a
shared channel. Neither commits to the main branch.
