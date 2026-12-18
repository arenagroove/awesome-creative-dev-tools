# Project Resource Advisor

**Status: experimental (v0.1).**

An agent skill that assesses your project against the [Development & Creative Resources](../../README.md) archive. It recommends only the resources that would make a meaningful, project-specific contribution, and says so when none would.

It is not part of the curated archive and is not listed in it.

## What it does

1. Reads your project first: its objectives, architecture, constraints, creative direction and what it already does well.
2. Downloads the latest published archive ([llms-full.txt](https://arenagroove.github.io/awesome-creative-dev-tools/llms-full.txt)) and checks that it arrived complete.
3. Looks across every category for capabilities that would resolve a problem, improve an existing objective or enable something the project's goals call for.
4. Checks each candidate against its original documentation and source: overlap with what the project already has, compatibility, licence, costs, maturity and security.
5. Reports what it recommends and why, or that nothing is worth adopting.

It recommends techniques and references as well as whole tools. A single file inside a resource can be the useful part.

The assessment is read-only. The skill does not install anything, run third-party code or change your project.

## What to expect

- **Cost.** Every run reads the whole archive, which grows with each update: about 270 KB (roughly 70,000 tokens) in December 2026. It then reads the original repositories of its shortlist. In an initial blind comparison on two of the curator's projects, runs with the skill used 31% and 62% more tokens than the same assessment without it; the archive was then about half its present size.
- **Value.** On one project, a WordPress theme in development, the skill found specific, relevant techniques inside archived resources that ordinary research did not. On the other, a finished WebGL piece, it found nothing new. The two runs of each comparison had similar but not identical conditions, and two comparisons do not show that the skill consistently outperforms ordinary research.
- **Evidence.** Archive descriptions summarise each project's documentation and are not test results. The skill's recommendations are not runtime-tested unless its report says so. Inclusion in the archive is not a security endorsement.

## Requirements

- An agent that supports `SKILL.md` skills ([Agent Skills](https://agentskills.io) format). Written for Claude Code.
- A shell with `curl` and web access, to download the archive and read original projects.
- No API keys or paid services.

## Install (Claude Code)

For all your projects, put the file in your personal skills folder.

macOS or Linux:

```sh
mkdir -p ~/.claude/skills/project-resource-advisor && curl -sSL https://raw.githubusercontent.com/arenagroove/awesome-creative-dev-tools/main/skills/project-resource-advisor/SKILL.md -o ~/.claude/skills/project-resource-advisor/SKILL.md
```

Windows (PowerShell):

```powershell
New-Item -ItemType Directory -Force "$HOME\.claude\skills\project-resource-advisor" | Out-Null; Invoke-WebRequest https://raw.githubusercontent.com/arenagroove/awesome-creative-dev-tools/main/skills/project-resource-advisor/SKILL.md -OutFile "$HOME\.claude\skills\project-resource-advisor\SKILL.md"
```

For a single project, use `.claude/skills/project-resource-advisor/SKILL.md` inside that project instead. Read the file before installing it, as with any skill.

## Use

The skill runs only when you call it. Claude does not load it on its own. From your project folder:

```text
/project-resource-advisor
```

Add a focus if you have one:

```text
/project-resource-advisor The scroll-scrubbed video stutters on iPhone.
/project-resource-advisor Brief: a browser-based explainer for a mechanical clock, native web technologies only.
```

It is most useful when starting a project, investigating a difficult problem or reviewing an existing implementation, not during routine development.

## Licence

MIT, like the archive's scripts. See [LICENSE](../../LICENSE).
