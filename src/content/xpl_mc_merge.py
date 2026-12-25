#!/usr/bin/env python3
"""Merge hand-authored MC breakdowns (JSON on stdin) into src/content/xpl_mc.json."""
import json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
PATH = os.path.join(HERE, "xpl_mc.json")

cur = {}
if os.path.exists(PATH):
    cur = json.load(open(PATH))
new = json.load(sys.stdin)
cur.update(new)
json.dump(cur, open(PATH, "w"), ensure_ascii=False, indent=1, sort_keys=True)
print("merged", len(new), "-> total", len(cur))
