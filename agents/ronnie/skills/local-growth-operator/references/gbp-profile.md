# Profile Rewrite: Google Business Profile

The profile is the product. In the 2026 ranking-factor survey, profile signals fill most of the local-pack top ten, and the primary category is the single strongest one. Everything here is about getting the right facts into the right field without tripping a policy.

## Field Inventory

| Field | Limit / rule | What good looks like |
|---|---|---|
| Business name | Real-world name only | Exactly the signage. No city, no keyword, no "official". |
| Primary category | One | The category a customer would name if asked "what is this place?" |
| Secondary categories | Fewest that describe the core business | 2–4. Never stack every adjacent category. |
| Description | ≤ 750 chars; 600–750 is the target | What you do, who for, where, what makes it different. No prices, no promotions, no URLs. |
| Services / Products | Item + optional description + price | Every service the business actually sells, with the real price or "from AED X". |
| Attributes | Boolean set | Only what is true: wheelchair access, women-led, halal, parking, Wi-Fi, outdoor seating. |
| Hours | Regular + special hours | Correct for the market's weekend. UAE: Sat–Sun weekend, Friday half-day for many. |
| Special hours | Per date | Ramadan, Eid, India public holidays, school breaks, summer closures. |
| Service area | Up to 20 areas for SABs | Neighbourhoods and emirates/states actually served, not the whole country. |
| Phone / website | One primary each | Local number for the location; landing page, not homepage, when one exists. |
| Booking / menu links | Platform-supported | Direct booking, not a form. Menu for F&B. |
| Photos | See `photos.md` | ≥ 20 owned photos, refreshed monthly. |
| Q&A | Owner-seeded | 5–8 real questions answered by the owner. |

## Procedure

1. **Snapshot the current profile.** Export or capture every field, all photos with dates, all reviews with dates, and the current category set. Completion: a `before` table exists that the after-state can be diffed against.

2. **Audit the category against the local pack.** Search the three most valuable keywords from the brief and record the primary category of each business in the local pack and the top three organic map results. Completion: a list of competitor categories with counts. If the leader's category differs from the client's, that is the first thing to test.

3. **Choose the primary category.** It must describe the core business, not the most searched word. A dental clinic that does orthodontics is "Dentist", not "Orthodontist", unless orthodontics is the majority of revenue. Completion: one sentence justifying the choice, naming the competitors that share it and what changes if it is wrong.

4. **Choose secondaries.** Add only categories the business genuinely serves and can answer questions about. Completion: each secondary has a matching service item and at least one photo or post that supports it.

5. **Build the keyword set.** Run `scripts/keyword_matrix.py` with the brief to get service × location candidates. Validate the top 25 by hand:
   - Google autocomplete for `{service} {area}` and `{service} near me`
   - People Also Ask on the same query
   - Competitor titles and H1s from the local pack
   - The business's own Search Console queries, if connected
   Completion: 5 primary, 10 secondary, 10 long-tail keywords, each tagged to the field it will live in (description, service item, post, landing page).

6. **Write the description.** 600–750 characters. Structure: what the business does and for whom → the specific services that matter → the area served → the differentiator the owner can prove. One primary keyword in the first 150 characters, one secondary later, no repetition. No "welcome to", no "best in Dubai", no emoji. Completion: character count printed, keyword count printed, zero promotional language.

7. **Populate services.** One item per service, a one-line description using the service's natural phrasing, price or "from" price. Order by revenue, not alphabetically. Completion: every service in the brief appears; no service appears that the business does not sell.

8. **Set hours and special hours.** Confirm weekend definition and prayer-time or lunch closures for the market. Enter the next 90 days of special hours. Completion: hours match the signage and the website, and the next holiday is entered.

9. **Fill attributes and links.** Add UTM parameters to the website link (`?utm_source=google&utm_medium=organic&utm_campaign=gbp`) so analytics can separate profile traffic. Completion: link tested, UTM visible in the URL, booking link resolves to a working page.

10. **Seed Q&A.** Post 5–8 questions the owner is asked on the phone, answer each in 2–3 sentences, then upvote the owner answer. Completion: all questions answered by the owner account, none answered by staff from a personal account.

11. **Recheck for suggested edits after 7 days.** Google and users can suggest changes; accept the true ones, reject the rest. Completion: change log shows what Google suggested and what was kept.

## Description Formula

```
{Business} is a {primary category} in {area} serving {audience}. We {core service 1}, {core service 2} and {core service 3}, with {proof point: years, credentials, equipment, capacity}. {Differentiator a customer can verify}. {Call to action: book online, walk in, call}.
```

Worked example (dental clinic, Dubai):

> Marina Dental Studio is a family dental clinic in Dubai Marina serving residents of JLT, Al Barsha and the Marina. We provide general dentistry, teeth whitening, clear aligners, root canal treatment and paediatric check-ups, with same-day emergency slots and digital X-rays on site. Our team includes two DHA-licensed dentists and a paediatric specialist who see children from age three. We are open Saturdays and offer direct billing with major UAE insurers. Book online or call to confirm your appointment.

That is 601 characters, one primary keyword ("dental clinic Dubai Marina"), two secondaries, no prices, no promises.

## Keyword Research for Local

Local keyword value is not national search volume. It is proximity intent plus service specificity. Rank candidates on four axes:

- **Intent:** emergency (highest value), price, comparison, routine.
- **Specificity:** "root canal" beats "dental services".
- **Locality:** neighbourhood beats city beats country.
- **Language:** in the UAE and India, the English term usually has the volume; the Arabic or Hindi term has the conversion in specific segments.

Modifier set: `near me`, `best`, `cheap`, `affordable`, `emergency`, `24 hour`, `open now`, `open Saturday`, `for kids`, `home service`, plus the local-language equivalent. Do not put modifiers in the profile name; put them in service items, posts, and landing pages.

## Common Failures

- Category chosen because a competitor ranks with it, when the competitor's business is different.
- Description written as ad copy: prices, offers, "call now" repeated.
- Services listed as categories, or categories added without services behind them.
- Hours left at defaults through Ramadan or an Indian festival week; the "open at time of search" signal is one of the strongest.
- Website link pointing at the homepage when a service page exists, so profile traffic never converts and analytics cannot attribute it.
- Suggested edits accepted blindly; a user-suggested category change can move the profile out of its niche.
