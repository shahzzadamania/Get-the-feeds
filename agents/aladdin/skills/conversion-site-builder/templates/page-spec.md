# Page Build Spec

Hand this to whoever builds, whether that is Aladdin or the client's developer.

## Identity

| Field | Value |
|---|---|
| Client | |
| Page type | service / area / home / landing |
| URL | |
| Copy source | `clients/{slug}/sara/copy/{file}.md` |
| Template | |
| Language | en / ar (dir=rtl for ar) |
| Owner | Aladdin |

## Above the Fold

| Element | Content | Source |
|---|---|---|
| H1 | | copy |
| Subhead | | copy |
| Primary CTA | label + URL | approved booking link |
| Secondary CTA | phone | client.json |
| Trust strip | 3 items | client.json |

## Sections

| # | Section | Copy block | Assets |
|---|---|---|---|
| 1 | | | |

## Actions

| Action | Type | Destination | Tracking event |
|---|---|---|---|
| Book | link | | `booking_click` |
| Call | tel: | | `call_click` |
| WhatsApp | wa.me | | `whatsapp_click` |
| Form | form | | `form_submit` |

## Technical

- Schema: `LocalBusiness` subtype {X}; plus {Service / FAQPage}
- Canonical: self
- Meta title / description: from Sara, counted
- Images: {n}, compressed, dimensions set, lazy below fold
- Fonts: {n} weights, self-hosted, swap
- Third-party scripts: {list}, each justified or removed
- Hreflang: {pairs} if Arabic exists

## Budget

| Metric | Target | Measured |
|---|---|---|
| LCP mobile | < 2.0s | |
| CLS | < 0.05 | |
| INP | < 150ms | |
| Weight | < 1 MB | |

## Done When

- [ ] 360px viewport: H1 + CTA visible without scroll
- [ ] Form submitted and received in a test
- [ ] Booking link opens the real calendar
- [ ] Schema validates with zero errors
- [ ] LCP measured on live URL, under budget
- [ ] Each GA4 event fires once in DebugView
- [ ] QA checklist passed on a real phone
