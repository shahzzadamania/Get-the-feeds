import bidiFactory from "bidi-js";
const bidi = bidiFactory();
/** Keep logical reading order in the stream, but position each directional run visually. */
export function pdfTextRuns(text: string, width: (text: string) => number) {
  if (!text) return [];
  const embedding = bidi.getEmbeddingLevels(text);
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
    runs.push({
      text: text.slice(start, end),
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
