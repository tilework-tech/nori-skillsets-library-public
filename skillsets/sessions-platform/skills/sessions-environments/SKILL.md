---
name: sessions-environments
description: Use when choosing a sandbox or compute backend (such as Modal or AWS EC2), asking about bring-your-own-cloud or self-hosting, checking fleet setting defaults, preparing repositories and tools, checking an organization image or finding out why a setup change has not reached a chat.
---

# Environments

Need a tool for one task? Install it on the current machine. To have it ready for future chats, ask an admin to open Fleet settings from the account menu and choose Environment. The environment determines where work runs and what files and tools it starts with. Changing the model leaves those choices alone.

## Choose where work runs

Where Sandbox is available, compare Files, Connection and Lifetime for the options your organization has configured. An admin can also run nori-sessions fleet get-sandbox-provider. Only a ready option can become the default. Existing machines keep their sandbox.

| Backend | Where it is used | What to expect |
| --- | --- | --- |
| Modal | Default for hosted fleets | Each conversation gets its own managed sandbox. A machine ends 24 hours after it starts; Nori tries to hand the conversation to a new machine first. Snapshots let a released conversation come back with its files. Live browser view is available. |
| Fly Sprites | Existing hosted fleets | Idle machines sleep and wake on use. Snapshots restore in place. |
| AWS EC2 | Dedicated bring-your-own-cloud deployments | One private EC2 instance per conversation. Machines are recycled, not snapshotted. |
| Docker | Local and dedicated installations | Worker containers on a prepared image and a private network. |

A hosted fleet with no sandbox chosen runs on Modal. AWS EC2 and Docker are chosen when Nori deploys a dedicated installation; they are not options in Sandbox. Other backends appear only where Nori has enabled them for your organization.

- On a native self-hosted installation, conversations have separate workspaces but share the service account's operating system permissions.
- The sandbox is separate from the agent and the model. Changing the sandbox does not change the agent. For example, Codex can run on Modal or in an AWS EC2 deployment.
- Where the local browser bridge is enabled for your organization, any backend can also drive a user's local Chrome browser over an encrypted tunnel through your organization's Nori server, even on backends without a built-in live browser view.

Connection describes how traffic reaches the machine. Check outbound access (../sessions-security/SKILL.md), storage and isolation separately with the operator. For a build that needs Docker, try docker info on the target machine before relying on a working daemon.

Under Machine sizes, admins choose which sizes to offer. On hosted Nori the default is Dynamic, which starts small and grows with the work. If the composer offers /size, choose a size before the first message. A size different from the one kept ready can take longer to start. Larger machines can incur extra usage (../sessions-usage-and-billing/SKILL.md).

## Can Nori run in my own cloud?

Yes. Each hosted organization gets its own single-tenant Nori server at <org>.norisessions.com, and every conversation runs in its own sandbox. For code, credentials and session data inside your own boundary, Nori Enterprise deploys Nori on-prem or into your own AWS, Google Cloud (GCP) or Azure account, for example an AWS VPC with one private EC2 instance per conversation. Nori engineers plan this deployment with you, air-gapped on-prem networks included; it is not a self-serve setting. See <https://noriagentic.com/enterprise-coding-agents-self-hosted>. For network and credential controls, see security (../sessions-security/SKILL.md).

## Fleet settings and defaults

Admins edit these under Settings (Fleet, Environment, Sessions, Security) or with nori-sessions fleet set-settings. Duration flags take milliseconds.

| Setting | Where | Default |
| --- | --- | --- |
| Running conversations | Fleet → Capacity | 5. Maximum 10; your plan can cap it lower. Only owners can raise it. |
| Session inactivity timeout | Fleet → Capacity, --session-inactivity-ms | 60 min (minimum 1 min). The conversation goes idle and picks up on the next message. |
| Automation time limit | --automation-max-run-ms | 6 h (1 min to 24 h). A run still going after this is stopped. |
| Claimed idle timeout | --claimed-idle-timeout-ms | 12 h |
| Ready machine maximum age | --ready-max-age-ms | 4 h |
| Provision timeout | --provision-timeout-ms | 30 min (minimum 1 min) |
| Workspace mode | Environment → Workspace | monorepo or multi |

When provisioning defaults such as the default skillset change, ready machines update before anyone claims them.

## Prepare a repeatable workspace

1. Under Workspace, choose Monorepo for a repository at the workspace root or Multi-repo for separate folders. Include only repositories intended for the whole workspace. Nori prepares them before it knows who will claim the machine.
2. Open Setup script & tools and review the current script. Use Edit Setup Script to change it. In a full setup, Nori runs integration installers, clones the workspace repositories, then runs the organization script. On shared-host Docker and OS sandboxes, the agent receives the organization script as instructions instead.
3. Keep setup noninteractive and safe to repeat. For example, in a Node workspace with npm installed, run npm ci in the directory containing package-lock.json. Keep secrets out of scripts and generated files. An image can retain them.

## When do changes take effect?

| When | What to expect |
| --- | --- |
| Machine setup | A new machine runs setup or reuses a prepared image. Running chats and machines already waiting may have older tools. |
| A chat claims a machine | Nori supplies the connections (../sessions-integrations-and-tools/SKILL.md) available to that agent and conversation. Try a new chat after connecting a tool. |
| During a chat | An approved credential request can update the machine or restart the agent to load an MCP server. Open a fresh shell for updated environment variables. |

## Check which setup a chat received

Where supported, Nori saves a prepared machine as an Org image. New machines can reuse that setup. Saving a script change starts a rebuild. A compatible earlier image can still serve while the build runs or if it fails. Look for Built from an earlier setup. Rotating a credential used to build the image can prevent reuse. Check View history or run nori-sessions fleet org-image to see which build succeeded.

After the build succeeds, check a newly provisioned machine. Ask “Show me node --version and the result of git rev-parse --short HEAD in the app repository.” If the build failed, correct the failing step and check the next build. To build again with the same settings, choose Rebuild now. Restart Fleet (../sessions-fleet-management/SKILL.md) interrupts everyone.
