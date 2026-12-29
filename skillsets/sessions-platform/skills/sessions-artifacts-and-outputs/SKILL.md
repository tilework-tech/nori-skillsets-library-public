---
name: sessions-artifacts-and-outputs
description: Use when keeping work beyond a machine's lifetime, publishing or sharing an artifact, checking who can edit it, or recovering a version, source or data. Also use for artifact roles and ownership, direct agent publishing, automation agent sharing, human_required errors, the nori-sessions artifacts CLI and authoring kit, the nori-artifact.json manifest, the artifact store, integrations in an artifact, comments and Ask agent, full screen links, and artifact limits.
---

# Artifacts and outputs

Nori artifacts are the default for basic asset types and editors (docs/prose/skill editors, image editors, audio editors, videos and video editors, design mockups, reports, PDFs, charts, diagrams, decks, and data tables), static sites, basic CRUD tools that don't need background server updates, and sites updated on a schedule by automations. Use a preview link (/port/<N>/) when an app is more dynamic and needs a running backend server, live dev server, WebSockets, server-side database, or local filesystem writes. For code others need to build or review, ask for a pushed branch or pull request.

A checkpoint (../sessions-context-and-memory/SKILL.md) can help you resume work, but it doesn't keep a preview running or give your team a copy. Save the result before releasing the machine.

An artifact is a page, file, or small interactive tool — such as a report, PDF, image, audio or video clip, design mockup, editor, dashboard, static site, or CRUD form backed by the artifact store. It stays after the session that made it ends. Each artifact has a title, an owner and a version history. It opens in the dashboard in a sandboxed frame, under a header that shows its version, publisher and owner.

Artifacts differ from Chat Artifacts: the code blocks, tables, images and files that a web chat's side panel collects from one conversation. You can upgrade a chat artifact to an artifact.

Publishing needs configured artifact storage. Seeing Artifacts in the sidebar doesn't mean publishing is available. If you can't find Artifacts, ask an admin to check availability and storage.

## How agents publish

For outputs that belong in an artifact, agents publish directly in both 1:1 chats and shared chats, link the artifact on its own line, and report who has access:

1. In a 1:1 or shared chat, the person who sent the turn owns the new artifact, and other org members who contributed to that conversation automatically get editor access at creation (org admins and owners always have owner access). Removing an editor sticks across later versions.
2. When an editor starts a request directly from an artifact (Ask agent, Send to agent on a comment, or nori.agent.ask), the agent edits and publishes directly without spinning up a local preview server.
3. When a viewer or commenter asks a project coordinator for a change, the coordinator plans the change for an editor and doesn't publish on their behalf.
4. When an automation runs on a schedule or webhook, it acts as the agent running it — either that custom agent (agent:<id>) or the organization's default agent (agent:default). Share an existing artifact with that agent as an editor so the automation can keep its store or versions up to date.

Use a session preview URL only for dynamic apps and live dev servers (or as a fallback when artifact storage isn't configured). Any signed-in member of your organization with the link can open a preview, but nobody outside it can, and it stops working when the machine is released. See who can open a running app (../sessions-security/SKILL.md).

## Roles

Each person or shared agent has one role on an artifact. Nori enforces these roles on every read, comment, store call and publish.

| Role | Can |
|---|---|
| Viewer | Open it, use the page, download a snapshot, request changes through an accessible project coordinator |
| Commenter | Also comment, reply and resolve comments |
| Editor | Also publish versions, restore or roll back, pull the source, use Ask agent and Send to agent |
| Owner | Also share, transfer ownership and delete |

Any member can create an artifact and owns what they create. Organization admins and owners have owner access on ordinary artifacts, private ones included. They also see the All and Usage tabs.

Nori can turn on Security for an organization: a managed project with a Security dashboard at /security. While it is on, organization admins and owners have read-only access to the dashboard. The organization's access settings remain at /settings#security.

## Choose who owns the report

Suppose you want a table of launch blockers with a build link and owner for each. Ask the agent to show it in chat first. Check the links and remove anything the audience shouldn't see. How you publish matters.

- Upgrade it yourself to start private. You own the artifact. Organization admins and owners have owner access even to private artifacts.
- Ask an agent in a shared chat and you own the new artifact, even if someone else started the chat. Nori gives other chat contributors in the organization editor access at creation. Publishing another version won't add them back if removed.
- Ask a project coordinator and the project creator owns the new artifact. Nori doesn't automatically add chat contributors. Project access alone gives no access to the artifact.

In an ordinary conversation the agent acts as whoever sent the current message, even in a Slack thread someone else started. That person must be an active member, owns what the agent creates, and must be an editor to publish a new version. A project coordinator acts as the project creator, who must have edit access for updates. An automation run acts as the agent running it — its custom agent (agent:<id>) or the organization's default agent (agent:default) — so automations can own artifacts they create or update artifacts shared with that agent as an editor. Agents never inherit an admin's automatic owner access by default; a session machine gets admin access to artifacts only during an approved !admin window (except on live store streams, and never on an automation turn).

Interactive turns without a signed-in person (such as an unlinked Discord turn) get human_required and stop. Only a signed-in person can start an agent for an artifact, request access or allow integrations.

## Publish and verify

1. In the web chat's Chat Artifacts panel, open the table and choose Upgrade to artifact. This publishes a Markdown page without starting another agent. You can also upgrade code blocks, supported images and available files. Some text files become Markdown. A pull request link can't be upgraded.
2. Choose Open artifact. Check the title, owner and version. Reopen it from Artifacts and try a build link. Readers still need access to the build system.

For a file that exists only on the machine, ask the agent to publish it while the machine is running. If artifact storage isn't configured, download the file or save it in a shared repository and ask an admin about storage.

## Find and open artifacts

Artifacts in the sidebar has the tabs Mine, Shared with me and Recently deleted, plus All and Usage for admins. Each row shows the title, owner, version, last update and your role (omitted on All). To find an artifact, type part of its title, description or owner in Search artifacts beside the tabs. Search covers the tab you have open and doesn't look inside artifacts. A project's artifacts also appear on that project's Artifacts tab.

The viewer header has Comments, a pin toggle, Ask agent, History, Full screen, Open in new tab, Share and More actions. Integrations appears when the page reads integration data. Avatars and cursors show who else is viewing. Each cursor points at the same part of the page for everyone, even if you scrolled elsewhere or use another screen size. On a phone, the viewer shows a slim top bar with the title and version, moves Share, Full screen and Open in new tab into More actions, and opens Chat and Comments in a sheet you pull up from the bottom.

- Full screen covers the screen without reloading. Press Esc to exit. On iPhone Safari it fills the browser window.
- Open in new tab opens the artifact alone at /a/<id>/full, with Back to artifact and Full screen controls.
- Copy full-screen link copies that address. It still needs sign-in. The link opens the bare view; one click on Full screen fills the screen.

When someone publishes while you have the artifact open, a New version available bar offers Reload. Your page is never swapped out on its own.

## Share or transfer it

In Share, check People with access and General access. As owner, enter a member's email, choose a role and select Add. You can also give the whole organization a role.

The higher of the individual and organization roles wins. Removing an individual share still leaves any organization access in place. Copy link grants no access. Only organization members can be added by email.

Can I share an artifact outside my organization? Yes, with a read-only public link once an admin turns on public sharing. In Share → Public link, an admin chooses Enable for organization; then the owner chooses Create public link and copies it. Anyone with the link can view the current version, and the link updates when a new version is published. Public viewers can't comment or use the store or integrations. Reset link replaces the address and Turn off ends public access.

If you open an artifact that isn't shared with you, you see Artifact not available with Request access. The owner gets a notification that opens the sharing settings. Nori answers the same way whether or not the artifact exists.

Owners can choose Transfer to hand ownership to another member. The previous owner keeps editor access. If an owner leaves the organization, ownership passes to Org admins and existing shares remain.

## Comment on an artifact

Choose Comments, type in Add a comment and choose Comment. On an HTML page, opening Comments automatically enters point-at-the-page mode for commenters, editors and owners so you can click a spot to pin your comment (choose Stop pointing or press Esc to leave it, or choose Point at the page again later). Commenters, editors and owners can comment, reply and resolve. A comment never starts an agent and never changes the artifact.

- Hover a pin to highlight its target. Click it for Reply, Resolve or Reopen, Send to agent (editors) and Delete (your own comments, or any as owner).
- When an editor sends a comment to an agent, the comment links to that chat (Open conversation) and the agent's responses are posted back into the comment chain automatically, badged Agent and formatted as Markdown (agent replies cannot be edited, though the author or owner can delete them). Comments update live for open viewers.
- Show N resolved brings back resolved comments.
- Press Shift+C or use the eye button to hide or show pins. Pins never show in full screen.

## Update the same link

With Ask agent, an editor describes what should change and chooses Send. If you selected text on the page first, + Include selection adds it. A new chat starts and runs as you, with instructions to make the change and publish directly without waiting for approval or running a preview server. An editor can also choose Send to agent on a comment; the chat quotes the comment and mirrors the agent's responses back into the comment thread. Once a chat is open beside the artifact, use + Add selection for text or Point to pick an element.

On an artifact in a live project, switch from New agent, which runs as you, to Coordinator. It acts as the project creator and can publish only if that person has edit access. When an editor asks the coordinator, it can edit and publish directly without waiting for approval or running a preview server (or plan the change if publishing is refused). Even a viewer with project access can ask the coordinator, which treats a viewer's request as input without publication approval and plans the change for an editor. Coordinator publications are never credited to a request.

A request can finish without publishing. Open History, check the version marked Current and its publisher, then reopen the link and verify the change. Recheck individual and organization roles in Share. For the launch report, have a reader open the link and confirm they can see the update.

Preview a previous version before choosing Restore to change what everyone sees. Later versions are kept. Nori keeps the newest 50 versions. More actions → Delete stops the artifact opening for everyone. Owners and admins can recover it from Recently deleted for 30 days; after that it is erased.

## Artifact chats

Chats started from an artifact have the type Artifact and open in the right panel beside it. The open chat is in the page address (?chat=). While an artifact is open, the sidebar lists only its chats: the one that made it, every chat started from it, and every chat that published a version. Elsewhere these chats are hidden by default and don't count as unread; turn on Artifacts in the sidebar's Show filter to see them. Drag the side panel's left edge to resize it; double-click to reset.

## Publish from a session terminal

Every command is nori-sessions artifacts. Create the artifact, set id to the returned ID, publish, and report who has access (artifacts shares).

```sh
nori-sessions artifacts create --title "Weekly errors"
nori-sessions artifacts publish "$id" --file report.md --note "Week 47"
```

--file takes HTML, Markdown, PDF, images (PNG, JPEG, GIF, WebP, AVIF, SVG), and audio or video (MP4, WebM, MOV, MP3, WAV, OGG, M4A, AAC, FLAC). Markdown renders as a page; raw HTML inside it shows as text. Audio and video play inline with byte-range seeking. The output includes the link /a/<id>.

For a multi-file tool, a build step or saved data, use the authoring kit, a Vite template with the artifact SDK, its guide nori-kit/SDK.md and a preview server:

```sh
nori-sessions artifacts create --title "Team tracker" --store
nori-sessions artifacts kit --dir my-tool
cd my-tool && npm install && npm run preview
nori-sessions artifacts publish "$id" --dir dist --note "First version"
```

The preview runs on port 4319 and builds dist. A built directory needs index.html at its root and relative URLs only. Publishing from the kit keeps the kit project (without node_modules, dotfiles or the build) as the version's source. Editors can pull it, so never keep secrets there. Use --source <dir> to keep another directory, or --no-source.

To update, pull into a new directory with nori-sessions artifacts pull "$id" --dir work. Check whether you got source or only the built bundle, and inspect scripts before running them (npm install --ignore-scripts). Build, verify, publish, then check History. For a bundle alone, publish with --dir work --no-source.

## What a page can do

Pages run in a sandbox with no network access. Cookies, localStorage and network requests don't work. Nori adds the SDK as globalThis.nori:

| SDK | Does |
|---|---|
| nori.open(url) / nori.download(...) | Open a link or save a file after the viewer confirms |
| nori.theme | Follow the viewer's light or dark theme |
| nori.store | Read, write and subscribe to the artifact's store |
| nori.presence | See who else is viewing |
| nori.integrations | Call the viewer's integrations |
| nori.agent.ask | Ask an agent for a change after the viewer confirms the text |

nori-artifact.json at the build root is the manifest. Nori refuses an invalid one with bundle_invalid.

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

- store turns on the store. Each operation takes a minimum role (viewer, commenter, editor, owner), author or none; an omitted operation is none, and create can't be author. personal: true gives each viewer private items. A default rule covers unlisted collections. Rules bind everyone in the page.
- integrations lists each remote MCP integration by its connected name and the tools the page calls. presets allows github (REST API on api.github.com) or google (one *.googleapis.com host, default www.googleapis.com). Nori doesn't follow redirects.
- agent.ask: true lets the page's buttons send requests to an agent.

## Keep files, source and data separately

- Published files. More actions → Download snapshot (zip) saves the current published files. Any role can download one. The snapshot excludes the editable source archive and stored data.
- Editable source. Editors can use nori-sessions artifacts pull <id> to retrieve the source saved with a version. If none was kept, they get only the built files. Keep a repository copy for future changes.
- Stored data. A checklist can keep entries in a separate store. Without store rules even viewers can write to it. Restoring the page doesn't undo those entries. Back up the data separately.

Give an artifact a store only when people change data in the page: use create --store, artifacts update <id> --store or a store section in the manifest. Otherwise store calls fail with store_not_enabled. The store holds collections of JSON items by key. Lists filter only by key prefix, so put what you filter on first in the key. Open pages receive authorized changes live. Editor and owner writes from the CLI can bypass page rules.

## Integrations in an artifact

Integration calls run as the viewer, with the connections their own sessions get, so each viewer sees their own data.

Before choosing Allow in Allow integrations?, review the whole list. Calls use your access and the artifact's code sees the results. Each viewer decides separately. Consent carries over to new versions with the same list. If the list changes, Nori asks again.

Nori refuses undeclared calls with capability_not_declared. A viewer without the integration connected gets credential_missing and a Connect link; pages should handle that and consent_denied with a clear empty state. Integration calls don't work in the kit preview, so have a signed-in viewer verify a read in the published artifact. Require a deliberate action for each write.

## Limits

| Limit | Value |
|---|---|
| Versions kept | Newest 50 |
| Restore window after delete | 30 days |
| Bundle | 50 MB, 2,000 files, 20 MB per file |
| Source kept per version | 20 MB |
| Manifest | 64 KB |
| Publishes | 60 per hour per artifact |
| Ask agent requests | 20 per hour per person, across artifacts |
| Store | 100 MB per artifact, 350 KB per item |
| Store calls | 20 reads and 10 writes a second per viewer per artifact |
| Integration calls | 10 a second per viewer per artifact, bursts up to 50 |
| Comments | 4,000 characters each, 5,000 per artifact |

## Commands

Prefix each with nori-sessions artifacts. Run nori-sessions artifacts --help for the full list.

| Command | Does |
|---|---|
| list | Artifacts you own or that are shared with you (admins, and sessions in an approved !admin window, see every artifact in the org with --scope all) |
| create --title <t> [--project <id>] [--store] | Create an empty artifact |
| update <id> [--title] [--description] [--project <id> \| --no-project] [--store] | Change details |
| publish <id> (--dir <dir> \| --file <file>) --note <text> | Publish the next version |
| versions <id> / rollback <id> --to <n> | List versions or serve an earlier one |
| pull <id> [--at <n>] / export <id> | Unpack source, or save a version as .tar.gz |
| kit | Unpack the authoring kit |
| share <id> --user <email> --role <role> / transfer <id> --to <email> | Share with a person, an automation agent (--agent <default\|handle>), or everyone (--org-role), or change owner |
| request-access <id> | Ask the owner for access |
| ask <id> --prompt <text> | Ask an agent to change it (people only) |
| store get\|list\|put\|update\|cas\|delete / store watch <id> | Read and write the store, or follow live changes |
| comments list\|add\|resolve\|reopen <id> | Read and answer comments |
| delete <id> / restore <id> | Delete, or restore within 30 days |
| usage | Size and store calls per artifact (admins) |

## Troubleshooting

- "This artifact did not start." The page didn't connect within 10 seconds. Check the preview for Content-Security-Policy errors and make every URL in the bundle relative.
- store_not_enabled. Run artifacts update <id> --store or add a store section to the manifest.
- human_required. Stop. A signed-in person must send the request, or check the project creator's access for a coordinator.
- Can't find a chat about an artifact. Open the artifact, or turn on Artifacts in the sidebar's Show filter.
