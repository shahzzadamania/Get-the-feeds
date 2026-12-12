---
name: mena-localisation
description: "Adapt concepts for GCC: Arabic text, RTL and seasonality."
version: 1.0.0
author: Hermes Agent
license: MIT
metadata:
  hermes:
    tags: [mena, gcc, arabic, rtl, localisation, ramadan]
---

# MENA / GCC localisation

Read `$HERMES_HOME/skills/maher/references/mena-gcc.md` for the full calendar and cultural rules.

## Localisation decision (make it at treatment stage)
| Version | What it is | When |
|---|---|---|
| **Same film, Arabic captions** | English VO or none, Arabic burned text | cheapest, widest reach |
| **Re-cut, Arabic VO** | same shots, new audio, retimed to Arabic sentence length | default for KSA and Egypt |
| **Re-shot for the market** | different talent, wardrobe, setting | brand campaigns, government, finance |
| **Separate concept** | different insight per market | only with budget and evidence |

Arabic runs ~20–30% longer than English for the same content. Retime overlays and captions, don't shrink the font.

## Text and layout rules
- RTL: mirror the layout, the reading order, and the progress direction — not the footage.
- Arabic typography: IBM Plex Sans Arabic, Noto Kufi Arabic, TheSans Arabic. Never let a Latin face shape Arabic.
- Numerals: Arabic-Indic for cultural content, Western for prices/specs. Pick one per client and keep it.
- Bilingual lockups: Arabic primary, English secondary at 60–70% size, aligned to the Arabic baseline.
- Test every Arabic overlay inside the safe band at 1080 px width; long strings clip first at the edges.

## Cultural gates before the shot list is approved
- Alcohol, pork, cross-gender intimacy — default absent for KSA; confirm per client and market.
- Wardrobe and behaviour per market; KSA conservative by default.
- Ramadan: no daylight eating/drinking footage for public audiences; shift to iftar, gifting, family, charity; warmer grade, slower pace.
- UAE flag, National Day, ruling-family imagery — client brand team only, never generated.
- Music: instrumental-only for some government and finance clients.

## Seasonal timing
Plan shoots 8–10 weeks before Ramadan (dates shift ~11 days earlier each year), 6 weeks before Eid, 8 weeks before National Day and the December retail season. A Ramadan concept approved in Ramadan is a concept for next year.

## QC additions for Arabic work
- Native-speaker read of every line before delivery.
- Check that the burned Arabic matches the spoken Arabic (dialect vs MSA — pick one deliberately).
- Confirm the CTA reads correctly in RTL (arrows, chevrons, "swipe" direction).
