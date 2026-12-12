# Marketing home: copy deck and build notes

Figma: file 7oVD5QPlj46AxFd2AF37SG, page "Hrishi workspace", section "Hackathon app · Marketing home -Claude" (13651:7733), frame "Home — Desktop 1440" (13651:7734). Natashh Dark mode. Variables, text styles and components are Natashh's. The hero photo is the existing Natashh hero image (Saffron Kitchen sample), reused by image hash.

Sections: Nav, Hero, Proof stats, How it works (4 steps), Team (Nora, Maher, Sara, Adam), You approve (approval item preview), Final CTA, Footer. All status: draft, nobody has approved this copy.

| Id | Copy |
|---|---|
| H-01 | Chip: For restaurants and cafés |
| H-02 | Know what works on Instagram and TikTok. / Post your version this week. |
| H-03 | Four AI agents study the videos winning in your sector, write the scripts, direct the shots and plan your week. You approve every video before it goes anywhere. |
| H-04 | Buttons: Try the preview / See a sample week → |
| H-05 | Trust row: Built from real top videos / You approve every video / Nothing posted without your yes |
| H-06 | Hero card: Sample week · Café in Dubai / Maher studied [N] top videos · 7 ideas ready for your yes |
| H-07 | Stats: [N] top videos studied / [N] winning formats found / 7 days planned, ready to approve |
| H-08 | How it works: Built from what already works. Approved by you. Four steps: Find what is winning (Nora) / Learn why it works (Maher) / Write and direct (Sara, Maher) / You say yes (Adam ranks) |
| H-09 | Team: Four agents. One week of content. Role lines as in S1. |
| H-10 | You stay in charge: Every idea comes with its reasons. Preview card with Approve / Edit / Skip |
| H-11 | Final CTA: Your week of videos, ready for your yes. / This preview replays a saved example run. |
| H-12 | Footer: Video data from Oriane · Made at the Design Hackathon · © 2026 Natashh · Dubai |

## Open items
- Every [N] and the "15-second breakfast reveal" idea are placeholders until a real Oriane run exists. No numbers are claimed.
- "Why it should work" example text is illustrative, not from real data.
- Hero image is a Natashh sample photo, not a Dubai café we chose.
- "Try the preview" should lead to S1; prototype wiring not done.
- Nav links (How it works, Your team, You approve) are anchors that are not linked yet.
- Disabled-state and mobile layouts are not designed. Not checked for contrast or accessibility.

## Revision 2: light panels, gradients, agent CTA
- "How it works" and "You approve" now sit in inset cream panels (radius 36, Natashh Light mode set on the panel, white cards). Hero, proof, Team and footer stay dark.
- Gradients: cream/50 to cream/200 on the panels, cream/50 to cream/300 on the banner, plus soft gold glows (gold/200 on cream, gold/500 at 7% on Team). Gradient stops use Natashh primitive colours but cannot be bound to variables in Figma, so they will not follow a theme change.
- Bottom CTA: cream banner with Nora and Maher left, Adam and Sara right (Agent Portrait, Backdrop=None, scaled 0.8), "Your team is ready." and an Accent (purple) button, as in the reference. Purple is only on that button.
- Final CTA copy changed from "Your week of videos, ready for your yes." to "Your team is ready." + "See a saved week for a café in Dubai, then approve it."
- Not done: contrast and accessibility checks, mobile layout, prototype links.

## Revision 3: purple and gold gradients on dark
- Marketing home: 8 radial glows (signal/500 purple and gold/500, 18-30% opacity fading to 0) sit at page level behind hero, stats, team and footer, so they cross section edges without seams. Cream panels cover them.
- S1 app frames (Default, Error, Submitting): a purple glow bottom-right and a gold glow bottom-left, plus the existing top gold glow.
- Brand note: Natashh rules say purple is a highlight only. These are low-opacity ambient glows at your request, not fills; reduce the purple opacity if it feels too present.
- Gradients use primitive colour values and cannot be bound to variables.
