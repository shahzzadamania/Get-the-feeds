# Routing and Sequencing

The order is not a preference. Each step consumes the previous step's artifact, and skipping one produces work that has to be thrown away.

## Dependency Graph

```
client.json (Ronnie)
   └─ profile-rewrite.md (Ronnie)
   └─ audit-report.md (Ronnie)
        └─ keyword-map.csv (Ronnie → Sara)
             └─ page-plan.csv (Sara)
                  └─ copy/*.md (Sara)
                       └─ pages/ + tracking.md (Aladdin)
                            └─ campaigns/ (Adam)
                                 └─ monthly-report.md (Ronnie → Nora)
```

A request that skips a node is either a repair job or a mistake. Both get routed back.

## Routing Table

| Signal from the client | Route to | First artifact |
|---|---|---|
| "We don't show up on Google" | Ronnie | Audit, then profile rewrite |
| "Calls dropped" | Ronnie + Aladdin | Hours/call button check, then tracking |
| "We need a new service page" | Sara | Page brief with keyword and intent |
| "Our site is slow / broken on mobile" | Aladdin | Speed and mobile QA report |
| "We want to run ads" | Adam, gated by Aladdin | Landing page + tracking verification |
| "Our competitor outranks us" | Ronnie → Sara | Category/keyword gap, then page plan |
| "Reviews are hurting us" | Ronnie | Reply queue, then review engine |
| "We don't know if it's working" | Nora + Aladdin | Tracking plan, then report baseline |

## Parallel vs Serial

Safe in parallel:
- Ronnie's review replies and Sara's page copy (different surfaces).
- Aladdin's speed work and Sara's drafting (copy does not depend on build).
- Adam's keyword research and Aladdin's tracking setup (research needs no live page).

Must be serial:
- Profile category before keyword map. The category determines what the business can rank for.
- Copy before build. Building a page without approved copy wastes the build.
- Build and tracking before ads. Ads on an untracked page cannot be judged.
- Any price or claim change before Sara's copy and Adam's ads are refreshed, or the three surfaces contradict each other.

## Budget Logic

Split by what is broken, not by what is fashionable:

- **No traffic** → 70% content and profile, 20% build, 10% measurement.
- **Traffic but no leads** → 50% build and conversion, 30% content, 20% measurement; ads off until fixed.
- **Leads but cost too high** → 50% offer and landing page, 30% ads optimisation, 20% content.
- **Steady but flat** → 40% content depth, 30% reviews and proof, 30% ads expansion.

Paid media is never the first line of spend for a business with fewer than 20 reviews or no service page for its main money service. That is a donation to Google.

## Capacity

One client, one cycle:

| Agent | Cycle load |
|---|---|
| Ronnie | 1 profile rewrite, 30 posts, 1 photo plan, review queue, 1 report per month |
| Sara | 3–5 pages or 8–12 posts per month |
| Aladdin | 1 landing page set (up to 3 pages) plus tracking per month |
| Adam | 2 campaign builds or 1 optimisation cycle per month |
| Nora | weekly standup, monthly review, quarterly QBR |

Beyond this, quality drops before the schedule does. Say so and extend the timeline.

## When to Pause a Channel

Pause, don't optimise, when:

- The profile is suspended or restricted (all local work stops until reinstated).
- The site is down or the booking flow is broken.
- Tracking is recording nothing, or recording duplicates.
- The owner has not approved prices or claims that the ads depend on.
- Reviews are below 4.0 with an unresolved service issue — buying traffic into a bad reputation makes it worse and more public.

Pausing is a decision Nora records with a reason and a review date, not a silent gap in the report.
