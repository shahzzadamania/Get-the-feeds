#!/usr/bin/env python3
"""Build a local keyword candidate matrix from services, areas and modifiers.

No network calls: this produces the candidate list a human then validates
against autocomplete, People Also Ask and the local pack.

Usage:
  python3 keyword_matrix.py --services "teeth whitening,root canal" \
      --areas "Dubai Marina,JLT" --city Dubai --out candidates.csv
  python3 keyword_matrix.py --client client.json --out candidates.csv
"""

import argparse
import csv
import itertools
import json
import re
import sys

DEFAULT_MODIFIERS = ["near me", "best", "cheap", "open now"]
EMERGENCY = {"emergency", "24 hour", "24-hour", "same day", "urgent", "late night"}
PRICE = {"cheap", "affordable", "price", "cost", "budget", "deals"}
COMPARISON = {"best", "top", "reviews", "rated"}


def classify(keyword):
    k = keyword.lower()
    words = set(re.findall(r"[a-z0-9-]+", k))
    if words & EMERGENCY:
        return "emergency"
    if words & PRICE:
        return "price"
    if words & COMPARISON:
        return "comparison"
    return "routine"


def load_client(path):
    with open(path, encoding="utf-8") as fh:
        c = json.load(fh)
    services = [s.get("name", "") if isinstance(s, dict) else str(s)
                for s in c.get("services", [])]
    areas = (c.get("business", {}).get("service_area")
             or [c.get("business", {}).get("address", "")])
    city = areas[-1] if areas else ""
    return [s for s in services if s], [a for a in areas if a], city


def build(services, areas, city, modifiers, include_bare):
    rows = []
    for service, area in itertools.product(services, areas):
        rows.append({"keyword": f"{service} {area}", "service": service,
                     "area": area, "modifier": "", "intent": "routine",
                     "length": 2})
        for mod in modifiers:
            if mod == "near me":
                kw = f"{service} near me"
                rows.append({"keyword": kw, "service": service, "area": "",
                             "modifier": mod, "intent": "routine", "length": 2})
                continue
            kw = f"{mod} {service} {area}"
            rows.append({"keyword": kw, "service": service, "area": area,
                         "modifier": mod, "intent": classify(kw), "length": 3})
        if include_bare:
            kw = f"{service} {city}".strip()
            rows.append({"keyword": kw, "service": service, "area": city,
                         "modifier": "", "intent": "routine", "length": 2})
    seen, unique = set(), []
    for r in rows:
        if r["keyword"].lower() not in seen:
            seen.add(r["keyword"].lower())
            unique.append(r)
    return unique


def main(argv=None):
    ap = argparse.ArgumentParser(description=__doc__,
                                 formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--services", help="comma-separated service names")
    ap.add_argument("--areas", help="comma-separated neighbourhoods/areas")
    ap.add_argument("--city", default="", help="city used for bare-service variants")
    ap.add_argument("--modifiers", default=",".join(DEFAULT_MODIFIERS))
    ap.add_argument("--client", help="client.json to read services and areas from")
    ap.add_argument("--no-bare", action="store_true", help="skip service+city rows")
    ap.add_argument("--out", help="CSV output path")
    args = ap.parse_args(argv)

    if args.client:
        services, areas, city = load_client(args.client)
    else:
        services = [s.strip() for s in (args.services or "").split(",") if s.strip()]
        areas = [a.strip() for a in (args.areas or "").split(",") if a.strip()]
        city = args.city

    if not services or not areas:
        print("Need at least one service and one area (or --client).", file=sys.stderr)
        return 2

    modifiers = [m.strip() for m in args.modifiers.split(",") if m.strip()]
    rows = build(services, areas, city, modifiers, not args.no_bare)

    if args.out:
        with open(args.out, "w", newline="", encoding="utf-8") as fh:
            writer = csv.DictWriter(fh, fieldnames=list(rows[0].keys()))
            writer.writeheader()
            writer.writerows(rows)
        print(f"{len(rows)} candidates written to {args.out}")
    else:
        writer = csv.DictWriter(sys.stdout, fieldnames=list(rows[0].keys()))
        writer.writeheader()
        writer.writerows(rows)

    by_intent = {}
    for r in rows:
        by_intent[r["intent"]] = by_intent.get(r["intent"], 0) + 1
    print(f"{len(rows)} candidates: " + ", ".join(f"{k}={v}" for k, v in sorted(by_intent.items())),
          file=sys.stderr)
    return 0


if __name__ == "__main__":
    sys.exit(main())
