import { z } from "zod";
import ledger from "@/fixtures/credit-ledger.json";
export const ledgerSchema = z.object({
  cap: z.literal(700),
  spent: z.number().nonnegative(),
  entries: z.array(
    z.object({
      when: z.string(),
      what: z.string(),
      model: z.literal("kling-3.0"),
      estimated: z.number().nonnegative().nullable(),
      actual: z.number().nonnegative().nullable(),
    }),
  ),
});
export const creditLedger = ledgerSchema.parse(ledger);
export function canGenerate(
  spent: number,
  estimate: number | null = null,
  cap = 700,
) {
  return (
    Number.isFinite(spent) &&
    spent >= 0 &&
    spent < cap &&
    (estimate === null ||
      (Number.isFinite(estimate) && estimate >= 0 && spent + estimate <= cap))
  );
}
export function replayCreditCost(
  current: number,
  fixture: { status: string; output: { creditsActual: number | string } },
) {
  return fixture.status === "final" &&
    typeof fixture.output.creditsActual === "number"
    ? current + fixture.output.creditsActual
    : current;
}
