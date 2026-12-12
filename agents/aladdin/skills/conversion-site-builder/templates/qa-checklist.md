# Launch QA Checklist

Run on a real phone and a desktop, on production, after deploy. Every line is a fact, not an impression.

## Content

- [ ] H1 contains the service; one H1 only
- [ ] Price or price range present and matches `client.json`
- [ ] Phone number tap-to-calls the right number
- [ ] Address matches the profile exactly
- [ ] Hours match the profile, including the local weekend
- [ ] No placeholder text, no lorem, no "TODO"
- [ ] No claim that Sara's checklist would have rejected

## Action

- [ ] Primary CTA above the fold at 360px width
- [ ] CTA label is a verb ("Book an appointment"), not "Submit"
- [ ] Booking link opens the real calendar, not a form
- [ ] Form submits and the submission is received (check the inbox/CRM)
- [ ] Success state visible after submit
- [ ] Error state visible on a failed submit
- [ ] WhatsApp link opens with a prefilled message

## Technical

- [ ] URL returns 200; no redirect chain
- [ ] Self-referential canonical
- [ ] In sitemap; sitemap submitted in Search Console
- [ ] `noindex` absent on production
- [ ] Schema validates with zero errors
- [ ] Images compressed, dimensions set, alt text present
- [ ] Fonts self-hosted, `swap` enabled
- [ ] No console errors
- [ ] Arabic page has `dir="rtl"` and correct hreflang pairs

## Performance

- [ ] LCP < 2.0s on throttled 4G mobile
- [ ] CLS < 0.05
- [ ] INP < 150ms
- [ ] Page weight < 1 MB
- [ ] No render-blocking third-party script above the fold

## Tracking

- [ ] GA4 DebugView: one `call_click` per tap
- [ ] One `form_submit` per submission (not two)
- [ ] One `booking_click` per click
- [ ] Conversion events marked
- [ ] UTMs preserved on outbound links
- [ ] Search Console verified for the property

## Accessibility

- [ ] Every input has a label
- [ ] Focus visible on all interactive elements
- [ ] Contrast ≥ 4.5:1 for body text
- [ ] Keyboard-only: can reach and submit the form
- [ ] No text baked into images

## Sign-off

| Check | Result | By | Date |
|---|---|---|---|
| Content | | | |
| Action | | | |
| Technical | | | |
| Performance | | | |
| Tracking | | | |
| Accessibility | | | |

A page with any failed line is not launched. Fix, re-run the failed section, then sign off.
