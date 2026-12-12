# Technical SEO for Local Sites

The small set of technical fixes that move local rankings and conversions. Everything here is checkable on a live URL.

## Structured Data

One `LocalBusiness` block per location, using the most specific subtype: `Dentist`, `Restaurant`, `HealthClub`, `BeautySalon`, `Bakery`, `AutoRepair`, `PestControlService`, `LodgingBusiness`, `TravelAgency`, `HomeAndConstructionBusiness`, `MedicalClinic`.

```json
{
  "@context": "https://schema.org",
  "@type": "Dentist",
  "@id": "https://example.com/#clinic",
  "name": "Marina Dental Studio",
  "image": "https://example.com/img/front.jpg",
  "url": "https://example.com",
  "telephone": "+97145551234",
  "priceRange": "AED 150–9000",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Shop 4, Marina Walk",
    "addressLocality": "Dubai",
    "addressRegion": "Dubai",
    "postalCode": "00000",
    "addressCountry": "AE"
  },
  "geo": { "@type": "GeoCoordinates", "latitude": 25.0805, "longitude": 55.1403 },
  "openingHoursSpecification": [
    { "@type": "OpeningHoursSpecification",
      "dayOfWeek": ["Monday","Tuesday","Wednesday","Thursday","Saturday"],
      "opens": "09:00", "closes": "19:00" }
  ],
  "areaServed": ["Dubai Marina", "JLT", "Al Barsha"],
  "sameAs": ["https://www.instagram.com/...", "https://www.facebook.com/..."]
}
```

On a service page, add `Service` with `provider` pointing at the business `@id`, plus `areaServed` and `offers` (price, currency, availability). On an FAQ page, add `FAQPage` with the visible questions only.

Never add `aggregateRating` or `review` sourced from Google reviews onto your own business. Self-serving review markup is ineligible and can trigger a manual action.

Validation: Rich Results Test returns zero errors, and the JSON parses. Check after every deploy, not once.

## Canonicals and Duplicates

- Self-referential canonical on every page.
- One URL per service per area — no `/services/dentist` and `/dentist` both live.
- Trailing slash and www/non-www resolved by redirect, not by duplication.
- Location pages that differ only by city name are doorway pages: merge them.

## Hreflang (Arabic / Hindi)

```html
<link rel="alternate" hreflang="en-ae" href="https://example.com/services/whitening" />
<link rel="alternate" hreflang="ar-ae" href="https://example.com/ar/services/whitening" />
<link rel="alternate" hreflang="x-default" href="https://example.com/services/whitening" />
```

Bidirectional: each version links to the other. `dir="rtl"` on the Arabic document. Do not hreflang a page that is a machine translation.

## Sitemap and Indexation

- XML sitemap with only canonical, indexable, 200-status URLs.
- `robots.txt` allows CSS/JS; blocking them breaks rendering.
- No `noindex` on a page that should rank; check after staging pushes.
- Search Console: verify the domain property, submit the sitemap, review Pages → "Not indexed" monthly.

## Core Web Vitals

| Metric | Good | Needs work | Fix first |
|---|---|---|---|
| LCP | < 2.5s | 2.5–4s | hero image size and format, server response |
| CLS | < 0.1 | 0.1–0.25 | image dimensions, font swap, injected banners |
| INP | < 200ms | 200–500ms | long tasks, third-party scripts, heavy sliders |

Measure on a throttled mobile profile against the live URL. Localhost scores are fiction.

## Analytics and Conversion Tracking

GA4 events, one per interaction type:

| Event | Trigger | Parameters |
|---|---|---|
| `call_click` | tap on `tel:` | `location` (hero/body/footer), `page_type` |
| `form_start` | first field focus | `form_id` |
| `form_submit` | successful submit | `form_id`, `service` |
| `booking_click` | click to booking system | `location`, `service` |
| `direction_click` | maps/directions link | `location` |
| `whatsapp_click` | wa.me link | `location` |

Mark `form_submit` and `booking_click` as conversions. Verify in DebugView: each fires once, with parameters. A duplicated conversion event makes every cost-per-lead number wrong.

Search Console: verify, submit sitemap, connect to GA4. Without it, Sara writes blind and Nora reports blind.

## Common Local Failures

- NAP in the footer differs from the profile (phone format is the usual culprit).
- A booking button that opens a contact form.
- Google Maps embed that loads 800 KB before the hero.
- Staging site indexable, competing with production.
- Arabic pages served but with English `lang` attribute.
- Pop-up on load that covers the CTA on mobile.
