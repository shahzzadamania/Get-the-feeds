import os, subprocess, shutil
from PIL import Image, ImageDraw, ImageFont

S = "."
W = S + "/intro"
FR = W + "/frames"
if os.path.isdir(FR):
    for f in os.listdir(FR):
        os.remove(os.path.join(FR, f))   # only my own PNG frames from the previous run
else:
    os.makedirs(FR)
FONT = "/System/Library/Fonts/Supplemental/Arial Bold.ttf"
SIZE, FPS, INTRO = 1080, 24, 3.2

bg = Image.open(W + "/bg.png").convert("RGBA")
F = lambda px: ImageFont.truetype(FONT, px)
f_over, f_h, f_sub, f_name, f_role = F(28), F(100), F(38), F(40), F(27)
GOLD, WHITE, SOFT = (196, 154, 44), (255, 255, 255), (217, 212, 199)

agents = [("nora", "Nora", "Finds what works"), ("maher", "Maher", "Directs the video"),
          ("sara", "Sara", "Writes the hooks"), ("adam", "Adam", "Ranks the ideas")]
centres = [135, 405, 675, 945]
t0s = [0.9, 1.1, 1.3, 1.5]
port = {k: Image.open(f"{W}/{k}.png").convert("RGBA") for k, _, _ in agents}
TOP = 520

def ease(x):
    x = max(0.0, min(1.0, x))
    return 1 - (1 - x) ** 3

def text(img, s, font, color, x, y, a, center=False):
    if a <= 0:
        return
    layer = Image.new("RGBA", img.size, (0, 0, 0, 0))
    d = ImageDraw.Draw(layer)
    if center:
        w = d.textlength(s, font=font)
        x = x - w / 2
    d.text((x, y), s, font=font, fill=color + (int(255 * a),))
    img.alpha_composite(layer)

def frame(t):
    img = bg.copy()
    text(img, "NATASHH   ·   YOUR AI TEAM", f_over, GOLD, 56, 64, ease((t - 0.1) / 0.3))
    text(img, "Meet your", f_h, WHITE, 56, 104, ease((t - 0.2) / 0.35))
    text(img, "AI team.", f_h, GOLD, 56, 214, ease((t - 0.35) / 0.35))
    text(img, "Four agents turn what works", f_sub, SOFT, 56, 345, ease((t - 0.7) / 0.3))
    text(img, "into a week of videos you approve.", f_sub, SOFT, 56, 392, ease((t - 0.8) / 0.3))
    for i, (k, name, role) in enumerate(agents):
        t0 = t0s[i]
        p = ease((t - t0) / 0.45)
        if p > 0:
            im = port[k].copy()
            alpha = im.getchannel("A").point(lambda v, p=p: int(v * ease((t - t0) / 0.35)))
            im.putalpha(alpha)
            x = centres[i] - im.size[0] // 2
            y = int(TOP + 70 * (1 - p))
            img.alpha_composite(im, (x, y)) if y >= 0 else None
        text(img, name, f_name, WHITE, centres[i], 442, ease((t - t0 - 0.1) / 0.3), center=True)
        text(img, role, f_role, GOLD, centres[i], 492, ease((t - t0 - 0.15) / 0.3), center=True)
    return img.convert("RGB")

n = int(INTRO * FPS)
for i in range(n):
    frame(i / FPS).save(f"{FR}/f_{i:03d}.png")
print("frames", n)

FF = "ffmpeg"
r = subprocess.run([FF, "-y", "-hide_banner", "-loglevel", "error", "-framerate", str(FPS), "-i", FR + "/f_%03d.png",
                    "-c:v", "libx264", "-crf", "17", "-preset", "medium", "-pix_fmt", "yuv420p", W + "/intro_only.mp4"],
                   capture_output=True, text=True, timeout=180)
print("intro encode rc", r.returncode, r.stderr[-400:])
