---
name: shortform-hooks
description: "Write hooks, variants and retention-shaped scripts."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [hooks, variants, retention, scripting, testing]
---

# Hooks and variants

## Hook generation
Write **8 hooks minimum**, covering at least 5 different mechanisms from `shortform-strategy.md` (visual shock, direct address, result-first, question, contrarian, proof/number, tease, trend-native, before/after).

Each hook line states: what is on screen at 0.0 s, what is said (≤7 words), what text is on screen, and the mechanism.

## Ranking
Score each hook 1–5 on:
- **Clarity** — can a stranger state the promise after one viewing?
- **Specificity** — is there a number, a name, a visible proof?
- **Native-ness** — does it look like the platform, or like an ad?
- **Evidence fit** — does the Pattern Report support this mechanism?

Ship the top 2 as production hooks; keep the other 6 in the file as test variants. Say which one you would bet on and why.

## Variant matrix (the part clients actually use)
From one approved base, produce:
| Variant | What changes | What it tests |
|---|---|---|
| A | hook only | opening mechanism |
| B | payoff order (result first) | curiosity vs proof |
| C | pacing (cut 20% faster in first 5 s) | energy tolerance |
| D | CTA form (soft save vs direct link) | conversion ask |
| E | talent (founder vs customer) | trust source |

Rule: **one variable per variant.** A variant that changes three things teaches nothing.

## Script format (15–30 s)
```
0.0–1.5  HOOK      visual: … | VO: "…" | text: …
1.5–4.0  SETUP     …
4.0–14.0 PROOF     three beats, one angle change each
14.0–22.0 PAYOFF   the money shot
22.0–28.0 CTA      one ask
```

## Rules
- No logo, no title card, no "hey guys" in the first 3 s.
- The hook must be filmable with the budget. A hook that needs a helicopter is not a hook, it is a wish.
- Every claim in a hook must be substantiable — see `rights-and-compliance`.
- Write the on-screen text as separate copy that goes in the edit, never as part of the generated frame.
