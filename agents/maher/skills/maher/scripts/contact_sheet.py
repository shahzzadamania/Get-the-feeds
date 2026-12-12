"""Contact sheets with burned-in timestamps and frame indices."""
import os, sys, math, argparse
from PIL import Image, ImageDraw, ImageFont

def load_font(size):
    for p in ["/System/Library/Fonts/SFNSMono.ttf", "/System/Library/Fonts/Menlo.ttc",
              "/System/Library/Fonts/Supplemental/Arial.ttf"]:
        if os.path.exists(p):
            try: return ImageFont.truetype(p, size)
            except Exception: pass
    return ImageFont.load_default()

def build(frames_dir, outdir, per_sheet=12, cols=4, tile_w=320, fps=10.0):
    os.makedirs(outdir, exist_ok=True)
    files = sorted(f for f in os.listdir(frames_dir) if f.lower().endswith((".jpg", ".png")))
    if not files: sys.exit("no frames found")
    font = load_font(18)
    sheets = []
    for s in range(math.ceil(len(files) / per_sheet)):
        batch = files[s*per_sheet:(s+1)*per_sheet]
        probe_img = Image.open(os.path.join(frames_dir, batch[0]))
        ratio = probe_img.height / probe_img.width
        tile_h = int(tile_w * ratio)
        rows = math.ceil(len(batch) / cols)
        sheet = Image.new("RGB", (cols*tile_w, rows*tile_h), (18, 18, 18))
        d = ImageDraw.Draw(sheet)
        for i, f in enumerate(batch):
            im = Image.open(os.path.join(frames_dir, f)).convert("RGB").resize((tile_w, tile_h))
            x, y = (i % cols)*tile_w, (i // cols)*tile_h
            sheet.paste(im, (x, y))
            idx = files.index(f) + 1
            label = f"#{idx} {f}  {(idx-1)/fps:0.2f}s"
            d.rectangle([x, y, x+tile_w, y+24], fill=(0, 0, 0))
            d.text((x+4, y+3), label, fill=(255, 255, 255), font=font)
        out = os.path.join(outdir, f"sheet_{s+1:02d}.jpg")
        sheet.save(out, quality=82)
        sheets.append({"sheet": out, "frames": batch, "first_index": files.index(batch[0])+1, "last_index": files.index(batch[-1])+1})
    for s in sheets:
        print(f"{s['sheet']}  frames {s['first_index']}-{s['last_index']}")
    return sheets

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Build contact sheets from a frames directory")
    ap.add_argument("frames_dir"); ap.add_argument("--out", default=None)
    ap.add_argument("--per-sheet", type=int, default=12); ap.add_argument("--cols", type=int, default=4)
    ap.add_argument("--tile-w", type=int, default=320); ap.add_argument("--fps", type=float, default=10.0)
    a = ap.parse_args()
    outdir = a.out or os.path.join(os.path.dirname(a.frames_dir.rstrip("/")), "sheets")
    build(a.frames_dir, outdir, a.per_sheet, a.cols, a.tile_w, a.fps)
