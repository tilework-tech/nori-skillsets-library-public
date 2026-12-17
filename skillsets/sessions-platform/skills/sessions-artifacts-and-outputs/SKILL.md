---
name: sessions-artifacts-and-outputs
description: Use when keeping work beyond a machine's lifetime, publishing or sharing an artifact, checking who can edit it, or recovering a version, source or data. Also use for artifact roles and ownership, agent publishing approval, human_required errors, the nori-sessions artifacts CLI and authoring kit, the nori-artifact.json manifest, the artifact store, integrations in an artifact, comments and Ask agent, full screen links, and artifact limits.
---

# Artifacts and outputs

Use a **preview** to try a running app while its machine is available.
For code others need to build or review, ask for a pushed branch or pull
request. For a report, deck or small interactive tool that people can
reopen at the same link, publish a Nori **artifact**.

A [checkpoint](../sessions-context-and-memory/SKILL.md) can help you
resume work, but it doesn't keep a preview running or give your team
a copy. Save the result before releasing the machine.

An artifact is a page, document or small tool, such as a report, PDF,
chart, dashboard or form. It stays after the session that made it ends.
Each artifact has a title, an owner and a version history. It opens in
the dashboard in a sandboxed frame, under a header that shows its
version, publisher and owner.

Artifacts differ from **Chat Artifacts**: the code blocks, tables, images
and files that a web chat's side panel collects from one conversation.
You can upgrade a chat artifact to an artifact.

Publishing needs configured artifact storage. Seeing **Artifacts** in the
sidebar doesn't mean publishing is available. If you can't find
**Artifacts**, ask an admin to check availability and storage.

## Before an agent publishes

An agent may recommend an artifact for a report, dashboard or tool you
will revisit, share or update. A recommendation is not permission to
publish.

1. The agent checks storage and identifies who is asking.
2. Before it creates the artifact, it confirms the audience with you,
   including everyone who gets editor access automatically.
3. In an ordinary chat, it needs your explicit approval to publish each
   version. Asking for a report doesn't give that approval, and neither
   does a viewer's request for changes. When an editor starts a request
   directly from an artifact (**Ask agent**, **Send to agent** on a
   comment, or `nori.agent.ask`), that request already authorizes editing
   and publishing directly without waiting for publication approval or
   spinning up a preview server.

Keep quick views on the session's preview URL until the session ends.

## Roles

Each person has one role on an artifact. Nori enforces these roles.
Getting your approval is a separate step for the agent.

| Role | Can |
|---|---|
| **Viewer** | Open it, use the page, download a snapshot, request changes through an accessible project coordinator |
| **Commenter** | Also comment, reply and resolve comments |
| **Editor** | Also publish versions, restore or roll back, pull the source, use **Ask agent** and **Send to agent** |
| **Owner** | Also share, transfer ownership and delete |

Any member can create an artifact and owns what they create.
Organization admins and owners have owner access on every artifact,
private ones included. They also see the **Usage** tab.

## Choose who owns the report

Suppose you want a table of launch blockers with a build link and owner
for each. Ask the agent to show it in chat first. Check the links and
remove anything the audience shouldn't see. How you publish matters.

- **Upgrade it yourself** to start private. You own the artifact.
  Organization admins and owners have owner access even to private artifacts.
- **Ask an agent in a shared chat** and you own the new artifact, even
  if someone else started the chat. Nori gives other chat contributors
  in the organization **editor** access at creation. Publishing another
  version won't add them back if removed.
- **Ask a project coordinator** and the project creator owns the new
  artifact. Nori doesn't automatically add chat contributors. Project
  access alone gives no access to the artifact.

In an ordinary conversation the agent acts as whoever sent the current
message, even in a Slack thread someone else started. That person must be
an active member, owns what the agent creates, and must be an editor to
publish a new version. A project coordinator acts as the project creator,
who must have edit access for updates. Agents never inherit an admin's
automatic owner access.

Creation, publishing and store calls need an acting person. Unattended
runs and Discord turns can lack one and get `human_required`. The agent
stops there. Only a signed-in person can start an agent for an artifact,
request access or allow integrations.

## Publish and verify

1. In the web chat's **Chat Artifacts** panel, open the table and choose
   **Upgrade to artifact**. This publishes a Markdown page without
   starting another agent. You can also upgrade code blocks, supported
   images and available files. Some text files become Markdown. A pull
   request link can't be upgraded.
2. Choose **Open artifact**. Check the title, owner and version. Reopen
   it from **Artifacts** and try a build link. Readers still need access
   to the build system.

For a file that exists only on the machine, ask the agent to publish
it while the machine is running. If artifact storage isn't configured,
download the file or save it in a shared repository and ask an admin
about storage.

## Find and open artifacts

**Artifacts** in the sidebar has the tabs **Mine**, **Shared with me** and
**Recently deleted**, plus **Usage** for admins. Each row shows the title,
owner, version, last update and your role. A project's artifacts also
appear on that project's **Artifacts** tab.

The viewer header has **Comments**, a pin toggle, **Ask agent**,
**History**, **Full screen**, **Open in new tab**, **Share** and **More
actions**. **Integrations** appears when the page reads integration data.
Avatars and cursors show who else is viewing.

- **Full screen** covers the screen without reloading. Press **Esc** to
  exit. On iPhone Safari it fills the browser window.
- **Open in new tab** opens the artifact alone at `/a/<id>/full`, with
  **Back to artifact** and **Full screen** controls.
- **Copy full-screen link** copies that address. It still needs sign-in.
  The link opens the bare view; one click on **Full screen** fills the
  screen.

When someone publishes while you have the artifact open, a **New version
available** bar offers **Reload**. Your page is never swapped out on its
own.

## Share or transfer it

In **Share**, check **People with access** and **General access**.
As owner, enter a member's email, choose a role and select **Add**.
You can also give the whole organization a role.

The higher of the individual and organization roles wins. Removing an
individual share still leaves any organization access in place.
**Copy link** grants no access. Only organization members can be added;
you can't share outside the organization.

If you open an artifact that isn't shared with you, you see **Artifact
not available** with **Request access**. The owner gets a notification
that opens the sharing settings. Nori answers the same way whether or not
the artifact exists.

Owners can choose **Transfer** to hand ownership to another member.
The previous owner keeps editor access. If an owner leaves the
organization, ownership passes to **Org admins** and existing shares remain.

## Comment on an artifact

Choose **Comments**, type in **Add a comment** and choose **Comment**. On
an HTML page, opening **Comments** automatically enters point-at-the-page
mode for commenters, editors and owners so you can click a spot to pin
your comment (choose **Stop pointing** or press **Esc** to leave it, or
choose **Point at the page** again later). Commenters, editors and owners
can comment, reply and resolve. A comment never starts an agent and never
changes the artifact.

- Hover a pin to highlight its target. Click it for **Reply**,
  **Resolve** or **Reopen**, **Send to agent** (editors) and **Delete**
  (your own comments, or any as owner).
- When an editor sends a comment to an agent, the comment links to that
  chat (**Open conversation**) and the agent's responses are posted back
  into the comment chain automatically, badged **Agent** and formatted as
  Markdown (agent replies cannot be edited, though the author or owner
  can delete them). Comments update live for open viewers.
- **Show N resolved** brings back resolved comments.
- Press **Shift+C** or use the eye button to hide or show pins. Pins
  never show in full screen.

## Update the same link

With **Ask agent**, an editor describes the change under **What should
change?** and chooses **Send**. **Include your selection** adds text you
selected in the page. A new chat starts and runs as you, with instructions
to make the change and publish directly without waiting for approval or
running a preview server. An editor can also choose **Send to agent** on a
comment; the chat quotes the comment and mirrors the agent's responses
back into the comment thread.

On an artifact in a live project, **Send to** → **The project
coordinator** is an alternative to **A new agent, running as you**. It
acts as the project creator and can publish only if that person has edit
access. When an editor asks the coordinator, it can edit and publish
directly without waiting for approval or running a preview server (or plan
the change if publishing is refused). Even a viewer with project access
can ask the coordinator, which treats a viewer's request as input without
publication approval and plans the change for an editor. Coordinator
publications are never credited to a request.

**A request can finish without publishing.** Open **History**, check
the version marked **Current** and its publisher, then reopen the link
and verify the change. Recheck individual and organization roles in
**Share**. For the launch report, have a reader open the link and
confirm they can see the update.

**Preview** a previous version before choosing **Restore** to change
what everyone sees. Later versions are kept. Nori keeps the newest 50
versions. **More actions** → **Delete** stops the artifact opening for
everyone. Owners and admins can recover it from **Recently deleted** for
30 days; after that it is erased.

## Artifact chats

Chats started from an artifact have the type **Artifact** and open in the
right panel beside it. The open chat is in the page address (`?chat=`).
While an artifact is open, the sidebar lists only its chats: the one that
made it, every chat started from it, and every chat that published a
version. Elsewhere these chats are hidden by default and don't count as
unread; add **Artifact** under the sidebar's **Type** filter to see them.
Drag the side panel's left edge to resize it; double-click to reset.

## Publish from a session terminal

Every command is `nori-sessions artifacts`. After confirming the audience,
create the artifact, check **Share** and set `id` to the returned ID. Run
`publish` only with approval.

```sh
nori-sessions artifacts create --title "Weekly errors"
nori-sessions artifacts publish "$id" --file report.md --note "Week 47"
```

`--file` takes HTML, Markdown, PDF, PNG, JPEG, GIF, WebP, AVIF or SVG.
Markdown renders as a page; raw HTML inside it shows as text. The output
includes the link `/a/<id>`.

For a multi-file tool, a build step or saved data, use the authoring kit,
a Vite template with the artifact SDK, its guide `nori-kit/SDK.md` and a
preview server:

```sh
nori-sessions artifacts create --title "Team tracker" --store
nori-sessions artifacts kit --dir my-tool
cd my-tool && npm install && npm run preview
nori-sessions artifacts publish "$id" --dir dist --note "First version"
```

The preview runs on port 4319 and builds `dist`. A built directory needs
`index.html` at its root and relative URLs only. Publishing from the kit
keeps the kit project (without `node_modules`, dotfiles or the build) as
the version's source. Editors can pull it, so never keep secrets there.
Use `--source <dir>` to keep another directory, or `--no-source`.

To update, pull into a new directory with
`nori-sessions artifacts pull "$id" --dir work`. Check whether you got
source or only the built bundle, and inspect scripts before running them
(`npm install --ignore-scripts`). Build, verify, publish, then check
**History**. For a bundle alone, publish with `--dir work --no-source`.

## What a page can do

Pages run in a sandbox with no network access. Cookies, `localStorage`
and network requests don't work. Nori adds the SDK as `globalThis.nori`:

| SDK | Does |
|---|---|
| `nori.open(url)` / `nori.download(...)` | Open a link or save a file after the viewer confirms |
| `nori.theme` | Follow the viewer's light or dark theme |
| `nori.store` | Read, write and subscribe to the artifact's store |
| `nori.presence` | See who else is viewing |
| `nori.integrations` | Call the viewer's integrations |
| `nori.agent.ask` | Ask an agent for a change after the viewer confirms the text |

`nori-artifact.json` at the build root is the manifest. Nori refuses an
invalid one with `bundle_invalid`.

```json
{
  "schema": 1,
  "title": "Team tracker",
  "store": {
    "collections": {
      "claims": { "read": "viewer", "create": "viewer", "update": "author", "delete": "author" },
      "prefs": { "personal": true }
    }
  },
  "integrations": [{ "name": "linear", "tools": ["list_issues"] }],
  "presets": ["github"],
  "agent": { "ask": true }
}
```

- `store` turns on the store. Each operation takes a minimum role
  (`viewer`, `commenter`, `editor`, `owner`), `author` or `none`; an
  omitted operation is `none`, and `create` can't be `author`.
  `personal: true` gives each viewer private items. A `default` rule
  covers unlisted collections. Rules bind everyone in the page.
- `integrations` lists each remote MCP integration by its connected name
  and the tools the page calls. `presets` allows `github` (REST API on
  `api.github.com`) or `google` (one `*.googleapis.com` host, default
  `www.googleapis.com`). Nori doesn't follow redirects.
- `agent.ask: true` lets the page's buttons send requests to an agent.

## Keep files, source and data separately

- **Published files.** **More actions** → **Download snapshot (zip)**
  saves the current published files. Any role can download one. The
  snapshot excludes the editable source archive and stored data.
- **Editable source.** Editors can use `nori-sessions artifacts pull <id>`
  to retrieve the source saved with a version. If none was kept, they
  get only the built files. Keep a repository copy for future changes.
- **Stored data.** A checklist can keep entries in a separate store.
  Without store rules even viewers can write to it. Restoring the page
  doesn't undo those entries. Back up the data separately.

Give an artifact a store only when people change data in the page: use
`create --store`, `artifacts update <id> --store` or a `store` section in
the manifest. Otherwise store calls fail with `store_not_enabled`. The
store holds collections of JSON items by key. Lists filter only by key
prefix, so put what you filter on first in the key. Open pages receive
authorized changes live. Editor and owner writes from the CLI can bypass
page rules.

## Integrations in an artifact

Integration calls run as the viewer, with the connections their own
sessions get, so each viewer sees their own data.

Before choosing **Allow** in **Allow integrations?**, review the whole
list. Calls use your access and the artifact's code sees the results.
Each viewer decides separately. Consent carries over to new versions with
the same list. If the list changes, Nori asks again.

Nori refuses undeclared calls with `capability_not_declared`. A viewer
without the integration connected gets `credential_missing` and a
**Connect** link; pages should handle that and `consent_denied` with a
clear empty state. Integration calls don't work in the kit preview, so
have a signed-in viewer verify a read in the published artifact. Require
a deliberate action for each write.

## Limits

| Limit | Value |
|---|---|
| Versions kept | Newest 50 |
| Restore window after delete | 30 days |
| Bundle | 50 MB, 2,000 files, 20 MB per file |
| Source kept per version | 20 MB |
| Manifest | 64 KB |
| Publishes | 60 per hour per artifact |
| **Ask agent** requests | 20 per hour per person, across artifacts |
| Store | 100 MB per artifact, 350 KB per item |
| Store calls | 20 reads and 10 writes a second per viewer per artifact |
| Integration calls | 10 a second per viewer per artifact, bursts up to 50 |
| Comments | 4,000 characters each, 5,000 per artifact |

## Commands

Prefix each with `nori-sessions artifacts`. Run
`nori-sessions artifacts --help` for the full list.

| Command | Does |
|---|---|
| `list` | Artifacts you own or that are shared with you |
| `create --title <t> [--project <id>] [--store]` | Create an empty artifact |
| `update <id> [--title] [--description] [--project <id> \| --no-project] [--store]` | Change details |
| `publish <id> (--dir <dir> \| --file <file>) --note <text>` | Publish the next version |
| `versions <id>` / `rollback <id> --to <n>` | List versions or serve an earlier one |
| `pull <id> [--at <n>]` / `export <id>` | Unpack source, or save a version as `.tar.gz` |
| `kit` | Unpack the authoring kit |
| `share <id> --user <email> --role <role>` / `transfer <id> --to <email>` | Share (`--org-role` for everyone) or change owner |
| `request-access <id>` | Ask the owner for access |
| `ask <id> --prompt <text>` | Ask an agent to change it (people only) |
| `store get\|list\|put\|update\|cas\|delete` / `store watch <id>` | Read and write the store, or follow live changes |
| `comments list\|add\|resolve\|reopen <id>` | Read and answer comments |
| `delete <id>` / `restore <id>` | Delete, or restore within 30 days |
| `usage` | Size and store calls per artifact (admins) |

## Troubleshooting

- **"This artifact did not start."** The page didn't connect within 10
  seconds. Check the preview for Content-Security-Policy errors and make
  every URL in the bundle relative.
- **`store_not_enabled`.** Run `artifacts update <id> --store` or add a
  `store` section to the manifest.
- **`human_required`.** Stop. A signed-in person must send the request,
  or check the project creator's access for a coordinator.
- **Can't find a chat about an artifact.** Open the artifact, or add
  **Artifact** under the sidebar's **Type** filter.
