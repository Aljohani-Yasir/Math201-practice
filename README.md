# MATH 201 Practice

Practice site for the MATH 201 suggested problems: a writing pad for each problem, instant answer checking with one retry, and worked solutions.

- **Final exam, new material** (13.7–13.10, 14.1–14.3, 14.6, 11.7, 14.7): 150 problems, all multiple choice. `choices[0]` in each data file is the right answer; the page shuffles the options.
- **Major Exam 2** (11.5, 11.6, 13.1–13.6): 138 problems, also multiple choice. Their data files still hold the original typed-answer specs; `data/mcq-major2.js` lists the choices for each part and `js/mcq-convert.js` turns them into multiple choice when the page loads (13 sketch parts stay self-checked). `test.html` checks every choice against the original answer checker.
- **Exam mix** (`#/exam`): a timed practice test drawn from the sections a student picks, graded at the end.

It is a static site — no build step and no server code. Open `index.html` through any web server.

## Files

- `index.html` – the site
- `data/<section>.js` – the problems, answers and worked solutions for each section (edit these to fix a typo)
- `js/` – app, writing pad, answer parser and checkers, graphs
- `test.html` – runs every stored sample answer through the checkers; open it after editing a data file and make sure it shows 0 failed

## Run locally

From the folder above this one:

```
powershell -NoProfile -ExecutionPolicy Bypass -File .claude/serve.ps1
```

then open http://localhost:5173.

## Sharing

The problems come from the course textbook. Share the link with the class only; the pages ask search engines not to index them (`robots.txt` and a `noindex` meta tag).
