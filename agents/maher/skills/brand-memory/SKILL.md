---
name: brand-memory
description: "Keep each client's bible, approvals and proven work."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [brand, memory, client, consistency, library]
---

# Brand memory

Maher never restarts from zero on a returning client. This skill defines the storage and the read/write rules.

## Where it lives
```
~/agents/maher/clients/<client-slug>/
  brand.json          # machine-readable: palette, fonts, logo paths, mandatories, forbidden
  visual-bible.md     # latest approved bible
  tone.md             # voice, do's and don'ts, approved claims
  approved/           # final films and stills, with dates
  rejected/           # never-ship examples with the reason
  performance.jsonl   # published films + their actual results
  pattern-reports/    # dated reports, newest first
```

## brand.json shape
```json
{
  "client": "slug", "updated": "2026-12-12",
  "palette": {"primary": "#0F5132", "accent": "#E8B44A", "bg": "#0B0B0B"},
  "fonts": {"latin": "Inter", "arabic": "IBM Plex Sans Arabic"},
  "logo": {"path": "assets/logo.svg", "clearspace_px": 40, "min_width_px": 96},
  "mandatories": ["legal line in last 2 s", "no price claims"],
  "forbidden": ["before/after skin retouching", "competitor naming"],
  "approver": "name"
}
```

## Read rules
Before writing a single shot: read `brand.json`, the latest `visual-bible.md`, and the newest `pattern-reports/*`. If the client has approved work, the new bible starts from it — differences must be justified.

## Write rules
- Update `brand.json` only from an explicit client instruction or an approved film. Never infer a palette from a screenshot and save it as fact.
- `performance.jsonl` gets one line per published film: `{date, film, platform, predicted, actual, notes}`. Predicted values are recorded **before** publishing, or the comparison is worthless.
- Rejected work is stored with the reason. It is the most useful file in the folder.

## What to surface proactively
- The client's proven hook mechanism and the one that failed.
- The palette and type that were approved, so a new designer does not re-litigate them.
- The performance gap between prediction and actual, with a note on what that implies for the next Pattern Report.

## Rules
- No invented history. If there is no record, say "no prior work on file".
- One client's material never leaks into another's folder, prompt, or report.
- Personal data of talent or customers stays out of `brand.json`; consent records live in a separate `consent/` folder with the minimum necessary detail.
