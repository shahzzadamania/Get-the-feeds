import { z } from "zod";
import onboarding from "@/fixtures/00-onboarding.json";
import queries from "@/fixtures/01-oriane-queries.json";
import report from "@/fixtures/02-pattern-report.json";
import formats from "@/fixtures/03-formats.json";
import scripts from "@/fixtures/04-scripts.json";
import shotlist from "@/fixtures/05-shotlist-and-bible.json";
import handoff from "@/fixtures/06-kling-handoff.json";
import v1 from "@/fixtures/07-generation-v1.json";
import qc from "@/fixtures/08-qc-report-v1.json";
import v2 from "@/fixtures/09-generation-v2.json";
import ranking from "@/fixtures/10-ranking.json";
import week from "@/fixtures/11-weekly-plan.json";

const metric = z.union([z.number().nonnegative(), z.literal("[N]")]);
const ids = z.array(z.string());
const confidence = z.enum(["High", "Medium", "Low"]);
export const onboardingSchema = z.object({
  sector: z.string(),
  city: z.string(),
  description: z.string(),
  channels: z.array(z.string()),
});
export const videoSchema = z.object({
  id: z.string(),
  handle: z.string(),
  platform: z.string(),
  views: metric,
  followers: metric,
  length_s: metric,
  caption: z.string().optional(),
  thumbnail: z.string().optional(),
  url: z.url().optional(),
});
export const ideaSchema = z.object({
  id: z.string(),
  day: z.string(),
  time: z.string(),
  format: z.string(),
  hook: z.string(),
  why: z.string(),
  confidence,
  sourceIds: ids,
  shotCount: metric.optional(),
  durationS: metric.optional(),
});
export type Idea = z.infer<typeof ideaSchema>;
export type Video = z.infer<typeof videoSchema>;
export type Onboarding = z.infer<typeof onboardingSchema>;
export const decisionSchema = z.enum(["pending", "approved", "skipped"]);
export type Decision = z.infer<typeof decisionSchema>;
export function fixtureSchema<T extends z.ZodType>(output: T) {
  return z.object({
    step: z.number().int().min(0).max(11),
    agent: z.enum(["nora", "maher", "sara", "adam", "user"]),
    status: z.enum(["pending", "example", "final"]),
    produced_at: z.string().nullable(),
    inputs: ids,
    output,
    sources: z.array(
      z.object({
        id: z.string().optional(),
        url: z.url().optional(),
        label: z.string().optional(),
      }),
    ),
    notes: z.string().optional(),
  });
}
export function loadFixture<T extends z.ZodType>(schema: T, data: unknown) {
  return fixtureSchema(schema).parse(data);
}
const generationSchema = z.object({
  prompt: z.string(),
  creditsEstimated: metric,
  creditsActual: metric,
  clip: z.string().nullable(),
  poster: z.string(),
  diff: z.object({ added: ids, removed: ids }).optional(),
  comparison: z
    .array(z.object({ label: z.string(), v1: z.number(), v2: z.number() }))
    .optional(),
});
export const fixtures = {
  onboarding: loadFixture(onboardingSchema, onboarding),
  queries: loadFixture(
    z.object({
      queries: z.array(
        z.object({
          text: z.string(),
          totalCount: metric,
          items: z.array(videoSchema),
        }),
      ),
    }),
    queries,
  ),
  report: loadFixture(
    z.object({
      hookTypes: ids,
      avgShotLengthS: metric,
      pacing: z.string(),
      framing: z.string(),
      textOverlays: z.string(),
      audio: z.string(),
      lengthS: metric,
      cta: z.string(),
      confidence,
    }),
    report,
  ),
  formats: loadFixture(
    z.object({
      formats: z.array(
        z.object({
          id: z.string(),
          name: z.string(),
          why: z.string(),
          confidence,
          metricX: metric,
          videoIds: ids,
        }),
      ),
    }),
    formats,
  ),
  scripts: loadFixture(
    z.object({
      formats: z.array(
        z.object({
          formatId: z.string(),
          hooks: z.array(
            z.object({
              id: z.string(),
              label: z.string(),
              text: z.string(),
              script: z.string(),
              caption: z.string(),
              basedOn: ids,
            }),
          ),
        }),
      ),
    }),
    scripts,
  ),
  shotlist: loadFixture(
    z.object({
      shots: z.array(
        z.object({
          n: z.number(),
          timeS: z.string(),
          shot: z.string(),
          movement: z.string(),
          happens: z.string(),
          sourceIds: ids,
          risky: z.boolean().optional(),
        }),
      ),
      visual: z.object({
        light: z.string(),
        lenses: z.string(),
        look: z.string(),
        sound: z.string(),
        onScreenText: z.string(),
        palette: ids,
      }),
    }),
    shotlist,
  ),
  handoff: loadFixture(
    z.object({
      shots: z.array(
        z.object({
          n: z.number(),
          prompt: z.string(),
          references: ids,
          durationS: metric,
          aspect: z.string(),
          resolution: z.string(),
        }),
      ),
    }),
    handoff,
  ),
  v1: loadFixture(generationSchema, v1),
  qc: loadFixture(
    z.object({
      scores: z.array(
        z.object({ label: z.string(), value: z.number().min(0).max(10) }),
      ),
      notes: z.array(
        z.object({
          t0: z.number(),
          t1: z.number(),
          kind: z.string(),
          text: z.string(),
        }),
      ),
      verdict: z.enum(["approve", "regenerate", "fix-in-edit"]),
      reason: z.string(),
    }),
    qc,
  ),
  v2: loadFixture(generationSchema, v2),
  ranking: loadFixture(
    z.object({
      ideas: z.array(ideaSchema),
      replacementIdeas: z.array(ideaSchema),
    }),
    ranking,
  ),
  week: loadFixture(
    z.object({
      items: z.array(
        ideaSchema.extend({
          decision: decisionSchema,
          clipApproved: z.boolean(),
        }),
      ),
    }),
    week,
  ),
};
export const videos = Array.from(
  new Map(
    fixtures.queries.output.queries
      .flatMap((q) => q.items)
      .map((v) => [v.id, v]),
  ).values(),
);
export function metricText(value: number | string, status: string) {
  return status === "final" ? String(value) : "[N]";
}
export const hasExamples = Object.values(fixtures).some(
  (f) => f.status !== "final",
);
