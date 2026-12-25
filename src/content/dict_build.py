#!/usr/bin/env python3
"""Build site/content/dictionary.json: up to 35,000 of the most common English
words (everyday + IELTS-frequent), each with a WordNet-style definition and a
CEFR flag (A1-C2).

Pipeline:
  - headwords = the most frequent English lemmas (wordfreq) that WordNet can
    define, plus every curated / glossary / in-app word, capped at MAX_WORDS.
  - definitions = WordNet first synset (pos + gloss + example); curated
    vocab/idioms/phrasal entries win (they add IPA, example, hand-set level).
  - CEFR level = CEFR-J + Octanove word lists where available, else a
    frequency (Zipf) estimate. Honest: non-listed levels are estimates.
  - alias map: inflected surface forms -> base headword (search resolves them).

Run:  NLTK_DATA=/tmp/t25/nltk_data python3 -I src/content/dict_build.py
Needs: pip install nltk wordfreq ; WordNet data at $NLTK_DATA (curl the zip from
raw.githubusercontent.com/nltk/nltk_data/gh-pages/packages/corpora/wordnet.zip,
unzip to $NLTK_DATA/corpora/wordnet, chmod -R go-w).
"""
import re, glob, json, os, csv

ROOT = os.path.abspath(os.path.join(os.path.dirname(__file__), "..", "..", "site"))
CEFRDIR = os.path.join(os.path.dirname(__file__), "cefr")
NLTK = os.environ.get("NLTK_DATA", "/tmp/t25/nltk_data")
MAX_WORDS = 35000

import nltk
nltk.data.path.insert(0, NLTK)
from nltk.corpus import wordnet as wn
from wordfreq import top_n_list, zipf_frequency
import cmudict
CMU = cmudict.dict()

# ARPAbet -> IPA (for generating pronunciation of every word from CMUdict)
ARPA_IPA = {"AA":"ɑ","AE":"æ","AH":"ʌ","AO":"ɔ","AW":"aʊ","AY":"aɪ","B":"b","CH":"tʃ",
 "D":"d","DH":"ð","EH":"ɛ","ER":"ɝ","EY":"eɪ","F":"f","G":"ɡ","HH":"h","IH":"ɪ","IY":"i",
 "JH":"dʒ","K":"k","L":"l","M":"m","N":"n","NG":"ŋ","OW":"oʊ","OY":"ɔɪ","P":"p","R":"ɹ",
 "S":"s","SH":"ʃ","T":"t","TH":"θ","UH":"ʊ","UW":"u","V":"v","W":"w","Y":"j","Z":"z","ZH":"ʒ"}
_PH = re.compile(r"^([A-Z]+)([0-2]?)$")
def arpa_to_ipa(phones):
    s = ""
    for ph in phones:
        m = _PH.match(ph)
        if not m: continue
        base, stress = m.group(1), m.group(2)
        ipa = ARPA_IPA.get(base, "")
        if base == "AH" and stress == "0": ipa = "ə"
        elif base == "ER" and stress == "0": ipa = "ɚ"
        if stress == "1": s += "ˈ"
        elif stress == "2": s += "ˌ"
        s += ipa
    return "/" + s + "/" if s else ""
def ipa_of(word):
    p = CMU.get(word.lower())
    return arpa_to_ipa(p[0]) if p else ""

POS = {"n": "noun", "v": "verb", "a": "adjective", "s": "adjective", "r": "adverb"}
LV = ["A1", "A2", "B1", "B2", "C1", "C2"]
LVRANK = {l: i for i, l in enumerate(LV)}
WORDRE = re.compile(r"^[a-z][a-z'-]*[a-z]$")

def clean(w):
    w = (w or "").strip().lower()
    return w if (2 <= len(w) <= 24 and WORDRE.match(w)) else None

# ---- CEFR lists (real levels) ---------------------------------------------
cefr = {}
def load_cefr(fn):
    fp = os.path.join(CEFRDIR, fn)
    if not os.path.exists(fp):
        print("WARN missing", fp); return
    for row in csv.DictReader(open(fp, encoding="utf-8")):
        hw = clean((row.get("headword") or "").split("/")[0])
        lv = (row.get("CEFR") or "").strip().upper()
        if hw and lv in LVRANK:
            if hw not in cefr or LVRANK[lv] < LVRANK[cefr[hw]]:
                cefr[hw] = lv
load_cefr("cefrj.csv"); load_cefr("octanove.csv")
print("CEFR-listed words:", len(cefr))

def zipf_level(w):
    z = zipf_frequency(w, "en")
    if z >= 5.5: return "A1"
    if z >= 5.0: return "A2"
    if z >= 4.5: return "B1"
    if z >= 4.0: return "B2"
    if z >= 3.5: return "C1"
    return "C2"
def level_of(w):
    return cefr.get(w) or zipf_level(w)

# ---- WordNet definition ---------------------------------------------------
def wn_def(lemma):
    for tag in ("n", "v", "a", "r"):
        ss = wn.synsets(lemma, pos=tag)
        if ss:
            s = ss[0]
            return {"p": POS[s.pos()], "d": s.definition(),
                    "ex": (s.examples()[0] if s.examples() else "")}
    ss = wn.synsets(lemma)
    if ss:
        s = ss[0]
        return {"p": POS.get(s.pos(), ""), "d": s.definition(),
                "ex": (s.examples()[0] if s.examples() else "")}
    return None
def lemmatize(w):
    for tag in ("n", "v", "a", "r"):
        l = wn.morphy(w, tag)
        if l:
            return l
    return wn.morphy(w) or w

# ---- curated + glossary + in-app words ------------------------------------
curated = {}
def load_list(fn, src):
    fp = os.path.join(ROOT, "content", "w", fn)
    if not os.path.exists(fp): return
    for e in json.load(open(fp, encoding="utf-8")):
        w = (e.get("w") or "").strip()
        if not w: continue
        curated[w.lower()] = {"w": w, "p": e.get("pos", ""), "d": e.get("meaning", ""),
            "ipa": e.get("ipa", ""), "ex": e.get("ex", ""), "syn": e.get("syn", ""),
            "lv": e.get("lv", ""), "s": src}
load_list("vocab.json", "core"); load_list("idioms.json", "idiom"); load_list("phrasal.json", "phrasal")

gloss = {}
try:
    h = open(os.path.join(ROOT, "index.html"), encoding="utf-8").read()
    for row in json.loads(re.search(r"var GLOSS=(\[.*?\]);", h, re.S).group(1)):
        gloss[row[0].lower()] = {"w": row[0], "p": "IELTS term", "d": row[2],
            "ex": row[3] if len(row) > 3 else "", "s": "gloss"}
except Exception as e:
    print("gloss fail", e)

app_tokens = {}
TOK = re.compile(r"[A-Za-z][A-Za-z'-]*[A-Za-z]")
for p in (glob.glob(os.path.join(ROOT, "content", "**", "*.json"), recursive=True)
          + glob.glob(os.path.join(ROOT, "content", "**", "*.md"), recursive=True)
          + [os.path.join(ROOT, "index.html"), os.path.join(ROOT, "words.js")]):
    if os.path.basename(p) == "dictionary.json":
        continue   # don't re-ingest our own output (would grow each run)
    try:
        for m in TOK.findall(open(p, encoding="utf-8", errors="ignore").read()):
            w = clean(m)
            if w: app_tokens[w] = 1
    except Exception: pass
print("curated %d | glossary %d | app tokens %d" % (len(curated), len(gloss), len(app_tokens)))

# ---- assemble headwords ---------------------------------------------------
entries = {}   # headword(lower) -> entry
alias = {}

def add_entry(hw, base):
    """base: dict with at least p,d; may add ipa,ex,syn,s. hw lowercased."""
    if hw in entries: return
    e = {"w": base.get("w", hw)}
    e["p"] = base.get("p", "")
    e["d"] = base.get("d", "")
    if base.get("ipa"): e["ipa"] = base["ipa"]
    if base.get("ex"): e["ex"] = base["ex"]
    if base.get("syn"): e["syn"] = base["syn"]
    e["lv"] = base.get("lv") or level_of(hw)
    e["s"] = base.get("s", "wn")
    entries[hw] = e

# 1) curated + glossary first (richest, always kept)
for k, e in curated.items():
    add_entry(k, e)
for k, e in gloss.items():
    if k not in entries:
        add_entry(k, e)

# 2) most-frequent WordNet lemmas, until MAX_WORDS
freq = top_n_list("en", 60000)
for surf in freq:
    if len(entries) >= MAX_WORDS: break
    sc = clean(surf)
    if not sc: continue
    lemma = lemmatize(sc)
    lc = clean(lemma) or sc
    if lc not in entries:
        d = wn_def(lc)
        if d:
            d["w"] = lc
            add_entry(lc, d)
    if sc != lc and lc in entries and sc not in entries:
        alias[sc] = lc

# 3) in-app words not yet covered (IELTS/app relevance), still under cap
for surf in app_tokens:
    if len(entries) >= MAX_WORDS: break
    if surf in entries or surf in alias: continue
    lemma = clean(lemmatize(surf)) or surf
    if lemma not in entries:
        d = wn_def(lemma)
        if d:
            d["w"] = lemma
            add_entry(lemma, d)
    if surf != lemma and lemma in entries:
        alias[surf] = lemma

# make sure every entry has a level, and an IPA where CMUdict has one
ipa_added = 0
for e in entries.values():
    if not e.get("lv"):
        e["lv"] = level_of(e["w"].lower())
    if not e.get("ipa"):
        ip = ipa_of(e["w"])
        if ip:
            e["ipa"] = ip
            ipa_added += 1
with_ipa = sum(1 for e in entries.values() if e.get("ipa"))
print("IPA: %d added from CMUdict, %d of %d entries now have IPA" % (ipa_added, with_ipa, len(entries)))

# level histogram
hist = {}
for e in entries.values():
    hist[e["lv"]] = hist.get(e["lv"], 0) + 1
print("headwords:", len(entries), "| aliases:", len(alias))
print("by level:", {l: hist.get(l, 0) for l in LV})

out = {"n": len(entries), "words": [entries[k] for k in sorted(entries)], "alias": alias}
dst = os.path.join(ROOT, "content", "dictionary.json")
json.dump(out, open(dst, "w", encoding="utf-8"), ensure_ascii=False, separators=(",", ":"))
print("wrote %s  %.1f MB" % (dst, os.path.getsize(dst) / 1048576.0))
