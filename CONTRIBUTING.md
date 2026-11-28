# Contributing

Corrections are the most useful thing you can send. If a number, formula or claim is wrong, please open an issue or a PR — even a one-character fix.

## Where things are

```
content/
  subjects.json          subject list (id, name, papers, description)
  notes/<subject>/       one markdown file per topic, numbered for ordering
  practice/<subject>.md  practice questions for that subject
  formulas/<subject>.md  formula sheet for that subject
scripts/build.py         bundles content/ into assets/js/content.js
```

Every note is plain markdown with LaTeX, so it reads fine on GitHub too. The site just renders the same files.

## Editing a note

1. Edit the file under `content/notes/`.
2. Run `python scripts/build.py` (Python 3.8+, no packages needed).
3. Open `index.html` in a browser and check the page.
4. Commit both the markdown and the regenerated `assets/js/content.js`.

CI runs `python scripts/build.py --check`, which fails if `content.js` wasn't rebuilt or if something in the content is malformed (missing front matter, unbalanced `$`, a practice answer that isn't a valid option, etc.).

## Adding a note

Copy `templates/note-template.md` into the right subject folder with the next number, e.g. `content/notes/os/07-io-systems.md`. The part after the number becomes the URL slug.

Front matter fields:

| Field | Values |
|---|---|
| `title` | shown everywhere |
| `tags` | any of `important`, `pyq`, `formula`, `conceptual` |
| `time` | rough revision time, free text |
| `papers` | `CS`, `DA` or both |
| `summary` | one line |

## Adding a practice question

Append to `content/practice/<subject>.md`:

```markdown
## Q9 · MCQ · 2 marks · Exact Title Of The Related Note
Question text, can use $math$.

- (A) first option
- (B) second option
- (C) third option
- (D) fourth option

**Answer:** B

**Solution:** Why B is right, and ideally why the others are wrong.
```

- Types: `MCQ` (one answer), `MSQ` (answer like `A, C`), `NAT` (a number, or a range like `0.73 to 0.75`).
- The topic must match a note title in the same subject exactly — the build checks this.
- Please only add questions you've written yourself. Past GATE questions are better read from the official papers.

## Style

- Write like you're explaining to a friend the week before the exam. Short sentences, no filler.
- Prefer one worked example over three paragraphs of theory.
- If you're not sure something is right, don't add it. Wrong notes are worse than missing ones.
