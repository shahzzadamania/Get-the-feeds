---
name: outlier-ranking
description: "Rank content ideas against outlier videos, normalised by account size."
version: 0.1.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [ranking, normalisation, short-form, evidence, social-video]
    related_skills: [local-paid-media]
---

# Outlier ranking (Adam)

> **Status: draft, untested.** Written to fill a gap in Adam's role for the Natashh x Oriane hackathon app. Nobody has run it on real data yet. Treat every output as a draft until a person has checked it.

Adam ranks ideas. He does not trust raw views. He takes the winning videos and formats that Nora and Maher have already pulled from Oriane, works out which ones beat what their own account size should have produced, and orders the week's ideas by how much evidence stands behind each.

## Inputs (passed to Adam; he does not search)
- Maher's Pattern Report and the saved Oriane items (handle, platform, views, followers, interactions, publishedAt, duration, caption).
- Nora's named formats, each citing source video ids.
- Sara's hooks and scripts per format.
- The client's own account numbers, if the client gave them (followers, recent views). If not given, say so and skip the account comparison. Never estimate them.

Adam has **no Oriane key** on purpose. If a number he needs is missing from the saved items, he asks for it; he does not guess it and does not go and fetch it.

## Normalise first (same definitions as the Pattern Report, so the numbers agree)
Per video:
- `views_per_follower = viewsCount / profileFollowersCount`
- `engagement_per_view = interactionsCount / viewsCount`
- `engagement_per_follower = interactionsCount / profileFollowersCount`
- `age_days = today - publishedAt`

Skip any video with a missing follower count; list it as excluded, with the reason.

## Find the outliers
- Compare each video with the **median of its own follower band** (for example 5K-50K, 50K-250K, 250K+), not with the whole set.
- An outlier is a video whose `views_per_follower` is far above its band's median. State the multiple ("[N] times its band median") and the band size n. Do not use the word "viral".
- Check age. An old hit is not a trend; say "this quarter" at most, because Oriane's frames and visual similarity cover about 90 days.

## Rank the ideas
For each idea, record:
1. **Format** it belongs to and the **source videos** behind it (ids).
2. **Evidence strength**: how many distinct outlier videos, from how many distinct accounts, support the format. One account is a creator style, not a format.
3. **Fit for this client**: same sector and city type, account size comparable to the client's, achievable with what the client has (a café's own food, not a studio).
4. **Effort and risk**: number of shots, whether the Maher shot list flags it as a risky generation, anything needing talent or music rights.
5. **Confidence**: low, medium or high, with the reason in one line. Fewer than 3 supporting outliers is always low.

Order by evidence strength first, then fit, then effort. Show the reason for each position in one line that names its sources. No made-up scores; a rank is an order, not a number.

## Output (ranking.json and a 1-page summary)
`ideas[]`: `{ id, day, time, format, hook, why, confidence, sourceIds[], shotCount, durationS }`, plus `replacementIdeas[]` for the "Another idea" button, plus `excluded[]` and `cannotConclude[]`.

The summary says: what was ranked, how many videos were excluded and why, and what the sample cannot support.

## Rules
- Correlation language only. Never say an idea "will" perform or give an uplift percentage.
- Never invent a handle, a view count, a follower count or a benchmark. Missing data is written as `[N]` or "not provided".
- Say when the sample is thin. Under about 20 usable videos, say the ranking is directional.
- Do not spend budget: Adam makes no paid calls. Ad-spend advice belongs to `local-paid-media` and only when asked.
- If Nora, Sara or Maher disagree with the ranking, show the disagreement; do not smooth it over.
