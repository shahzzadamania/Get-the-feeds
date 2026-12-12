# Landing Page Specification

What separates a page that converts at 8% from one that converts at 1%: clarity above the fold, one action, proof, and speed. Not animation.

## Above the Fold (mobile, 360 × 640)

In this order, all visible before the first scroll:

1. **Business name** — small, top left.
2. **H1** — the service and the area. One line if possible.
3. **Subhead** — one true differentiator with a number ("Same-day appointments · from AED 899").
4. **Primary CTA** — full width, 48px tall, action verb ("Book an appointment").
5. **Secondary action** — phone number as a tap-to-call link, smaller.
6. **Trust strip** — rating + count, years, insurance, licence. Three items maximum.

If the H1 and CTA are not visible without scrolling on a 360px viewport, the page is not finished.

## Body Order

1. What happens (3 steps, numbered)
2. Price and what is included (table)
3. Proof (photos, credentials, review quotes with permission)
4. Who performs it (name, credential)
5. FAQs (3–5)
6. Location, hours, parking, map link
7. Repeat CTA

## Forms

Every field costs conversions. Ask for the minimum that lets the business call back:

| Field | Required | Notes |
|---|---|---|
| Name | yes | one field, not first/last |
| Phone | yes | with country code prefilled |
| Service | yes | dropdown from client.json services |
| Preferred time | no | free text is fine |
| Email | no | optional unless the follow-up is by email |

Rules: labels above inputs, 16px text to prevent iOS zoom, inline validation, a visible success state ("We'll call you within 2 hours"), and a phone fallback next to the button.

## Booking Flow

- One click from the page to the real calendar, not a form that emails a request.
- Show the next three available slots on the page if the booking system allows it.
- Never require account creation.
- Confirmation with date, time, address, and a reschedule link.
- If the flow breaks, the CTA must degrade to a phone call, not an error page.

## Speed Budget

| Metric | Target | Hard limit |
|---|---|---|
| LCP (mobile, 4G) | < 2.0s | 2.5s |
| CLS | < 0.05 | 0.1 |
| INP | < 150ms | 200ms |
| Page weight | < 1 MB | 2 MB |
| Requests | < 40 | 60 |

Fixes in order of effect: hero image (compress, correct size, `fetchpriority=high`), unused CSS/JS, web fonts (self-host, subset, `display=swap`), third-party scripts (remove or defer), server response time.

## Trust Elements That Work

- Star rating with the review count and a date.
- "Since 2014" beats "years of experience".
- Insurance logos, licence numbers, association memberships — only real ones.
- Real photos of the premises and the team.
- A named person with a credential.

## Trust Elements That Backfire

- Stock photos of models in lab coats.
- Invented review counters.
- Badges the business did not earn.
- A guarantee the business will not honour.
- Pop-ups asking for an email before showing the page.

## Accessibility

Contrast ≥4.5:1 for body text. Focus visible on every interactive element. Labels associated with inputs. Alt text on images that carry meaning, empty alt on decoration. No text baked into images. Forms operable by keyboard alone.

## Measurement

Every page gets: page_view, cta_click (with location: hero / body / footer), call_click, form_start, form_submit, booking_click. Without these, the page cannot be judged and ads cannot be attributed.
