---
name: configuring-github
description: Use for GitHub App and PAT routing, missing repository access, workflow refusals and GitHub event checks in Nori.
---

<required>

1. Inspect only the GitHub fields of nori-sessions onboarding status for parent management, installation problems and missing repositories. A configured PAT can hide an App warning. Check nori-sessions config features. With multipleGithubAccounts use nori-sessions integrations github list and nori-sessions integrations github health --account <id>. Otherwise listing returns 404. Check the onboarding account and nori-sessions integrations github health. Confirm read access with git ls-remote origin HEAD in the intended checkout. A personal attribution login is separate. Before GitHub writes follow making-github-prs-user-attributable. If absent during onboarding, defer writes to the full platform.

   If GitHub rejects this machine's App token with HTTP 401 or Bad credentials, run nori-sessions integrations github refresh on the affected machine. This updates existing credentials in place and returns status only. In a shell using the managed GITHUB_TOKEN directly, run source "$HOME/.nori/env.d/github.sh" before retrying. Never print tokens.

   After success retry the failed read, fetch or clone once. Check the clone destination first and preserve existing work. Verify the outcome before repeating any write. Current nori-git and noninteractive gh api <path> without flags already attempt one refresh. If the tool already retried, the command reports a recent refresh or the retry fails, stop retrying and check the installation. If the command is missing, check the installation and report that the machine needs updated tools.

   Refresh cannot renew personal tokens or grant repository access. For 403, 404 or “Resource not accessible”, check permissions and the repository route. Never switch accounts or credentials to bypass a refusal.

2. For a new installation check installAvailable and warn before replacing a single account. With approval have the managing org admin use the GitHub card or open the one-use URL from nori-sessions integrations github add-url privately within ten minutes. A suspended installation needs its GitHub owner. For an uninstalled App use Reinstall after confirming the diagnosis. A 404 alone cannot distinguish these from a wrong account, restricted grant or missing repository.
3. Check agent scope, default and repository routing. For ordinary claims a matching owner PAT takes precedence over a wildcard PAT and the App. Resolve missingWorkspaceRepos in the App installation before provisioning. Verify installed and configured in onboarding status. A shared personal access token acts as its owner. Confirm audience, expiry and minimum repositories and permissions. Use the private integration form. Never put tokens in remotes, shell history or setup. Never silently substitute a PAT for the App.
4. For a workflows refusal check whether the claim is restricted to a PR repository. A pinned PR token is confined to that repository and cannot gain workflow access even with elevation. Stop and offer a separate diff. After migration the starter’s admin role alone cannot authorize workflow edits. For ordinary claims check the organization’s “Allow admin sessions to edit GitHub Actions workflows” setting, admin authorization and accepted installation permissions. A GitHub organization owner must accept any pending permission update. A person can request !admin where allowed. To allow it for every session of one agent, an org admin can choose Workflow files under Integrations → GitHub → Agent permissions. After approval source $HOME/.nori/env.d/github.sh with the retry. Never recommend reinstalling just for a workflow refusal.
5. Recheck installation status and repository read. Verify the remote branch and PR head after authorized writes. For GitHub event delivery inspect nori-sessions integrations github-events status. Use nori-sessions github-pr publish --help only for an explicitly requested fix in the PR conversation. Respect the captured head and instruction evidence. Review hooks cannot push.

</required>

# Permissions by agent

A session missing a permission may run an agent whose GitHub permissions an admin limited, or the org default may be limited. `nori-sessions access github-permissions list` (org admins, with access control on) shows each agent's own set (`null` follows the default), the org default (`null` is Nori's) and what each installation granted. Changing them needs a signed-in admin or an approved `!admin` request. `set` replaces the whole list, so start from the current one. Everyone who can use an agent gets its permissions: confirm the exact change and the audience with an org admin first, and never widen your own agent to get past a refusal.

# Several GitHub accounts

nori-sessions integrations github list answers 404 when several accounts are off for the org; everything above then applies to its one connection. Otherwise it prints { "accounts": [...], "defaultAccountId": ... }. Each account has an id (app-<installationId> or pat-<hex>), accountLogin, kind, scopes ([{"kind":"org"}] every session, [{"kind":"agent","agentId":...}] only those agents, [] none), problem, repositorySelection and repositories. addedBy: "inherited" marks an account managed by the parent org.

Any member can list. Changes need an org admin (dashboard Integrations page, or an approved !admin session):

| Task | CLI |
| --- | --- |
| Add an app account | nori-sessions integrations github add-url --scope org (or agent:<id>,agent:<id>, or none); give the one-use url to an org admin |
| Add a personal access token | nori-sessions integrations github add-pat --pat-file <path> --owners acme,acme-labs [--label <text>] [--scope ...]; get the file via receiving-secrets-from-chat |
| Label or replace a token | label-pat --account <id> --owners acme, replace-pat --account <id> --pat-file <path> |
| Who gets it, default, disconnect, health | set-scope --account <id> --scope org, set-default --account <id>, remove --account <id>, health --account <id> |

- Adding never replaces an account; an org holds at most 20. Warn before someone adds a personal GitHub account: every session allowed it can change the repositories they grant.
- New machines are prepared with only org-wide accounts, so a workspace repository owned by an agent-limited account cannot be cloned then.
- Disconnecting does not uninstall the app on GitHub. Make another account the default before disconnecting the default. With several accounts, delete-github and delete-github-pat refuse; use remove --account <id>.
- Reinstalling an uninstalled app creates a new account; disconnect the old one with remove --account <id>. .github.installationProblem in onboarding status describes only the default account; check each account's problem.
- A labelled PAT covers its owners and wins over the app for them (PR-started sessions still use the app). An unlabelled PAT (owner *) covers every owner and is the primary. Two tokens cannot cover one owner.

## In a session

Run nori-github accounts. If it is missing or prints This machine uses one GitHub token for every repository, git, gh and GITHUB_TOKEN share one token. Otherwise it lists the usable accounts (OWNER, KIND, PRIMARY, STATUS).

- git picks the account by the remote's owner. Owners with no account use the primary.
- gh picks by owner from -R/--repo, GH_REPO, a github.com URL, repos/OWNER/... or orgs/OWNER/... paths, or the cwd's remotes. When it cannot tell (gh api graphql, gh search, gh api /installation/...) it uses the primary; set NORI_GH_ACCOUNT=<owner>. If the starter connected their GitHub account, gh acts as them for app accounts. An app-only endpoint such as /installation/repositories needs the installation token: NORI_GH_PASSTHROUGH=1 GH_TOKEN="$(nori-github token --owner <owner>)" gh api ....
- GITHUB_TOKEN and NORI_GITHUB_TOKEN hold only the primary's token (NORI_GITHUB_PRIMARY_ACCOUNT; usable owners in NORI_GITHUB_ACCOUNTS). For another owner run GITHUB_TOKEN="$(nori-github token --owner <owner>)" <tool>.
- Never run gh auth setup-git or write tokens into ~/.git-credentials or git config.

| Message | Meaning |
| --- | --- |
| nori: this session's agent may not use the GitHub account '<owner>'; ask an org admin | Limited to other agents. Do not work around it with another token. |
| nori: the GitHub account '<owner>' is suspended on GitHub; ask an org admin | A GitHub organization owner must unsuspend the app. |
| nori: ...was uninstalled from the GitHub account '<owner>'; ask an org admin | The app was uninstalled there; reinstall on that account. |
| nori: GitHub rejected the token for the GitHub account '<owner>'; ask an org admin | An org admin must replace the token. |
| nori: no token is available for the GitHub account '<owner>' right now; Nori retries within 45 minutes | Temporary minting failure. |
| nori: no GitHub account is available to this session | No account is allowed for this agent. |
| nori: NORI_GH_ACCOUNT='<x>' names no GitHub account of this session; using the primary | Use an owner from nori-github accounts. |
| nori: this ran as the '<owner>' GitHub account. For another account set NORI_GH_ACCOUNT=<owner>. ... | gh could not tell the owner; rerun with NORI_GH_ACCOUNT. |

A plain Repository not found with no nori: line means no connected account owns the repository or its installation excludes it.
