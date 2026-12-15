---
name: using-salesforce
description: Use for any Salesforce work from a Nori session - SOQL queries, reading or changing records, describes, composite and Bulk API 2.0 jobs - through the org's managed Salesforce connection.
---

# Check the relay

Use `nori-sessions integrations salesforce status` to check availability, instance and reauthorization. Verify the intended org with a minimal authorized read through the relay. Keep query results private. Check the record before retrying any write after an ambiguous response.

- Salesforce is reached only through the Nori Salesforce relay. Never sign in to Salesforce from this machine by any other route (`sf` CLI, MCP, browser login, OAuth, a pasted token). Direct traffic risks account freezes. The relay sends requests from Nori’s side.
- The relay is available when both variables are set (they come from `~/.nori/env.d/salesforce.sh`):
  - `NORI_SALESFORCE_RELAY_URL` - stands in for the org's instance URL.
  - `NORI_SALESFORCE_RELAY_TOKEN` - this session's relay token. Send it as `Authorization: Bearer`; it is not a Salesforce token.
- If either is missing, check connection status, claim and agent assignment. Periodic login refresh does not guarantee delivery to an existing machine. Reload the file only if delivered. An org admin connects Salesforce from the Integrations page: $NORI_SESSIONS_URL/integrations#integration-salesforce.
- Requests act as the Salesforce user who connected the org, usually an admin. Creating, updating, or deleting records changes the customer's live CRM: confirm the exact change with the user before any write.

## Calling the REST API

Disable shell tracing. Use only the supplied relay URL and validated REST paths. Never follow redirects with the token.

```bash
sf_api() {
  printf 'Authorization: Bearer %s\n' "$NORI_SALESFORCE_RELAY_TOKEN" |
    curl --disable --silent --show-error --header @- "$@"
}

# API versions
sf_api "$NORI_SALESFORCE_RELAY_URL/services/data/"

# SOQL (follow nextRecordsUrl, a path, for more pages)
sf_api -G "$NORI_SALESFORCE_RELAY_URL/services/data/v62.0/query" \
  --data-urlencode "q=SELECT Id, Name FROM Account ORDER BY CreatedDate DESC LIMIT 10"

# Create a record (after the user confirms)
sf_api -X POST -H 'Content-Type: application/json' \
  -d '{"Name":"Acme"}' \
  "$NORI_SALESFORCE_RELAY_URL/services/data/v62.0/sobjects/Account"
```

jsforce works with the relay URL as its instance URL and the relay token as its access token:

```js
import jsforce from 'jsforce';

const conn = new jsforce.Connection({
  instanceUrl: process.env.NORI_SALESFORCE_RELAY_URL,
  accessToken: process.env.NORI_SALESFORCE_RELAY_TOKEN,
  version: '62.0',
});
const { records } = await conn.query('SELECT Id, Name FROM Account LIMIT 10');
```

Stick to REST calls (`query`, `sobject(...).create/update/destroy`, `describe`, `requestGet/Post`). jsforce's `identity()`, SOAP, Metadata, and Bulk 1.0 APIs are not relayed.

## What the relay allows

- Use `/services/data/` for versions. Supported REST operations under `/services/data/vNN.N/` include query, queryAll, search, sobjects (CRUD, describe, blobs), composite, limits, Tooling API, and Bulk API 2.0 (`jobs/ingest`, `jobs/query`, request bodies up to 32 MiB).
- Refused (403): `/services/oauth2/*` and identity URLs, `/services/apexrest`, SOAP and Metadata (`/services/Soap`), Bulk 1.0 (`/services/async`), anonymous Apex (`tooling/executeAnonymous`, including inside composite requests), and invalid paths. Reject malformed escapes, empty interior segments, `.`, `..` and segments containing slash, backslash, percent or semicolon after decoding. Check pagination paths too. Use SOQL for external IDs that cannot go in a path.

## Errors

| Status | Body | Meaning |
|--------|------|---------|
| 401 | `Unauthorized` | Missing relay token, or this session's claim ended. Reload `~/.nori/env.d/salesforce.sh` if delivered. Stop if still refused. |
| 401 | `salesforce_needs_reauth` | The Salesforce login expired or was revoked. An org admin reconnects it on the Integrations page. |
| 409 | `salesforce_not_connected` | Salesforce was disconnected for the org. |
| 413 | `request_too_large` | Reduce the request body or split the batch. |
| 502 | `salesforce_response_too_large` | Select fewer fields or paginate reads. Verify any write before retrying. |
| 429 | `salesforce_relay_busy` | Eight Salesforce requests are already running for this org. Wait briefly and retry; do not hammer. |
| 502 | `salesforce_refresh_failed`, `salesforce_unreachable` | Check connectivity or refresh status. Reconcile writes before retrying. |

Any other status and body come from Salesforce itself (for example `INVALID_FIELD`, or `REQUEST_LIMIT_EXCEEDED` once the org's daily API allowance is spent).

- The daily API allowance is shared with everything else in the customer's org. Prefer one SOQL query over many record reads, use composite requests to batch, and use Bulk API 2.0 for large exports or imports.
