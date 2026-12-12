# Oriane — API and MCP reference (verified 12 Dec 2026)

## Connection
- MCP endpoint: `https://connect.oriane.xyz/mcp`, Bearer key in the `Authorization` header.
- REST base: `https://connect.oriane.xyz`, same auth.
- Key lives in `$HERMES_HOME/.env` as `MCP_ORIANE_API_KEY`; the MCP config references `${MCP_ORIANE_API_KEY}`. Never paste the key into a skill, a report, or memory.
- Wallet: `GET /rest/wallet` -> allowance balance and renewal. Check it before planning a large pull; the allowance is per workspace.

## Cost model — plan every call around it
| Projection | Credits per returned row | What you get |
|---|---|---|
| basic | 2 | id, platform, handle, display name, format, caption, caption language, thumbnail id, publishedAt |
| default | 24 | + views, likes, shares, comments, interactions, engagement rate per views, engagement rate per followers, followers, posts, duration, hashtags, coauthors, mentions |
| full | 48 | + transcript, transcript chunks with timings, frames with timestamps and similarity scores, audio metadata, popular comments, profile bio/location |

- No results = free. Creating an asset = 2 credits.
- **Totals first:** `metadata.pagination.totalCount` is the full matched set, and `aggregations` (totalViewsCount, totalInteractionsCount, engagement totals) are computed over the whole set, not the page. A limit=1 call can tell you the size and total views of a 400-video query.
- Page size 1–100 (default 20). Never page past `totalCount`.

## Endpoints
| Call | Purpose |
|---|---|
| `POST /rest/contents/search` | the core search: filters, projections, sort, pagination |
| `POST /rest/profiles/search` | creator discovery |
| `POST /rest/assets` | create a text or image asset for visual search |
| `GET /rest/workspace`, `GET /rest/wallet`, `GET /rest/wallet/pricing` | context and cost |

## Query surface
Filters: caption, transcript, hashtags, profileHandle, profileBio, audioTitle, audioAuthor, mentions, coauthors, location, platform (instagram/tiktok), format (video/image/carousel), language, publishedAt, viewsCount, interactionsCount, engagementRatePerViews, engagementRatePerFollowers, profileFollowersCount, booleans (audioCopyrighted, hasCoAuthors, hasMentions), visualSimilarity (assetId + minScore).
Text modes: `exactMatch`, `includesExactly` (phrase — use this), `includesFuzzy` (too loose, ~27% false-positive rate in one public test), `excludesExactly`.
Limits: nesting depth ≤2, ≤500 filter values, ≤10 visual-similarity values, up to 10 tabs per session in the app.

## Coverage caveats that change the analysis
- **Date window is the last 3 months** per Oriane's own search documentation. The brief's "~2 years" is not queryable — say so instead of implying a longer horizon.
- Minimum indexed account size: 5,000 followers.
- Indexing lag: up to one week for new posts.
- Transcripts, frames and visual similarity are richer per-video data with their own thresholds (commonly quoted as 5,000 views for transcripts and 20,000 for frames); **the public docs do not state these**, so verify on the first run rather than asserting them.
- Platforms: Instagram, TikTok, YouTube (Shorts included). No platform API — public pages only, opt-out honoured.

## How a search session is designed
1. Research the topic outside Oriane first (names, aliases, hashtags, accounts, visual signatures).
2. One angle per tab; tabs are OR, filters inside a tab are AND.
3. For discovery searches: filter by category vocabulary and performance, **never by hook phrases** — pre-filtering biases the sample and defeats the point.
4. For brand/name searches: no views threshold, no language filter.
5. Never dump raw JSON at the client. Interpret.

## Monthly budget arithmetic
100,000 credits buys ~4,166 default-projection rows, or ~50,000 basic rows. A Pattern Report is designed to cost **under 1,500 credits**: totals + aggregations first (cheap), then 40–60 default rows, then full projection on 10–15 finalists only.
