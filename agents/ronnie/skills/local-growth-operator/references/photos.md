# Photos and the AI Photo Scheduler

Photos are a ranking and conversion input: recent, owned, category-relevant images. They are also the easiest way to get a profile restricted, because Google's standard is that a photo must represent reality — in focus, well lit, "no significant alterations or excessive use of filters."

That sentence decides the whole AI question.

## What AI May and May Not Do

| Allowed | Not allowed |
|---|---|
| Offer, event and announcement graphics (text, price, date, brand colours, illustration) | Synthetic storefronts, entrances, signage, or anything implying a real premises |
| Background removal, cropping, straightening, exposure, colour balance on real photos | Synthetic dishes, products, treatment rooms, equipment, or "results" |
| Illustrative icons and simple diagrams for education posts | AI-generated people presented as staff or customers |
| Caption-level creative writing | Any image whose caption implies it is a photograph of the business |

Rule of thumb: if a customer could arrive expecting to see it, it must be real. If it is a poster announcing something, AI is fine.

Every asset is classed before upload — `REAL` or `GRAPHIC` — in the schedule. Any `GRAPHIC` that depicts premises, product or people is removed, not relabelled.

## Asset Taxonomy

Build a baseline set of at least 20 owned photos per location before running a schedule. Coverage matters more than volume:

1. **Logo** — square, clean background, legible at 40px.
2. **Cover** — the single image that reads best as the business.
3. **Exterior, day** — signage, entrance, parking, what the customer will look for.
4. **Exterior, night** — if the business is open after dark; lit signage.
5. **Entrance / doorway** — the actual door, so people recognise it.
6. **Interior wide** — the room as a customer sees it.
7. **Interior detail** — the chair, the oven, the bay, the mat area.
8. **Team** — faces, uniform, name badges; consent in writing.
9. **At work** — hands doing the thing; the strongest proof shot.
10. **Product / menu / service output** — the finished dish, the repaired engine, the styled hair.
11. **Before / after** — only with written consent, only where the vertical permits it (never health outcomes).
12. **Accessibility and amenities** — ramp, parking, prayer room, play area, Wi-Fi.

## Technical Specs

- Format: JPG or PNG.
- Size: 10 KB – 5 MB.
- Recommended: 720 × 720 px. Minimum: 250 × 250 px.
- Video: up to 30 seconds, up to 75 MB, 720p or higher.
- No heavy filters, no text overlays on proof photos, no collages.
- File naming for internal hygiene only (`marina-dental-reception-01.jpg`). Do not claim ranking benefit from filenames; Google does not read them the way a web page does.

## Cadence

- 1–2 new photos a week, minimum. 8–12 a month keeps the profile visibly alive.
- One short video a month (walkthrough, a treatment in progress, a class, a dish being plated).
- Refresh the cover every quarter, or when the fit-out changes.
- Photograph during real trading hours — empty rooms look closed.

## The Scheduler

`templates/photo-schedule.md` is an 8-week table. One row per asset:

| Week | Date | Slot | Type | Source | Asset brief | Caption | Status |
|---|---|---|---|---|---|---|---|

Rules for filling it:

- Two real photos and one graphic per week, in that order: proof, proof, offer.
- Never two graphics in a row.
- Every `GRAPHIC` row names the offer or event it supports and the date range it runs.
- Every `REAL` row names the shot from the taxonomy; a row that says "nice photo" is rejected.
- Captions describe what is visible and add one useful fact. No captions that imply an AI graphic is a photo.
- Owner approves the first four weeks; after that Ronnie publishes on schedule, and only graphics with prices need re-approval.

## Prompt Packs for Graphics

Keep prompts to layout, colour and copy — never to premises or people:

- **Offer card:** "square offer graphic, {brand colours}, large price {AED X}, service name {service}, dates {start}–{end}, CTA {Book}, no people, no building"
- **Event card:** "event announcement, {brand colours}, title under 58 characters, date and time, venue name, simple icon, no photos of people"
- **Education card:** "single-statistic explainer, {brand colours}, one number, one sentence, no imagery of clinical procedures"

Generate at 1080 × 1080, then crop to 720 × 720 for upload; check text legibility at thumbnail size before scheduling.

## Consent and Privacy

Written consent for: any customer's face, any before/after, any child (never publish children, even with consent), any staff member. Consent is stored with the asset, not promised verbally. Health businesses: no identifiable patient, no procedure photo that could identify a person, no image of a medical record or screen.

## Measurement

Photo views are visible on the profile. Correlate the weeks with the largest photo uploads against direction requests and website clicks in `references/analytics.md`. If a photo set moves nothing after two months, the problem is usually the cover, not the volume.
