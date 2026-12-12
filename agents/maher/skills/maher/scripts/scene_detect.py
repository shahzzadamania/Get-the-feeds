import os, shutil, subprocess, re, sys, json

def find_bin(name):
    p = shutil.which(name)
    if p: return p
    base = os.path.expanduser("~/.hermes/tools")
    if os.path.isdir(base):
        for d in sorted(os.listdir(base), reverse=True):
            if d.startswith("ffmpeg"):
                c = os.path.join(base, d, name)
                if os.path.exists(c): return c
    return None

FFMPEG = find_bin("ffmpeg")
FFPROBE = find_bin("ffprobe")

def probe(path):
    """ffprobe when present, otherwise parse ffmpeg -i."""
    if FFPROBE:
        r = run([FFPROBE, "-v", "error", "-print_format", "json", "-show_format", "-show_streams", path])
        try:
            d = json.loads(r.stdout)
        except Exception:
            return probe_ffmpeg(path)
        out = {"file": path, "duration_s": None, "fps": None, "width": None, "height": None,
               "video_codec": None, "audio_codec": None, "audio": False}
        fmt = d.get("format", {})
        if fmt.get("duration"):
            out["duration_s"] = round(float(fmt["duration"]), 3)
        for s in d.get("streams", []):
            if s.get("codec_type") == "video" and not out["width"]:
                out.update(width=s.get("width"), height=s.get("height"), video_codec=s.get("codec_name"))
                fr = s.get("avg_frame_rate") or s.get("r_frame_rate") or ""
                if "/" in fr:
                    n, dn = fr.split("/")
                    if dn and float(dn):
                        out["fps"] = round(float(n) / float(dn), 3)
            if s.get("codec_type") == "audio" and not out["audio"]:
                out.update(audio=True, audio_codec=s.get("codec_name"))
        return out
    return probe_ffmpeg(path)

def run(cmd):
    return subprocess.run(cmd, capture_output=True, text=True)

def probe_ffmpeg(path):
    """Parse `ffmpeg -i` stderr when ffprobe is unavailable."""
    r = run([FFMPEG, "-hide_banner", "-i", path])
    txt = r.stderr
    info = {"file": path, "duration_s": None, "fps": None, "width": None, "height": None,
            "video_codec": None, "audio_codec": None, "audio": False}
    m = re.search(r"Duration: (\d+):(\d+):(\d+\.\d+)", txt)
    if m:
        h, mi, s = m.groups(); info["duration_s"] = round(int(h)*3600 + int(mi)*60 + float(s), 3)
    v = re.search(r"Video: (\w+).*?(\d{2,5})x(\d{2,5})", txt)
    if v:
        info["video_codec"] = v.group(1); info["width"] = int(v.group(2)); info["height"] = int(v.group(3))
    f = re.search(r"([\d.]+) fps", txt)
    if f: info["fps"] = float(f.group(1))
    a = re.search(r"Audio: (\w+)", txt)
    if a: info["audio"] = True; info["audio_codec"] = a.group(1)
    return info

def detect(path, threshold=0.3, min_len=0.4):
    cmd = [FFMPEG, "-hide_banner", "-i", path, "-filter:v",
           f"select='gt(scene,{threshold})',showinfo", "-f", "null", "-"]
    r = run(cmd)
    times = sorted({round(float(m), 3) for m in re.findall(r"pts_time:([0-9.]+)", r.stderr)})
    info = probe(path)
    dur = info.get("duration_s") or 0
    cuts = []
    prev = 0.0
    for t in times + [dur]:
        if t - prev >= min_len:
            cuts.append({"in": round(prev, 3), "out": round(t, 3), "dur": round(t - prev, 3)})
            prev = t
    print(json.dumps({"file": path, "threshold": threshold, "duration_s": dur, "cuts": cuts}, indent=2))
    return cuts

if __name__ == "__main__":
    import argparse
    ap = argparse.ArgumentParser(description="Detect cuts with ffmpeg scene scores")
    ap.add_argument("file"); ap.add_argument("--threshold", type=float, default=0.3)
    ap.add_argument("--min-len", type=float, default=0.4)
    a = ap.parse_args()
    if not FFMPEG: sys.exit("ffmpeg not found")
    detect(a.file, a.threshold, a.min_len)
