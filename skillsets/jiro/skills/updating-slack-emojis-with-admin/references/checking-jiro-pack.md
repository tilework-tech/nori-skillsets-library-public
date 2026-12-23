### Bundled Jiro pack

Use `{{skills_dir}}/updating-slack-emojis-with-admin/assets/jiro-emoji.zip`.
It contains the 30 open-outline GIFs and `emoji.json`; `assets/pack.json` records
the source revision and archive SHA-256. This pack needs no private repository,
GitHub credentials, or access to the dev registry. Do not regenerate it or switch
to a closed-outline version as part of installation.

Resolve the installed skill directory, verify the archive against `pack.json`,
and extract it into a task directory inside the session's checkpointed workspace:

```bash
python3 -m zipfile -e "{{skills_dir}}/updating-slack-emojis-with-admin/assets/jiro-emoji.zip" "$PACK_DIR"
```

Set `PACK_DIR` to an absolute task-specific directory first. Read the extracted
`emoji.json`. Each GIF basename is its emoji name. Upload GIFs, not still PNGs.
If the user wants a manual install, share this same ZIP through the runtime's
file-sharing route or a served download; explain its lifetime. Never invent a
public download URL.

## Offer help during Slack onboarding

When asked to help with Slack onboarding, or when an onboarding campaign invokes
this skill, inspect the workspace's existing Jiro emoji if read access exists.
Do not schedule a campaign, poll repeatedly, or contact anyone from this skill.
An absent read permission is an unknown state, not evidence of a missing pack.

Use `emoji.list` through the runtime's approved Slack connection (in Nori, read
`nori-slack` first). If unavailable, use the signed-in browser inventory after
human sign-in. Inspect every entry in `emoji.json`:

- Missing: no entry for the name.
- Matching: the served image matches the bundled GIF, either byte-for-byte or
  after decoding rendered frames and durations.
- Different: decoded artwork or animation differs from the bundled reference.
  Say it differs; only call it older if its provenance establishes that.
- Unverified: the name exists but the image could not be fetched or compared.

Resolve `alias:` entries with cycle detection and keep their relationships.
Names alone do not identify a pack version, and Slack may re-encode images.
Do not label an image outdated merely because its URL or file hash differs.
Write one read-only script for the inventory and image comparisons rather than
making separate manual tool calls for every emoji. Respect rate limits and stop
if permission is denied.

If anything is missing, different, or unverified, offer a short preview and a
named add/replace/leave-unchanged plan. Let the workspace admin decide whether
the supplied pack should replace their custom artwork. A campaign invocation,
installed skill, or signed-in browser is not consent to modify Slack. Obtain
explicit approval for the workspace and exact named batch, including alias
handling and recovery, before the first write. If everything matches, report
that and stop. Do not ask the user to reinstall an already matching pack.
