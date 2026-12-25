#!/usr/bin/env python3
"""Build site/content/dictionary.json: every content word used in the app, with
a definition. Curated vocab/idioms/phrasal entries (rich: IPA, example, level)
win; the rest get a WordNet gloss. WordNet also gates out code identifiers and
proper nouns (anything it can't define is dropped).

Run:  python3 src/content/dict_build.py
Needs NLTK WordNet data at $NLTK_DATA or /tmp/t25/nltk_data (see session notes).
"""
import re, glob, json, os, sys, html

ROOT = os.path.join(os.path.dirname(__file__), "..", "..", "site")
ROOT = os.path.abspath(ROOT)
NLTK = os.environ.get("NLTK_DATA", "/tmp/t25/nltk_data")

import nltk
nltk.data.path.insert(0, NLTK)
from nltk.corpus import wordnet as wn

POS = {"n": "noun", "v": "verb", "a": "adjective", "s": "adjective", "r": "adverb"}

# ---- 1. collect every word token the app shows ----------------------------
tokens = {}  # surface(lower) -> count
TOKRE = re.compile(r"[A-Za-z][A-Za-z'-]*[A-Za-z]")
def feed(text):
    for m in TOKRE.findall(text or ""):
        w = m.strip("'-").lower()
        if 2 <= len(w) <= 24:
            tokens[w] = tokens.get(w, 0) + 1

paths = (glob.glob(os.path.join(ROOT, "content", "**", "*.json"), recursive=True)
         + glob.glob(os.path.join(ROOT, "content", "**", "*.md"), recursive=True)
         + [os.path.join(ROOT, "index.html"), os.path.join(ROOT, "words.js")])
for p in paths:
    try:
        feed(open(p, encoding="utf-8", errors="ignore").read())
    except Exception:
        pass
print("surface tokens collected:", len(tokens))

# ---- 2. curated entries (rich) --------------------------------------------
curated = {}   # headword(lower) -> entry
def load_list(fn, src):
    fp = os.path.join(ROOT, "content", "w", fn)
    if not os.path.exists(fp):
        return
    for e in json.load(open(fp, encoding="utf-8")):
        w = (e.get("w") or "").strip()
        if not w:
            continue
        curated[w.lower()] = {
            "w": w, "p": e.get("pos", ""), "d": e.get("meaning", ""),
            "ipa": e.get("ipa", ""), "ex": e.get("ex", ""),
            "syn": e.get("syn", ""), "lv": e.get("lv", ""), "s": src,
        }
load_list("vocab.json", "core")
load_list("idioms.json", "idiom")
load_list("phrasal.json", "phrasal")
print("curated entries:", len(curated))

# ---- 3. glossary terms from index.html ------------------------------------
gloss = {}
try:
    h = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    m = re.search(r"var GLOSS=(\[.*?\]);", h, re.S)
    arr = json.loads(m.group(1))
    for row in arr:
        term = row[0]
        gloss[term.lower()] = {"w": term, "p": "IELTS term", "d": row[2],
                               "ex": row[3] if len(row) > 3 else "", "s": "gloss"}
    print("glossary terms:", len(gloss))
except Exception as e:
    print("glossary parse failed:", e)

# ---- 4. WordNet lookup for the rest ---------------------------------------
def wn_entry(surface):
    """Return (headword_lemma, entry) or None."""
    best = None
    for tag in ("n", "v", "a", "r"):
        lemma = wn.morphy(surface, tag) or surface
        ss = wn.synsets(lemma, pos=tag)
        if ss:
            # most common synset first (wordnet orders by frequency)
            s = ss[0]
            d = s.definition()
            ex = s.examples()[0] if s.examples() else ""
            cand = (lemma, {"w": lemma, "p": POS[s.pos()], "d": d, "ex": ex, "s": "wn"})
            if best is None:
                best = cand
    if best:
        return best
    # try without pos restriction (covers lemma forms morphy misses)
    ss = wn.synsets(surface)
    if ss:
        s = ss[0]
        return (surface, {"w": surface, "p": POS.get(s.pos(), ""),
                          "d": s.definition(),
                          "ex": s.examples()[0] if s.examples() else "", "s": "wn"})
    return None

entries = {}   # headword(lower) -> entry
alias = {}     # surface(lower) -> headword(lower), when different

# seed with curated + glossary (headword = the word itself)
for k, e in curated.items():
    entries[k] = e
for k, e in gloss.items():
    entries.setdefault(k, e)

miss = 0
for surf in tokens:
    if surf in entries or surf in alias:
        continue
    r = wn_entry(surf)
    if not r:
        miss += 1
        continue
    head, e = r
    hl = head.lower()
    if hl not in entries:
        entries[hl] = e
    if surf != hl:
        alias[surf] = hl

print("headword entries:", len(entries), "| aliases:", len(alias), "| not found:", miss)

# ---- 5. write -------------------------------------------------------------
# list sorted by headword for stable diffs; aliases as a compact map
out = {
    "n": len(entries),
    "words": [entries[k] for k in sorted(entries)],
    "alias": alias,
}
dst = os.path.join(ROOT, "content", "dictionary.json")
json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
sz = os.path.getsize(dst)
print("wrote", dst, "%.0f KB" % (sz / 1024), "| headwords", len(entries), "| aliases", len(alias))
