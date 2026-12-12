# Local SEO Audit and Website Fixes

The profile earns the impression; the website earns the click and the booking. Audits that only score the profile miss half the system — Whitespark's 2026 work puts "dedicated page per service" at the top of local organic factors, and site signals rising in AI-search visibility.

## Audit Scope

Ten dimensions, scored 0–10, weighted. `scripts/gbp_score.py` computes the profile half from `client.json`; the site half is judged by inspection and recorded in `templates/audit-report.md`.

| # | Dimension | Weight | Pass condition |
|---|---|---|---|
| 1 | Primary category fit | 15 | Matches the local-pack leaders' category for the top keyword |
| 2 | Secondary categories | 5 | 2–4, each backed by a service and a photo/post |
| 3 | Name compliance | 5 | Real-world name only |
| 4 | Description | 8 | 600–750 chars, one primary keyword, no promos/prices |
| 5 | Hours + special hours | 8 | Correct weekend, next 90 days of exceptions entered |
| 6 | Services / products | 8 | Every service, with price or "from" price |
| 7 | Attributes + links | 7 | True attributes, booking link, UTM on website |
| 8 | Photos | 12 | ≥20 owned, ≥4 in last 30 days, cover current |
| 9 | Posts | 10 | ≥4 in last 30 days, mixed types, one CTA each |
| 10 | Reviews | 22 | ≥20 total, ≥4.5, last ≤30 days, 100% replied |

Below 60: rebuild the profile before doing anything else. 60–79: fix the bottom three rows. 80+: move to content and website.

## Site Half

**NAP consistency.** Name, address, phone identical in the header/footer, contact page, schema, and every citation. Phone format is the usual culprit: `+971 4 555 1234` on the page, `04 555 1234` in schema. Build `nap-inconsistencies.csv` with source, field, divergence.

**Structured data.** One `LocalBusiness` block, using the most specific subtype (`Dentist`, `Restaurant`, `HealthClub`, `AutoRepair`, `LodgingBusiness`, `HomeAndConstructionBusiness`, `BeautySalon`, `TravelAgency`, `PestControlService`, `Bakery`). Required: name, address, geo, telephone, url, openingHoursSpecification, image, priceRange, sameAs. Add `areaServed` for service-area businesses. Validate with the Rich Results Test before shipping.

Do not add `aggregateRating` or `review` markup sourced from Google reviews — self-serving review markup is ineligible and can trigger a manual action.

**Service pages.** One page per money service, each with: the service in the H1, a 40–60 word answer to "what is it", price or price range, who it is for, duration, what happens, 2–3 FAQs, a booking CTA, and a real photo. Ten services = ten pages. This is the highest-leverage website work for an SMB.

**Location pages.** For multi-location or service-area businesses: one page per area with the area in the H1 and title, the actual address or coverage statement, local proof (photos, reviews from that area, directions), and internal links to the service pages. No templated doorway pages with the city swapped — that is the classic local penalty.

**Titles and headings.** `{Service} in {Area} | {Business}` — 55–60 characters. H1 mirrors the intent, not the brand. One H1. No keyword repetition.

**Mobile and speed.** Test on a mid-range Android over 4G, not a desktop. The local customer is on a phone, often on mobile data, often in a hurry. Fix the three largest images first; that is usually the whole problem.

**Arabic / Hindi.** If the market needs it, a real `/ar/` tree with `hreflang` pairs (`en-AE`, `ar-AE`), translated by a human, not auto-translated. Half-translated navigation is worse than English-only.

**Search Console.** Verify the domain, submit the sitemap, check the Queries report for local intent terms the site does not have pages for — those become the next content brief.

## Citations

Tier 1, in order of value. Everything else is optional.

**Global:** Google Business Profile, Apple Business Connect, Bing Places, Facebook Page, Instagram business profile.

**UAE:** Yellow Pages UAE, Dubai Chamber directory (if member), HalalBooking/Booking.com for hotels, Zomato/Talabat/Deliveroo for F&B, ServiceMarket/Urban Company for home services, Vezeeta/Okadoc for clinics, Dubizzle Motors for garages.

**India:** Justdial, Sulekha, IndiaMART (B2B), Practo (health), Zomato/Swiggy (F&B), MakeMyTrip/Goibibo (hotels), Urban Company (home services).

Rules: identical NAP, no paid directory packages, no bulk submission to 50 sites. Ten consistent listings beat a hundred stale ones, and inconsistent citations actively hurt.

## Prioritisation

Score each finding on impact (does it affect the local pack, the click, or the booking?) and effort (can it be done today?). Ship in this order:

1. Suspension risks — name, category, fake reviews, AI premises photos.
2. Conversion breaks — wrong hours, dead booking link, broken call button.
3. Profile completeness — services, description, attributes.
4. Review engine — request flow, reply backlog.
5. Service pages and schema.
6. Citations and content.

## Deliverable

`templates/audit-report.md`: score with the ten dimensions, the three critical fixes, the ten-item backlog with impact/effort, and a one-line verdict. The owner should be able to read page one and know what happens next week.
