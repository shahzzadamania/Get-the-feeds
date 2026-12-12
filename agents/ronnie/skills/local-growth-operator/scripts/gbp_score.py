#!/usr/bin/env python3
"""Score a Google Business Profile against the local-growth rubric.

Reads client.json (see templates/intake-brief.md), prints a weighted score,
critical policy risks, and the highest-value fixes.

Usage:
  python3 gbp_score.py client.json
  python3 gbp_score.py client.json --json
  cat client.json | python3 gbp_score.py -
"""

import json
import sys

BANDS = ((80, "STRONG"), (60, "NEEDS WORK"), (0, "WEAK"))

CRITICAL_FLAGS = {
    "incentivized_reviews": "Incentives for reviews — remove immediately; policy violation",
    "review_gating": "Review gating — ask every customer the same way",
    "ai_premises_photos": "AI imagery of premises/product — remove; must represent reality",
    "name_keyword_stuffed": "Keyword-stuffed name — suspension risk; revert to signage name",
    "health_claims": "Health outcome claims in copy — remove before publishing",
}


def clamp(v, lo, hi):
    return max(lo, min(hi, v))


def score_category(p):
    fit = (p.get("category_fit") or "match").lower()
    return {"match": 15, "adjacent": 9, "mismatch": 0}.get(fit, 0)


def score_secondary(c):
    cats = (c.get("business", {}).get("secondary_categories")
            or c.get("profile", {}).get("secondary_categories") or [])
    n = len(cats)
    if 2 <= n <= 4:
        return 5
    if n == 1 or n == 5:
        return 3
    return 0


def score_name(p):
    return 5 if p.get("name_compliant") else 0


def score_description(p):
    chars = int(p.get("description_chars") or len(p.get("description") or ""))
    if 600 <= chars <= 750:
        base = 8
    elif 400 <= chars < 600:
        base = 5
    elif 200 <= chars < 400:
        base = 3
    else:
        base = 0
    if base and not p.get("description_has_keyword"):
        base = max(0, base - 3)
    return base


def score_hours(p):
    s = 6 if p.get("hours_complete") else 0
    days = int(p.get("special_hours_days") or 0)
    if days >= 30:
        s += 2
    elif days > 0:
        s += 1
    return clamp(s, 0, 8)


def score_services(p):
    total = int(p.get("services_count") or 0)
    priced = int(p.get("services_with_price") or 0)
    if total == 0:
        return 0
    return round(8 * clamp(priced / total, 0, 1), 1)


def score_attributes(p):
    n = int(p.get("attributes_true") or 0)
    if n >= 5:
        return 7
    if n >= 3:
        return 5
    if n >= 1:
        return 2
    return 0


def score_photos(p):
    total = int(p.get("photos_total") or 0)
    recent = int(p.get("photos_last_30d") or 0)
    s = 8 if total >= 20 else 5 if total >= 10 else 2 if total > 0 else 0
    s += 4 if recent >= 4 else 2 if recent >= 1 else 0
    return clamp(s, 0, 12)


def score_posts(p):
    n = int(p.get("posts_last_30d") or 0)
    if n >= 4:
        return 10
    if n >= 2:
        return 7
    if n == 1:
        return 4
    return 0


def score_reviews(r):
    total = int(r.get("total") or 0)
    rating = float(r.get("rating") or 0)
    days = int(r.get("last_review_days") if r.get("last_review_days") is not None else 999)
    rate = float(r.get("response_rate") or 0)

    s = 7 if total >= 20 else 5 if total >= 10 else 2 if total > 0 else 0
    s += 5 if rating >= 4.5 else 3 if rating >= 4.3 else 1 if rating > 0 else 0
    s += 5 if days <= 30 else 3 if days <= 90 else 0
    s += 5 if rate >= 0.9 else 3 if rate >= 0.5 else 0
    return clamp(s, 0, 22)


DIMENSIONS = [
    ("Primary category fit", 15, lambda c: score_category(c.get("profile", {})),
     "Pick the category the local-pack leaders use for your top keyword"),
    ("Secondary categories", 5, lambda c: score_secondary(c),
     "Keep 2–4 secondaries, each backed by a service and a photo or post"),
    ("Name compliance", 5, lambda c: score_name(c.get("profile", {})),
     "Use the real-world name only"),
    ("Description", 8, lambda c: score_description(c.get("profile", {})),
     "Write 600–750 chars with one primary keyword, no prices or offers"),
    ("Hours + special hours", 8, lambda c: score_hours(c.get("profile", {})),
     "Fix the local weekend and enter the next 90 days of exceptions"),
    ("Services / products", 8, lambda c: score_services(c.get("profile", {})),
     "List every service with a price or a 'from' price"),
    ("Attributes + links", 7, lambda c: score_attributes(c.get("profile", {})),
     "Set true attributes and add UTM parameters to the website link"),
    ("Photos", 12, lambda c: score_photos(c.get("profile", {})),
     "Reach 20 owned photos and add 1–2 real photos a week"),
    ("Posts", 10, lambda c: score_posts(c.get("profile", {})),
     "Publish 4+ posts a month, mixing proof, offers and local news"),
    ("Reviews", 22, lambda c: score_reviews(c.get("reviews", {})),
     "Clear 20 reviews, 4.5 stars, a review in the last 30 days, 100% replies"),
]


def evaluate(client):
    rows = []
    for name, weight, fn, fix in DIMENSIONS:
        got = fn(client)
        rows.append({"dimension": name, "weight": weight, "score": round(got, 1),
                     "gap": round(weight - got, 1), "fix": fix})

    total = round(sum(r["score"] for r in rows), 1)
    band = next(label for threshold, label in BANDS if total >= threshold)

    criticals = [msg for flag, msg in CRITICAL_FLAGS.items()
                 if (client.get("risk") or {}).get(flag)]

    fixes = sorted([r for r in rows if r["gap"] > 0],
                   key=lambda r: (r["gap"] / r["weight"], r["gap"]),
                   reverse=True)

    return {"business": (client.get("business") or {}).get("name", "Unnamed"),
            "market": client.get("market"), "vertical": client.get("vertical"),
            "score": total, "band": band, "criticals": criticals,
            "dimensions": rows, "top_fixes": fixes[:5]}


def render(res):
    out = []
    out.append(f"{res['business']} — {res['score']}/100 — {res['band']}")
    if res["criticals"]:
        out.append("\nCRITICAL — fix before anything else:")
        for c in res["criticals"]:
            out.append(f"  ! {c}")
    out.append("\nScorecard:")
    out.append(f"  {'dimension':28} {'score':>7} / weight")
    for r in res["dimensions"]:
        out.append(f"  {r['dimension']:28} {r['score']:>7} / {r['weight']}")
    out.append("\nTop fixes (impact-weighted):")
    for i, f in enumerate(res["top_fixes"], 1):
        out.append(f"  {i}. {f['dimension']} (+{f['gap']} pts) — {f['fix']}")
    if not res["top_fixes"]:
        out.append("  Nothing material — move to content and service pages.")
    return "\n".join(out)


def main(argv):
    if len(argv) < 2:
        print(__doc__)
        return 2
    path = argv[1]
    raw = sys.stdin.read() if path == "-" else open(path, encoding="utf-8").read()
    try:
        client = json.loads(raw)
    except json.JSONDecodeError as exc:
        print(f"Invalid JSON: {exc}", file=sys.stderr)
        return 2

    res = evaluate(client)
    if "--json" in argv:
        print(json.dumps(res, indent=2))
    else:
        print(render(res))
    return 0


if __name__ == "__main__":
    sys.exit(main(sys.argv))
