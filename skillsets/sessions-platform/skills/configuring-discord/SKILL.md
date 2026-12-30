---
name: configuring-discord
description: Use for Discord bot installation, server permissions, Message Content intent and personal account linking in Nori.
---

# Check the Discord installation

With access control enabled, installation checks and changes require Nori admin access. Discord app and server permissions are separate. Have the authorized app owner or server admin handle those steps.

## Diagnose first

Run nori-sessions integrations discord-install or select Check again under Integrations → Discord. This only inspects the saved connection. Check the bot, guildId, status and missing even on HTTP success. Keep installation links private.

## Get explicit approval for each change

- discord_not_connected or token_rejected — Have an authorized admin connect or replace the bot token privately in Integrations → Discord. Never put a token in chat or command arguments.
- needs_intent — Follow appSettings.manualSteps under Bot → Privileged Gateway Intents → Message Content Intent. Connecting or running nori-sessions integrations discord-configure can change the intent and default installation settings. Confirm the target first because setup can also save the only server the bot belongs to.
- needs_server — If the bot is absent, have the server admin verify the destination and use the reported installUrl to add or reauthorize it. Without a saved server the bot answers nowhere.
- pick_server or a missing selection — Confirm the exact listed server and ID. nori-sessions integrations set-discord-server --guild-id <guild-id> saves the selection and reconnects.
- missing_permissions — Check View Channels, Send Messages, Send Messages in Threads, Create Public Threads, Create Private Threads, Manage Threads, Manage Channels, Read Message History, Add Reactions and Attach Files. Fix specific gaps without granting Administrator.

Sessions read other channels only where @everyone has View Channel and Read Message History (and Connect, for voice and stage channels) and the bot has them too. On a server that hides its channels behind a role, such as a verified role, few or none qualify. Private channels stay out at every Channel reach setting.

Servers connected before Nori could pin messages show Pin Messages as missing. Only nori-discord pin and unpin need it. Re-authorize when convenient.

Recheck after each fix. Even at ready, verify the intended channel’s overrides and parent read access separately. The report checks channel overrides only for onboarding and automation destinations. From a conversation started in that Discord thread, verify access with {{skills_dir}}/nori-discord/SKILL.md.

## Link a personal account

1. The signed-in member opens Integrations → Discord → Your Discord account → Link my Discord account. Use Link again for an older unconfirmed link. Never ask the person to send you the code.
2. Within 10 minutes of issue, they mention the bot with !link <code> on the configured server. Use a private channel the bot can read when available. A redemption attempt spends the code, even without a mention. A pending request grants nothing.
3. Within 10 minutes of redemption, they return to Nori and check the pending @username and Discord ID. The person must Reject any mismatch. Only they can Confirm a match. Confirmation replaces previous links on either side.
4. Verify the displayed linked ID. On rejection or expiry, start over. A fresh code cancels the old code and pending request.

Members-only mode requires a linked current member in the configured server. Older unconfirmed links still work for member access. Admin-only threads require web confirmation and a current Nori admin or owner role. Even linked admins cannot prompt restricted agents via Discord.
