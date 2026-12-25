#!/usr/bin/env python3
"""Merge hand-authored grammar/quiz per-option reasons into site/content/quiz-xpl.json.

Input (stdin): JSON list of {"q":str, "o":[str,...], "wx":[str,...], "why"?:str, "fixed"?:str}.
For each entry the key is hashq(q + "|" + "|".join(o)) — identical to the app's
gxKey/xcQKey hash — and the value {"wrong":wx, ...} is stored. Each (q,o) is
verified to exist in a grammar/quiz content file; unknown ones abort the merge
so transcription errors are caught. wx must be parallel to o, with "" at the
correct index and a reason for every other option.
"""
import json, glob, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.normpath(os.path.join(HERE, "..", "..", "site"))
CONTENT = os.path.join(SITE, "content")
OUT = os.path.join(CONTENT, "quiz-xpl.json")


def hashq(s):
    h = 0
    for ch in s:
        h = (h * 31 + ord(ch)) & 0xFFFFFFFF
        if h >= 0x80000000:
            h -= 0x100000000
    u = h & 0xFFFFFFFF
    if u == 0:
        return "m0"
    digs = "0123456789abcdefghijklmnopqrstuvwxyz"
    out = ""
    while u > 0:
        out = digs[u % 36] + out
        u //= 36
    return "m" + out


def all_items():
    index = {}  # (q, tuple(o)) -> answer index a
    for f in glob.glob(os.path.join(CONTENT, "**", "*.json"), recursive=True):
        base = os.path.basename(f)
        if base in ("dictionary.json", "exam-xpl.json", "quiz-xpl.json") or base.startswith("exam-"):
            continue
        try:
            d = json.load(open(f))
        except Exception:
            continue
        def walk(x):
            if isinstance(x, dict):
                if "q" in x and "o" in x and "a" in x and isinstance(x["o"], list):
                    index[(x["q"], tuple(str(o) for o in x["o"]))] = x.get("a")
                for v in x.values():
                    walk(v)
            elif isinstance(x, list):
                for v in x:
                    walk(v)
        walk(d)
    return index


def main():
    new = json.load(sys.stdin)
    index = all_items()
    cur = {}
    if os.path.exists(OUT):
        cur = json.load(open(OUT))
    added = 0
    for e in new:
        q = e["q"]
        o = [str(x) for x in e["o"]]
        a = index.get((q, tuple(o)))
        if a is None:
            sys.exit("NOT FOUND in content: %r / %r" % (q, o))
        wx = e.get("wx")
        if wx is not None:
            if len(wx) != len(o):
                sys.exit("wx length %d != options %d for %r" % (len(wx), len(o), q))
            if a < len(wx) and wx[a] != "":
                sys.exit("correct index %d must be empty in wx for %r" % (a, q))
            for j in range(len(o)):
                if j != a and not wx[j]:
                    sys.exit("missing reason for option %d of %r" % (j, q))
        D = {}
        if wx is not None:
            D["wrong"] = wx
        if e.get("why"):
            D["why"] = e["why"]
        if e.get("fixed"):
            D["fixed"] = e["fixed"]
        cur["q" + hashq(q + "|" + "|".join(o))] = D
        added += 1
    json.dump(cur, open(OUT, "w"), ensure_ascii=False, separators=(",", ":"))
    print("merged", added, "-> total", len(cur), "in", OUT)


if __name__ == "__main__":
    main()
