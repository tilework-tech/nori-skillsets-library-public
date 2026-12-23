---
name: updating-slack-emojis-with-admin
description: Use when helping with Jiro Slack onboarding, checking whether the Jiro emoji pack is missing or outdated, or adding or replacing custom Slack emoji with workspace admin permission. Includes the Jiro GIF pack, read-only comparison, human sign-in, sequential uploads, and verification.
---

<required>
Add these steps to your task tracker:
1. Inspect the requested workspace and pack read-only; report missing, matching, different, and unverified emoji.
2. Obtain permission for the exact named additions or replacements before changing Slack.
3. Check the assets.
4. Open the session browser, help the user sign in, and inventory existing emoji.
5. Upload one emoji and verify it before uploading the rest sequentially.
6. Refresh the inventory and verify every requested name and animation.
7. Report added, skipped, failed, and unresolved emoji.
</required>

## Choose the upload route

Use the signed-in Slack browser interface for an ordinary workspace. A normal
Slack bot cannot upload custom emoji. `nori-slack upload` shares files in channels;
it does not create emoji. Slack's supported `admin.emoji.add` API requires an
Enterprise organization and an appropriately authorized org-installed app.

Read `using-a-web-browser` before opening the shared browser. Use its existing
Chrome and persistent default context through Playwright over CDP. Do not launch
a separate browser or export Slack cookies or tokens.

## Prepare the pack

- Use the user's existing approved assets. Resolve each local path before upload.
- Prefer square transparent GIFs, PNGs, or JPGs under 128 KB. Slack accepts GIFs
  with up to 50 frames. Check the actual files rather than trusting a manifest.
- Use conservative lowercase names with underscores. Preserve approved names.
  A pack prefix such as `jiro_` makes inventory and conflict checks easier.
- Ask before installing missing tools or regenerating artwork.
- Inspect existing names before writing. Skip an existing emoji only when it is
  verified to match, or the user accepts keeping it. Report unresolved conflicts.
- Confirm replacements individually or as a named batch. Upload permission alone
  does not authorize deleting or replacing unrelated emoji.
- For an approved replacement, save the existing image and record its name and
  all direct and transitive aliases first. If any backup cannot be completed, stop. Use that exact row’s delete control and review the confirmation.
  If deletion affects aliases, agree their handling before proceeding. Upload the
  replacement under the same name and restore affected aliases as approved. Stop
  if it fails; restore the saved original and aliases only if that recovery was
  approved. Otherwise report the missing emoji and ask how to recover. Retain
  backups and never delete the next emoji until this one is verified.

## Check the Jiro pack before offering changes

Read `{{skills_dir}}/updating-slack-emojis-with-admin/references/checking-jiro-pack.md` for the bundled
ZIP path, provenance checks, read-only comparison, and onboarding offer.
Do this before changing Slack. Names alone cannot establish artwork freshness.
A campaign invocation or signed-in browser does not authorize any Slack write.

## Sign in with the user

1. Run `nori-browser` and share its resolved live-view URL.
2. Open `https://WORKSPACE.slack.com/customize/emoji`.
3. Let the user sign in. Fill ordinary fields such as their email when requested.
4. If Slack appears stuck on "loading", inspect the visible browser. A CAPTCHA
   can appear below the email field while the page text only says "loading".
5. Ask the user to complete CAPTCHAs and human-only challenges in the live view.
   End the turn during the handoff. Resume after they reply.
6. Have the user enter codes and follow magic links in the browser themselves.
   Never ask for credentials in chat or record them in artifacts.
7. Verify the workspace and signed-in identity on the admin page before uploading.

A mobile live view may make typing difficult. Help with requested text entry.
A six-character confirmation code may use letters despite a "6-digit" label.
Use the visible one-character inputs. Do not assume the code is numeric.

## Upload through the UI

Set the viewport to desktop size, such as 1440×1000, on each Playwright connection.
The narrow admin layout can hide the upload controls. Reconnecting can restore
Chrome's original viewport, so reapply the size when needed.

Write a short Playwright loop for a pack. Keep it sequential. Scope selectors to
the upload modal, because Slack also gives toast notifications `role="dialog"`.
Inspect the live DOM if these observed selectors change:

```js
await page.setViewportSize({ width: 1440, height: 1000 });
await page.getByRole('button', { name: 'Add Custom Emoji', exact: true }).click();
const modal = page.locator('.p-add_emoji_dialog');
await modal.locator('input[type=file]').setInputFiles(absoluteGifPath);
await modal.locator('input[name=name]').fill(emojiName);
const responsePromise = page.waitForResponse(response =>
  new URL(response.url()).pathname.endsWith('/emoji.add'));
await modal.getByRole('button', { name: 'Save', exact: true }).click();
const result = await (await responsePromise).json();
if (!result.ok) throw new Error(`${emojiName}: ${result.error}`);
await modal.waitFor({ state: 'hidden' });
```

Observe the request made by Slack's UI; do not call its undocumented upload
endpoint directly. An HTTP 200 alone does not establish success: check `ok`.
If the response is missing or ambiguous, refresh and inspect that name before
retrying. If Slack reports `error_name_taken`, inspect the existing emoji.
A preceding upload may have succeeded even when the automation timed out.
Stop the batch on an unexplained error. Preserve the completed-name list for resume.

## Verify the result

- Refresh the admin page after the first upload and after the batch. Its count
  and list can remain stale after successful uploads. Do not use a stale list
  to conclude an upload failed or to retry the whole pack.
- Check every requested name, including additional pages or virtualized rows.
  Read-only `emoji.list` is another option if the connection has `emoji:read`.
  An observed admin-list response can also supply names, URLs, and pagination.
- Fetch each uploaded image URL. Verify it loads as the expected format and has
  the intended dimensions. For GIF packs, check frame counts and timing too.
- Slack may re-encode a GIF. Different file bytes alone do not indicate failure.
  When checking fidelity, decode source and hosted GIFs and compare rendered
  frames and durations. Browser `ImageDecoder` supports GIF frame inspection
  when available; normalize RGB under fully transparent pixels before comparison.
- Preview the animated emoji in Slack. If it appears static, check Preferences →
  Accessibility → Automatically play animations in Slack before re-uploading.
- Report exact completion counts and unresolved conflicts. Preserve existing
  emoji outside the approved scope. Leave the signed-in browser running.

## Slack references

https://slack.com/help/articles/206870177-Add-custom-emoji-and-aliases-to-your-workspace
https://slack.com/help/articles/228023907-Manage-animated-images-and-emoji
https://docs.slack.dev/reference/methods/admin.emoji.add/
https://docs.slack.dev/reference/methods/emoji.list/
