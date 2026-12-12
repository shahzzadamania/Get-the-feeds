#!/usr/bin/env bash
# Batch frames to a vision model. Order: ANTHROPIC_API_KEY -> Claude Code CLI -> fail loudly.
set -euo pipefail
FRAMES="${1:?frames dir}"; OUT="${2:-vision-notes.json}"
PROMPT="${3:-}"
BATCH="${VISION_BATCH:-8}"
MODEL="${VISION_MODEL:-claude-sonnet-5}"
CLAUDE_BIN="${CLAUDE_BIN:-$(ls -d "$HOME/Library/Application Support/Claude/claude-code"/*/*/claude.app/Contents/MacOS/claude 2>/dev/null | tail -1)}"
LIST=$(ls "$FRAMES"/*.jpg 2>/dev/null | sort | head -n "$BATCH")
[ -z "$LIST" ] && { echo "no frames in $FRAMES" >&2; exit 1; }
DEFAULT_PROMPT="You are a film QC reviewer. For each image, list ONLY defects you can actually see: hands/fingers, garbled or drifting text, identity drift, warped geometry, physics errors, flicker cues, composition problems in a 9:16 frame. Answer as JSON: {\"frames\":[{\"file\":\"...\",\"defects\":[{\"category\":\"...\",\"note\":\"...\"}],\"clean\":true|false}]}. No praise, no summary."
P="${PROMPT:-$DEFAULT_PROMPT}"
if [ -n "${ANTHROPIC_API_KEY:-}" ]; then
  python3 - "$LIST" "$P" "$MODEL" "$OUT" <<'PY'
import base64, json, os, sys, urllib.request
files = sys.argv[1].splitlines(); prompt = sys.argv[2]; model = sys.argv[3]; out = sys.argv[4]
content = [{"type":"text","text":prompt}]
for f in files:
    content.append({"type":"text","text":os.path.basename(f)})
    content.append({"type":"image","source":{"type":"base64","media_type":"image/jpeg",
                    "data":base64.b64encode(open(f,"rb").read()).decode()}})
body = json.dumps({"model":model,"max_tokens":2000,"messages":[{"role":"user","content":content}]}).encode()
req = urllib.request.Request("https://api.anthropic.com/v1/messages", data=body,
        headers={"x-api-key":os.environ["ANTHROPIC_API_KEY"],"anthropic-version":"2023-06-01","content-type":"application/json"})
r = json.loads(urllib.request.urlopen(req, timeout=300).read())
text = "".join(b.get("text","") for b in r.get("content",[]) if b.get("type")=="text")
json.dump({"model":model,"raw":text}, open(out,"w"), indent=2)
print(out)
PY
elif [ -n "$CLAUDE_BIN" ] && "$CLAUDE_BIN" -p "reply with OK" >/dev/null 2>&1; then
  {
    echo "$P"
    echo "Frames to review:"
    for f in $LIST; do echo "- $f"; done
  } > /tmp/maher_vision_prompt.txt
  "$CLAUDE_BIN" -p "$(cat /tmp/maher_vision_prompt.txt)" --allowedTools Read > "$OUT"
  echo "$OUT"
else
  echo "NO VISION BACKEND: set ANTHROPIC_API_KEY, or log in to Claude Code (claude -> /login)." >&2
  echo "Frames and contact sheets are ready; score manually with qc_score.py." >&2
  exit 2
fi
