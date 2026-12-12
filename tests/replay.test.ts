import { test } from "node:test";
import assert from "node:assert/strict";
import { PDFDocument } from "pdf-lib";
import { readFile } from "node:fs/promises";
const pdfFont = readFile(
  new URL("../public/fonts/NotoSansArabic.ttf", import.meta.url),
);
const latinPdfFont = readFile(
  new URL("../public/fonts/space-grotesk-400.ttf", import.meta.url),
);
import {
  fixtures,
  loadFixture,
  onboardingSchema,
  metricText,
} from "../lib/fixtures";
import { canGenerate, creditLedger } from "../lib/credits";
import {
  initialRun,
  restoreRun,
  scenarioChoices,
  validateOnboarding,
} from "../lib/demo-state";
import { makeCsv, makePdf, csvCell } from "../lib/export";
import { screens, validVariant } from "../lib/config";
import { pdfTextRuns } from "../lib/pdf-text";
import { replayStepStatus } from "../lib/replay";

test("all saved fixtures satisfy the envelope; example metrics never appear as real counts", () => {
  assert.equal(Object.keys(fixtures).length, 12);
  for (const fixture of Object.values(fixtures)) {
    assert.equal(fixture.status, "example");
    assert.equal(fixture.produced_at, null);
  }
  assert.equal(metricText(45000, "example"), "[N]");
  assert.equal(metricText(45000, "final"), "45000");
  assert.throws(() =>
    loadFixture(onboardingSchema, { ...fixtures.onboarding, status: "live" }),
  );
});
test("credit checks block the cap, excess estimates and invalid values", () => {
  assert.equal(creditLedger.cap, 700);
  assert.equal(canGenerate(699), true);
  assert.equal(canGenerate(700), false);
  assert.equal(canGenerate(701), false);
  assert.equal(canGenerate(650, 50), true);
  assert.equal(canGenerate(650, 51), false);
  assert.equal(canGenerate(-1), false);
  assert.equal(canGenerate(NaN), false);
});
test("run persistence retains decisions and edits; corrupt or old storage falls back safely", () => {
  const run = initialRun();
  run.step = 4;
  run.spent = 700;
  run.clipVersion = "v1";
  run.clipDisposition = "fix-in-edit";
  run.referenceIds = ["dish-reveal:video-1"];
  run.choices.mon = {
    decision: "approved",
    hook: "My edited hook",
    clipApproved: false,
  };
  assert.deepEqual(restoreRun(JSON.stringify(run)), run);
  assert.equal(restoreRun("{broken").step, 0);
  assert.equal(restoreRun(JSON.stringify({ ...run, version: 0 })).step, 0);
  assert.equal(restoreRun(JSON.stringify({ ...run, step: 99 })).step, 0);
});
test("recovery statuses retain skipped clips, stopped work and saved results instead of claiming success", () => {
  assert.equal(replayStepStatus(5, 7, "all-done", true), "Skipped");
  assert.equal(replayStepStatus(5, 5, "agent-failed"), "Failed");
  assert.equal(replayStepStatus(4, 4, "stopped"), "Stopped");
  assert.equal(replayStepStatus(0, 4, "working", false, true), "Saved results");
});
test("onboarding requires city, description and at least one channel", () => {
  const input = {
    sector: "Restaurant or café",
    city: " ",
    description: " ",
    channels: [],
  };
  assert.ok(Object.values(validateOnboarding(input)).every(Boolean));
  assert.ok(
    Object.values(validateOnboarding(fixtures.onboarding.output)).every(
      (v) => !v,
    ),
  );
});
test("all 57 designed frames are addressable and unknown variants cannot force invalid state", () => {
  assert.equal(
    Object.values(screens).reduce((n, s) => n + s.states.length, 0),
    57,
  );
  for (const [screen, config] of Object.entries(screens))
    for (const state of config.states)
      assert.equal(validVariant(screen as keyof typeof screens, state), state);
  assert.equal(validVariant("approve", "not-real"), null);
});
test("approval scenarios retain pending items and never silently approve them", () => {
  const choices = scenarioChoices("partly-decided");
  assert.equal(
    Object.values(choices).filter((c) => c.decision === "approved").length,
    3,
  );
  assert.equal(
    Object.values(choices).filter((c) => c.decision === "pending").length,
    3,
  );
  assert.equal(choices.wed.decision, "skipped");
  assert.ok(
    Object.values(scenarioChoices("all-skipped")).every(
      (c) => c.decision === "skipped",
    ),
  );
});
test("exports include only the supplied approved week, edited hooks and posting disclaimer", async () => {
  const items = [
    {
      ...fixtures.ranking.output.ideas[0],
      hook: 'Edited, "approved" hook',
      clipApproved: true,
    },
  ];
  const csv = makeCsv(items);
  assert.match(csv, /Edited, ""approved"" hook/);
  assert.match(csv, /Nothing was posted/);
  assert.ok(!csv.includes(fixtures.ranking.output.ideas[1].hook));
  const bytes = await makePdf(items, await pdfFont, await latinPdfFont);
  assert.equal(new TextDecoder().decode(bytes.slice(0, 5)), "%PDF-");
  const pdf = await PDFDocument.load(bytes);
  assert.equal(pdf.getPageCount(), 1);
  assert.match(pdf.getTitle() ?? "", /Nothing was posted/);
});
test("CSV sanitises spreadsheet formulas and preserves line breaks inside quoted fields", () => {
  assert.equal(csvCell("=1+2"), '"\'=1+2"');
  assert.equal(csvCell("  @SUM(A1)"), '"\'  @SUM(A1)"');
  assert.equal(csvCell("a\nb"), '"a\nb"');
});

test("PDF punctuation follows the same LTR paragraph direction as the editor", () => {
  const runs = pdfTextRuns("فطور رائع · Café?!", (text) => text.length);
  const latin = runs.find((run) => run.text.includes("Café?!"));
  assert.ok(latin);
});

test("Wrapped PDF continuation retains the original paragraph isolate direction", () => {
  const paragraph = "Heading \u2067" + "فطور رائع ".repeat(25) + "Café?!\u2069";
  const start = paragraph.indexOf("Café");
  const runs = pdfTextRuns(
    paragraph,
    (text) => text.replace(/\p{Bidi_Control}/gu, "").length,
    start,
    paragraph.length,
  );
  const visual = runs
    .sort((a, b) => a.x - b.x)
    .map((run) => run.text.replace(/\p{Bidi_Control}/gu, ""))
    .join("");
  assert.equal(visual, "!?Café");
});

test("PDF retains Arabic and accented phrases in either base direction; CSV keeps exact hooks", async () => {
  const { getDocument } = await import("pdfjs-dist/legacy/build/pdf.mjs");
  for (const hook of [
    "فطور رائع · Café déjà vu",
    "Café déjà vu · فطور رائع",
    "فطور رائع · Café déjà vu · a\u0328 e\u0301",
    "فطور رائع · Café déjà vu · o\u0302\u0301",
    "فطور رائع · Café déjà vu · Café؟ · pố‑déjeuner",
    "\u2067فطور رائع\u2069 · \u2066Café déjà vu\u2069",
    "\u200Fفطور رائع\u200E · Café déjà vu",
  ]) {
    const items = [
      {
        ...fixtures.ranking.output.ideas[0],
        hook,
        clipApproved: false,
      },
    ];
    const bytes = await makePdf(items, await pdfFont, await latinPdfFont);
    const pdf = await PDFDocument.load(bytes);
    assert.equal(pdf.getPageCount(), 1);
    assert.ok(makeCsv(items).includes(items[0].hook));
    const parsed = await getDocument({
      data: bytes.slice(),
      useSystemFonts: true,
    }).promise;
    const content = await (
      await parsed.getPage(1)
    ).getTextContent({ disableNormalization: true });
    const text = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join("");
    assert.ok(text.includes("فطور رائع"), text);
    assert.ok(text.includes("Café déjà vu"), text);
    if (hook.includes("\u0328")) assert.ok(text.includes("ą é"), text);
    if (hook.includes("\u0302")) assert.ok(text.includes("ố"), text);
    if (hook.includes("؟")) {
      assert.ok(text.includes("؟"), text);
      assert.ok(text.includes("pố‑déjeuner"), text);
    }
    await parsed.destroy();
  }
});

test("Font shaping keeps brackets paired around Latin phrases in RTL hooks", async () => {
  const { default: fontkit } = await import("@pdf-lib/fontkit");
  const arabic = fontkit.create(await pdfFont);
  const latin = fontkit.create(await latinPdfFont);
  for (const pair of [
    ["(", ")"],
    ["[", "]"],
  ]) {
    const runs = pdfTextRuns(
      `فطور ${pair[0]}Café?!${pair[1]}`,
      (text) => text.length,
    );
    const visual = runs
      .sort((a, b) => a.x - b.x)
      .map((run) =>
        (/\p{Script=Arabic}/u.test(run.text) ? arabic : latin)
          .layout(run.text, { ccmp: false })
          .glyphs.flatMap((glyph) => glyph.codePoints)
          .map((cp) => String.fromCodePoint(cp))
          .join(""),
      )
      .join("");
    assert.ok(visual.includes(`${pair[0]}Café?!${pair[1]}`), visual);
  }
});
