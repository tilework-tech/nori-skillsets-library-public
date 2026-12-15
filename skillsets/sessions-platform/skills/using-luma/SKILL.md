---
name: using-luma
description: Use to connect a Luma calendar and check event access through nori-luma.
---

# Select the calendar first

Find `luma` in `nori-sessions integrations cli presets`. Check `nori-sessions integrations mcp list --all-scopes` for another connection. Agree on the calendar and who may act as it before setup. Use `{{skills_dir}}/configuring-new-cli/SKILL.md` for scope and installation.

The org preset installs `nori-luma-cli`. Enter the calendar's Developer API key as `LUMA_API_KEY` privately in Integrations. A calendar key requires Luma Plus and covers one calendar. Organization commands require an organization key. Never upgrade scope to work around a refusal.

Check `nori-luma --help` for the installed version’s read-only calendar and identity commands. Verify the calendar ID, name and acting account. If those reads are unavailable, report what remains unverified. Stop if the account differs. Keep guest details private. Confirm event edits, recipients and notifications before sending or changing anything. Read back the event before retrying.
