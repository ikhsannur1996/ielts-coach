#!/usr/bin/env python3
"""Build content/exam-xpl.json: a static, stored breakdown for every L/R test
question, so the full explanation card renders instantly with no Claude call.

Phase 1 (this script): evidence-anchored `why` for all 692 questions, plus a
genuine per-option `wrong[]` for the 89 True/False/Not Given and Yes/No/Not Given
questions (derivable from the answer + evidence). MC per-option `wrong[]` is
authored separately by reading each script/passage (merged in from
src/content/xpl_mc.json if present) and takes precedence.

Output key: "<testId>_<n>" (e.g. "L1_11"), value: a D object consumed by
xcExam/pthExpl (fields: why, wrong, type ...).
"""
import json, glob, os

HERE = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.normpath(os.path.join(HERE, "..", "..", "site"))
CONTENT = os.path.join(SITE, "content")


def ev_txt(ev):
    return str(ev or "").replace("|", " … ").strip()


def say(skill):
    return "The speaker says" if skill == "L" else "The passage says"


def build_tfng(ans, ev, kind):
    """kind: 'tfng' -> TRUE/FALSE/NOT GIVEN ; 'ynng' -> YES/NO/NOT GIVEN.
    Returns (why, wrong[list of 3])."""
    pos, neg = ("TRUE", "FALSE") if kind == "tfng" else ("YES", "NO")
    e = ev_txt(ev)
    quote = ' It says: "%s".' % e if e else ""
    if ans == pos:
        verb = "states this" if kind == "tfng" else "expresses this view"
        why = "The %s %s.%s So the statement agrees with the text." % (
            "passage" if kind == "tfng" else "writer", verb, quote)
        wrong = [
            "",
            ("The passage does not contradict the statement; it agrees with it."
             if kind == "tfng" else
             "The writer does not disagree; they hold this view."),
            ("The information is given" + (' ("%s")' % e if e else "") +
             ", so it is not Not Given."),
        ]
    elif ans == neg:
        why = ("The %s %s this.%s That is the opposite of the statement." % (
            "passage" if kind == "tfng" else "writer",
            "contradicts" if kind == "tfng" else "disagrees with", quote))
        wrong = [
            ("The passage does not confirm the statement; it says the opposite."
             if kind == "tfng" else
             "The writer does not share this view; they say the opposite."),
            "",
            ("The information is given" + (' ("%s")' % e if e else "") +
             ", so it is not Not Given."),
        ]
    else:  # NOT GIVEN
        why = ("The %s neither confirms nor contradicts this. There is no "
               "information in the text that decides it." % (
                   "passage" if kind == "tfng" else "writer"))
        wrong = [
            ("The passage never states this, so you cannot mark it %s." % pos),
            ("The passage never contradicts this, so you cannot mark it %s." % neg),
            "",
        ]
    return why, wrong


def build_gap(ans, ev, skill):
    a = ans[0] if isinstance(ans, list) and ans else str(ans or "")
    e = ev_txt(ev)
    if e:
        return '%s: "%s". The word that fills the gap is "%s".' % (say(skill), e, a)
    return 'The answer is "%s".' % a


def build_mc(opt_correct, letter, ev, skill):
    e = ev_txt(ev)
    if e:
        return '%s: "%s". That matches option %s ("%s").' % (say(skill), e, letter, opt_correct)
    return 'The correct answer is %s ("%s").' % (letter, opt_correct)


def build_select(ans_letter, ev, skill):
    e = ev_txt(ev)
    if e:
        return '%s: "%s". That points to answer %s.' % (say(skill), e, ans_letter)
    return "The correct answer is %s." % ans_letter


def main():
    # optional hand-authored MC breakdowns override Phase 1
    mc_path = os.path.join(HERE, "xpl_mc.json")
    mc_auth = {}
    if os.path.exists(mc_path):
        mc_auth = json.load(open(mc_path))

    out = {}
    counts = {"gap": 0, "mc": 0, "tfng": 0, "ynng": 0, "select_other": 0,
              "mc_authored": 0}
    files = sorted(glob.glob(os.path.join(CONTENT, "exam-l*.json"))) + \
            sorted(glob.glob(os.path.join(CONTENT, "exam-r*.json")))
    for f in files:
        d = json.load(open(f))
        tid = d["id"]
        skill = d.get("skill") or ("L" if tid.startswith("L") else "R")
        for p in d.get("parts", []):
            for g in p.get("groups", []):
                gt = g.get("t")
                gin = g.get("in")
                pool = [o[0] for o in g.get("opts", [])] if g.get("opts") else None
                for q in g.get("qs", []):
                    n = q.get("n")
                    key = "%s_%d" % (tid, n)
                    ev = q.get("ev", "")
                    D = {}
                    if gin == "gap":
                        D["why"] = build_gap(q.get("a"), ev, skill)
                        counts["gap"] += 1
                    elif gin == "mc":
                        a = q.get("a", 0)
                        opts = q.get("o", [])
                        letter = "ABCDEFG"[a] if a is not None and a < len(opts) else "?"
                        auth = mc_auth.get(key)
                        if auth:
                            D.update(auth)
                            counts["mc_authored"] += 1
                        else:
                            corr = opts[a] if a is not None and a < len(opts) else ""
                            D["why"] = build_mc(corr, letter, ev, skill)
                        counts["mc"] += 1
                    elif gin == "select" and gt in ("tfng", "ynng"):
                        why, wrong = build_tfng(str(q.get("a")), ev, gt)
                        D["why"] = why
                        D["wrong"] = wrong
                        counts[gt] += 1
                    elif gin == "select":
                        D["why"] = build_select(str(q.get("a")), ev, skill)
                        counts["select_other"] += 1
                    else:
                        D["why"] = build_gap(q.get("a"), ev, skill)
                    out[key] = D
    outpath = os.path.join(CONTENT, "exam-xpl.json")
    json.dump(out, open(outpath, "w"), ensure_ascii=False, separators=(",", ":"))
    print("wrote", outpath, len(out), "questions")
    print("counts:", json.dumps(counts))


if __name__ == "__main__":
    main()
