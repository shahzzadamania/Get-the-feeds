---
name: oriane-pattern-research
description: "Mine Oriane for winning-video patterns by industry."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [oriane, research, patterns, evidence, social-video]
---

# Oriane pattern research

> **Nora's use of this skill:** you run the Oriane search and write the Pattern Report. You do not write the shot list or the Kling prompts; hand the finished report and your formats to Maher.

Read `references/oriane-api.md` (in this skill's folder) first. This skill is the procedure and the output format.

## Cost discipline (default plan, under ~1,500 credits)
1. **Size the question.** One `contents/search` at `limit=1, projection=basic` per angle: read `pagination.totalCount`. Free if empty; 2 credits otherwise.
2. **Get the shape.** Same query at `projection=default, limit=40, sort=viewsCount:desc` → 960 credits. This is the sample.
3. **Get the detail.** `projection=full` on 8–12 finalists only → up to 576 credits. Transcripts and frames for the videos you will actually analyse.
4. Never paginate past `totalCount`. Never request `full` for a whole result set.
5. Stop and report the running credit cost if the job will exceed 5,000 credits.

## Search design
- Define the **segment**, not the formula: category vocabulary, hashtags, creator tier, visual context. Do **not** pre-filter on hook phrases — that biases the sample toward hooks you already believe in.
- For discovery: minimum views (500K for virality, or engagement rate > 5% for hidden hits), mid-tier creators (10K–500K followers) where formats are tested.
- For a named brand: no views threshold, no language filter.
- One angle per tab mentally; each search is a tab. 3–5 searches is a normal session.
- Both platforms unless the brief names one.

## Normalisation (do this before any claim)
Never rank on raw views. Compute, per video:
- `views_per_follower = viewsCount / profileFollowersCount` — distribution efficiency.
- `engagement_per_view = interactionsCount / viewsCount` — content quality signal.
- `engagement_per_follower = interactionsCount / profileFollowersCount` — audience loyalty.
- `age_days = today − publishedAt` — velocity matters, old hits are not trends.

Cohort the sample into top quartile and median. **The Pattern Report compares top quartile against median, never top against the whole set** — otherwise every report says "winners get more views", which is true and useless.

## What to extract per video
Hook (first 1–3 s: what is on screen, what is said, what text appears), shot count, average shot length, framing tendency (face-led / product-led / hands / environment), lighting and colour, on-screen text style, audio (music, VO, trend sound), runtime, CTA placement, and the payoff at which second.

## Pattern Report format (`pattern-report.md`)
1. **Scope** — industry, platforms, date window, n (top quartile / median), credits spent, search terms used.
2. **What wins** — 5–8 findings, each with: claim, the number behind it, n, confidence (low/medium/high), and the counter-example if one exists.
3. **Structure of a top performer** — the modal sequence with timecodes (hook 0–2 s, proof 2–9 s, …).
4. **Craft tendencies** — shot sizes, movement, lens feel, lighting, palette (HEX where visible), text style, audio.
5. **What separates top from median** — the 3–5 differences that actually discriminate, with effect sizes where computable.
6. **What we cannot conclude** — coverage gaps (3-month window, 5K follower floor, indexing lag), confounders, and anything the sample cannot support.
7. **Direction implications** — 5 concrete choices for the treatment, each tied to a finding.

## Rules
- Confidence is mandatory. "6 of 8 top performers opened on a face" is a finding; "faces drive retention" is a guess.
- Correlation language only. Never convert a pattern into an uplift percentage.
- State the window: Oriane's Date filter covers ~3 months, so "trend" means "this quarter".
- Interpret. Never paste raw JSON into a report.

## Trend digest (cron)
Weekly: 3 tracked industries × (1 sizing query + 20 default rows) ≈ 1,500 credits/week. Output a 150-word digest: what changed, one example per change, one direction suggestion. Delivered to the client channel, never as raw rows.
