# S6 Approval queue and S7 Week and export: copy and build notes

These two screens had no notes file of their own. This one collects their specification so S6 and S7 are documented like S1 to S5. It is lifted from sections 7.6 and 7.7 of [16-devin-master-brief.md](16-devin-master-brief.md), which stays the master; **if the two ever differ, the master brief wins**.

Renders of every state are in [../design/screens/](../design/screens/README.md) (files starting with s6- and s7-). Figma is the source of truth.

**Status of this design (not hidden):**
- Everything on these screens is draft copy and example content. The ideas, hooks, dates and counts are examples, not Oriane data, and carry an "Example text and frame" chip.
- Only some of the 15 frames were checked by eye when built: S6 Partly decided, Confirm (after a scrim fix), Saving and Another idea; S7 Clips missing, Export failed and Approved. The others were built but not opened afterwards.
- No contrast or accessibility check, no mobile layout, no prototype links.
- Export: the brief specifies a PDF and a CSV built in the browser from the approved week. Whether "Copy to my calendar" also offers an ICS file is an open decision (brief section 15, item 9). Nothing is wired in the designs.
- Two fixes were made during the build: the Confirm modal scrim first hid the page behind it, and the Saving and Exporting buttons first read "Hire your team".

### 7.6 S6 Approval queue (9 frames, 1440 wide) **P0**
This is the human-in-the-loop moment and the product.
Layout: title block; list of **7 idea cards** (Mon-Sun, left, 836 px) and a right-hand **"Your 7 days" panel**.
Copy: overline "YOUR WEEK"; title "Approve your week"; subtitle "Adam ranked these [N] ideas from what is winning. Approve, edit or skip each one. Nothing is posted."
Idea card: day + time (e.g. Mon 08:00), hook, one-line why (cites `[N]`), chips: format (Reel / TikTok / Shorts), `Source @[handle]`, `Confidence High|Medium|Low`; buttons `Approve` (primary), `Edit` (secondary), `Skip` (ghost).
Example ideas (design-side text, not data): Mon 08:00 Reel "The 15-second breakfast reveal"; Tue 12:30 TikTok "What the barista sees at 7am"; Wed 08:00 Reel "Three ways to order the same breakfast"; Thu 18:00 Shorts "Plating in ten seconds"; Fri 09:00 Reel "The dish regulars order without looking"; Sat 10:00 TikTok "Brunch table set-up, sped up"; Sun 17:00 Reel "The last slice of the week".
Card states: **approved** (gold outline, `Approved` chip, `Undo`); **skipped** (60% opacity, `Skipped` chip, `Restore`, `Another idea`); **open**; **editing**; **swapping**; **locked** (during save, buttons disabled).
"Your 7 days" panel: a row per day with a status chip (`To decide` / `Approved` / `Skipped` / `New idea coming`); count line "N approved · N skipped · N to decide"; note "Nothing is posted. Approved ideas go into your week, and you export it on the next screen."; CTA `Approve N and see my week` (when 0 approved: disabled `Approve and see my week`; when saving: Loading "Saving your week").

| # | State | Node | Mascot | Notes |
|---|---|---|---|---|
| 1 | Default | `13674:18161` | Adam Needs your OK | All 7 pending. |
| 2 | Idea open | `13674:18439` | (per Figma) | Wed expanded: "WHY ADAM RANKED THIS THIRD": "Adam compared [N] ordering-format videos from accounts of a similar size. They kept viewers longer than plain plate shots and held up across Instagram and TikTok. Confidence is medium because only [N] videos had full frame data." Then "SOURCE VIDEOS" (`@[handle] · [N]x`) and "MAHER'S SHOT LIST" (`[N] shots`, `[N] seconds`, `Kling 3.0`). |
| 3 | Editing a hook | `13674:18743` | (per Figma) | Tue card turns into an editor: field "Hook" with the current text, hint "Sara rewrites the script to match your change.", buttons `Save change`, `Cancel`. |
| 4 | Partly decided | `13674:19015` | Adam Needs your OK | Mon, Tue, Thu approved; Wed skipped; Fri-Sun pending. CTA "Approve 3 and see my week". |
| 5 | All skipped | `13674:19284` | (per Figma) | Banner-style empty message "You skipped every idea" / "Nothing will be scheduled this week. Restore them, or ask Adam for a fresh set." / `Restore all`, `Ask for a new week`. All cards in skipped state. |
| 6 | Confirm | `13675:18726` | Adam | Modal "Approve 3 ideas?" / "Mon, Tue and Thu go into your week. Wed is skipped and 3 are still undecided, so they stay out. Nothing is posted." / `Approve and see my week`, `Keep deciding`. Scrim shows the page behind. |
| 7 | Saving | `13675:19006` | Nora Working | Gold banner "Saving your week" / "Please keep this page open. Nothing is posted."; cards locked; CTA Loading "Saving your week". |
| 8 | Could not save | `13675:19285` | Nora Blocked | Red banner "We could not save your week" / "Your choices are kept on this page. Check your connection and try again." / `Try again`. |
| 9 | Another idea | `13675:19566` | Sara Working | Wed is a swapping card: two skeleton bars, chip "Sara is writing another idea", `Cancel`; the side panel row reads `New idea coming`. |

**Behaviour:** Approve / Skip are per card and reversible (Undo / Restore). "Another idea" swaps in a new idea from a fixture queue (`replacementIdeas`) after a short delay. Confirm modal appears when some ideas are undecided. State persists. The Confirm CTA goes to S7.


### 7.7 S7 Week and export (6 frames, 1440 x 1040)
Layout: title; optional banner; a **7-column week grid** of `DayCard`s; an **export panel** below. Mascot bottom right.
Copy: overline "YOUR WEEK"; title "Your week is approved"; subtitle "3 ideas are in your week. Nothing has been posted." Day card (approved): day, time, format chip, hook, and a chip `Clip approved` (gold, with dot) or `No clip yet`. Skipped/undecided days are dimmed: "Skipped" or "Not decided" and "Not in your week." Export panel: "Take your week with you" / "You get a PDF to share and a CSV for your own calendar. Nothing is posted for you." / `Export my week →`, `Copy to my calendar`.

| # | State | Node | Mascot | Notes |
|---|---|---|---|---|
| 1 | Approved | `13677:19162` | Nora Done | Mon (clip approved), Tue and Thu (no clip yet) approved; Wed skipped; Fri-Sun not decided. |
| 2 | Clips missing | `13677:19261` | Maher Needs your OK | Gold banner "Only 1 of 3 ideas has a video clip" / "Maher can make the other 2 with Kling 3.0 for about [N] credits. You would have about [N] of 700 left." / `Ask Maher for 2 clips`, `Skip clips`. |
| 3 | Exporting | `13677:19375` | Nora Working | Primary Loading "Preparing your files"; `Copy to my calendar` disabled. |
| 4 | Export ready | `13677:19476` | Nora Done | Banner "Your files are ready" / "Download them below. They stay available on this page for [N] days." File rows: `natashh-week.pdf` ("To share with your team · [N] KB"), `natashh-week.csv` ("For your own calendar · [N] KB"), each with `Download`. Note "Nothing was posted. You decide when and where each idea goes live." |
| 5 | Export failed | `13677:19585` | Nora Blocked | Red banner "We could not make your files" / "Your week is saved. Try again in a moment." / `Try again`. |
| 6 | Nothing approved | `13677:19696` | Nora Idle | Title "Your week is empty" / "You have not approved any ideas yet." Empty state: "No approved ideas yet" / "Approve at least one idea and it appears here as a day in your week." / `Back to your ideas`. |

**Behaviour:** export generates a **real** PDF (printable view or a library such as `@react-pdf/renderer`) and **real** CSV client-side from the approved week. Content comes from the fixtures. **File names and content must make clear nothing was posted.** "Copy to my calendar" copies CSV/ICS text to the clipboard (decide with the owner: ICS is not designed). "Ask Maher for 2 clips" is a replay: show a short working state then mark the clips as approved, but do **not** deduct credits in the ledger unless the fixture says so.

---

