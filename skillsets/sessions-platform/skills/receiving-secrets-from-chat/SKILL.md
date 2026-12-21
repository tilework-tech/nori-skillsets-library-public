---
name: receiving-secrets-from-chat
description: Use when a user needs to provide this session with an API key, access token, password, private key, cookie, credential file, or other secret through Slack, Discord, web chat, or another non-terminal conversation. Never ask them to paste or upload a secret into chat.
---

<required>

CRITICAL: Add the following steps to your task tracker (TaskCreate, update_plan, or your harness's equivalent; if your harness has none, a markdown checklist in a local task.md file in your scratch directory), then work them in order:

1. Prefer the signed-in integration form or official provider redirect. Only for a necessary temporary handoff, agree on the minimum fields, lifetime and sender. Anyone able to direct this conversation could read the secret. Never collect Salesforce credentials.

2. Create a private temporary directory with mktemp -d, set umask 077, outside the workspace and serve a write-only form on a session port. Bind submissions to the intended sender with a private, random, short-lived one-use capability. Check the exact expected Origin on submission and reject missing or different origins. Keep the capability out of URLs and logs. Never return submitted data. Accept only the required fields or files, write them atomically without replacing an existing file, and use mode 0600. Accept exactly one successful submission, stop accepting requests immediately afterward, and never log, echo, or place secret values in command arguments.

3. Resolve the public session port URL and verify its login gate before sharing it. An unauthenticated curl must redirect to /auth/login. A preview can admit any signed-in member. Verify requests without the capability fail. If you cannot verify both protections or privately reach the sender, stop.

4. Privately give only that user the resolved URL and separate capability, explain which fields or files to submit, ask them to reply when finished, and end the turn.
<system-reminder> Do not poll. The user cannot see the link until the turn ends. </system-reminder>

5. After the user confirms, verify the submission using metadata only and use the secret from its file. Delete temporary files and invalidate the capability on completion, cancellation or timeout.
<system-reminder> Never send the secret through chat. Keep it on this session machine only, and do not persist it unless the user explicitly requests a separate secure persistence workflow. </system-reminder>

6. Stop the form on success, cancellation or timeout. For approved persistence use a scoped integration. Never put secrets in setup scripts.

</required>

<system-note> This skill only transfers secrets. The calling workflow decides which credential to request, its scope and expiration, and how to verify it. </system-note>
