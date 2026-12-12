import { z } from "zod";
import { fixtures, onboardingSchema, decisionSchema } from "./fixtures";
import { creditLedger } from "./credits";
const choicesSchema = z.record(
  z.string(),
  z.object({
    decision: decisionSchema,
    hook: z.string(),
    clipApproved: z.boolean(),
  }),
);
export const runSchema = z.object({
  version: z.literal(1),
  onboarding: onboardingSchema,
  step: z.number().int().min(0).max(7),
  running: z.boolean(),
  spent: z.number().nonnegative(),
  choices: choicesSchema,
  savedChoices: choicesSchema.nullable(),
  clipVersion: z.enum(["v1", "v2"]).nullable(),
  clipDisposition: z.enum(["approved", "fix-in-edit"]).nullable().default(null),
  clipSkipped: z.boolean().default(false),
  thinData: z.boolean().default(false),
  searchScope: z.enum(["local", "wider"]).default("local"),
  savedResults: z.boolean().default(false),
  referenceIds: z.array(z.string()),
  selectedHook: z.string().nullable(),
  prompt: z.string(),
  promptV2: z.string().default(fixtures.v2.output.prompt),
  hookEdits: z.record(z.string(), z.string()).default({}),
  changes: z.array(z.string()),
});
export type RunState = z.infer<typeof runSchema>;
export const STORAGE_KEY = "natashh-replay-v1";
export function initialRun(): RunState {
  return {
    version: 1,
    onboarding: {
      sector: "Restaurant or café",
      city: "",
      description: "",
      channels: [],
    },
    step: 0,
    running: false,
    spent: creditLedger.spent,
    choices: Object.fromEntries(
      fixtures.week.output.items.map((i) => [
        i.id,
        { decision: i.decision, hook: i.hook, clipApproved: i.clipApproved },
      ]),
    ),
    savedChoices: null,
    clipVersion: null,
    clipDisposition: null,
    clipSkipped: false,
    thinData: false,
    searchScope: "local",
    savedResults: false,
    referenceIds: [],
    selectedHook: null,
    prompt: fixtures.handoff.output.shots[0]?.prompt ?? "",
    promptV2: fixtures.v2.output.prompt,
    hookEdits: {},
    changes: [],
  };
}
export function restoreRun(text: string | null): RunState {
  if (!text) return initialRun();
  try {
    const result = runSchema.safeParse(JSON.parse(text));
    return result.success ? result.data : initialRun();
  } catch {
    return initialRun();
  }
}
export function scenarioChoices(variant: string) {
  const choices = initialRun().choices;
  if (
    [
      "partly-decided",
      "confirm",
      "saving",
      "could-not-save",
      "approved",
      "clips-missing",
      "exporting",
      "export-ready",
      "export-failed",
    ].includes(variant)
  ) {
    ["mon", "tue", "thu"].forEach((id) => {
      if (choices[id]) choices[id].decision = "approved";
    });
    if (choices.wed) choices.wed.decision = "skipped";
    if (choices.mon)
      choices.mon.clipApproved =
        fixtures.v1.status === "final" && !!fixtures.v1.output.clip;
  }
  if (variant === "all-skipped")
    Object.values(choices).forEach((c) => (c.decision = "skipped"));
  return choices;
}
export function validateOnboarding(input: z.infer<typeof onboardingSchema>) {
  return {
    city: !input.city.trim() ? "Enter your city." : "",
    description: !input.description.trim()
      ? "Add one sentence about your place."
      : "",
    channels: input.channels.length === 0 ? "Choose at least one channel." : "",
  };
}
