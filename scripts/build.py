#!/usr/bin/env python3
"""
Bundle everything under content/ into assets/js/content.js for the site.

The markdown files are the source of truth. The site can't fetch() them when
index.html is opened straight from disk (file:// blocks it), so instead this
script inlines them into one JS file that's loaded with a normal <script> tag.

    python scripts/build.py           # rebuild assets/js/content.js
    python scripts/build.py --check   # fail if content.js is stale or content is invalid (used in CI)

Only uses the standard library on purpose.
"""

import argparse
import json
import re
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
CONTENT = ROOT / "content"
OUT = ROOT / "assets" / "js" / "content.js"

VALID_TAGS = {"important", "pyq", "formula", "conceptual"}
VALID_PAPERS = {"CS", "DA"}

errors = []


def err(where, msg):
    errors.append(f"{where.relative_to(ROOT) if isinstance(where, Path) else where}: {msg}")


# --- helpers -----------------------------------------------------------------

def strip_code(md):
    """Remove fenced and inline code so math checks don't trip over $ in code."""
    md = re.sub(r"```.*?```", "", md, flags=re.S)
    return re.sub(r"`[^`\n]*`", "", md)


def check_math(path, md):
    text = strip_code(md)
    # display math first, then whatever single $ are left must pair up
    blocks = text.count("$$")
    if blocks % 2:
        err(path, "unbalanced $$")
    inline = text.replace("$$", "").replace("\\$", "")
    if inline.count("$") % 2:
        err(path, "odd number of inline $ (unclosed math?)")


def parse_front_matter(path, raw):
    m = re.match(r"^---\n(.*?)\n---\n", raw, flags=re.S)
    if not m:
        err(path, "missing front matter")
        return {}, raw
    meta = {}
    for line in m.group(1).splitlines():
        if not line.strip():
            continue
        if ":" not in line:
            err(path, f"bad front matter line: {line!r}")
            continue
        key, val = line.split(":", 1)
        meta[key.strip()] = val.strip()
    return meta, raw[m.end():]


def split_list(value):
    return [v.strip() for v in value.split(",") if v.strip()]


# --- notes -------------------------------------------------------------------

def load_notes(subject):
    folder = CONTENT / "notes" / subject["id"]
    if not folder.is_dir():
        err(folder, "missing notes folder")
        return []
    topics = []
    for path in sorted(folder.glob("*.md")):
        raw = path.read_text(encoding="utf-8")
        meta, body = parse_front_matter(path, raw)
        slug = re.sub(r"^\d+-", "", path.stem)

        for key in ("title", "tags", "time", "papers", "summary"):
            if key not in meta:
                err(path, f"front matter is missing '{key}'")

        tags = split_list(meta.get("tags", ""))
        papers = split_list(meta.get("papers", ""))
        for t in tags:
            if t not in VALID_TAGS:
                err(path, f"unknown tag '{t}'")
        for p in papers:
            if p not in VALID_PAPERS:
                err(path, f"unknown paper '{p}'")
            if p not in subject["papers"]:
                err(path, f"paper '{p}' isn't listed for subject {subject['id']}")

        if not body.lstrip().startswith("# "):
            err(path, "body should start with a '# Title' heading")

        check_math(path, body)
        topics.append({
            "slug": slug,
            "title": meta.get("title", slug),
            "tags": tags,
            "time": meta.get("time", ""),
            "papers": papers,
            "summary": meta.get("summary", ""),
            "body": body.strip() + "\n",
            "source": str(path.relative_to(ROOT)),
        })

    slugs = [t["slug"] for t in topics]
    if len(slugs) != len(set(slugs)):
        err(folder, "duplicate topic slugs")
    return topics


# --- practice ----------------------------------------------------------------

Q_HEADER = re.compile(r"^Q(\d+)\s*·\s*(MCQ|MSQ|NAT)\s*·\s*(\d+)\s*marks?\s*·\s*(.+)$")
OPTION = re.compile(r"^- \(([A-D])\)\s+(.*)$")
NAT_ANSWER = re.compile(r"^-?\d+(\.\d+)?(\s+to\s+-?\d+(\.\d+)?)?$")


def parse_question(path, chunk, topic_titles):
    header, _, rest = chunk.partition("\n")
    m = Q_HEADER.match(header.strip())
    if not m:
        err(path, f"bad question header: {header.strip()!r}")
        return None
    num, qtype, marks, topic = m.group(1), m.group(2), int(m.group(3)), m.group(4).strip()
    where = f"{path.relative_to(ROOT)} Q{num}"

    if topic not in topic_titles:
        err(where, f"topic '{topic}' doesn't match any note title in this subject")

    ans_m = re.search(r"^\*\*Answer:\*\*\s*(.+)$", rest, flags=re.M)
    sol_m = re.search(r"^\*\*Solution:\*\*\s*(.*)$", rest, flags=re.M | re.S)
    if not ans_m or not sol_m:
        err(where, "needs both **Answer:** and **Solution:**")
        return None

    stem_and_opts = rest[: ans_m.start()].strip()
    options, stem_lines = [], []
    for line in stem_and_opts.splitlines():
        om = OPTION.match(line)
        if om:
            options.append({"key": om.group(1), "text": om.group(2).strip()})
        else:
            stem_lines.append(line)
    stem = "\n".join(stem_lines).strip()
    answer = ans_m.group(1).strip()
    solution = sol_m.group(1).strip()

    if qtype in ("MCQ", "MSQ"):
        keys = [o["key"] for o in options]
        if keys != ["A", "B", "C", "D"]:
            err(where, f"expected options A–D, got {keys}")
        picked = [a.strip() for a in answer.split(",")]
        if any(p not in "ABCD" or not p for p in picked):
            err(where, f"answer '{answer}' isn't a list of option letters")
        if qtype == "MCQ" and len(picked) != 1:
            err(where, "MCQ must have exactly one answer")
        answer_value = picked
    else:
        if options:
            err(where, "NAT questions shouldn't have options")
        if not NAT_ANSWER.match(answer):
            err(where, f"NAT answer '{answer}' should be a number or 'a to b'")
        parts = [float(x) for x in re.findall(r"-?\d+(?:\.\d+)?", answer)]
        answer_value = [parts[0], parts[-1]] if parts else [0, 0]

    for piece in (stem, solution):
        check_math(where, piece)

    return {
        "id": f"{path.stem}-q{num}",
        "type": qtype,
        "marks": marks,
        "topic": topic,
        "stem": stem,
        "options": options,
        "answer": answer_value,
        "answerText": answer,
        "solution": solution,
    }


def load_practice(subject, topics):
    path = CONTENT / "practice" / f"{subject['id']}.md"
    if not path.exists():
        return []
    raw = path.read_text(encoding="utf-8")
    chunks = re.split(r"^## ", raw, flags=re.M)[1:]
    titles = {t["title"] for t in topics}
    out = []
    for chunk in chunks:
        q = parse_question(path, chunk, titles)
        if q:
            q["subject"] = subject["id"]
            q["papers"] = next((t["papers"] for t in topics if t["title"] == q["topic"]), subject["papers"])
            out.append(q)
    return out


# --- formulas ----------------------------------------------------------------

def load_formulas(subject):
    path = CONTENT / "formulas" / f"{subject['id']}.md"
    if not path.exists():
        return None
    body = path.read_text(encoding="utf-8")
    check_math(path, body)
    return body


# --- past papers ------------------------------------

HANDWRITTEN = ROOT / "anjali-chauhan-notes"
PYQS = ROOT / "pyqs" / "README.md"
RESOURCES = CONTENT / "resources.md"


def load_handwritten():
    """Typed copies of Anjali Chauhan's handwritten notebooks, one .md per notebook."""
    out = []
    for path in sorted(HANDWRITTEN.glob("*/*.md")):
        raw = path.read_text(encoding="utf-8")
        meta, body = parse_front_matter(path, raw)
        for key in ("title", "subject", "papers", "pages", "author"):
            if key not in meta:
                err(path, f"front matter is missing '{key}'")
        papers = split_list(meta.get("papers", "").strip("[]"))
        for p in papers:
            if p not in VALID_PAPERS:
                err(path, f"unknown paper '{p}'")
        if not body.lstrip().startswith("# "):
            err(path, "body should start with a '# Title' heading")
        check_math(path, body)
        out.append({
            "slug": path.stem,
            "title": re.sub(r"\s*\(handwritten, digital copy\)$", "", meta.get("title", path.stem)),
            "subject": meta.get("subject", ""),
            "papers": papers,
            "pages": meta.get("pages", ""),
            "dir": str(path.parent.relative_to(ROOT)),
            "body": body.strip() + "\n",
        })
    slugs = [h["slug"] for h in out]
    if len(slugs) != len(set(slugs)):
        err(HANDWRITTEN, "duplicate notebook slugs")
    return out


def load_resources():
    if not RESOURCES.exists():
        return None
    body = RESOURCES.read_text(encoding="utf-8")
    check_math(RESOURCES, body)
    return body


def load_pyqs():
    if not PYQS.exists():
        return None
    body = PYQS.read_text(encoding="utf-8")
    check_math(PYQS, body)
    return body


# --- main --------------------------------------------------------------------

def build():
    subjects = json.loads((CONTENT / "subjects.json").read_text(encoding="utf-8"))
    data = {"subjects": [], "practice": [], "handwritten": load_handwritten(), "pyqs": load_pyqs(), "resources": load_resources()}
    for s in subjects:
        topics = load_notes(s)
        practice = load_practice(s, topics)
        data["subjects"].append({**s, "topics": topics, "formulas": load_formulas(s)})
        data["practice"].extend(practice)

    js = (
        "// Generated by scripts/build.py from the files in content/.\n"
        "// Don't edit this by hand — edit the markdown and rebuild.\n"
        "window.GATE_CONTENT = "
        + json.dumps(data, ensure_ascii=False, separators=(",", ":"))
        + ";\n"
    )
    stats = {
        "subjects": len(data["subjects"]),
        "topics": sum(len(s["topics"]) for s in data["subjects"]),
        "questions": len(data["practice"]),
        "notebooks": len(data["handwritten"]),
    }
    return js, stats


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--check", action="store_true", help="validate and make sure content.js is up to date")
    args = ap.parse_args()

    js, stats = build()

    if errors:
        print("Content problems:", file=sys.stderr)
        for e in errors:
            print("  -", e, file=sys.stderr)
        sys.exit(1)

    if args.check:
        current = OUT.read_text(encoding="utf-8") if OUT.exists() else ""
        if current != js:
            print("assets/js/content.js is out of date — run `python scripts/build.py`", file=sys.stderr)
            sys.exit(1)
        print(f"ok: {stats['topics']} notes, {stats['questions']} practice questions, {stats['subjects']} subjects, {stats['notebooks']} notebooks")
        return

    OUT.parent.mkdir(parents=True, exist_ok=True)
    OUT.write_text(js, encoding="utf-8")
    print(f"wrote {OUT.relative_to(ROOT)}: {stats['topics']} notes, {stats['questions']} questions")


if __name__ == "__main__":
    main()
