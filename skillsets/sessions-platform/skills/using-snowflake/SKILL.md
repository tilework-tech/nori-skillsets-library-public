---
name: using-snowflake
description: Use to verify Snowflake account, role and warehouse before running SQL through Nori's snow preset.
---

# Verify the Snowflake connection

Check `nori-sessions integrations cli presets` for `snowflake` and `nori-sessions integrations mcp list --all-scopes` for existing connections. Follow `{{skills_dir}}/configuring-new-cli/SKILL.md` before sharing an account.

The org installer provides `snow` and seeds a missing default connection with `PROGRAMMATIC_ACCESS_TOKEN`. It preserves an existing default stanza. Verify the authenticator. Through the private preset form set account, user and token (the `SNOWFLAKE_CONNECTIONS_DEFAULT_` variables ending in `ACCOUNT`, `USER` and `TOKEN`). Use the intended role and warehouse if needed. Check token role restrictions and effective secondary roles. Check expiry and network policy on refusal. Never print config or tokens.

Get approval before any potentially billable check, including a read that could resume a warehouse. Confirm the installed syntax with `snow connection --help` before using `snow connection test` for the default connection. Compare the account and user. Verify the actual role and warehouse with `SELECT CURRENT_ACCOUNT(), CURRENT_USER(), CURRENT_ROLE(), CURRENT_SECONDARY_ROLES(), CURRENT_WAREHOUSE()` before accessing data. A successful login doesn't grant table access. Confirm paid compute, exports and changes before execution.
