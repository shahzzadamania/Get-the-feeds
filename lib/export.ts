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
  const fontFor = (text: string) =>
    /\p{Script=Arabic}/u.test(text) ? font : latinFont;
  const width = (text: string, size: number) =>
    fontFor(text).widthOfTextAtSize(text, size);
  let page = doc.addPage([595, 842]);
  let y = 790;
  // Embed the local OFL font: Latin accents and Arabic shaping are retained,
  // without contacting a font CDN or stripping the owner's approved words.
  const clean = (s: string) => s.normalize("NFC").replace(/[\r\n\t]+/g, " ");
  const line = (s: string, size = 12) => {
    if (y < 60) {
      page = doc.addPage([595, 842]);
      y = 790;
    }
    for (const run of pdfTextRuns(clean(s), (text) => width(text, size)))
      page.drawText(run.text, {
        x: 48 + run.x,
        y,
        size,
        font: fontFor(run.text),
      });
    y -= size + 10;
  };
  line("Your approved week", 24);
  line("Nothing was posted. You decide when and where each idea goes live.");
  line("Example content — not a captured agent run.", 10);
  y -= 16;
  for (const item of items) {
    line(`${item.day} ${item.time} - ${item.format}`, 16);
    const words = clean(item.hook).split(/\s+/);
    let text = "";
    for (const word of words) {
      if (
        pdfTextRuns(text + word, (s) => width(s, 12)).reduce(
          (total, run) => total + width(run.text, 12),
          0,
        ) > 490
      ) {
        line(text);
        text = "";
      }
      text += word + " ";
    }
    if (text) line(text);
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
