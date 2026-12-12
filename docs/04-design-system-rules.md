> **Superseded.** This was an earlier Tailwind-default plan. The app uses the Natashh tokens: see `design/tailwind-theme.css` and section 4 of `16-devin-master-brief.md`.

# Design System Rules File (hackathon app)

Base: **Tailwind CSS, default theme** (decided 2026-12-12). Source of truth: Tailwind's default theme variables and the components we build in code. System owner: you. Product context: `03-flow-and-screens-to-design.md`, section 1.
Independent from the Natashh theme file; do not import its tokens.
First draft. The five-prompt test at the bottom has not been run.

## Rules for Claude and Devin
- Use only Tailwind default tokens by name. No raw hex, no arbitrary values like `w-[437px]` or `text-[#123456]`.
- If a token or component is not listed here or in Tailwind's default theme, stop and ask. Do not invent it.
- Dark or light, one choice for the whole app (see Missing).
- Every interactive element gets default, hover, focus-visible, disabled. Focus ring is never removed.

## Tokens (by name and role)
| Token | Role | Use it for | Never use it for |
|---|---|---|---|
| `bg-white` / `bg-zinc-950` | page surface (light / dark) | app background | cards on the same surface |
| `bg-zinc-50` / `bg-zinc-900` | raised surface | cards, panels | page background |
| `border-zinc-200` / `border-zinc-800` | dividers, card borders | separating panels | emphasis |
| `text-zinc-950` / `text-zinc-50` | primary text | body, titles | disabled text |
| `text-zinc-500` | secondary text | captions, metadata | essential information |
| `text-sm`, `text-base`, `text-lg`, `text-2xl`, `text-4xl` | type scale | body, titles, hero | more than 5 sizes on one screen |
| `font-medium`, `font-semibold` | weight | labels, headings | body paragraphs |
| spacing `1,2,3,4,6,8,12,16` | spacing scale | padding, gaps | one-off values |
| `rounded-lg`, `rounded-xl`, `rounded-full` | radius | cards, buttons, avatars | mixing radii in one card |
| `shadow-sm` | elevation | cards on hover, drawers | everything |
Status colours use Tailwind's `green-600` (approved), `amber-500` (needs review / limited data), `red-600` (failed / cap reached), `blue-600` (generating / in progress). One accent (to choose, see Missing) is the only other colour.

## Components
| Component | For | Use when | Do not use when | States | Nearest wrong substitute |
|---|---|---|---|---|---|
| Button (primary/secondary/ghost) | actions | one primary per view (Approve, Generate) | navigation | default, hover, focus, disabled, loading | link styled as button |
| Agent card | show an agent's status and current step | S2 | listing outputs | idle, working, done, failed | generic card |
| Step list with progress | show agent steps, time left | S2 | static lists | pending, running, done, failed | spinner |
| Query chip | show an Oriane query run | S2, S3 | actions | default | button |
| Video card | one winning video (thumbnail, views, interaction rate) | S3 | the user's own clips | default, hover, selected, limited-data | plain image |
| Format row | group of video cards under a named format | S3 | single videos | default, expanded | tabs |
| Document panel | scripts and shot lists beside a chat | S4 | short messages | loading, partial, done | modal |
| Player + timestamp notes | Maher's QC | S5 | plain playback | loading, generating %, v1 / v2, failed | native video only |
| Credit meter | Higgsfield credits used of 700 | everywhere in generation | decoration | ok, low (<100 left), exhausted | progress bar |
| Approval item | idea, reason, sources, Approve / Edit / Skip | S6 | read-only lists | pending, approved, edited, skipped | table row |
| Calendar (7-day) | schedule approved items | S6, S7 | month planning | empty, filled | date picker |
| Banner | "Replaying a saved run" | always while on saved data | errors | info | toast |

## Layout rules
- Max content width `max-w-6xl`, page padding `p-6` (desktop). Laptop/projector only; mobile is out of scope unless you change it.
- Two-pane layouts (S4, S5) use a 1/3 + 2/3 split with `gap-6`.
- One primary button per view, bottom-right of its panel.
- Video thumbnails are 16:9 or 9:16 (vertical clips); never stretch.
- Text on images always has a solid or gradient scrim, not bare text.

## Missing from the system (ask instead of inventing)
- Light or dark mode for the app (dark suits video; your call).
- The one accent colour and the font family (Tailwind default sans unless you choose).
- Icon set (suggest lucide).
- Whether to use shadcn/ui as the component base or hand-build the components above.
- Logo and product name.

## Five-prompt test (not run)
| Task | Rules that held | What failed | Rule changed |
|---|---|---|---|
| Design S3 for one restaurant | not run | not run | |
| Design S5 with a failed generation | not run | not run | |
| Design the empty approval queue | not run | not run | |
| Design the credit meter at 90% | not run | not run | |
| Design S2 with one agent failing | not run | not run | |

## Decision
You decide the Missing items by the time we start S3. After the first screens are built, run the five tasks and tighten any rule that failed.
