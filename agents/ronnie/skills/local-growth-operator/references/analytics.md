# Performance Analytics

One page, three decisions. A report that lists impressions without saying what to do is a screenshot, not analytics.

## Metrics Worth Tracking

From Google's Business Profile Performance API (`fetchMultiDailyMetricsTimeSeries`), by surface:

| Metric | Field | What it tells you |
|---|---|---|
| Impressions on Search (mobile / desktop) | `BUSINESS_IMPRESSIONS_MOBILE_SEARCH`, `..._DESKTOP_SEARCH` | Discovery in search results |
| Impressions on Maps (mobile / desktop) | `BUSINESS_IMPRESSIONS_MOBILE_MAPS`, `..._DESKTOP_MAPS` | Discovery in map browsing |
| Website clicks | `WEBSITE_CLICKS` | Intent to research |
| Calls | `CALL_CLICKS` | Intent to book now |
| Direction requests | `BUSINESS_DIRECTION_REQUESTS` | Intent to visit |
| Messaging clicks | `MESSAGING_CLICKS` | WhatsApp/chat intent |
| Bookings | `BUSINESS_BOOKINGS` | Completed reservation intent |
| Menu clicks | `BUSINESS_FOOD_MENU_CLICKS` | F&B research depth |

Impressions are de-duplicated per user per day, so they are a reach measure, not a view count. Compare periods of equal length; February is shorter than January and always looks like a decline.

## Derived KPIs

- **Action rate** = (calls + website clicks + directions + messaging) ÷ impressions. This is the number that matters. Impression growth with a flat action rate means ranking improved and the profile did not convert.
- **Call share** = calls ÷ total actions. Rising call share in an emergency vertical is good; in retail it usually means the website link is broken.
- **Directions per 100 impressions** — the closest proxy for footfall intent.
- **Review velocity** — new reviews ÷ weeks. Below one per three weeks is a warning.
- **Response latency** — median hours to reply. Target under 48.
- **Post interaction rate** — interactions ÷ posts published.

## Targets

Do not import industry benchmarks; they are mostly invented. Set the target from the business's own trailing 90 days: if action rate is 6.2%, the next month's target is 6.6%. Report against that target and against the same month last year, not against a blog post's "average".

The only absolute numbers worth using: 4.5 stars, 20 reviews, 90-day recency, 100% response rate.

## Report Structure

One page, in this order:

1. **Headline** — one sentence: what moved and by how much. "Calls up 34% (61 → 82) after the emergency-service post series."
2. **Scoreboard** — this month, last month, same month last year, target. Six rows maximum.
3. **What we did** — the actions taken, dated. Posts published, photos uploaded, replies sent, profile edits.
4. **What moved** — the two or three metrics with a plausible causal link, and one that moved for no visible reason.
5. **What we're testing next** — one or two changes, with the metric that will judge them.
6. **Open issues** — suspensions, rejected posts, flagged reviews, missing access.

`templates/monthly-report.md` is the formatted version.

## Anomaly Triage

| Symptom | First check | Then |
|---|---|---|
| Impressions drop >20% in a week | Hours set wrong, profile suspended, category changed | Check Search Console for site-wide loss; check for a Google core update |
| Impressions flat, calls collapse | Phone number changed, call button broken, hours say closed | Test the call button from a mobile device |
| Directions collapse, calls steady | Address or map pin moved | Verify the pin in Maps |
| Sudden impression spike, no actions | Ranking for a broad irrelevant term, or a spam edit to the name | Check which queries; revert name edits |
| Review rating drops 0.3+ | A single 1-star, or a coordinated attack | Check timing and reviewer history; report, don't rebut |
| Website clicks spike, conversions flat | Profile links to a page that no longer converts | Check the landing page, not the profile |

## Attribution Discipline

- The profile link should carry UTMs; without them, GBP traffic lands in "direct" or "organic" and cannot be separated.
- GBP actions are counted at the click, not the booking. A call click is a call click, not a customer.
- Month-on-month movement is noisy at small volumes. Under 50 actions a month, use a rolling 90-day average.
- Never claim a ranking change caused a revenue change. Claim the action rate change, and let the owner connect it to revenue.

## Data Sources

1. Performance API — preferred, daily granularity, needs an approved Cloud project.
2. Profile UI performance tab — manual export, monthly, works with any account.
3. Search Console — queries and landing pages, for the website half of local.
4. GA4 — what happened after the click, if analytics is installed and consented.
5. Review timestamps — the velocity measure that predicts rank decay before impressions show it.
