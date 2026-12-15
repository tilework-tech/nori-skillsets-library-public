---
name: sessions-artifacts-and-outputs
description: Use when keeping work beyond a machine's lifetime, publishing or sharing an artifact, checking who can edit it, or recovering a version, source or data.
---

# Artifacts and outputs

Use a **preview** to try a running app while its machine is available.
For code others need to build or review, ask for a pushed branch or pull
request. For a report, deck or small interactive tool that people can
reopen at the same link, publish a Nori **artifact**.

A [checkpoint](../sessions-context-and-memory/SKILL.md) can help you
resume work, but it doesn't keep a preview running or give your team
a copy. Save the result before releasing the machine.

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

## Share or transfer it

In **Share**, check **People with access** and **General access**.
As owner, enter a member's email, choose a role and select **Add**.

- **Viewer** can use the page and download a snapshot.
- **Commenter** can also leave and resolve comments. A comment alone
  doesn't start an agent.
- **Editor** can also publish, restore versions, retrieve source and
  choose **Send to agent** on a comment.

The higher of the individual and organization roles wins. Removing an
individual share still leaves any organization access in place.
**Copy link** grants no access. Only organization members can be added.
Members without access can choose **Request access**.

Owners can choose **Transfer** to hand ownership to another member.
The previous owner keeps editor access. If an owner leaves the
organization, admins take over and existing shares remain.

## Update the same link

With **Ask agent**, an editor can start a new chat using their access.
On a project artifact, even a viewer with project access can ask the
coordinator. It treats the request as input and still needs any
required approvals. It can publish only if the project creator has
edit access.

**A request can finish without publishing.** Open **History**, check
the version marked **Current** and its publisher, then reopen the link
and verify the change. Recheck individual and organization roles in
**Share**. For the launch report, have a reader open the link and
confirm they can see the update.

**Preview** a previous version before choosing **Restore** to change
what everyone sees. Nori keeps the newest 50 versions. Owners and
admins can recover a deleted artifact from **Recently deleted** for
30 days.

## Keep files, source and data separately

- **Published files.** **More actions** → **Download snapshot (zip)**
  saves the current published files. The snapshot excludes the editable
  source archive and stored data.
- **Editable source.** Editors can use `nori-sessions artifacts pull <id>`
  to retrieve the source saved with a version. If none was kept, they
  get only the built files. Keep a repository copy for future changes.
- **Stored data.** A checklist can keep entries in a separate store.
  Without store rules even viewers can write to it. Restoring the page
  doesn't undo those entries. Back up the data separately.

Before choosing **Allow** for integrations, review the whole list.
Calls use your access and the artifact's code sees the results. Each
viewer decides separately. Consent carries over to new versions with
the same list. If the list changes, Nori asks again.
