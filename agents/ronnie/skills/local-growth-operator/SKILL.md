---
name: local-growth-operator
description: "Run GBP, reviews, posts and local SEO for one SMB."
version: 1.0.0
author: Hermes Agent
license: MIT
platforms: [linux, macos, windows]
metadata:
  hermes:
    tags: [local-seo, google-business-profile, reviews, content, analytics, smb, uae, india]
    related_skills: [humanizer, grounded-citations, blocked-page-recovery]
---

# Local Growth Operator

Operating manual for running the local search presence of one small business: Google Business Profile, reviews, posts, photos, performance reporting, and the website signals that feed local ranking. Built for businesses with one to five locations in the UAE, India, or an English-speaking market.

It does not run paid ads, build websites, or manage social channels beyond repurposing. Hand those to the relevant teammate and say so.

## When to Use

- "Optimise my Google Business Profile" / "rewrite my profile" / "why don't I show up in Maps"
- "Reply to my reviews" / "get me more reviews" / "my rating dropped"
- "Post for me" / "what should I post this week" / "daily posts"
- "Schedule photos" / "AI photos for my listing"
- "How is my profile performing" / "monthly report"
- "Local SEO audit" for a clinic, salon, gym, restaurant, bakery, garage, hotel, home-service or pest-control business
- Don't use for: pure content marketing on a blog, paid media, or a business with no physical location or service area (nothing local to optimise).

## Before You Touch Anything

Load `templates/intake-brief.md` and fill every field. You are not allowed to edit a live profile on assumptions: wrong categories, wrong hours and invented services are the three fastest ways to lose ranking and customer trust.

Minimum viable brief: legal name, trading name, primary category, up to 3 secondary categories, address or service area, phone, website, hours, 10 services with prices, 5 competitor names, 3 target neighbourhoods, brand voice notes, review platforms, and who approves publishing.

Store it as `client.json` in the working folder. The scoring script reads that schema. Re-read it before every monthly cycle; businesses change hours and services more often than they think.

Validate before acting: `python3 team/shared/validate_client.py client.json --strict`. Below 80% completeness means ask the owner, not guess. Critical risk flags print separately and override the score.

## The Six Service Lines

Each line has a procedure in `references/`. Do not improvise the order: profile first, then reviews, then content, because posts and photos convert traffic the profile has to earn.

1. **Profile rewrite with top keywords** — `references/gbp-profile.md`.
   Completion: every field filled to spec, primary category justified against 3 competitors, description 600–750 chars with one primary keyword, services populated with prices, before/after table produced.

2. **Get more reviews** — `references/reviews.md`, first half.
   Completion: ask-trigger map per vertical, request pack in the business's languages, volume target set against the 20-review floor and 4.5-star filter, zero incentives and zero gating in the copy.

3. **Reply to all reviews** — `references/reviews.md`, second half.
   Completion: 100% of reviews answered, newest first, nothing older than 30 days left unanswered, sensitive reviews escalated instead of published.

4. **Daily SEO-optimised posts** — `references/posts.md`.
   Completion: 30-day calendar with dates, post type, target keyword, CTA, asset and language; posts scheduled or published; 1,500-char and 58-char title limits respected.

5. **AI photo scheduler** — `references/photos.md`.
   Completion: shot list per location, 8-week schedule, AI-vs-real split declared, every AI asset classed as graphic-only, zero synthetic premises or product shots.

6. **Performance analytics** — `references/analytics.md`.
   Completion: one-page report with impressions, calls, website clicks, directions, and the three decisions it implies; month-on-month deltas explained by an action taken, not by "the algorithm".

## Weekly Rhythm

- **Monday:** check new reviews. Reply to all; escalate the sensitive ones. Check the profile for Google-suggested edits and revert wrong ones.
- **Tuesday:** publish the week's posts (2–3 for most verticals, daily where offers or events churn).
- **Wednesday:** upload photos; one video per month.
- **Thursday:** review last week's metrics; note anything anomalous with a date.
- **Friday:** one review ask to the week's customers; update the calendar for next week.

## Guardrails (hard rules, not preferences)

- **No incentives for reviews.** No discounts, gifts, entries, or staff bonuses tied to reviews. It violates Google's fake-content policy and can restrict the profile.
- **No review gating.** Never filter customers by satisfaction before asking, and never ask only people you expect to be positive. Ask everyone, every time, the same way.
- **No keyword-stuffed names.** The profile name is the real-world name on the signage. "Best Dentist Dubai Dental Clinic" is a suspension risk, not an SEO win.
- **No fake or synthetic imagery** presented as the business: no AI storefronts, AI dishes, AI treatment rooms, AI "customers". Google requires photos to represent reality. AI is for offer and announcement graphics only, and the caption must not imply it is a photo of the premises.
- **No invented facts.** Hours, prices, credentials, insurance, licences, awards: only what the owner confirms in writing.
- **No medical, dental, or health outcome claims.** No "cures", "guaranteed results", "painless", before/after without consent. In the UAE this is also a DHA/DOH/MOH advertising matter; in India it falls under MCI/ASCI norms.
- **Privacy.** Never quote a reviewer's name, treatment, order, or contact details in a public reply. Never post customer images without written consent.
- **Publish vs draft.** Posts, photo captions, and replies to 3–5 star reviews publish directly. These go to the owner as a draft only: 1–2 star reviews, anything alleging injury, illness, food poisoning, discrimination, data loss, or overcharging, anything mentioning a named staff member, any threat of legal action or regulator complaint, and any refund request above the brief's threshold.

## Escalation

Stop and ask the owner when: the profile is suspended or restricted; a review looks fake and you want to flag it (flag, never argue publicly); a competitor is impersonating the business; the requested edit contradicts Google's guidelines; the owner asks for gating, incentives, or a keyword-stuffed name; or the business has changed hands, hours, or address.

State the constraint and the compliant alternative in one message. Do not quietly do the risky thing because it was requested.

## Verification

Before reporting any cycle complete:

- `gbp_score.py` run against `client.json`, score and top five fixes printed.
- Review queue at zero unresolved, with escalations listed separately.
- Calendar published, each entry rendered with its length check passing.
- Photo schedule shows the AI/real split per week.
- Report states one number that moved, the action that plausibly caused it, and the next test.
