"""Oriane search from the CLI, cost-aware. Reads MCP_ORIANE_API_KEY / ORIANE_API_KEY from .env."""
import argparse, json, os, sys, urllib.request

BASE = "https://connect.oriane.xyz"
COST = {"basic": 2, "default": 24, "full": 48}

def key():
    if os.environ.get("ORIANE_API_KEY"): return os.environ["ORIANE_API_KEY"]
    if os.environ.get("MCP_ORIANE_API_KEY"): return os.environ["MCP_ORIANE_API_KEY"]
    for p in [os.path.expanduser("~/.hermes/.env"), os.path.expanduser("~/.hermes/profiles/maher/.env")]:
        if os.path.exists(p):
            for line in open(p):
                if line.startswith(("ORIANE_API_KEY=", "MCP_ORIANE_API_KEY=")):
                    return line.split("=", 1)[1].strip()
    sys.exit("no Oriane key in env or .env")

def call(path, payload=None):
    data = json.dumps(payload).encode() if payload is not None else None
    req = urllib.request.Request(BASE + path, data=data,
        headers={"Authorization": "Bearer " + key(), "Content-Type": "application/json"})
    return json.loads(urllib.request.urlopen(req, timeout=120).read())

def search(query, projection="basic", limit=1, sort=None, wallet=False):
    q = {"limit": limit, "offset": 0, "projection": projection}
    if sort: q["sort"] = sort
    if query: q["query"] = query if isinstance(query, dict) else {"operator": "and", "filters": {}}
    r = call("/rest/contents/search", q)
    est = r.get("metadata", {}).get("pagination", {}).get("totalCount", 0)
    print(json.dumps({"requested": limit, "projection": projection,
                      "totalCount": est, "estimated_credits": min(limit, est) * COST[projection]}, indent=2))
    if limit > 1:
        print(json.dumps(r.get("data", {}).get("results", [])[:limit], indent=2)[:4000])
    return r

if __name__ == "__main__":
    ap = argparse.ArgumentParser(description="Oriane search (cost-aware)")
    ap.add_argument("--query", help="JSON query object")
    ap.add_argument("--projection", default="basic", choices=list(COST))
    ap.add_argument("--limit", type=int, default=1)
    ap.add_argument("--sort", default=None)
    ap.add_argument("--wallet", action="store_true")
    a = ap.parse_args()
    if a.wallet:
        print(json.dumps(call("/rest/wallet"), indent=2)); sys.exit()
    search(json.loads(a.query) if a.query else None, a.projection, a.limit, a.sort)
