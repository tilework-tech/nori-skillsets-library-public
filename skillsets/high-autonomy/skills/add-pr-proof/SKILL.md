---
name: add-pr-proof
description: Use when finishing a change to capture proof it works — a screenshot, recording, terminal capture, or API trace — and post it on the PR for HEAD (or return it directly when there is no PR). Optionally invoked from finishing-a-development-branch.
---

<required>
*CRITICAL* Add the following steps to your task tracker: TaskCreate (claude), update_plan (codex), etc.

1. Find the PR for HEAD and refresh the `gh` token. (§1)
2. Produce proof it works — prefer the repo's own close-the-loop docs, else capture per change type. (§2)
3. Never fabricate; interview me before anything risky. (§3)
4. Deliver it: comment on the PR, or return it to me directly when there is no PR. (§4)
5. Offer to prune old or large proof files from git history. (§5)
</required>

## 1. Find the PR and refresh the token

Run `gh pr view --json number,url` in the repo. There may be no PR — that is fine, the skill still runs and only delivery changes (§4). A long session's cached `gh` token can expire mid-session, so refresh it from the git credential helper and export it for every `gh` call:

```
export GH_TOKEN=$(printf 'protocol=https\nhost=github.com\n\n' | git credential fill | sed -n 's/^password=//p')
```

## 2. Produce the proof

Prefer the repo's own instructions: read AGENTS.md, CLAUDE.md, and README for a "close the loop", verification, demo, or proof section, and follow it, obeying its isolation/credential rules. Only if the repo says nothing usable, capture per change type:

- Frontend / web UI → a Playwright screenshot (a short recording for an interaction). Read and follow the `webapp-testing` skill, drive the real UI, and save to `.local/pr-proof/`.
- Terminal / TUI tool → a terminal capture: `tmux capture-pane -p` for text, or a libghostty image for a rendered frame. Use the TUI puppeteering / TUI capture skills.
- Backend / CLI / API → run the real end-to-end flow and capture its output, its web API traffic, or its request/response logs.

Proof shows the changed behavior actually running, not merely that the code exists. A green test log is acceptable textual proof; a screenshot, recording, or API trace is better.

## 3. When in doubt, interview me

Real or production data, external API calls, credentials, or whether mocks are allowed — STOP and ask me what is permissible before running it. Never fabricate a result to fill the proof.

## 4. Deliver the proof

If there is a PR, post a comment on it. Inline textual proof (command output, test summary, API trace) directly in the body. For an image or recording, do NOT commit it to the PR's own branch (diff noise) and do NOT put it on a public/external host (a private repo would leak). Instead commit it to the repo's long-lived `nori/pr-proofs` branch and embed the `github.com/OWNER/REPO/blob/SHA/PATH?raw=true` URL — that form inline-renders for repo members even on a private repo, because github.com serves it authenticated per viewer (unlike `raw.githubusercontent.com`, which the camo image proxy cannot authenticate to). Use git plumbing with a throwaway index so your working tree and staged changes are untouched:

```
PR=$(gh pr view --json number -q .number)
REPO=$(gh repo view --json nameWithOwner -q .nameWithOwner)
SRC=.local/pr-proof/proof.png                       # the captured image/recording
DEST="pr-$PR/$(date +%s)-$(basename "$SRC")"
git fetch -q origin nori/pr-proofs 2>/dev/null || true
base=$(git rev-parse -q --verify refs/remotes/origin/nori/pr-proofs || true)
blob=$(git hash-object -w "$SRC")
export GIT_INDEX_FILE=$(mktemp -u)                  # temp index; your real index is untouched
[ -n "$base" ] && git read-tree "$base" || git read-tree --empty
git update-index --add --cacheinfo 100644,"$blob","$DEST"
tree=$(git write-tree)
commit=$(git commit-tree "$tree" ${base:+-p "$base"} -m "proof: PR #$PR")
unset GIT_INDEX_FILE
git push -q origin "$commit:refs/heads/nori/pr-proofs"
IMG="https://github.com/$REPO/blob/$commit/$DEST?raw=true"   # embed by immutable SHA
```

Write the comment body (embed the image with `![proof]($IMG)`, plus any inline text proof) to a file, then post it: `gh pr comment "$PR" --body-file COMMENT_FILE`.

If there is no PR, the skill is still valid — return the proof to me on whatever surface we are talking on (for example, upload the file into this chat). If that surface cannot display a file, serve it and share a link. Do not just stop.

## 5. Offer history cleanup (optional)

Proof files accumulate on `nori/pr-proofs`, and every clone of the repo pulls that branch. At the end, offer to prune old or large proof files from its history (for example `git filter-repo` on the paths, then force-push the proofs branch) to keep clones light. Only do this on my explicit go.

# Notes

- `nori/pr-proofs` is never merged, so a proof commit stays reachable by SHA as long as the branch (or another ref) keeps it. Never reference a SHA on a branch that may be deleted.
- Media GitHub renders inline: PNG, JPEG, GIF, WebP, SVG, and MP4, MOV, WebM.
- Keep working artifacts in `.local/pr-proof/` (gitignored scratch).
