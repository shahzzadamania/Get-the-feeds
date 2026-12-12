import bidiFactory from "bidi-js";
const bidi = bidiFactory();
/** Position directional runs in visual order; let fontkit shape right-to-left scripts. */
export function pdfTextRuns(text: string, width: (text: string) => number) {
  if (!text) return [];
  // Match the LTR document/editor paragraph direction, not the first character's script.
  const embedding = bidi.getEmbeddingLevels(text, "ltr");
  const indices = bidi.getReorderedIndices(text, embedding);
  const rank = new Map(indices.map((index, position) => [index, position]));
  const runs: { text: string; x: number; rank: number }[] = [];
  for (let start = 0; start < text.length; ) {
    let end = start + 1;
    while (
      end < text.length &&
      embedding.levels[end] === embedding.levels[start]
    )
      end++;
    const logical = text.slice(start, end);
    // Fontkit reorders RTL script runs but does not apply Unicode bracket mirroring.
    const rtl = Boolean(embedding.levels[start] & 1);
    const mirrored = rtl
      ? Array.from(logical)
          .map((char) => bidi.getMirroredCharacter(char) ?? char)
          .join("")
      : logical;
    // Standalone punctuation is shaped LTR, so also order those glyphs visually here.
    const neutralRtl =
      rtl && !/[\p{Script=Arabic}\p{Script=Hebrew}]/u.test(logical);
    runs.push({
      text: neutralRtl ? Array.from(mirrored).reverse().join("") : mirrored,
      x: 0,
      rank: Math.min(
        ...Array.from(
          { length: end - start },
          (_, i) => rank.get(start + i) ?? start + i,
        ),
      ),
    });
    start = end;
  }
  let x = 0;
  for (const run of [...runs].sort((a, b) => a.rank - b.rank)) {
    run.x = x;
    x += width(run.text);
  }
  return runs;
}
