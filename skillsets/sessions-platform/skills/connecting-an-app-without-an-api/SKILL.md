---
name: connecting-an-app-without-an-api
description: Use when the user wants the agent to act on their behalf in a consumer app that has no developer API or API-key page (e.g. Partiful) - the user signs in to their own account in an approved session browser, and the agent reuses that sign-in to do work for them. This is the no-API equivalent of an OAuth "Connect your account" button.
---

<required>
CRITICAL: Add the following steps to your task tracker (TaskCreate, update_plan, or your harness's equivalent; if your harness has none, a markdown checklist in a local task.md file in your scratch directory), then work them in order:

- Research the tool. Confirm that the tool or app does not have a developer API or an MCP server.
  - If it does, confirm with the user to integrate through one of those routes. Mention that this often is more stable and works better.
    - If the user confirms, read {{skills_dir}}/nori-sessions/SKILL.md and fall back to the Changing Runtime Context rules.
  - If it does not, look for existing third party developer tools and clis that wrap the application. Focus your token setup around that cli.
- Follow {{skills_dir}}/getting-access/SKILL.md. Never use a browser to bypass refusal. Confirm the account, intended task and who can drive the session. Other authorized chat writers may control the browser or use the sign-in. Stop if the audience or method is unsuitable.
- With the account owner's approval, open the official sign-in page in the session browser. Verify the origin and let the owner enter credentials privately. End the turn while they sign in.
- When they confirm, verify the account with a read-only check. Use the existing browser for the approved task. Never dump the full browser profile, cookies or unrelated site data.
- Ask separately before retaining access. Explain expiry, recipients and what anyone with access can do. Prefer a supported, narrowly scoped personal connection. For an explicitly approved reusable token use {{skills_dir}}/configuring-custom-env/SKILL.md. Never place credentials in scripts, chat or instructions.
- Verify the result. For temporary access sign out with the owner and remove temporary credentials when finished.
</required>

# Browser handoff

Follow {{skills_dir}}/using-a-web-browser/SKILL.md and use the live view link from nori-browser. Check the login gate before sharing the link with the intended person. A redirect alone cannot establish who has access.

```bash
curl -sS -o /dev/null -w '%{http_code}\n' "$NORI_SESSION_URL/browser/"
# expect a redirect (e.g. 302) to /auth/login
```
