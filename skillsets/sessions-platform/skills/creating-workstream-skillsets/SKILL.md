---
name: creating-workstream-skillsets
description: Use when a repo, team, or project needs its own agent context beyond the org defaults.
---

<required>
CRITICAL: Add the following steps to your task tracker (TaskCreate, update_plan, or your harness's equivalent; if your harness has none, a markdown checklist in a local task.md file in your scratch directory):

- Fork the org skillset as a starting point: sks fork ${NORI_ORG}/sessions ${NORI_ORG}/<workstream-name>. sks new also works, but it takes no name argument and asks for the name interactively.
- Add repo-specific context to its AGENTS.md and skills under its skills/ directory.
- Publish with sks upload ${NORI_ORG}/<workstream-name>
- On a skillsets v2 org (`nori-sessions config features` shows `"skillsetsV2": true`), use these steps instead of sks fork and sks upload: nori-sessions skillsets pull --name <workstream-name> --dir <scratch-dir>/<workstream-name> (a new name gives an empty folder), add its AGENTS.md and skills/, then nori-sessions skillsets publish --name <workstream-name> --dir <scratch-dir>/<workstream-name>. Publishing needs an org admin.
- Activate it:
  - In Slack: !skillsets switch <workstream-name>
  - As an automation default: Edit the automation on the dashboard's Automations page, or run nori-sessions triggers update --id <id> --skillset <workstream-name>
  - In the org setup script: sks switch commands for specific workspace paths after cloning repos
- If you edited files in ~/org/sessions/ to reference the new workstream, follow the maintaining-org-skillset skill to test and upload.
</required>

<system-note> Workstream skillsets layer on top of the org skillset, they do not replace it. The org skillset at ~/org/ stays active; a workstream at ~/org/workspace/ adds context via directory hierarchy. </system-note>
