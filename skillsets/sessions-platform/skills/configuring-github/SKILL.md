---
name: configuring-github
description: Use for GitHub App and PAT routing, missing repository access, workflow refusals and GitHub event checks in Nori.
---

<required>

1. Inspect only the GitHub fields of `nori-sessions onboarding status` for parent management, installation problems and missing repositories. A configured PAT can hide an App warning. Check `nori-sessions config features`. With `multipleGithubAccounts` use `nori-sessions integrations github list` and `nori-sessions integrations github health --account <id>`. Otherwise listing returns 404. Check the onboarding account and `nori-sessions integrations github health`. Confirm read access with `git ls-remote origin HEAD` in the intended checkout. A personal attribution login is separate. Before GitHub writes follow `making-github-prs-user-attributable`. If absent during onboarding, defer writes to the full platform.

   If GitHub rejects this machine's App token with HTTP 401 or `Bad credentials`, run `nori-sessions integrations github refresh` on the affected machine. This updates existing credentials in place and returns status only. In a shell using the managed `GITHUB_TOKEN` directly, run `source "$HOME/.nori/env.d/github.sh"` before retrying. Never print tokens.

   After success retry the failed read, fetch or clone once. Check the clone destination first and preserve existing work. Verify the outcome before repeating any write. Current `nori-git` and noninteractive `gh api <path>` without flags already attempt one refresh. If the tool already retried, the command reports a recent refresh or the retry fails, stop retrying and check the installation. If the command is missing, check the installation and report that the machine needs updated tools.

   Refresh cannot renew personal tokens or grant repository access. For 403, 404 or “Resource not accessible”, check permissions and the repository route. Never switch accounts or credentials to bypass a refusal.

2. For a new installation check installAvailable and warn before replacing a single account. With approval have the managing org admin use the GitHub card or open the one-use URL from `nori-sessions integrations github add-url` privately within ten minutes. A suspended installation needs its GitHub owner. For an uninstalled App use Reinstall after confirming the diagnosis. A 404 alone cannot distinguish these from a wrong account, restricted grant or missing repository.
3. Check agent scope, default and repository routing. For ordinary claims a matching owner PAT takes precedence over a wildcard PAT and the App. Resolve missingWorkspaceRepos in the App installation before provisioning. Verify installed and configured in onboarding status. A shared personal access token acts as its owner. Confirm audience, expiry and minimum repositories and permissions. Use the private integration form. Never put tokens in remotes, shell history or setup. Never silently substitute a PAT for the App.
4. For a workflows refusal check whether the claim is restricted to a PR repository. A pinned PR token is confined to that repository and cannot gain workflow access even with elevation. Stop and offer a separate diff. After migration the starter’s admin role alone cannot authorize workflow edits. For ordinary claims check the organization’s “Allow admin sessions to edit GitHub Actions workflows” setting, admin authorization and accepted installation permissions. A GitHub organization owner must accept any pending permission update. A person can request `!admin` where allowed. After approval source `$HOME/.nori/env.d/github.sh` with the retry. Never recommend reinstalling just for a workflow refusal.
5. Recheck installation status and repository read. Verify the remote branch and PR head after authorized writes. For GitHub event delivery inspect `nori-sessions integrations github-events status`. Use `nori-sessions github-pr publish --help` only for an explicitly requested fix in the PR conversation. Respect the captured head and instruction evidence. Review hooks cannot push.

</required>
