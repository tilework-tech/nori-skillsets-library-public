---
name: maintaining-org-skillset
description: Use after editing any file in the org sessions skillset to test and upload changes so future sessions receive them.
---

<required>
CRITICAL: Add the following steps to your task tracker (TaskCreate, update_plan, or your harness's equivalent; if your harness has none, a markdown checklist in a local task.md file in your scratch directory):

- On a skillsets v2 org (`nori-sessions config features` shows `"skillsetsV2": true`), if ~/org/sessions/ does not exist or has no .nori-skillsets-v2-source.json, move any old copy aside and run nori-sessions skillsets pull --name sessions --dir ~/org/sessions first. v2 machines do not keep an editable copy, and the upload wrapper refuses a copy that was not pulled.
- Edit in ~/org/sessions/, the real directory. ~/.nori/profiles/${NORI_ORG}/sessions/ is a symlink to it. Contents: AGENTS.md, skills/, nori.json.
- Test the change. A running agent does not reload instructions mid-conversation — for behavioral changes, start a new chat on the same session machine to confirm the agent interprets the change as intended. For small obvious edits, verifying the file reads correctly is enough.
- If you added a new skill directory under ~/org/sessions/skills/, declare it in ~/org/sessions/nori.json under the skills array with id, name, and description fields.
- Run nori-sessions-upload.sh and confirm it prints success. Future sessions download the updated skillset during provisioning.
</required>

<system-reminder> For the org sessions package, always use nori-sessions-upload.sh, never sks upload directly — the wrapper enforces org-scoped publishing and refuses to publish to the public registry. Other skillsets (e.g. workstream packages) use sks upload directly on v1 orgs, and nori-sessions skillsets publish --name <name> --dir <dir> on skillsets v2 orgs. </system-reminder>
