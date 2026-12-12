export const PRODUCT_NAME = "Natashh Reel Room";
export const DEMO_BUSINESS = "[Business name]";
export const agents = [
  {
    id: "nora",
    name: "Nora",
    role: "Plans your week and finds what is working.",
  },
  {
    id: "maher",
    name: "Maher",
    role: "Studies top videos and directs the shots.",
  },
  { id: "sara", name: "Sara", role: "Writes hooks, captions and scripts." },
  {
    id: "adam",
    name: "Adam",
    role: "Ranks ideas by what is likely to perform.",
  },
] as const;
export const steps = [
  "Searching Oriane for winning videos",
  "Picking the real winners",
  "Studying hooks, shots and pacing",
  "Writing the Pattern Report",
  "Writing hooks, captions and scripts",
  "Directing the shots and a test clip",
  "Ranking ideas for your week",
];
export const screens = {
  home: { path: "/", label: "Home", states: ["default"] },
  start: {
    path: "/start",
    label: "S1 · Onboarding",
    states: [
      "first-visit",
      "default",
      "error",
      "all-fields-need-attention",
      "other-sector-selected",
      "submitting",
      "could-not-start",
      "starting",
    ],
  },
  run: {
    path: "/run",
    label: "S2 · Agents working",
    states: [
      "starting",
      "working",
      "step-open",
      "stop-confirm",
      "stopped",
      "welcome-back",
      "few-videos-found",
      "oriane-unreachable",
      "agent-failed",
      "credit-limit-reached",
      "all-done",
    ],
  },
  videos: {
    path: "/videos",
    label: "S3 · Winning videos",
    states: [
      "loading",
      "success",
      "source-video-open",
      "thin-data",
      "no-results",
      "could-not-load",
    ],
  },
  scripts: {
    path: "/scripts",
    label: "S4 · Scripts and shot list",
    states: [
      "writing",
      "maher-still-writing",
      "hooks-and-captions",
      "shot-list",
      "visual-direction",
      "change-requested",
      "could-not-write",
    ],
  },
  review: {
    path: "/review",
    label: "S5 · Video review",
    states: [
      "ready-to-send",
      "generating-v1",
      "review-of-v1",
      "revised-prompt",
      "generating-v2",
      "compare-v1-and-v2",
      "approved",
      "kling-did-not-return-a-clip",
      "credit-limit-reached",
    ],
  },
  approve: {
    path: "/approve",
    label: "S6 · Approval queue",
    states: [
      "default",
      "idea-open",
      "editing-a-hook",
      "partly-decided",
      "all-skipped",
      "confirm",
      "saving",
      "could-not-save",
      "another-idea",
    ],
  },
  week: {
    path: "/week",
    label: "S7 · Week and export",
    states: [
      "approved",
      "clips-missing",
      "exporting",
      "export-ready",
      "export-failed",
      "nothing-approved",
    ],
  },
} as const;
export type Screen = keyof typeof screens;
export function validVariant(screen: Screen, value: string | null) {
  return value && (screens[screen].states as readonly string[]).includes(value)
    ? value
    : null;
}
