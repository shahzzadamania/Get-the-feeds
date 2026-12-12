# Profile Rewrite: Deliverable

Produce this as one page. The owner should be able to approve it in ninety seconds and see exactly what changes.

## 1. Category Decision

| | Current | Proposed | Why |
|---|---|---|---|
| Primary | | | Competitors sharing it: … ; revenue share: … |
| Secondary 1 | | | Backed by service: … |
| Secondary 2 | | | Backed by service: … |

If the recommendation differs from the current primary category, add one line: what we expect to lose if the test fails, and when we revert.

## 2. Keyword Map

| Keyword | Type | Monthly intent | Lives in |
|---|---|---|---|
| | primary | emergency / routine / price / comparison | description sentence 1, service item, post series |

Five primary, ten secondary, ten long-tail. Each row must name the field it goes into; a keyword with no home is deleted.

## 3. Fields

| Field | Before | After | Chars |
|---|---|---|---|
| Name | | | |
| Description | | | 600–750 |
| Services | n items | n items, n with price | |
| Attributes | | | |
| Hours | | | |
| Special hours | | | |
| Booking link | | | |
| Website link | | | + UTM |

## 4. Description

Full text, with the character count and the keyword count printed underneath. Rendered once as the customer will read it, once as the raw string, so nothing gets lost in formatting.

> {600–750 characters}

Characters: {n} / 750. Primary keyword: {keyword} (1 occurrence). Secondary: {keyword} (1). Promotional language: none.

## 5. Services

| # | Service | Description (≤ 120 chars) | Price | Order |
|---|---|---|---|---|

Ordered by revenue, not alphabetically. "From" prices where the final price varies.

## 6. Risk Check

- [ ] Name matches signage, no keywords added
- [ ] Categories the business can actually deliver
- [ ] No prices, offers, or URLs in the description
- [ ] No health outcome claims
- [ ] Hours correct for the local weekend and next 90 days
- [ ] Every service priced or marked "price on request"
- [ ] Booking link resolves to a working page

## 7. Publish and Verify

Change log table: field, timestamp, actor, API result, read-back match. Anything that did not read back correctly is listed as failed, with the error text, not retried silently.
