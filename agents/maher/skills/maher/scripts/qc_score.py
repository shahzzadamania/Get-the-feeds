"""Weighted QC scoring for a clip, from a vision-notes JSON."""
import json, sys, argparse

WEIGHTS = {"brief":15,"comp":10,"move":10,"light":10,"consistency":15,"artefacts":15,"motion":10,"hook":5,"pacing":5,"audio":5}
NAMES = {"brief":"Brief adherence","comp":"Composition","move":"Camera move","light":"Lighting & colour",
         "consistency":"Consistency","artefacts":"AI artefacts","motion":"Motion & coherence","hook":"Hook strength",
         "pacing":"Pacing","audio":"Audio & sync"}
EDIT_FIXABLE = {"comp","move","light","motion","hook","pacing","audio"}

def score(notes):
    s = notes.get("scores", {})
    missing = [k for k in WEIGHTS if k not in s]
    if missing:
        raise SystemExit(f"missing scores: {', '.join(missing)} (all ten categories required)")
    for k, v in s.items():
        if not isinstance(v, (int, float)) or not 1 <= v <= 10:
            raise SystemExit(f"score out of range for {k}: {v!r} (1-10)")
    total = round(sum(s[k] / 10.0 * WEIGHTS[k] for k in WEIGHTS), 1)
    low = [k for k in WEIGHTS if s[k] < 6]
    veto = [k for k in ("consistency", "artefacts") if s[k] < 5]
    if veto:
        verdict = "REGENERATE"
        reason = f"structural defect in {', '.join(NAMES[k] for k in veto)} — not fixable in the edit"
    elif total >= 85 and not low:
        verdict = "APPROVE"; reason = "clears every gate"
    elif total < 60:
        verdict = "REGENERATE"; reason = f"weighted {total} below 60"
    elif set(low) <= EDIT_FIXABLE:
        verdict = "FIX IN EDIT"; reason = f"low only in edit-fixable areas: {', '.join(NAMES[k] for k in low)}"
    else:
        verdict = "REGENERATE"; reason = f"low in {', '.join(NAMES[k] for k in low)}"
    defects = notes.get("defects", [])
    untimed = [d for d in defects if "start" not in d or "end" not in d]
    return {"weighted": total, "verdict": verdict, "reason": reason, "low": low, "veto": veto,
            "untimed_defects": len(untimed), "defects": defects, "scores": s}

def report(notes):
    r = score(notes)
    print(f"CLIP: {notes.get('clip','(unnamed)')}  {notes.get('duration_s','?')}s  v{notes.get('version','?')}")
    print("SCORES: " + " · ".join(f"{k} {r['scores'][k]}" for k in WEIGHTS))
    print(f"WEIGHTED: {r['weighted']} / 100  ->  {r['verdict']}")
    print(f"WHY: {r['reason']}")
    if r["defects"]:
        print("\nDEFECTS")
        for d in r["defects"]:
            ts = f"{d.get('start','??')}–{d.get('end','??')}" if "start" in d else "NO TIMESTAMP"
            print(f"  {ts} | {d.get('category','?')} | {d.get('note','')}")
    if r["untimed_defects"]:
        print(f"\nWARNING: {r['untimed_defects']} defect(s) without timestamps — a QC note without a timecode is not a QC note.")
    return r

FIXTURES = {
 "pass": {"clip":"fixture-pass.mp4","duration_s":6,"version":1,
          "scores":{"brief":9,"comp":9,"move":9,"light":8,"consistency":9,"artefacts":9,"motion":8,"hook":8,"pacing":9,"audio":8},
          "defects":[]},
 "fail": {"clip":"fixture-fail.mp4","duration_s":6,"version":1,
          "scores":{"brief":7,"comp":7,"move":8,"light":7,"consistency":4,"artefacts":4,"motion":6,"hook":6,"pacing":7,"audio":6},
          "defects":[{"start":"3.4","end":"4.1","category":"artefacts","note":"hand fuses into handle"},
                     {"start":"5.6","end":"6.0","category":"consistency","note":"label text drifts"}]}
}

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Score a clip against the QC rubric")
    ap.add_argument("notes", nargs="?")
    ap.add_argument("--brief", help="handoff JSON for reference (not required)")
    ap.add_argument("--self-test", action="store_true")
    a = ap.parse_args()
    if a.self_test:
        ok = True
        p = report(FIXTURES["pass"]); print()
        f = report(FIXTURES["fail"])
        ok &= p["verdict"] == "APPROVE"
        ok &= f["verdict"] == "REGENERATE"
        print("\nSELF-TEST:", "PASS" if ok else "FAIL")
        sys.exit(0 if ok else 1)
    if not a.notes:
        sys.exit("usage: qc_score.py notes.json | --self-test")
    report(json.load(open(a.notes)))
