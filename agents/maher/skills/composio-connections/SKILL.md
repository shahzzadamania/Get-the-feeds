---
name: composio-connections
description: "Audit, run, and prune Composio connections."
version: 1.1.0
author: Hermes Agent
license: MIT
platforms: [macos, linux]
prerequisites:
  commands: [composio, expect, python3]
metadata:
  hermes:
    tags: [Composio, MCP, Connections, Audit, Cleanup]
    homepage: https://docs.composio.dev
---

# Composio Connections — Audit & Cleanup

## When to Use

- User asks whether their Composio connection/account is healthy or "still connected".
- A Composio toolkit card shows a count the user reads as broken ("it says all active, what's the problem").
- Cleaning up expired/failed/initiated connection records, or selecting which account to target.
- Re-auth is needed: identify the dead record first, then `composio link <toolkit>`.


Inspect and prune the Composio account connections behind the MCP toolkits, via the `composio` CLI (`~/.local/bin/composio`). No REST API needed — the user API key does not scope the connections endpoints.

## Audit

```bash
composio whoami                 # email, org, account_type — proves auth works
composio connections list       # JSON: {toolkit: [{status, word_id, alias}]}
composio connections list --toolkit gmail   # single toolkit
```

Aggregate with Python, never by eye — the JSON is long and counts drift between calls:

```bash
composio connections list > /tmp/conns.json
python3 - <<'EOF'
import json, collections
d = json.load(open('/tmp/conns.json'))
rows = [(tk, c['status'], c['word_id']) for tk, cs in d.items() for c in cs]
act = collections.Counter(t for t, s, _ in rows if s == 'ACTIVE')
print('total', len(rows), '| active', sum(act.values()), '| dead', sum(1 for r in rows if r[1] != 'ACTIVE'))
for tk, s, w in rows:
    if s != 'ACTIVE': print('dead:', tk, s, w)
EOF
```

**Statuses:** `ACTIVE` (usable), `INITIATED` (auth never finished), `EXPIRED` (token lapsed), `FAILED` (auth errored). Anything but `ACTIVE` is a dead record.

## Dashboard vs CLI — reconcile before reporting a problem

The Composio dashboard shows **one card per toolkit with a count of ACTIVE accounts only**; expired/failed records are hidden. So `Instagram — 1 Active` can mean 1 live account among 4 records. The CLI lists every record, which makes healthy accounts look broken.

Always compare per-toolkit ACTIVE counts to the dashboard before claiming a connection issue. A mismatch is usually stale data between calls (accounts flip to ACTIVE on their own) — re-run `connections list` and recount rather than reporting the first pass.

## Remove dead connections

```bash
composio connections remove <word_id | alias | toolkit-slug | ca_...>
```

**This is a TUI prompt and it needs a real TTY.** Piping `y` or `printf 'y\n' |` silently no-ops: exit code 0, nothing removed, no error. `script -q /dev/null` hangs. Use `expect`:

```bash
EXP="<skill_dir>/scripts/remove-connection.exp"   # ~/.hermes/skills/composio-connections/scripts/
chmod +x "$EXP"          # write_file does not set the exec bit; rerun after any edit
for id in brevo_colmar-thon instagram_warner-greg; do "$EXP" "$id"; done
```

The script spawns under a pty, sleeps 4s for the prompt to render, sends `y`, and waits for `Removed`.

Loop one word_id per spawn — do **not** pass several ids to one call, the prompt handles a single account.

**Verify after every batch** (removals fail silently otherwise):

```bash
composio connections list | python3 -c "import json,sys; d=json.load(sys.stdin); r=[(k,c['status'],c['word_id']) for k,v in d.items() for c in v]; print(len(r),'accounts,',sum(1 for x in r if x[1]=='ACTIVE'),'active'); [print('LEFT:',x) for x in r if x[1]!='ACTIVE']"
```

## Connected but every call errors (PROVIDER_ERROR / 403)

A connector can report `connected: true` with `connectionStatus: active` and still fail every tool call, typically `PROVIDER_ERROR ... 403` on a workspace/tenant lookup, because the stored OAuth was bound to a workspace that no longer exists. That is a stale binding, not a broken integration.

```python
manage_connections(action='status', connectors=['<connector>'])
# -> accounts: [{label: '<connector>_<slug>', status: 'pending'|'active', active: bool}, ...]
manage_connections(action='reconnect', connectors=[{'name': '<connector>', 'alias': '<active label>'}], force=True)
```

Then confirm with one read-only call (model list, whoami, folder list) before running the real work.

- Several records per connector is normal. Two `pending` records beside one `active` is the fingerprint of past re-auths; every call goes through the active one, so repair **that label** (`force: true` restarts even a working account).
- The alias to pass is the account's label string from `status` when it has no short alias.
- Confirm the repair with a read-only tool call, not with another attempt at the write or generate that failed.

## Auth header semantics (when you do touch the REST API)

`~/.composio/user_data.json` holds a **user** API key (`uak_...`). It is valid, but only under the right header:

| Header | Key type | Result |
|---|---|---|
| `x-user-api-key` | `uak_...` user key | `200` |
| `x-api-key` | project key (`ak_...`) | `401 APIKey_InvalidAPIKey` on a user key |

A `401` from `x-api-key` is not a broken key. Also: `/api/v1/connectedAccounts` is `410 Gone`, and v3 `/api/v3/connected_accounts` returns `{"items":[]}` with a user key because it has no project/org scope — use the CLI for connection data.

## Running a tool when the Composio MCP is not loaded in Hermes

A healthy Composio connection is not a Hermes tool. `hermes mcp list` can show only unrelated servers while `composio connections list` shows twenty ACTIVE toolkits — then there is no `connectors__*` / MCP tool to call and the CLI is the execution path:

```bash
composio tools list <toolkit> --limit 200        # toolkit is POSITIONAL; there is no --toolkit flag
composio execute <TOOL_SLUG> --get-schema        # print the CLI-facing input schema first
composio execute <TOOL_SLUG> --data '{"fields":"id,username"}'
```

`execute` validates against cached schemas and picks the connected account itself; add `--account <word_id>` when a toolkit has several records. Output is JSON with `successful`, `data`, `logId` — read `data`, not the log line.

**Big results are not in the response.** Past roughly 100k tokens the CLI writes the payload to disk and returns `{"successful":true,"storedInFile":true,"outputFilePath":"/var/folders/.../SOMETHING_OUTPUT_<id>.json","sizeBytes":...}` with `data: null`. Follow that pointer before parsing, or you chase a bogus `'NoneType' object has no attribute 'get'`. A thin wrapper pays for itself across a whole session:

```python
d = json.loads(out[out.find("{"):])
if not d.get("successful"): raise RuntimeError(d.get("error"))
if d.get("storedInFile"):
    d = json.load(open(d["outputFilePath"]))
return d.get("data")
```

CLI output is not always the JSON alone — an upgrade notice can precede it, so slice from the first `{`.

## Which record is which account

When a toolkit has several ACTIVE records and null aliases (mail, social, ads), resolve identity with one cheap read-only call per record instead of asking the user or guessing from the order:

```bash
for a in gmail_a gmail_b gmail_c; do
  composio execute GMAIL_GET_PROFILE --account $a --data '{}'   # -> emailAddress, totals
done
```

Every toolkit has an equivalent identity slug (`*_GET_PROFILE`, `*_WHO_AM_I`, `*_GET_USER_INFO`). Two things fall out of it:

- **Records with identical counts are the same account** re-authorised several times. Reuse one `word_id` for the whole run; do not treat them as separate mailboxes or spread the work across them.
- Pin `--account <word_id>` on every later call. Without it the CLI silently picks one record, which on a multi-mailbox toolkit can be the wrong mailbox.

## Check what a toolkit can actually do before promising the user a capability

Toolkits differ enormously in reach and the name hides it. Enumerate the slugs first, then state what is and is not possible.

- **Instagram is the official Graph API, scoped to the user's own account** — their media, insights, comments, DMs, and posts they are tagged in. There is no search, no public-profile lookup, and no way to read other accounts' posts. "Find me creators/brands/artists on Instagram" cannot be served by this connection: do the discovery on public web/IG pages (see the `uae-fnb-instagram-watch` skill) and use the connection only for what it really owns — the user's own account and DMs sent on their behalf.
- **Proof of life is one read-only call against their identity**, which also tells you which account is actually linked: `composio execute INSTAGRAM_GET_USER_INFO --data '{"fields":"id,username,name,account_type,followers_count,media_count,biography"}'`.
- Say the limitation plainly and offer the one thing the connection can genuinely do (e.g. send the outreach DMs) rather than silently doing the work another way and reporting it as "via your Instagram".
- **Figma is the REST API under friendly names** — roughly 53 slugs, all reads (file JSON, nodes, components, styles, variables, image render and download, design tokens, Tailwind export) plus comments, reactions, dev resources and webhooks. Not one creates or edits a canvas node, so "put this in my file" cannot be served by this connection; writes need Figma's hosted MCP (`use_figma`) or an in-app plugin bridge.
- **Use it as the independent check on a write made elsewhere.** After a Figma MCP or plugin reports placing a node, read the parent back through this different API path — `composio execute FIGMA_GET_FILE_NODES --data '{"file_key":"…","ids":["<parent>"],"depth":1}'` — and confirm name, type and bounds. A tool returning an id is not evidence the node exists where you think.

## Pitfalls

- **Silent no-op removal.** Exit 0 with no output means the TUI never got a TTY. Confirm with a fresh `connections list`; never trust the exit code.
- **`composio dev connected-accounts` has no delete.** It only has `link/list/info/whoami`, and errors with "No developer project configured" outside an initialized project — not a fallback.
- **Toolkit slug ≠ one account.** `remove gmail` on a multi-account toolkit is ambiguous; target the `word_id` (e.g. `gmail_descry-baun`) so you don't delete a live login.
- **Aliases may be null.** `alias: null` is normal; the `word_id` is the stable selector.
- **CLI upgrades prompt inside the TUI** ("Update available: 0.5.0 → 0.6.0"). The `sleep 4` in the expect script absorbs that; don't shorten it.
- **Pruning is irreversible** and revokes the stored token. Confirm the target is `EXPIRED`/`FAILED`/`INITIATED` before removing, and echo the list back to the user first.
- **Composio ≠ Hermes connectors.** Hermes' own `connectors__*` tools are separate; a Composio connection does not make a `connectors__gmail_*` tool available. Check `manage_connections(action='status')` before promising tool access.
- **`composio tools list --toolkit <x>` fails with "Unrecognized flag"** — the toolkit is a positional argument: `composio tools list instagram --limit 200`.
- **Never infer capability from a toolkit name.** Instagram ships ~40 slugs and not one of them searches or reads another account. Enumerate slugs before answering "can you use my X account to …", or you promise discovery the API cannot do.
- **A workspace 403 looks like an outage.** Repair path is `status` → `reconnect(force)` on the active label → one read-only call to confirm; retrying the same failing call reproduces the same error.
