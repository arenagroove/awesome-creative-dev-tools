"""Validate Development-Creative-Resources.md before building or publishing.

    python scripts/validate.py              structural checks (offline)
    python scripts/validate.py --release    also fail on publication placeholders
    python scripts/validate.py --expect 147 11
                                            fail unless the archive holds exactly
                                            147 resources and 11 discovery sources

Exit code 1 on any error. Warnings are printed but do not fail the run
(except placeholder warnings with --release).
"""

from __future__ import annotations

import re
import subprocess
import sys
import tempfile
from collections import Counter
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urlsplit

sys.path.insert(0, str(Path(__file__).resolve().parent))
import catalogue  # noqa: E402

REQUIRED_META = ["title", "description", "curator", "updated", "language",
                 "repository", "site_url"]
PLACEHOLDER = re.compile(r"\bOWNER\b")


def committed_dates() -> dict[str, str | None] | None:
    """The Added date of each URL in the last commit; None outside a repository."""
    try:
        text = subprocess.run(
            ["git", "show", f"HEAD:{catalogue.SOURCE.name}"], cwd=catalogue.ROOT,
            capture_output=True, text=True, encoding="utf-8", check=True,
        ).stdout
    except (OSError, subprocess.CalledProcessError):
        return None
    with tempfile.TemporaryDirectory() as folder:
        path = Path(folder) / catalogue.SOURCE.name
        path.write_text(text, encoding="utf-8")
        return {e.url: e.added for e in catalogue.parse(path, with_dates=False).entries}


def main(argv: list[str]) -> int:
    release = "--release" in argv
    expect = None
    if "--expect" in argv:
        i = argv.index("--expect")
        expect = (int(argv[i + 1]), int(argv[i + 2]))

    archive = catalogue.parse(with_dates=False)
    errors: list[str] = []
    warnings: list[str] = []
    info: list[str] = []

    # Front matter
    m = archive.meta
    for key in REQUIRED_META:
        if not m.get(key):
            errors.append(f"front matter: '{key}' is missing or empty")
    try:
        updated = date.fromisoformat(m.get("updated", ""))
    except ValueError:
        updated = None
        errors.append("front matter: 'updated' is not an ISO date (YYYY-MM-DD)")
    # The visible "Last updated" line is written by hand; keep it in step with `updated`.
    shown = re.search(r"^\*\*Last updated:\*\*\s*(.+?)\s*$",
                      catalogue.SOURCE.read_text(encoding="utf-8"), re.MULTILINE)
    if shown and updated:
        expected = f"{updated.day} {updated.strftime('%B')} {updated.year}"
        if shown.group(1) != expected:
            errors.append(f"'Last updated: {shown.group(1)}' does not match front matter "
                          f"updated: {m['updated']} (expected '{expected}')")
    if m.get("title") and m["title"] != archive.title:
        errors.append(f"title mismatch: front matter '{m['title']}' vs heading '{archive.title}'")
    for key in ("repository", "site_url"):
        if PLACEHOLDER.search(m.get(key, "")):
            (errors if release else warnings).append(
                f"front matter: '{key}' still contains the OWNER placeholder")
    if not m.get("license"):
        (errors if release else warnings).append("front matter: no licence chosen for the editorial content")

    # Structure
    for line, message in archive.problems:
        errors.append(f"line {line}: {message}")

    toc_anchors = [anchor for _, anchor in archive.toc]
    section_ids = [s.id for s in archive.sections]
    if toc_anchors != section_ids:
        missing = set(section_ids) - set(toc_anchors)
        extra = set(toc_anchors) - set(section_ids)
        errors.append(f"Contents list does not match the sections "
                      f"(missing: {sorted(missing) or '-'}, unknown: {sorted(extra) or '-'}, "
                      f"or the order differs)")
    if catalogue.DISCOVERY_SECTION not in [s.name for s in archive.sections]:
        errors.append(f"no '{catalogue.DISCOVERY_SECTION}' section")
    for s in archive.sections:
        if not s.entries:
            errors.append(f"section '{s.name}' has no entries")

    # Entries
    committed = committed_dates()
    # A day of leeway: the curator's day can be ahead of the build machine's (CI runs in UTC).
    latest = date.today() + timedelta(days=1)
    for e in archive.entries:
        where = f"line {e.line} ({e.name})"
        if not e.description:
            errors.append(f"{where}: no description")
        if not e.url:
            errors.append(f"{where}: no 'GitHub: <url>' or 'Website: <url>' line")
            continue
        parts = urlsplit(e.url)
        if parts.scheme != "https":
            errors.append(f"{where}: URL is not https")
        if e.link_label == "GitHub" and parts.netloc != "github.com":
            errors.append(f"{where}: labelled GitHub but points to {parts.netloc}")
        if not e.facets:
            errors.append(f"{where}: type '{e.type}' maps to no facet; extend FACET_RULES")
        for token in e.type.split(" + "):
            if not catalogue.facet_for(token):
                info.append(f"{where}: type token '{token}' has no facet (label still shown)")
        for raw in e.raw_lines[:-1]:
            if not raw.endswith("  "):
                warnings.append(f"{where}: line without trailing double space; "
                                "GitHub will join it with the next line")
                break
        if e.description and not e.description.endswith("."):
            warnings.append(f"{where}: description does not end with a full stop")
        if e.warning and not e.warning.endswith("."):
            warnings.append(f"{where}: Warning line does not end with a full stop")
        for label, text in e.notes.items():
            if text and not text.endswith("."):
                warnings.append(f"{where}: {label} line does not end with a full stop")

        # Tags: controlled vocabulary (catalogue.TAG_GROUPS), resources only.
        if e.is_discovery and e.raw_tags:
            errors.append(f"{where}: discovery sources are not tagged")
        for tag in sorted(set(e.raw_tags) - set(catalogue.TAG_ORDER)):
            errors.append(f"{where}: unknown tag '{tag}'; use a tag from catalogue.TAG_GROUPS "
                          "or add it there and to CONTRIBUTING.md")
        for tag, n in Counter(e.raw_tags).items():
            if n > 1:
                errors.append(f"{where}: tag '{tag}' listed {n}x")
        known = [t for t in e.raw_tags if t in catalogue.TAG_ORDER]
        if known != sorted(set(known), key=catalogue.TAG_ORDER.index):
            warnings.append(f"{where}: tags are not in vocabulary order ({', '.join(e.tags)})")
        # Added: the day the entry joined the archive. Written once and kept: an edit to an
        # entry leaves its date alone. New entries get the day they are added.
        new = committed is not None and e.url not in committed
        try:
            if e.added and date.fromisoformat(e.added) > latest:
                errors.append(f"{where}: Added {e.added} is in the future")
        except ValueError:
            pass  # reported by the parser
        if new and not e.added:
            warnings.append(f"{where}: new entry without an Added line; write the day it is added")
        elif not new and not e.added:
            info.append(f"{where}: no Added date")
        if committed and committed.get(e.url) and e.added != committed[e.url]:
            warnings.append(f"{where}: Added was {committed[e.url]} in the last commit, now "
                            f"{e.added or 'missing'}; dates are kept as first written")

        if not e.is_discovery and not e.raw_tags:
            mentioned = [t for t in catalogue.TAG_ORDER
                         if re.search(rf"(?<![\w.]){re.escape(t)}(?![\w])", e.description, re.I)]
            hint = f"; the description mentions {', '.join(mentioned)}" if mentioned else ""
            info.append(f"{where}: no tags{hint}")

    for label, values in (("URL", [e.url.rstrip("/").lower() for e in archive.entries]),
                          ("name", [e.name.lower() for e in archive.entries]),
                          ("anchor", [e.id for e in archive.entries] + section_ids)):
        for value, n in Counter(values).items():
            if n > 1:
                errors.append(f"duplicate {label}: {value} ({n}x)")

    for s in archive.sections:
        names = [e.name.lower() for e in s.entries]
        if names != sorted(names):
            warnings.append(f"section '{s.name}' is not in alphabetical order")

    # Counts
    resources, discovery = len(archive.resources), len(archive.discovery)
    if expect and (resources, discovery) != expect:
        errors.append(f"expected {expect[0]} resources and {expect[1]} discovery sources, "
                      f"found {resources} and {discovery}")

    for title, items in (("info", info), ("warning", warnings), ("error", errors)):
        for item in items:
            print(f"{title}: {item}")
    print(f"\n{resources} resources in {len(archive.categories)} categories, "
          f"{discovery} discovery sources, {len(archive.entries)} unique URLs.")
    print(f"{len(errors)} error(s), {len(warnings)} warning(s).")
    return 1 if errors else 0


if __name__ == "__main__":
    sys.exit(main(sys.argv[1:]))
