---
name: writing-repo-agent-instructions
description: Use when writing, editing, or tightening a single repository agent instruction file - a root AGENTS.md, CLAUDE.md, GEMINI.md, or a scoped rules file - so it stays a short index of checkable rules. For repo-wide layout, docs gardening, or a documentation audit, use structuring-agent-legible-repos instead.
---

<required>
Add these steps to your task tracker:

1. Read the target file and its neighbors.
2. Make the root AGENTS.md an index.
3. Scope rules to the directories they govern.
4. Apply the writing rules.
5. Verify links, size, and duplication.
</required>

Every line of a root instruction file loads into every context window. Keep it short. Let the agent open detail only when the task needs it.

## 1. Read the target file and its neighbors

Read the file you are changing. Read every other instruction file it overlaps with: `AGENTS.md`, `CLAUDE.md`, `GEMINI.md`, `.cursor/rules/`, and `.github/copilot-instructions.md`. Note contradictions, duplicated facts, and links that do not resolve. Ask me before you delete or move human-owned text.

## 2. Make the root AGENTS.md an index

Keep the root `AGENTS.md` to about 150 lines or fewer. Make it orient and point, never explain. Include only:

- What the project is, in a few sentences, and what the agent should ignore.
- A layout table: each top-level directory, its language or runtime, and its purpose.
- Build, test, and run commands that the manifests do not make obvious.
- Rules that apply everywhere, each with its reason.
- One-line links to deeper docs and scoped instruction files.

Make `AGENTS.md` the canonical file. For agents that read another filename, add a symlink (`ln -s AGENTS.md CLAUDE.md`). Never keep a copy.

## 3. Scope rules to the directories they govern

Put each rule in the `AGENTS.md` nearest the code it governs, such as `server/AGENTS.md`. Agents read the file beside the code they edit. They follow a rule there more reliably than one in a root file or a wiki.

Move task-specific procedures into skills or on-demand docs, and link to them. Do not extend the root file.

## 4. Apply the writing rules

- Point at stable locations: `src/auth/session.ts:42` or a named symbol, not "the session code".
- Write imperative, checkable rules: "Run `pnpm test` before committing", not "testing is important".
- Give each rule its reason. The agent then applies it to cases you did not list.
- Use numbers, not adjectives: "accepts up to 10 MB; returns 413 above that".
- Lead with the non-obvious: hidden constraints and rejected alternatives, not what the code already says.
- Write gotchas symptom-first: "If you see `ECONNRESET`, the pool is exhausted, not the network."
- State each fact once and link to it elsewhere. An agent cannot settle contradictions between two copies.

## 5. Verify links, size, and duplication

- Every relative link and `path:line` reference resolves.
- The root `AGENTS.md` is near the size budget, and every line is relevant to most tasks.
- No fact appears in more than one place.
- Every symlinked filename points at `AGENTS.md`.

Report what moved, what you deleted, and any contradictions left for me to resolve.
