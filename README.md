# MATH 201 Practice

Practice site for the MATH 201 Major Exam 2 suggested problems (sections 11.5, 11.6, 13.1–13.6): a writing pad for each problem, instant answer checking with one retry, and worked solutions.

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
