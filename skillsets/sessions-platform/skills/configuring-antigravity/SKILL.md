---
name: configuring-antigravity
description: Use to verify a personal Google AI Pro or Ultra subscription for Antigravity in Nori.
---

# Keep the subscription personal

Check `nori-sessions config features` for availability. This is the person's own Antigravity login. Never share it as an org key or substitute Workspace consent. Confirm the account and any verification costs before testing. Use the signed-in Integrations flow.

Inspect `nori-sessions integrations antigravity connect-start --help`. CLI finish requires code and state arguments, so use the private browser flow throughout. The person signs in privately and completes the matching connect-finish exchange before expiry (ten minutes by default). Keep the code, token file and state out of chat and process arguments. Stop if no private flow is available. On 409 let the other sign-in finish. On 503 wait for a warm machine. Start again after expiry. Cancel only your own abandoned flow with `nori-sessions integrations antigravity connect-cancel` to free the machine. Verify the linked account privately and test a minimal authorized turn as that person.
