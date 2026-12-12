# Tooling: Google Business Profile APIs

What can be automated, what cannot, and how to write changes safely.

## Access Prerequisites

Google gates these APIs. You need:

1. A Google Cloud project with the Business Profile APIs enabled.
2. An approved access request, per project. Approval requires managing a profile that has been verified and active for 60+ days, plus a website for that business.
3. An Organization account for the business.
4. OAuth 2.0 consent with scope `https://www.googleapis.com/auth/business.manage`, unless the integration is read-only.

Approval is not automatic and takes days to weeks. Until a project is approved, everything below degrades to the UI plus `browser_exec` — which is slower but does work, and is why the profile procedures are written to be tool-agnostic.

**Critical for a platform:** you cannot act on many businesses with one credential. Each business owner must grant your account manager access on their profile, or complete OAuth consent themselves. A service account does not work. Design the product around per-client OAuth with a stored refresh token, plus a manager-invitation flow for owners who prefer that.

## API Surface

| Capability | API | Notes |
|---|---|---|
| List accounts and locations | Account Management API, Business Information API (`accounts.locations.list/get/patch`) | Read first; patch only fields you are changing |
| Reviews | Reviews API (`accounts.locations.reviews.list`, `updateReply`, `deleteReply`) | Reply text is the only writable field |
| Posts | Local Posts API (`localPosts.create/patch/list/delete`) | Types: `STANDARD`, `OFFER`, `EVENT`; 1,500-char summary, 58-char offer/event title |
| Media | Media API (`media.create/list/delete`) | Upload after resizing to spec; deletes need the media key |
| Q&A | Questions & Answers API | Owner answers; upvoting is limited |
| Performance | Business Profile Performance API (`fetchMultiDailyMetricsTimeSeries`, `fetchMultiDailyMetricsTimeSeries` variants) | Daily metrics; impressions de-duplicated per user per day |
| Verification | Verifications API | Some methods require the UI; video verification is the common path |
| Notifications | Notifications API | Pub/sub for new reviews and updates, where available |

Quotas are per project and per minute. On `429`, back off exponentially and retry; do not loop. Check the current limits page before designing batch jobs — they change.

## Safe Write Pattern

Every mutation follows the same five steps. Skipping step 5 is how profiles get corrupted.

1. **Read** the current value, full object, not a cached copy.
2. **Diff** against the intended value; print the field-level change.
3. **Validate** locally: character counts, allowed enum values, price format, URL resolves.
4. **Write** with an update mask so only that field changes.
5. **Read back** and compare. Log the before and after with a timestamp into `actions.jsonl`.

Anything that fails validation never reaches the API. Anything that fails the read-back is reverted or escalated; it is never silently retried.

## What the API Cannot Do

- Change the business name freely — name edits are reviewed and often rejected.
- Bypass verification.
- Guarantee a category change sticks; category edits can be reverted by Google.
- Remove a review. You can reply and report; removal is Google's decision.
- Publish a post that violates policy; the API returns a rejection, which must be surfaced to the owner, not swallowed.

## Fallbacks

| Situation | Fallback |
|---|---|
| Project not approved | `browser_exec` against business.google.com, one location at a time, with the same validate-then-verify discipline |
| API write rejected | Surface the exact rejection; try the UI once; if it also fails, escalate with the error text |
| Performance API unavailable | Manual export from the profile's performance tab, monthly |
| Review ingest blocked | Reviews API list, or scrape the public profile page for count/rating/recency only |
| Multi-location | Loop locations under one account; keep a per-location state file so a failure does not re-run the batch |

## Logging and Audit

Maintain `actions.jsonl` per client: `{ts, location_id, actor, action, field, before, after, api_result, verified}`. It is the evidence trail when an owner asks who changed the hours, and it is what makes a rollback possible. Keep it append-only.

## Rate Discipline

- One location at a time; no parallel writes to the same profile.
- Cache reads for the length of a session, never across sessions.
- Batch reads (locations, reviews) rather than looping single gets.
- Treat every write as user-visible within minutes; customers are watching the same profile.
