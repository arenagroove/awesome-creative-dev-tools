# Agent Systems & Skill Management

> 23 agent systems & skill management resources for creative developers, each checked against its source: Agent Skills for Context Engineering, agent-strace, AgentLint, AgentTrace, AutoRAG Agent, Chisle and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 457 resources, updated 2026-12-25. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/agent-systems-skill-management/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## Agent Skills for Context Engineering

- Type: Skill collection
- GitHub: https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering
- Tags: Context Engineering
- Added: 2026-11-20

Skills covering context degradation, compression, memory, evaluation, and agent-system design; useful for diagnosing context and workflow failures.

## agent-strace

- Type: CLI + agent hooks + GitHub Action
- GitHub: https://github.com/Siddhant-K-code/agent-trace
- Tags: Testing, Code Quality
- Added: 2026-12-24

Records a coding agent's session as local files and reports what the session proved before its pull request is merged: which claims have evidence, whether tests ran after the last edit, and whether files outside the request changed. Works from recorded sessions without calling a model. Unlike AgentTrace, which examines cost, latency and failures, it checks claims against evidence.

**Limits:** Problems do not fail the check by default: sessions with a false test claim still ended in "pass" until stricter options were set. Usage telemetry is on by default. Setup for Codex replaces the existing hooks file.

**Status:** Developed since March 2026 with frequent releases; described by its author as experimental. MIT. The repository is named agent-trace.

**Tested:** December 2026 on Windows 10 with eight made-up Claude Code sessions: it told real test runs from false, stale and failed ones and removed two planted keys. Live hooks were not tested.

## AgentLint

- Type: CLI tool + optional plugin
- GitHub: https://github.com/0xmariowu/AgentLint
- Tags: Security, Context Engineering
- Added: 2026-11-20

Audits coding-agent instructions and project harness configuration (AGENTS.md, CLAUDE.md, hooks, CI) for broken references, conflicting guidance, and security or quality issues; core checks run locally without AI.

## AgentTrace

- Type: CLI tool + local TUI
- GitHub: https://github.com/luoyuctl/agenttrace
- Tags: Debugging, Agent Efficiency
- Added: 2026-11-25

Audits local coding-agent session logs across Claude Code, Codex, and other agents to examine tokens, estimated costs, latency, retries, failures, and slow tasks; produces diagnostic reports. Complements TokBurn with cross-agent session analysis.

## AutoRAG Agent

- Type: CLI + MCP server + TypeScript library + skills
- GitHub: https://github.com/Marker-Inc-Korea/AutoRAG
- Tags: Context Engineering
- Added: 2026-12-16

Local document search for coding agents, from the AutoRAG team (the original Python RAG optimiser is kept in `legacy/`). Lite mode indexes approved folders of Markdown, text, PDF, Office, CSV, HWP and email files incrementally, and its MCP server gives Claude Code, Codex or Cursor ranked search with source locations, file-name search, reads of the parsed text and duplicate detection, without a generative model. Optional datasources add Slack, Teams, Discord, mail, Notion, GitHub, Obsidian, browser history and past coding-agent sessions through separate crawler tools. The full librarian adds model-written answers with citations, messenger bots and folder automations.

**Limits:** The index follows the hardware: without a discrete GPU on Windows or Linux, or with under 16 GB RAM, search is keyword-only (BM25); semantic vectors need Apple Silicon or a CUDA GPU. Its setup skill configures every mail and messenger source it finds without asking, so set sources by hand. Retrieved passages go to whichever model the calling agent uses. The sparse semantic upgrade is slow on an ordinary laptop: tested on four Markdown files on a 16 GB Windows laptop, it had not finished after 20 minutes, while keyword search was ready in seconds. The install, index binary and model took about 1.7 GB.

**Requires:** Node.js 24+ and at least 8 GB RAM, on Windows, macOS or Linux. The full librarian needs a chat model and a decision model, from your own keys or the maintainers' hosted plan.

**Status:** AutoRAG 2.x since July 2026 (2.17.5, 13 December 2026), several maintainers. Apache-2.0.

## Chisle

- Type: Agent plugin + CLI
- GitHub: https://github.com/JayPokale/Chisle
- Tags: Context Engineering, Agent Efficiency
- Added: 2026-11-27

Reduces agent verbosity, implementation complexity, and repetitive terminal or MCP output; publishes benchmarks and raw transcripts, including regressions.

**Limits:** Output compression may omit debugging context; token reductions do not guarantee equivalent subscription usage savings.

**Requires:** Windows support documented.

## Claude Ready

- Type: Skill + configuration toolkit
- GitHub: https://github.com/shifulegend/claude-ready
- Tags: Context Engineering
- Added: 2026-11-29

Inspects repositories before proposing project-specific CLAUDE.md instructions, path-specific rules, permissions, and optional hooks, with approval before writing configuration.

**Limits:** Review generated permissions and hooks manually.

**Requires:** Bash installation and Git assumptions limit native Windows applicability.

## Composer AI Agent Skill Plugin

- Type: Composer plugin + CLI commands
- GitHub: https://github.com/lufox-digital/composer-agent-skill-plugin
- Added: 2026-12-03

Distributes and versions agent skills through Composer, with package discovery, version constraints, GitHub sources, project-local skill directories, lockfiles, and agent-readable skill indexes. Executes Composer plugin code and modifies project-level AGENTS.md. Evaluate before adopting in existing WordPress projects.

**Requires:** PHP 8.2+ and Composer 2.1+.

## dcc-cua

- Type: Rust runtime + CLI + MCP server
- GitHub: https://github.com/dcc-mcp/dcc-cua
- Tags: Blender
- Added: 2026-12-11

Computer-use runtime that lets an agent observe and operate one exact application window, bound by process, window and title, with interface profiles for Blender, Maya, 3ds Max, Houdini, Nuke and Unreal Engine, modelling skills, browser control through CDP and a browser extension, and an on-screen agent cursor with a stop banner. Every input needs a fresh observation, and terminal, login, password and security applications are refused by name. Built on the maintainer's fork of the MIT-licensed CUA SDK.

**Requires:** Installed through the dccmcp component manager or release archives for Windows, macOS and Linux (X11), with exact-window pixel capture on Windows only.

**Status:** Single maintainer, created August 2026, with near-daily releases. MIT.

## NVIDIA SkillEvaluator

- Type: Evaluation framework + CLI + skill
- GitHub: https://github.com/NVIDIA/SkillEvaluator
- Tags: Skill Evaluation
- Added: 2026-11-27

Evaluates agent skills through static validation, redundancy detection, and live comparisons of agent performance with and without skills.

**Requires:** Static checks can run without an LLM; semantic and live evaluation require model access, and live evaluation normally requires Docker. Additional costs may apply.

## NVIDIA SkillSpector

- Type: Security scanner + CLI
- GitHub: https://github.com/NVIDIA/SkillSpector
- Tags: Security
- Added: 2026-11-29

Scans agent skills for prompt injection, unsafe code, excessive permissions, dependency risks, and MCP tool poisoning; exports Markdown, JSON, and SARIF reports.

**Limits:** A clean scan is not a safety guarantee.

**Requires:** Static checks need no LLM; optional semantic analysis requires model access and live vulnerability checks contact OSV.dev.

## OpenSkills

- Type: CLI tool
- GitHub: https://github.com/numman-ali/openskills
- Added: 2026-11-20

Cross-agent installer and loader for SKILL.md packages, supporting agents that use AGENTS.md and shared skill directories.

## Ratchet

- Type: CLI + agent hooks
- GitHub: https://github.com/itsthecsguy/ratchet
- Tags: Security, Context Engineering
- Added: 2026-11-30

Rust-based instruction linting and deterministic enforcement for agent configuration, including protected paths, prohibited commands, dry runs, shadow mode, and rule fixtures. Installation modifies agent hook configuration.

**Limits:** Hook enforcement is not a security sandbox.

**Requires:** Native Windows binaries are not documented. Core checks need no model API.

## Record & Replay

- Type: Skill + browser recording toolkit
- GitHub: https://github.com/ugarchance/record-and-replay-skill
- Added: 2026-12-02

Turns demonstrated browser workflows into reusable agent instructions or automation scripts using recorded interactions, semantic selectors, navigation, DOM snapshots, and Playwright traces.

**Limits:** Recordings may contain sensitive data; use authorized demonstrations with disposable browser profiles and dummy data. Generated workflow reliability is unverified; avoid global desktop recording on production workstations.

**Requires:** Supports Windows, macOS, and Linux.

## Ship Skill

- Type: Skill + offline Python CLI
- GitHub: https://github.com/Albatany/ship-skill
- Added: 2026-12-02

Validates and packages agent skills for distribution, checking specification compliance, cross-agent compatibility, and missing references; generates repository scaffolding, installation documentation, CI validation, and reproducible ZIP and .skill packages.

**Limits:** Does not evaluate task effectiveness.

**Requires:** The maintainer reports that Windows support is not yet tested.

## Skill Distill

- Type: Skill + Python evaluation toolkit
- GitHub: https://github.com/sybil-solutions/skill-distill
- Tags: Skill Evaluation
- Added: 2026-11-27

Extracts successful Claude Code or Codex sessions into reusable skills for a chosen student agent and model, using isolated execution trials (three per skill version), screenshot comparisons, evaluation records, and human approval.

**Limits:** The maintainer lists some student adapters as untested.

**Requires:** Python 3.10+, Git, tmux, and an installed student harness configured with its model, plus Playwright and Pillow for web results. Windows is not documented.

## Skill-DGM

- Type: Experimental skill evaluation framework
- GitHub: https://github.com/JoeJiang-927117/Skill-DGM
- Tags: Skill Evaluation
- Added: 2026-11-29

Versioned skill evolution using isolated trials, regression checks, holdout tasks, instruction pruning, and rollback.

**Limits:** Initial mock-runner CSV benchmark demonstrates evaluation infrastructure, not proven gains with production coding agents.

**Requires:** Documented workflow requires Python 3.11+ and Linux Docker.

## skill-truce

- Type: Claude Code plugin + skill-conflict detection and evaluation toolkit
- GitHub: https://github.com/danielrispler/skill-truce
- Tags: Context Engineering, Skill Evaluation
- Added: 2026-12-06

Identifies conflicting agent skill instructions and generates a human-approved reconciliation document without modifying the original skills; marks reconciliations outdated when source skills change.

**Limits:** Maintainer evaluations show mixed results on real skill pairs, including increased agent costs. Reconciliations are guidance rather than deterministic enforcement.

**Requires:** Detection invokes additional Claude processes. Windows support is documented with Python 3.9+, Claude CLI, and Git for Windows.

## SkillCheck

- Type: CLI tool
- GitHub: https://github.com/agentigy/skillcheck
- Tags: Security
- Added: 2026-11-20

Static security scanner for agent skill files that flags suspicious commands, exposed secrets, and other risky patterns.

**Limits:** Not a safety guarantee.

## Skillland Validator

- Type: JavaScript library + CLI + companion skills
- GitHub: https://github.com/skillland-io/skill-validator
- Tags: Security
- Added: 2026-11-30

Static validation of agent skill metadata, descriptions, file references, scripts, instruction structure, and potential security issues, with rules linked to official documentation.

**Limits:** Its scoring methodology is maintainer-defined; a high score does not establish effectiveness or security.

## Skills over MCP

- Type: Official protocol extension + technical reference
- GitHub: https://github.com/modelcontextprotocol/ext-skills
- Added: 2026-12-03

MCP Skills extension for distributing reusable agent instructions and supporting files through compatible servers, with skill discovery, file manifests, resource retrieval, SHA-256 integrity verification, and caching.

**Limits:** Integrity verification does not establish instruction safety.

**Requires:** Client support varies.

**Status:** Accepted proposal SEP-2640; extension remains in beta.

## TokBurn

- Type: CLI + local dashboard
- GitHub: https://github.com/lsvishaal/tokburn
- Tags: Agent Efficiency
- Added: 2026-11-20

Analyzes local Claude Code session logs to visualize token usage, API-equivalent costs, repeated file reads, costly sessions, and other potential inefficiencies.

**Limits:** Estimates are not subscription charges.

## UPskill

- Type: CLI tool
- GitHub: https://github.com/huggingface/upskill
- Tags: Skill Evaluation
- Added: 2026-11-20

Generates agent skills from task descriptions or execution traces with a teacher model and evaluates them on student models against generated test cases, with baseline comparison and multi-run, multi-model benchmarks.

**Requires:** Anthropic or OpenAI API keys or a local OpenAI-compatible model; repeated evaluation multiplies model calls and cost, and optional remote execution on Hugging Face Jobs needs an HF token.
