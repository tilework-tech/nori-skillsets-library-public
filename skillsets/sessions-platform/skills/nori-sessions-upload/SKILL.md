---
name: nori-sessions-upload
description: Use after editing the org sessions skillset when changes need to be uploaded to the org's private registry so future Nori sessions receive them.
---

<required>
- After editing anything in the org sessions skillset, run nori-sessions-upload.sh to publish to the org's private registry. The current session already uses the files on disk; uploading is what makes future sessions receive them.
- Use the wrapper, never sks upload directly. It refuses to run when NORI_ORG is unset, refuses the public registry, and only accepts simple private org slugs.
- The wrapper picks the destination itself. On a skillsets v2 org (`nori-sessions config features` shows `"skillsetsV2": true`) it publishes ~/org/sessions to the org's registrar-v2 through Nori; if ~/org/sessions is missing or was not pulled from registrar-v2 it tells you to run nori-sessions skillsets pull --name sessions --dir ~/org/sessions first. If it reports the skillset is stale, someone saved a newer version: pull again into a fresh folder and reapply your edits. Publishing needs an org admin: in a member's session it fails with 403, so ask for `!admin`.
- If the wrapper exits non-zero, nothing was saved. Report the error; do not fall back to sks upload.
</required>

<system-reminder> During first-run onboarding, upload the completed skillset BEFORE running nori-sessions onboarding complete. </system-reminder>
