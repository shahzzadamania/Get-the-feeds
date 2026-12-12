# Tracking Plan

One page per client. If an event is not here, it does not exist, and no report can use it.

## Properties

| Item | Value |
|---|---|
| GA4 property | |
| Search Console | verified yes/no, property type |
| Tag manager | container ID |
| CRM / booking system | |
| Call tracking | yes/no, provider |
| Consent mode | yes/no, banner vendor |

## Events

| Event | Trigger | Parameters | Conversion? | Verified |
|---|---|---|---|---|
| `call_click` | tap `tel:` | location, page_type, service | yes (call) | |
| `form_start` | first focus | form_id | no | |
| `form_submit` | success | form_id, service, page_type | yes | |
| `booking_click` | click booking CTA | location, service | yes | |
| `whatsapp_click` | wa.me click | location | yes | |
| `direction_click` | directions link | location | no | |
| `scroll_50` | 50% depth | page_type | no | |

## Naming Rules

- `snake_case`, verb_noun: `booking_click`, not `BookingButton`.
- Parameters lowercase, no spaces.
- One event per interaction type; never two events for the same click.
- No PII in parameters: no phone, email, name, or free-text field value.

## Verification

1. GA4 DebugView open on a real device.
2. Perform each action once.
3. Confirm one event per action, correct parameters.
4. Confirm the conversion is marked and appears in Reports → Conversions within 24h.
5. Record the date and who verified.

## Attribution

- UTM on every outbound link (profile, email, WhatsApp): `utm_source`, `utm_medium`, `utm_campaign`.
- Profile website link: `?utm_source=google&utm_medium=organic&utm_campaign=gbp`.
- Ads: auto-tagging on, `gclid` preserved through the booking flow.
- If the booking system drops parameters, record it and use a call-tracking number instead.

## Failure Modes

| Symptom | Cause | Fix |
|---|---|---|
| Two form_submit per submission | duplicate tag or thank-you page reload | fire once on success callback |
| No call_click on mobile | event bound to desktop click | use `tel:` link and a delegated listener |
| Sessions but no conversions | conversion not marked | mark and wait 24h |
| Ads show conversions, analytics does not | two different tracking stacks | make ads import GA4 conversions |
