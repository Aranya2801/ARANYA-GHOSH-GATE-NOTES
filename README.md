# GATE Notes — Aranya Ghosh

My revision notes for GATE CS and GATE DA, cleaned up and put online. I wrote both papers in 2026 and got **AIR 3 in Data Science & AI** and **AIR 147 in Computer Science & IT**.

**Read them here → [aranya2801.github.io/ARANYA-GHOSH-GATE-NOTES](https://aranya2801.github.io/ARANYA-GHOSH-GATE-NOTES/)**

[![live site](https://img.shields.io/badge/live%20site-online-2ea44f)](https://aranya2801.github.io/ARANYA-GHOSH-GATE-NOTES/)
[![check](https://github.com/Aranya2801/ARANYA-GHOSH-GATE-NOTES/actions/workflows/pages.yml/badge.svg)](https://github.com/Aranya2801/ARANYA-GHOSH-GATE-NOTES/actions/workflows/pages.yml)
![notes](https://img.shields.io/badge/notes-71-d4a94a)
![practice](https://img.shields.io/badge/practice%20questions-104-3ab8a0)
[![license](https://img.shields.io/badge/license-MIT-587d8f)](LICENSE)

---

## What's new (16 Dec 2026)

- Notes for six more subjects: computer organisation, C programming, general aptitude, digital logic, compiler design and Python. Every GATE CS and DA subject is now covered.
- A **Past papers** page with official links for every CS paper since 2007 and every DA paper, including 2022 and 2023, and the answer key status for each year.
- **Anjali's notes**: nine handwritten notebooks by Anjali Chauhan (GATE CS AIR 13), added with her permission.
- A **Resources** page with free official courses and practice sites.
- **Previous-year questions** for every topic: each note ends with links to the past GATE questions on that topic, and the Past papers page has a topic-wise table for every subject.

## What's in here

71 topic notes across 14 subjects, a formula sheet for each subject, and 104 practice questions (MCQ / MSQ / NAT) with worked solutions.

| Subject | Paper | Notes |
|---|---|---|
| [Mathematics](content/notes/maths) — linear algebra, eigenvalues & SVD, calculus & optimization, probability, random variables, statistics, discrete maths, graph theory | CS, DA | 8 |
| [Algorithms & Data Structures](content/notes/algorithms) — recurrences, sorting, greedy, DP, graphs, data structures, hashing | CS, DA | 7 |
| [Operating Systems](content/notes/os) — processes, scheduling, synchronization, deadlocks, memory, file systems & disks | CS | 6 |
| [Databases & Warehousing](content/notes/dbms) — ER & relational algebra, SQL, normalization, transactions, concurrency, indexing, warehousing | CS, DA | 7 |
| [Computer Networks](content/notes/networks) — delays, data link, IP & subnetting, routing, TCP/UDP, application layer | CS | 6 |
| [Theory of Computation](content/notes/toc) — regular languages, CFLs, decidability | CS | 3 |
| [Machine Learning](content/notes/ml) — regression, classification, SVM, trees, neural nets, evaluation, clustering, PCA | DA | 8 |
| [Artificial Intelligence](content/notes/ai) — search, logic, Bayesian networks | DA | 3 |
| [Computer Organisation & Architecture](content/notes/coa) — instructions & addressing, pipelining, cache, memory & I/O, number representation | CS | 5 |
| [Programming in C](content/notes/programming) — operators, pointers & arrays, recursion & scope, structs & dynamic memory | CS | 4 |
| [General Aptitude](content/notes/aptitude) — percentages, work & speed, counting & reasoning, verbal & data interpretation | CS, DA | 4 |
| [Digital Logic](content/notes/digital) — Boolean algebra & K-maps, combinational circuits, sequential circuits | CS | 3 |
| [Compiler Design](content/notes/compilers) — phases & lexing, parsing, SDT & intermediate code, optimisation & runtime | CS | 4 |
| [Programming in Python](content/notes/python) — basics & data types, functions & scope, data structures in Python | DA | 3 |

Every note follows the same shape: what GATE actually asks about the topic, the results you need, the common traps, at least one fully worked example, and three quick-check questions with answers at the end.

They're **revision notes**, not a textbook. They assume you've learnt the topic once from a proper source and want something compact to come back to.

### Also in the repo

- [`anjali-chauhan-notes`](anjali-chauhan-notes): nine handwritten short-note notebooks by Anjali Chauhan (GATE CS AIR 13), shared with her permission and typed into Markdown, Word and PDF with the page scans. On the site under Anjali's notes.
- [`typed-notes`](typed-notes): the Word files I kept during prep (silly-mistakes checklist, mock notes, per-subject facts), converted to Markdown.
- [`content/resources.md`](content/resources.md): free courses and official pages I used, also on the site under Resources.
- [`pyqs`](pyqs): year-wise links to the official GATE CS/IT papers (2007 onwards) and DA papers (2024 onwards), with answer keys where the organising institute published them. The same table is on the site under Past papers.

### The site

The website is the same markdown rendered with search, bookmarks and progress tracking:

- full-text search across all notes (`Ctrl K` or `/`)
- filter topics by paper (CS / DA), priority, or what you haven't finished yet
- "mark as done" and bookmarks, saved in your browser
- practice questions you can actually answer and get checked, including NAT ranges
- a small Pomodoro timer, light/dark theme, print-friendly notes

No account, no tracking, nothing stored anywhere except your own browser.

You can also just read the notes on GitHub — everything is in [`content/notes`](content/notes) and GitHub renders the maths.

## Running it locally

```bash
git clone https://github.com/Aranya2801/ARANYA-GHOSH-GATE-NOTES.git
cd ARANYA-GHOSH-GATE-NOTES
```

Then open `index.html` in a browser. That's it — no install or build step needed to read.

If you edit anything in `content/`, rebuild the bundled data file:

```bash
python scripts/build.py          # regenerates assets/js/content.js
python scripts/build.py --check  # what CI runs: validates content, fails if content.js is stale
```

The build script only uses the Python standard library. It validates every note's front matter, checks that `$` math delimiters are balanced, and checks that every practice question has a valid answer and points to a real topic.

## How it's put together

```
content/
  subjects.json           subject list
  notes/<subject>/*.md    the notes (front matter + markdown + LaTeX)
  practice/<subject>.md   practice questions
  formulas/<subject>.md   formula sheets
scripts/build.py          content/ → assets/js/content.js
assets/
  js/app.js               the site (vanilla JS, hash routing)
  css/style.css
  vendor/marked.min.js    markdown parser
achievements/             scorecards and certificates
templates/                template for new notes
anjali-chauhan-notes/     Anjali Chauhan's notebooks, typed up (with permission)
typed-notes/              my prep-time Word notes as markdown
pyqs/                     links to official previous-year papers and keys
```

Markdown is rendered in the browser with [marked](https://github.com/markedjs/marked) and maths with [MathJax](https://www.mathjax.org/). The content is bundled into a JS file instead of being fetched so that `index.html` works when opened straight from disk. GitHub Actions runs the content check on every push and PR and deploys to GitHub Pages from `main`.

## How I'd use these

1. Learn the topic properly first (book / lectures).
2. Read the note, then do its quick-check questions without looking.
3. Do the official past papers for that topic. Keep an error log with *why* you got each one wrong.
4. In the last month, use the formula sheets for recall — cover the right column and try to say it.
5. No new topics in the final week.

Books and courses that are worth it, by subject: Strang (linear algebra, and the MIT 18.06 lectures), CLRS (selectively), Galvin for OS, Korth or Navathe for DBMS, Kurose & Ross for networks, Peter Linz for TOC, the Stanford CS229 notes and ISLR for ML, and Russell & Norvig (3rd ed., chapters 3–5, 7–9, 13–14) for the DA AI syllabus.

## Results

| Paper | All India Rank |
|---|---|
| GATE 2026 — Data Science & AI | **3** |
| GATE 2026 — Computer Science & IT | **147** |

Scorecards are in [`achievements/scorecards`](achievements/scorecards). A few of the certificates:

<p>
  <img src="achievements/certificates/goclasses-certificate.jpg" width="49%" alt="GO Classes certificate">
  <img src="achievements/certificates/gfg-certificate.jpg" width="49%" alt="GeeksforGeeks certificate">
  <img src="achievements/certificates/madeeasy-certificate.jpg" width="49%" alt="MADE EASY certificate">
  <img src="achievements/certificates/unacademy-certificate.jpg" width="49%" alt="Unacademy certificate">
</p>

The rest are in [`achievements/certificates`](achievements/certificates).

## Coverage

Every subject in the GATE CS and GATE DA syllabi now has topic notes. If you spot a gap inside a subject, open an issue.

## Contributing

Found a mistake? Please open an issue or a PR — I've checked the numbers carefully, but something has probably slipped through. See [CONTRIBUTING.md](CONTRIBUTING.md) for the format.

## License

[MIT](LICENSE). Use them, share them, adapt them — a link back is appreciated.

---

Aranya Ghosh · [GitHub](https://github.com/Aranya2801) · [Website](https://aranyaghosh.org) · [LinkedIn](https://linkedin.com/in/aranya-ghosh-754188207)
