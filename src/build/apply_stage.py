"""Add a new build stage (e.g. v22.js) to the finished site/index.html.

The full build (build.py) needs stages v4 and v6-v8, which are lost, so new
stages are applied straight onto the finished file:
  python3 src/build/apply_stage.py src/build/v22.js
It inserts the stage before the boot code and applies the route patches below.
Running it twice is safe: it refuses a stage that is already in the file."""
import sys, pathlib
root = pathlib.Path(__file__).resolve().parents[2]
html = root / "site" / "index.html"
stage = pathlib.Path(sys.argv[1]).read_text()
t = html.read_text()
marker = stage.splitlines()[0].strip()
if marker in t:
    sys.exit("already applied: " + marker)
BOOT = "/* ---------- Boot ---------- */"
assert t.count(BOOT) == 1
t = t.replace(BOOT, stage.rstrip() + "\n\n" + BOOT)
ROUTES = {  # new routes per stage: (after, insert)
    "trf:vTrf,": "progress:vProgress,",
    "prtest:vPronTest,": "trf:vTrf,",
    "learn:vLearn,": "home:vHome,",
    "examhub:vExamhub,": "trf:vTrf,",
    "basics:vBasics,": "basic:vBasic,",
    "bskill:vBSkill,": "basic:vBasic,",
    "blesson:vBLesson,": "basic:vBasic,",
    "dictionary:vDictionary,": "learn:vLearn,",
}
for ins, after in ROUTES.items():
    if ins not in t:
        assert t.count(after) == 1, after
        t = t.replace(after, after + ins)
html.write_text(t)
print("applied", marker)
