"""Parse the canonical archive (Development-Creative-Resources.md).

Shared by build.py and validate.py. Standard library only.

The Markdown file is the single source of truth. Nothing here rewrites it;
derived values (anchors, type facets, listing dates) are computed on read.
The Added date is the curator's, written in the file; the listing date is derived
from git.
"""

from __future__ import annotations

import datetime
import re
import subprocess
from dataclasses import dataclass, field
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SOURCE = ROOT / "Development-Creative-Resources.md"

DISCOVERY_SECTION = "Discovery Sources"
SKIPPED_SECTIONS = {"Contents"}

ENTRY_RE = re.compile(r"^\*\*(?P<name>.+?)\*\* · `(?P<type>[^`]+)`\s*$")
LINK_RE = re.compile(r"^(?P<label>GitHub|Website): <(?P<url>https?://[^>]+)>\s*$")

# Type facets: each " + "-separated token of an entry's verbatim type label is
# mapped to one facet, first match wins. The verbatim label is always kept and
# shown; facets exist only so the catalogue can be filtered by kind.
FACET_RULES: list[tuple[re.Pattern[str], str]] = [
    (re.compile(r"\bmcp\b", re.I), "MCP server"),
    (re.compile(r"directory|discovery index", re.I), "Directory"),
    (re.compile(r"reference|comparative|protocol extension", re.I), "Reference"),
    (re.compile(r"framework", re.I), "Framework"),
    (re.compile(r"skill collection|\bskills\b", re.I), "Skill collection"),
    (re.compile(r"\bskill\b", re.I), "Skill"),
    (re.compile(r"\bcli\b|scanner", re.I), "CLI"),
    (re.compile(r"plugin|add-on", re.I), "Plugin"),
    (re.compile(r"\bsdk\b|\bapi\b", re.I), "Library"),  # before Application: "application ... SDK"
    (re.compile(r"application|interface|dashboard|\btui\b|editor|studio", re.I), "Application"),
    (re.compile(r"library|runtime|design system|synthesizer|web components?|client",
                re.I), "Library"),
    (re.compile(r"toolkit|engine|renderer|templates?|starter|examples|utilities|scripts|"
                r"pipeline|implementations|tools|tooling|source code|hooks|fixtures", re.I), "Toolkit"),
]

FACET_ORDER = [
    "Skill", "Skill collection", "MCP server", "CLI", "Plugin",
    "Application", "Library", "Framework", "Toolkit", "Reference", "Directory",
]

# Tags: the controlled vocabulary for an entry's optional "Tags:" line, by group.
# Definitions and inclusion rules are in CONTRIBUTING.md; validate.py rejects any
# tag not listed here. Discovery sources are not tagged.
TAG_GROUPS: dict[str, list[str]] = {
    "Languages": ["JavaScript", "TypeScript", "Python", "Rust", "PHP", "CSS", "HTML"],
    "Web graphics": ["SVG", "Canvas", "Web Components", "Three.js", "WebGL", "WebGPU", "Shaders"],
    "Motion and video tools": ["GSAP", "Remotion", "HyperFrames", "FFmpeg"],
    "Applications and platforms": ["Blender", "WordPress", "React"],
    "Creative techniques": ["Animation", "Illustration", "Typography", "Procedural Generation",
                            "Generative Art", "Pixel Art", "Visual Effects", "Image Processing", "Isometric",
                            "Physics", "Audio"],
    "What it makes": ["Games", "Diagrams", "Data Visualization", "Maps", "Explainers",
                      "Interface Design", "Design Systems", "Reference Reconstruction", "CAD"],
    "Development": ["Performance", "Accessibility", "Security", "Testing", "Debugging",
                    "Code Quality", "Documentation"],
    "Agent workflows": ["Context Engineering", "Skill Evaluation", "Agent Efficiency"],
}
TAG_ORDER = [tag for tags in TAG_GROUPS.values() for tag in tags]
TAGS_RE = re.compile(r"^Tags:\s*(?P<tags>.*?)\s*$")

# Added: the day the entry joined the archive (YYYY-MM-DD), written by the curator on the
# line just before the link. Optional: left out where the day cannot be established.
ADDED_RE = re.compile(r"^Added:\s*(?P<date>.*?)\s*$")

# Optional labelled lines after the description, each at most once and in this order: what
# limits the project, what it needs to run, its maturity and licence, and how it was tested
# for the archive (when, where, what was run and what it showed).
NOTE_LABELS = ["Limits", "Requires", "Status", "Tested"]
NOTE_RE = re.compile(r"^(?P<label>Limits|Requires|Status|Tested):\s*(?P<text>.*?)\s*$")

# An optional safety warning, just under the name and before the description, so that every
# output shows it first.
WARNING_RE = re.compile(r"^Warning:\s*(?P<text>.*?)\s*$")
# A warning may link its sources, written [name](https://address).
WARNING_LINK_RE = re.compile(r"\[([^\]]+)\]\((https://[^\s)]+)\)")


@dataclass
class Entry:
    name: str
    type: str
    description: str
    url: str
    link_label: str
    section: str
    line: int
    raw_lines: list[str] = field(default_factory=list)
    raw_tags: list[str] = field(default_factory=list)  # as written on the Tags line
    added: str | None = None  # ISO date from the Added line
    listed: str | None = None  # first date the URL appears in git history
    notes: dict[str, str] = field(default_factory=dict)  # label -> text, from the labelled lines
    warning: str | None = None  # safety warning from the optional Warning line

    @property
    def warning_text(self) -> str | None:
        """The warning as plain text, each link as its name and address."""
        return WARNING_LINK_RE.sub(r"\1 (\2)", self.warning) if self.warning else None

    @property
    def full_text(self) -> str:
        """The warning, the description and its labelled lines, for plain-text outputs."""
        warning = [f"Warning: {self.warning_text}"] if self.warning else []
        return " ".join(warning + [self.description] + [f"{label}: {text}" for label, text in self.notes.items()])

    @property
    def tags(self) -> list[str]:
        """Known tags, once each, in vocabulary order (validate.py reports the rest)."""
        return [tag for tag in TAG_ORDER if tag in self.raw_tags]

    @property
    def id(self) -> str:
        return slugify(self.name)

    @property
    def section_id(self) -> str:
        return slugify(self.section)

    @property
    def is_discovery(self) -> bool:
        return self.section == DISCOVERY_SECTION

    @property
    def facets(self) -> list[str]:
        found = []
        for token in self.type.split(" + "):
            facet = facet_for(token)
            if facet and facet not in found:
                found.append(facet)
        return sorted(found, key=FACET_ORDER.index)


@dataclass
class Section:
    name: str
    line: int
    note: str = ""
    entries: list[Entry] = field(default_factory=list)

    @property
    def id(self) -> str:
        return slugify(self.name)


@dataclass
class Archive:
    meta: dict
    title: str
    toc: list[tuple[str, str]]  # (label, anchor) from the Contents list
    sections: list[Section]
    problems: list[tuple[int, str]]  # (line, message) structural parse issues
    baseline: str | None = None  # date of the first commit touching the source

    @property
    def entries(self) -> list[Entry]:
        return [e for s in self.sections for e in s.entries]

    @property
    def resources(self) -> list[Entry]:
        return [e for e in self.entries if not e.is_discovery]

    @property
    def discovery(self) -> list[Entry]:
        return [e for e in self.entries if e.is_discovery]

    @property
    def categories(self) -> list[Section]:
        return [s for s in self.sections if s.name != DISCOVERY_SECTION]


def slugify(text: str) -> str:
    """GitHub-compatible heading anchor (matches the archive's Contents links)."""
    text = text.strip().lower()
    text = re.sub(r"[^\w\- ]", "", text)
    return text.replace(" ", "-")


def facet_for(token: str) -> str | None:
    for pattern, facet in FACET_RULES:
        if pattern.search(token):
            return facet
    return None


def parse_front_matter(lines: list[str]) -> tuple[dict, int]:
    """Minimal parser for the archive's YAML subset: scalars and string lists."""
    if not lines or lines[0].strip() != "---":
        return {}, 0
    meta: dict = {}
    key = None
    for index, line in enumerate(lines[1:], start=1):
        if line.strip() == "---":
            return meta, index + 1
        item = re.match(r"^\s+-\s+(.*)$", line)
        if item and key:
            meta.setdefault(key, []).append(unquote(item.group(1)))
            continue
        pair = re.match(r"^([A-Za-z_][\w-]*):\s*(.*)$", line)
        if pair:
            key, value = pair.group(1), pair.group(2).strip()
            meta[key] = unquote(value) if value else []
    raise ValueError("Front matter is not closed with '---'")


def unquote(value: str) -> str:
    value = value.strip()
    if len(value) >= 2 and value[0] == value[-1] and value[0] in "\"'":
        return value[1:-1]
    return value


def parse(path: Path = SOURCE, with_dates: bool = True) -> Archive:
    lines = path.read_text(encoding="utf-8").splitlines()
    meta, start = parse_front_matter(lines)
    title = ""
    toc: list[tuple[str, str]] = []
    sections: list[Section] = []
    problems: list[tuple[int, str]] = []
    current: Section | None = None
    in_contents = False
    i = start

    while i < len(lines):
        line = lines[i]
        number = i + 1
        stripped = line.strip()

        if line.startswith("# ") and not title:
            title = line[2:].strip()
        elif line.startswith("## "):
            name = line[3:].strip()
            in_contents = name in SKIPPED_SECTIONS
            current = None if in_contents else Section(name, number)
            if current:
                sections.append(current)
        elif in_contents:
            link = re.match(r"^- \[(.+?)\]\(#(.+?)\)\s*$", stripped)
            if link:
                toc.append((link.group(1), link.group(2)))
        elif current and (match := ENTRY_RE.match(line)):
            block = [line]
            j = i + 1
            while j < len(lines) and lines[j].strip() and not lines[j].startswith("#"):
                if ENTRY_RE.match(lines[j]):
                    problems.append((j + 1, f"'{match.group('name')}' is not followed by a blank line"))
                    break
                block.append(lines[j])
                j += 1
            current.entries.append(build_entry(match, block, current.name, number, problems))
            i = j
            continue
        elif current and stripped and not current.entries and not stripped.startswith("**"):
            current.note = (current.note + " " + stripped).strip()
        elif current and stripped:
            problems.append((number, f"Unrecognised line: {stripped[:60]}"))
        i += 1

    archive = Archive(meta, title, toc, sections, problems)
    if with_dates:
        apply_listing_dates(archive, path)
    return archive


def build_entry(match: re.Match, block: list[str], section: str, line: int,
                problems: list[tuple[int, str]]) -> Entry:
    url = label = ""
    description_lines = []
    raw_tags: list[str] = []
    added = None
    notes: dict[str, str] = {}
    warning = None
    meta_seen = False  # a Tags, Added or link line has been read
    # Line order: Warning (optional), description, Limits, Requires, Status and Tested (optional), Tags (optional),
    # Added (optional), link.
    has_added = any(ADDED_RE.match(text.strip()) for text in block[1:])
    for offset, text in enumerate(block[1:], start=1):
        link = LINK_RE.match(text.strip())
        tags = TAGS_RE.match(text.strip())
        date = ADDED_RE.match(text.strip())
        note = NOTE_RE.match(text.strip())
        warn = WARNING_RE.match(text.strip())
        if link or tags or date:
            meta_seen = True
        if link:
            url, label = link.group("url"), link.group("label")
            if offset != len(block) - 1:
                problems.append((line + offset, "Link line is not the last line of the entry"))
        elif tags:
            raw_tags = [t.strip() for t in tags.group("tags").split(",") if t.strip()]
            if offset != len(block) - (3 if has_added else 2):
                problems.append((line + offset, "Tags line is not just before the "
                                 + ("Added line" if has_added else "link line")))
        elif date:
            if added is not None:
                problems.append((line + offset, "more than one Added line"))
            added = date.group("date")
            try:
                datetime.date.fromisoformat(added)
            except ValueError:
                problems.append((line + offset, f"Added '{added}' is not a date (YYYY-MM-DD)"))
            else:
                if len(added) != 10:
                    problems.append((line + offset, f"Added '{added}' is not written YYYY-MM-DD"))
            if offset != len(block) - 2:
                problems.append((line + offset, "Added line is not just before the link line"))
        elif warn:
            if offset != 1:
                problems.append((line + offset, "Warning line is not just under the name"))
            if not warn.group("text"):
                problems.append((line + offset, "Warning line is empty"))
            warning = warn.group("text")
        elif note:
            label = note.group("label")
            if not note.group("text"):
                problems.append((line + offset, f"{label} line is empty"))
            if label in notes:
                problems.append((line + offset, f"more than one {label} line"))
            elif any(NOTE_LABELS.index(label) < NOTE_LABELS.index(seen) for seen in notes):
                problems.append((line + offset, f"{label} line is out of order "
                                 "(Limits, Requires, Status, Tested)"))
            if meta_seen:
                problems.append((line + offset, f"{label} line is after the Tags, Added or link line"))
            notes[label] = note.group("text")
        else:
            if notes:
                problems.append((line + offset, "description continues after a Limits, Requires, "
                                 "Status or Tested line"))
            description_lines.append(text.strip())
    return Entry(
        name=match.group("name").strip(),
        type=match.group("type").strip(),
        description=" ".join(description_lines).strip(),
        url=url,
        link_label=label,
        section=section,
        line=line,
        raw_lines=block,
        raw_tags=raw_tags,
        added=added,
        notes=notes,
        warning=warning,
    )


def apply_listing_dates(archive: Archive, path: Path) -> None:
    """Set Entry.listed to the date each URL first appeared in git history.

    A URL not in the history yet (added but not committed) takes today's date: the
    day it is built is the day it is committed and published, so the generated
    files built before the commit still match a rebuild after it (CI runs
    build.py --check). Build and commit on the same day.

    No history at all (not a repository, or the file never committed) leaves every
    date as None.
    """
    try:
        output = subprocess.run(
            ["git", "log", "--reverse", "--format=@@commit %cs", "-p", "--unified=0",
             "--", path.name],
            cwd=path.parent, capture_output=True, text=True, encoding="utf-8", check=True,
        ).stdout
    except (OSError, subprocess.CalledProcessError):
        return

    first_seen: dict[str, str] = {}
    date = None
    for line in output.splitlines():
        if line.startswith("@@commit "):
            date = line.split(" ", 1)[1]
            archive.baseline = archive.baseline or date
        elif date and line.startswith("+") and not line.startswith("+++"):
            for url in re.findall(r"<(https?://[^>]+)>", line):
                first_seen.setdefault(url, date)

    if not archive.baseline:
        return
    today = datetime.date.today().isoformat()
    for entry in archive.entries:
        entry.listed = first_seen.get(entry.url, today)
