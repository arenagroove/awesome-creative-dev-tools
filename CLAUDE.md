# Maintaining this archive

How this archive is updated and published. Written for Claude Code; it applies to any maintainer.

## Sources of truth

- `Development-Creative-Resources.md` is the only file edited by hand. Everything else is generated from it (see [CONTRIBUTING.md](CONTRIBUTING.md#editing-the-archive)).
- Editorial policy lives in two public documents. Apply them; do not restate them here:
  - [ABOUT.md](ABOUT.md): how resources are chosen and what a description must tell the reader.
  - [CONTRIBUTING.md](CONTRIBUTING.md): entry format, tag rules and editorial standards.
- The curator's editorial decisions are final.

## Independent verification

Every incoming update is verified before it is integrated, whatever its source: the curator's research, another AI assistant's research, a public issue, or Claude's own findings. Research and proposed changes are inputs, not evidence. The original project is the evidence.

Keep it proportional: verify the new and changed entries, not the whole archive.

For each new or changed entry:

- Read the original: README, documentation and examples, and the source code where a claim depends on it.
- Check it meets the selection criteria in ABOUT.md. Popularity and star counts are not a reason to include or exclude.
- Check the description against the editorial standards in CONTRIBUTING.md and the limits ABOUT.md promises: platform support, external APIs or paid services, maturity, licence conditions, unverified claims.
- Keep these apart: what the documentation says, what the code implements, results the maintainer reports (benchmarks, evaluations), and behaviour actually run. Nothing is described as tested unless it was run, and then the entry says so.
- Check relevance and overlap with existing entries, and the category, type label and tags against the tag rules and comparable entries.
- Look for contradictions, unsupported claims and inconsistencies with similar entries.

### Editorial acceptance

Verification includes an independent decision on whether each proposed resource belongs in the archive, not only a check of the proposed description. A recommendation, or a resource's presence in a proposed file, does not establish that it qualifies; challenge it where the evidence calls for it.

For each proposed resource, establish:

- what it actually does, and how much real implementation is behind it;
- its practical creative or technical value;
- how it differs from existing entries;
- its maturity, maintenance and material limitations;
- the terms for commercial use, from the licence files themselves, including bundled assets and required dependencies;
- whether its defining functionality needs payment: a paid plan, paid external APIs or commercial dependencies. An open-source licence alone does not mean the advertised functionality is free to use;
- whether the proposed description, type, category and tags are accurate.

Prefer resources whose defining capabilities can be used commercially without further payment, and distinguish genuinely optional commercial extensions from functionality restricted to paying users. Selection criteria are in ABOUT.md; this adds the questions to answer, not new criteria.

Report ACCEPT, REJECT or DEFER for each candidate, with a short justification and links to the original sources, before integrating anything. The curator's approval is final.

Report discrepancies with links to the sources before publishing. Do not silently rewrite descriptions, categories, types or tags; ask. Ordering-only fixes are applied and reported: alphabetical order within a section, tags in vocabulary order. Do not add tags to untagged entries unless asked; their absence may be intentional.

## Update workflow

The curator supplies an updated copy of the archive, usually a dated file in the repository root, with the expected totals.

1. Compare it with `HEAD`: new, changed, moved and removed entries. Report changes to existing entries that the request does not mention before going on.
2. Verify the new and changed entries and report an acceptance decision for each new resource (above). Integrate only what the curator approves.
3. Replace `Development-Creative-Resources.md` with it, then re-apply any ordering-only fixes. Set the publication date in both places: `updated:` in the front matter and the visible `**Last updated:**` line, which is written by hand (`validate.py` fails when they differ).
4. `python scripts/validate.py --release --expect <resources> <discovery sources>`: no errors; read the warnings.
5. `python scripts/build.py`, then `python scripts/build.py --check`.
6. Check the totals against the expected ones: resources, discovery sources, categories, per-category counts, tags and tag assignments, Added dates, no duplicate names or addresses. `docs/resources.json` has them all.
7. Preview the site (`python -m http.server 8765 --directory docs`): search, contents navigation, the category, type and tag filters, the Recently added order, and the console.
8. Add a line to `CHANGELOG.md` under the day's heading, worded like the existing ones: the number of new resources, the new total, their names, and the tag counts.
9. Commit (`Add N resources (X resources, Y discovery sources)`) and push. Build and commit on the same day: an uncommitted entry's listing date is the build date, and CI's `--check` fails on a build from an earlier day.
10. Confirm the "Check archive" and "pages build and deployment" runs for the commit succeeded.
11. Verify the live site without caches (GitHub Pages serves `max-age=600`): fetch each generated file with a `Cache-Control: no-cache` header and a unique query string and compare it byte for byte with `docs/`.
12. Report the totals, the verification findings, any fixes made and anything not verified. If the published Markdown differs from the curator's copy, remind them to copy it back to their master copy.

## Monthly link check

Once a month, fetch every address in `docs/resources.json` with a script kept outside the repository (standard library, a few requests at a time). Report addresses that fail, that redirect to a new address, and GitHub repositories showing "This repository was archived by the owner". Check each finding by hand before reporting it. Remove entries or change addresses only with the curator's approval, and record the change in `CHANGELOG.md`. A changed address resets that entry's `listed` date to the day it is published; its Added date stays.

## Rules

- Commit and push only when the curator asks. A request to publish an update counts.
- Never commit the curator's working files: dated copies of the archive and review notes (`*-review.md`) in the repository root.
- Never comment on, close or label issues or pull requests on the curator's behalf. Draft replies for them instead.
- The scripts use the Python standard library only. Add no dependencies, and no permanent tooling for one-off checks.
- Keep the site's design, behaviour and taxonomy unless asked to change them.
- Never invent dates, test results or claims. `Added:` dates stay as first written.
- Keep credentials, personal contact details and machine-specific paths out of the repository.
