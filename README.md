# IELTS Coach

A study app for IELTS Academic, built for Indonesian learners aiming for band 6.5 to 9. It covers all four skills (Listening, Reading, Writing, Speaking), with grammar and vocabulary alongside them.

It runs as a single-page web app (`site/index.html`) that loads its content from JSON files. It started as a claude.ai Artifact: [IELTS Coach](https://claude.ai/artifact/N1XncKdA4LosNBDePpbWxv).

## What's inside

- **Today**: a daily routine with short tests, the gap to your target band, the next task in your weekly plan, and a backup reminder.
- **Grammar**: 128 topics from A1 to C2, each with a lesson and a question bank.
- **Words**: vocabulary, phrasal verbs and idioms, matched to your level.
- **IELTS hub**:
  - Skill paths of about 38 lessons per skill, in 5 levels, plus a placement test.
  - 6 full Listening tests and 6 full Reading tests.
  - A Writing bank: 144 Task 2 essays, 35 Task 1 items, and band 6, 7, 8 and 9 examples.
  - A Speaking bank: 40 Part 1 topics and 99 cue cards with model answers.
  - Live examiner, shadowing, a Weakness map, My progress, a weekly plan and a glossary.
- **Real-test mode**: computer-test screen with a question navigator, flags, highlights and notes, text size and colour settings, full screen; real timing (Listening heard once plus 2 or 10 minutes to check or transfer, one 60-minute timer for Reading and for Writing, Speaking questions spoken only with a 2-minute cut-off); strict marking (spelling and word limits); Computer or Paper format; an exam-day run (Listening → Reading → Writing with no results in between); a result summary page.
- **One explanation card everywhere**: section, your answer, sentence map, word signals, why the other options are wrong, rule card and details. It is drawn by `xcard()` (`src/build/v23.js`) for quizzes, tests, path lessons, Words, and Writing and Speaking corrections.
- **Claude marking**: scores Writing and Speaking by IELTS criteria. This works when the app runs inside claude.ai, through `window.claude`.

## Folder layout

```
site/            The finished app, ready to serve (the same 234 files as the Artifact)
  index.html     The app (all views, CSS and JS in one file)
  words.js/.css  The Words module
  content/       Lessons, tests, banks (JSON / Markdown)
    b/           Bundles: grammar lessons (gl), grammar questions (gq), path lessons (pl)
    pl5/         Path lessons, level 5
  audio/         Listening audio (mp3) and the audio index
src/
  build/         index.html source code, in stages v3 … v21, plus build.py and bundle.py
  content/       Content sources (txt/py) and the scripts that turn them into JSON
```

## Running locally

```bash
cd site
python3 -m http.server 8765
# open http://localhost:8765
```

Outside claude.ai, every feature that needs Claude (marking, generated texts) and its cloud storage is off. Everything else works: lessons, tests, banks and model answers.

## Notes

- The build sources are not complete. Stages v4 and v6–v8 are missing. So treat `site/index.html` as the source of truth, and make new changes as a new stage: write `src/build/vNN.js`, then run `python3 src/build/apply_stage.py src/build/vNN.js`.
- All questions and texts are original material written in IELTS format. None of it is copied from real past papers.
