import type { Idea } from "./fixtures";
import { pdfTextRuns } from "./pdf-text";
export type ExportItem = Idea & { clipApproved: boolean };
// Quote every cell and neutralise spreadsheet formulas, including after whitespace.
export function csvCell(value: string) {
  const safe = /^[\s]*[=+@-]/.test(value) ? "'" + value : value;
  return '"' + safe.replaceAll('"', '""') + '"';
}
export function makeCsv(items: ExportItem[]) {
  return (
    "\ufeff" +
    [
      ["Day", "Time", "Format", "Hook", "Clip", "Posting status"],
      ...items.map((i) => [
        i.day,
        i.time,
        i.format,
        i.hook,
        i.clipApproved ? "Approved" : "No clip yet",
        "Nothing was posted",
      ]),
    ]
      .map((row) => row.map(csvCell).join(","))
      .join("\r\n")
  );
}
export async function makePdf(
  items: ExportItem[],
  fontBytes?: Uint8Array,
  latinFontBytes?: Uint8Array,
) {
  const { PDFDocument } = await import("pdf-lib");
  const { default: fontkit } = await import("@pdf-lib/fontkit");
  const doc = await PDFDocument.create();
  doc.registerFontkit(fontkit);
  doc.setTitle("Approved week — Nothing was posted");
  const localFont = async (path: string, bytes?: Uint8Array) => {
    if (bytes) return bytes;
    const response = await fetch(path);
    if (!response.ok)
      throw new Error(
        "PDF font unavailable; your CSV and approved week are kept.",
      );
    return new Uint8Array(await response.arrayBuffer());
  };
  // Keep precomposed Arabic glyphs: pdf-lib cannot position fontkit's separate dot marks.
  const font = await doc.embedFont(
    await localFont("/fonts/NotoSansArabic.ttf", fontBytes),
    {
      subset: true,
      features: { ccmp: false },
    },
  );
  // Noto Sans Arabic lacks Vietnamese precomposed letters; the bundled Latin font covers them.
  const latinFont = await doc.embedFont(
    await localFont("/fonts/space-grotesk-400.ttf", latinFontBytes),
    { subset: true },
  );
  const coverage = new Map(
    [font, latinFont].map((f) => [f, new Set(f.getCharacterSet())]),
  );
  const segmenter = new Intl.Segmenter(undefined, { granularity: "grapheme" });
  const fontRuns = (text: string) => {
    const preferred = /\p{Script=Arabic}/u.test(text)
      ? [font, latinFont]
      : [latinFont, font];
    const parts: { text: string; font: typeof font }[] = [];
    // Bidi controls affect pdfTextRuns' embedding, but have no painted glyph or width.
    for (const { segment } of segmenter.segment(
      text.replace(/\p{Bidi_Control}/gu, ""),
    )) {
      const chosen = preferred.find((f) =>
        Array.from(segment).every((char) =>
          coverage.get(f)!.has(char.codePointAt(0)!),
        ),
      );
      if (!chosen)
        throw new Error(
          "A character is not covered by the bundled PDF fonts. Your exact text is kept in CSV.",
        );
      const previous = parts.at(-1);
      if (previous?.font === chosen) previous.text += segment;
      else parts.push({ text: segment, font: chosen });
    }
    return parts;
  };
  const width = (text: string, size: number) =>
    fontRuns(text).reduce(
      (total, part) => total + part.font.widthOfTextAtSize(part.text, size),
      0,
    );
  let page = doc.addPage([595, 842]);
  let y = 790;
  // Embed the local OFL font: Latin accents and Arabic shaping are retained,
  // without contacting a font CDN or stripping the owner's approved words.
  const clean = (s: string) => s.normalize("NFC").replace(/[\r\n\t]+/g, " ");
  const line = (s: string, size = 12, range?: [number, number]) => {
    if (y < 60) {
      page = doc.addPage([595, 842]);
      y = 790;
    }
    for (const run of pdfTextRuns(
      clean(s),
      (text) => width(text, size),
      range?.[0],
      range?.[1],
    )) {
      let x = 48 + run.x;
      for (const part of fontRuns(run.text)) {
        page.drawText(part.text, {
          x,
          y,
          size,
          font: part.font,
        });
        x += part.font.widthOfTextAtSize(part.text, size);
      }
    }
    y -= size + 10;
  };
  line("Your approved week", 24);
  line("Nothing was posted. You decide when and where each idea goes live.");
  line("Example content — not a captured agent run.", 10);
  y -= 16;
  for (const item of items) {
    line(`${item.day} ${item.time} - ${item.format}`, 16);
    const paragraph = clean(item.hook).trim().replace(/\s+/g, " ");
    let start = 0,
      end = 0;
    for (const word of paragraph.matchAll(/\S+/g)) {
      const nextEnd = word.index + word[0].length;
      if (
        end > start &&
        pdfTextRuns(paragraph, (s) => width(s, 12), start, nextEnd).reduce(
          (total, run) => total + width(run.text, 12),
          0,
        ) > 490
      ) {
        line(paragraph, 12, [start, end]);
        start = word.index;
      }
      end = nextEnd;
    }
    if (end > start) line(paragraph, 12, [start, end]);
    line(item.clipApproved ? "Clip approved" : "No clip yet", 10);
    y -= 16;
  }
  return doc.save();
}
export function downloadFile(bytes: BlobPart, type: string, name: string) {
  const url = URL.createObjectURL(new Blob([bytes], { type }));
  const a = document.createElement("a");
  a.href = url;
  a.download = name;
  a.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}
