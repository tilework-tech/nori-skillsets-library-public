---
name: sessions-environments
description: Use when choosing a sandbox, preparing repositories and tools, checking an organization image or finding out why a setup change has not reached a chat.
---

# Environments

Need a tool for one task? Install it on the current machine. To have it
ready for future chats, ask an admin to open **Fleet settings** from
the account menu and choose **Environment**.
The environment determines where work runs and what files and tools it
starts with. Changing the model leaves those choices alone.

## Choose where work runs

Where **Sandbox** is available, compare **Files**, **Connection** and
**Lifetime** for the options your organization has configured. An admin
can also run `nori-sessions fleet get-sandbox-provider`. Only a ready
option can become the default. Existing machines keep their sandbox.

- Hosted fleets can use managed sandboxes such as Modal or Fly Sprites.
  A machine may have a fixed lifetime or sleep between tasks.
- A dedicated deployment can run on AWS EC2. Local installations can
  use Docker containers or sandboxed processes on a shared host.
- On a native self-hosted installation, conversations have separate
  workspaces but share the service account's operating system permissions.

**Connection** describes how traffic reaches the machine. Check
[outbound access](../sessions-security/SKILL.md), storage and isolation
separately with the operator. For a build that needs Docker, try
`docker info` on the target machine before relying on a working daemon.

Under **Machine sizes**, admins choose which sizes to offer.
**Dynamic**, where available, starts small and grows with the work.
If the composer offers `/size`, choose a size before the first message.
A size different from the one kept ready can take longer to start.
Larger machines can incur
[extra usage](../sessions-usage-and-billing/SKILL.md).

## Prepare a repeatable workspace

1. Under **Workspace**, choose **Monorepo** for a repository at the
   workspace root or **Multi-repo** for separate folders. Include only
   repositories intended for the whole workspace. Nori prepares them
   before it knows who will claim the machine.
2. Open **Setup script & tools** and review the current script. Use
   **Edit Setup Script** to change it. In a full setup, Nori runs
   integration installers, clones the workspace repositories, then runs
   the organization script. On shared-host Docker and OS sandboxes, the
   agent receives the organization script as instructions instead.
3. Keep setup noninteractive and safe to repeat. For example, in a
   Node workspace with npm installed, run `npm ci` in the directory
   containing `package-lock.json`. Keep secrets out of scripts and
   generated files. An image can retain them.

## When do changes take effect?

| When | What to expect |
| --- | --- |
| Machine setup | A new machine runs setup or reuses a prepared image. Running chats and machines already waiting may have older tools. |
| A chat claims a machine | Nori supplies the [connections](../sessions-integrations-and-tools/SKILL.md) available to that agent and conversation. Try a new chat after connecting a tool. |
| During a chat | An approved credential request can update the machine or restart the agent to load an MCP server. Open a fresh shell for updated environment variables. |

## Check which setup a chat received

Where supported, Nori saves a prepared machine as an **Org image**.
New machines can reuse that setup. Saving a script change starts a
rebuild. A compatible earlier image can still serve while the build
runs or if it fails. Look for **Built from an earlier setup**.
Rotating a credential used to build the image can prevent reuse.
Check **View history** or run
`nori-sessions fleet org-image` to see which build succeeded.

After the build succeeds, check a newly provisioned machine.
Ask “Show me `node --version` and the result
of `git rev-parse --short HEAD` in the app repository.” If the build
failed, correct the failing step and check the next build. To build
again with the same settings, choose **Rebuild now**. [Restart Fleet](../sessions-fleet-management/SKILL.md)
interrupts everyone.
