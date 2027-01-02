# Software Development & Code Quality

> 75 software development & code quality resources for creative developers, each checked against its source: Accessibility Audit Skill, Actions Speedup, Addy Osmani Agent Skills, Archify, ast-grep, BAMA and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 523 resources, updated 2027-01-02. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/software-development-code-quality/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## Accessibility Audit Skill

- Type: Skill + CLI tool
- GitHub: https://github.com/bezzamedia/a11y-audit-skill
- Tags: Accessibility, Testing
- Added: 2026-11-26

Combines axe-core, HTML_CodeSniffer, and Lighthouse for multi-page accessibility scans, sitemap discovery, authenticated sessions, and JSON, Markdown, or HTML reports. Includes manual verification workflows.

**Limits:** Automated scans do not establish WCAG conformance.

## Actions Speedup

- Type: Skill + Python diagnostic scripts
- GitHub: https://github.com/yuwen-cool/actions-speedup
- Tags: Performance, Debugging
- Added: 2026-11-30

Analyzes GitHub Actions execution history, logs, test durations, and workflow configuration to identify bottlenecks without weakening verification or test coverage. Read-only by default.

**Limits:** Published evaluations include cases where a simple prompt outperforms the skill.

**Requires:** History analysis requires GitHub API access.

## Addy Osmani Agent Skills

- Type: Skill collection
- GitHub: https://github.com/addyosmani/agent-skills
- Tags: Testing, Code Quality
- Added: 2026-11-20

Collection of engineering skills for AI coding agents covering specifications, planning, implementation, testing, code review, and quality gates.

## Archify

- Type: Skill + architecture visualization toolkit
- GitHub: https://github.com/tt-a1i/archify
- Tags: HTML, Diagrams, Code Quality
- Added: 2026-11-27

Generates interactive architecture diagrams, animated walkthroughs, and source-linked diagnostics for circular dependencies, coupling, complexity, and architecture-rule violations; exports offline HTML.

**Limits:** PHP is not among the documented analysis languages.

## ast-grep

- Type: CLI tool
- GitHub: https://github.com/ast-grep/ast-grep
- Tags: Code Quality
- Added: 2026-11-20

Syntax-aware CLI tool for structural code search, custom lint rules, and precise code rewriting; useful for auditing and refactoring source code.

## BAMA

- Type: Skill collection + agent plugins
- GitHub: https://github.com/daveebbelaar/bama
- Tags: Testing
- Added: 2026-11-20

Collection of 21 skills that take a native macOS app from an idea or screenshots of an existing app through user stories, Swift and SwiftUI code, design, snapshot checks, and tests, without opening the Xcode interface.

**Requires:** macOS 26+ and Xcode 26+; cloning native apps requires computer use (Claude Pro or Max).

## bloodpdf

- Type: JavaScript, Python and .NET library + CLI + browser application
- GitHub: https://github.com/ilyasakin/bloodpdf
- Tags: JavaScript, Python, CSS, HTML
- Added: 2026-12-31

Turns HTML and CSS into PDF without a browser. Supports page numbers, running headers, footnotes, repeated table headings, bookmarks, and the archive and accessibility formats PDF/A and PDF/UA. A 1.8 MB WebAssembly file runs it in Node.js, the browser, Python or .NET.

**Limits:** Does not run JavaScript in the page. Fonts must be supplied as files. The speed and accuracy comparisons are the maintainers' own.

**Requires:** Nothing else to install. The command-line program is offered for macOS and Linux.

**Status:** Published December 2026, v1.7.0; several contributors, changing daily. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24: a three-page invoice with columns, gradients and a 70-row table looked the same as Chrome's own PDF and took under a tenth of a second. PDF/A and PDF/UA were not tested.

## Brad Frost Skills

- Type: Skill collection
- GitHub: https://github.com/bradfrost/skills
- Tags: Interface Design, Design Systems, Performance, Accessibility
- Added: 2026-12-01

Design-system engineering skills for auditing existing systems, agent constraints, design-token architecture, component adoption, interface reconstruction, and usability, accessibility, and performance reviews. Separates advisory instructions from enforceable checks. Select framework-independent skills where appropriate.

**Requires:** Some workflows assume Storybook.

## bug-echo

- Type: Skill + Claude Code plugin
- GitHub: https://github.com/Terryc21/bug-echo
- Tags: Code Quality
- Added: 2026-12-08

Post-fix review workflow for Claude Code and Codex that infers the pattern of a just-fixed defect from the Git diff or a described pattern, checks that the search pattern matches the pre-fix file before scanning, and classifies each match from surrounding code as BUG, WATCH, OK or REVIEW; it can then apply approved fixes and commits.

**Limits:** Classifications are the agent's judgement, and a clean run means no matches for that pattern, not no bugs. Less suitable for complex cross-file defects and concurrency problems. Maintainer validation covers only small Swift and TypeScript fixtures; other languages, including PHP, are untested.

**Requires:** Uses ripgrep and optionally ast-grep.

## Buggregator

- Type: Local debugging server + MCP server
- GitHub: https://github.com/buggregator/server
- Tags: PHP, Performance, Debugging
- Added: 2026-12-11

Single Go binary or Docker container that collects what an application sends during development: Sentry SDK errors, traces and logs, Symfony VarDumper and Spatie Ray dumps, Monolog logs, XHProf profiles with call graphs and flame charts, mail caught by a fake SMTP server, and captured, proxied or mocked HTTP requests; an optional Xdebug proxy steps through PHP in the browser without an IDE. A built-in MCP server, off by default, lets coding agents read events, errors, dumps, profiles and traces, manage mock rules and, with the Xdebug proxy, step-debug.

**Limits:** Listens on all network interfaces by default, and the HTTP MCP transport has no authentication unless a token is set.

**Requires:** VarDumper is not available on native Windows. Checks GitHub for updates unless switched off.

**Status:** Rewritten in Go in 2026 with very frequent releases. MIT; the JetBrains plugin is a separate freemium product.

## Caldo Skills

- Type: Skill collection
- GitHub: https://github.com/caldoai/skills
- Tags: Testing, Code Quality
- Added: 2026-11-26

Two focused skills for identifying unnecessary architectural complexity and low-value tests. Use as a review workflow with explicit approval before refactoring or deleting tests.

## Cloudflare Security Audit Skill

- Type: Skill + deterministic validation scripts
- GitHub: https://github.com/cloudflare/security-audit-skill
- Tags: Security, Code Quality
- Added: 2026-12-02

Evidence-based security audit workflow combining architecture inspection, coverage tracking, separate verification agents, structured findings, and Node.js validation scripts. Distinguishes confirmed, unresolved, and disproved findings.

**Requires:** Full multi-agent audits may be resource-intensive, and untrusted code requires isolation.

## CodeSight

- Type: CLI tool + MCP server
- GitHub: https://github.com/Houseofmvps/codesight
- Tags: Documentation, Context Engineering
- Added: 2026-11-20

Maps codebase architecture, dependencies, routes, and components into compact agent-readable context; offers a local HTML report and MCP tools. Writes generated documentation, so run on a working copy for read-only archives.

## Crit

- Type: CLI + local review application
- GitHub: https://github.com/tomasz-tomczyk/crit
- Tags: Code Quality
- Added: 2026-11-20

Provides browser-based review of coding-agent plans, code diffs, running web apps, and HTML, with inline comments that agents can use as precise feedback. Optional sharing uploads a review to a public URL. Review sharing settings before using confidential material.

**Requires:** Windows binaries available.

## Database Deslop

- Type: Skill + SQL technical references
- GitHub: https://github.com/reylosql/database-deslop
- Tags: Performance, Security, Code Quality
- Added: 2026-12-05

33 database review rules covering MySQL 8+, PostgreSQL, and SQLite, with guidance on transaction integrity, concurrency, indexing, unsafe SQL, N+1 queries, and migrations. Distinguishes confirmed defects from investigation leads and requires evidence for performance findings.

**Limits:** Application-layer guidance primarily targets JavaScript and TypeScript libraries; do not blindly apply generic schema recommendations to WordPress core tables.

## EveryInfra SEO Skills

- Type: Skill + Python toolkit
- GitHub: https://github.com/everyinfra/seo-skills
- Tags: Python
- Added: 2026-12-17

SEO audit skill with 104 standard-library Python scripts: hreflang clusters, head, sitemap and redirect checks, link graphs and backlink import, `llms.txt`, IndexNow, field Core Web Vitals, Search Console and GA4 import, monitoring and a GitHub Action for CI regression gates. Reference material for 18 language markets and workflows for launches, site moves and weekly reports.

**Limits:** Search Console and GA4 need your own Google OAuth setup. The README promotes the maintainer's paid search and data API, which the scripts do not require.

**Requires:** Python 3; the one-line installer is a bash script.

**Status:** Developed since September 2026 (0.48.5, 14 December 2026); many commits are automated. Apache-2.0.

## Fallow

- Type: CLI + MCP server + editor extension
- GitHub: https://github.com/fallow-rs/fallow
- Tags: JavaScript, TypeScript, CSS, Code Quality
- Added: 2026-12-29

Maps a whole JavaScript or TypeScript project and reports unused files, exports and packages, missing packages, import cycles, copied code and overly complex functions, with fixes that can be previewed first. Can check only the changes in a pull request, and gives agents a way to trace who uses something before deleting it.

**Limits:** Files loaded in unusual ways can be reported as unused, so check before deleting.

**Requires:** Runs through npx on Windows, macOS and Linux. Production usage data comes from Fallow Cloud, a separate hosted service.

**Status:** v4.1.0, actively developed since March 2026. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24: found every fault planted in a small project, with no false alarm there. On a larger project it listed some files that were in use. Pull request checks, MCP and the editor extension were not tested.

## fast-anything

- Type: CLI + MCP server + skills
- GitHub: https://github.com/EL4CTEO/fast-anything
- Tags: Performance
- Added: 2026-11-29

Makes a slow command faster and proves the change before it lands. It profiles the run (function-level replay for Python and Node.js JavaScript and TypeScript, profilers for many more languages, whole-program timing for anything else), tries changes in private copies of the project, either same-language edits or ports of hot functions to a compiled language, and accepts one only if the project's checks pass, the output stays identical and the gain clears the noise. You review the diff, then apply or undo it. Version 4 also checks for memory growth, compares build sizes and revisions, and shows results in an offline report. An MCP server with 14 tools and four agent skills let a coding agent drive the same sessions.

**Limits:** Workloads and checks run with your own permissions, so use trusted projects and disposable data. Without an agent it tries only its built-in edits. Speedups in the documentation are the maintainer's benchmarks. Version 4 does not open version 3 sessions.

**Requires:** Node.js 24.14+ and Git; prebuilt for Windows, Linux and macOS. Port targets need their compilers installed.

**Status:** Very active (v4.0.1, 24 December 2026); version 4 is free and open source. MIT or Apache-2.0.

## Footgun Guard

- Type: Skill + CLI + hooks
- GitHub: https://github.com/PenglinChina/footgun-guard
- Tags: JavaScript, TypeScript, Python, Code Quality
- Added: 2026-11-29

Combines coding guidance with static scans, post-edit feedback, and CI checks for 80 programming pitfalls across eight languages, including JavaScript, TypeScript, and Python.

**Limits:** PHP is not supported; heuristic findings and automatic hooks require review.

## Framework First

- Type: Skill
- GitHub: https://github.com/finnvle/framework-first
- Tags: Code Quality
- Added: 2026-11-30

Evidence-based audit of redundant abstractions, wrappers, and custom implementations of existing framework functionality. Initial review is read-only; implementation requires approval.

**Limits:** Potentially applicable to WordPress core and native browser APIs, but these uses have not been validated.

## Freshness Protocol

- Type: Skill + comparative benchmark
- GitHub: https://github.com/nagisanzenin/freshness-protocol
- Tags: Context Engineering
- Added: 2026-12-05

Guides coding agents to verify changing APIs, dependency versions, and configuration against local lockfiles, authoritative package registries, official documentation, and web research as needed, while identifying unresolved information.

**Limits:** Instruction-based rather than deterministic enforcement; published comparisons use small samples and two model configurations.

## good-css

- Type: Skill + interactive CSS reference
- GitHub: https://github.com/vojtaholik/good-css
- Tags: CSS
- Added: 2026-11-27

Modern native CSS techniques with working browser examples, source code, explanations, and attribution. Prioritizes platform features over unnecessary JavaScript and breakpoint-based implementations.

## GoodCode

- Type: Skill collection + Claude Code plugin
- GitHub: https://github.com/matasurbonavicius/GoodCode
- Tags: Code Quality
- Added: 2026-12-02

Engineering guidance and code review based on 40 explicit rules for architecture, state, boundaries, error handling, readability, and implementation restraint, with rule-linked source findings.

**Limits:** Small maintainer-run evaluations report improved input validation but approximately 2.2 times higher cost; not a deterministic validator.

## Graphify

- Type: Skill + CLI tool + MCP server
- GitHub: https://github.com/Graphify-Labs/graphify
- Tags: Code Quality, Context Engineering
- Added: 2026-11-26

Builds queryable knowledge graphs from source code, documentation, SQL schemas, and configuration, giving coding agents reusable codebase context across sessions, with an interactive HTML explorer and machine-readable reports. Writes generated files and may modify agent configuration during setup; use isolated copies for legacy projects.

## Hedesign

- Type: Design system + skill collection
- GitHub: https://github.com/pycodebr/hedesign
- Tags: JavaScript, CSS, HTML, Design Systems
- Added: 2026-11-29

Early-stage framework-independent CSS/JavaScript design system for human-agent collaboration interfaces, including workflow states, approvals, progress indicators, tokens, themes, and agent-readable design guidance.

**Limits:** Documentation primarily in Portuguese.

## Human Review

- Type: Skill + CLI + local review application
- GitHub: https://github.com/petergyang/human-review
- Tags: HTML, Documentation
- Added: 2026-12-13

Local browser-based review of agent-written HTML and Markdown files and localhost pages: edit text, links and lists in place, move or delete blocks, resize or paste images, and comment on selected text or elements, then send everything to the coding agent as one JSON batch printed by a blocking poll command. Plain HTML files are saved directly (re-serialized from the browser DOM, with revert); Markdown files and localhost pages are never written, and their edits go to the agent to apply to the source. The localhost proxy drops cookies, and Markdown pages with Mermaid diagrams load it from a CDN.

**Requires:** Node.js 20+; Windows covered by CI.

**Status:** Single maintainer; no commits since September 2026. MIT.

## Infection

- Type: PHP mutation testing framework + CLI
- GitHub: https://github.com/infection/infection
- Tags: PHP, Testing
- Added: 2026-12-12

Mutation testing for PHP: makes small changes (mutants) to code the tests cover and reruns the tests against each, reporting the changes no test notices and a Mutation Score Indicator with minimum thresholds for CI. Runs PHPUnit natively and Codeception, phpspec and Testo through adapters, can use PHPStan or Mago to discard mutants before running tests, limits mutation to lines changed against a Git base, and writes HTML, JSON, GitHub and GitLab reports; when it detects a coding agent it adds guidance on strengthening tests.

**Limits:** No WordPress-specific guidance.

**Requires:** PHP 8.3+ and a coverage driver (Xdebug, PCOV or phpdbg); the HTML report loads its viewer from a CDN, and CI covers Linux only.

**Status:** Maintained since 2017, with frequent 0.x releases that occasionally break compatibility. BSD-3-Clause.

## inspector-php

- Type: PHP extension + profiler + web interface
- GitHub: https://github.com/hohphu8/inspector-php
- Tags: PHP, Performance, Debugging
- Added: 2026-12-21

Low-overhead PHP runtime profiler meant to stay on during local development: a Zend Observer extension records call trees and PDO queries, a C++ collector stores them in SQLite, and a browser UI shows a timeline, flame graphs and before/after comparisons of a request. Normalises SQL to flag duplicate and N+1 queries and points to the application line that ran them. Handles PHP-FPM workers, Fibers and generators, and fails open if the collector stops.

**Limits:** Linux only (x86-64 and arm64); PHP 8.4 NTS only.

**Requires:** PHP 8.4 with development headers, a C++20 compiler, CMake and SQLite, to build from source.

**Status:** New (created 19 December 2026). MIT.

## Is Agent Ready

- Type: Skill + Rust CLI
- GitHub: https://github.com/erkamyaman/is-agent-ready
- Tags: Testing
- Added: 2026-12-21

Shows what an AI agent finds on a website: checks robots rules, sitemap, `llms.txt`, Markdown versions of pages, AI crawler rules, MCP and A2A discovery and auth metadata, and reports observations without a score, since a missing feature can be intentional. A task runner has a model navigate the site from the home page to answer a set question, to show whether information is actually reachable. Also compares audits before and after a change, and can track AI search citations of the site. The skill helps an agent fix gaps and re-check after publishing.

**Limits:** Task runs need a model (local Ollama or an interactive agent). Citation tracking calls OpenAI and Perplexity APIs, which are paid. SEO, AEO and GEO checks, task runs and citations need the Rust source build; the npm package has the audit.

**Requires:** Node.js 18+ for the npm package (binaries for macOS, Linux and Windows x64), or Rust.

**Status:** New (1.0.0 on npm, 20 December 2026). MIT.

## jz

- Type: JavaScript to WebAssembly compiler + CLI
- GitHub: https://github.com/dy/jz
- Tags: JavaScript, Audio, Performance
- Added: 2026-12-30

Compiles ordinary JavaScript to small, fast WebAssembly modules, without type annotations or a second language. Meant for heavy calculation such as audio, image processing, simulation and parsers.

**Limits:** Not for interface code or network work. No `eval`, `Proxy` or `Intl`, and some behaviour differs from JavaScript, as listed in the README.

**Status:** Developed since November 2024, v1.0.5. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24: a fractal and an audio filter gave the same results as JavaScript and ran almost twice as fast.

## leanrea

- Type: Skill + comparative benchmarks
- GitHub: https://github.com/aicodeking/leanrea
- Tags: Agent Efficiency
- Added: 2026-12-01

Evidence-based reverse-engineering workflow using existing command-line tools for minified JavaScript, source maps, Electron applications, WebAssembly, native binaries, SQLite, and browser runtime inspection. Distinguishes observed evidence from inference and recommends working on copies.

**Limits:** Maintainer-reported benchmarks cover four tasks on one model and macOS machine; broader efficiency gains remain unverified.

## Mago

- Type: CLI + PHP static analysis and formatting toolchain
- GitHub: https://github.com/carthage-software/mago
- Tags: PHP, Code Quality
- Added: 2026-12-08

Rust-based PHP toolchain with a type-inferring static analyzer, a linter with 193 rules (most with safe automatic fixes), a formatter with PER-CS, PSR-12, Laravel and Drupal presets, architectural dependency rules, and Twig formatting and linting. Reads PHPStan and Psalm docblock annotations; optional framework rule sets include eight WordPress security and database rules, but no WordPress Coding Standards preset. Targets PHP 8.0–8.6.

**Limits:** No LSP or agent integration. Performance claims are maintainer-reported, and equivalent coverage to PHPStan or WordPress Coding Standards workflows is not established.

**Requires:** Standalone binaries, including x86-64 Windows, need no PHP runtime; the Composer wrapper requires PHP 8.1+ and downloads the binary on first run.

## MicroLighter

- Type: JavaScript library + Web Component
- GitHub: https://github.com/davatron5000/microlighter
- Tags: JavaScript, CSS, Web Components
- Added: 2026-12-25

Colours code blocks with the browser's CSS Custom Highlight API instead of wrapping every token in an element, so the markup stays clean and the code can remain editable. About 2 KB compressed, with no dependencies, around 40 languages loaded on demand (PHP and SCSS among them) and bundled themes.

**Limits:** Less accurate and with fewer languages than larger highlighters such as Shiki, as its README says. CDN addresses need `/dist/` in the path, which the README leaves out.

**Requires:** A browser with the CSS Custom Highlight API.

**Status:** Version 2.2.0, September 2026, by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 with Chrome 159 and Firefox 162: PHP, JavaScript, CSS, SCSS, HTML and TypeScript samples were coloured correctly.

## Mint

- Type: Application + CLI + CSS analysis toolkit
- GitHub: https://github.com/nujovich/mint
- Tags: CSS, Design Systems, Code Quality
- Added: 2026-12-02

Audits legacy CSS, identifies modernization opportunities, checks browser compatibility, measures stylesheet complexity, and extracts and validates design tokens, with dry-run substitutions and CSS or DTCG JSON exports.

**Limits:** Complexity scores do not establish visual quality or runtime performance.

**Requires:** Deterministic CLI checks need no model API; AI-assisted audits require a supported API or local model. Node.js 20+.

## mitmproxy

- Type: Intercepting proxy + CLI + web interface
- GitHub: https://github.com/mitmproxy/mitmproxy
- Tags: Python, Debugging
- Added: 2026-12-11

Intercepting HTTPS proxy for inspecting, modifying, replaying and scripting traffic from browsers, mobile devices and native applications, with a console interface, a command-line dumper and a web interface, HTTP/1, HTTP/2, HTTP/3 and WebSocket support, HAR export and Python addons for rewriting, mocking and analysis. Besides regular, reverse, upstream and SOCKS proxying it can capture traffic per process on the same machine, or from devices through WireGuard.

**Requires:** HTTPS interception requires installing its certificate authority on the client. Windows installer available; local capture is unsupported under WSL.

**Status:** MIT; long-established and actively maintained.

## Modern Web Guidance

- Type: Skill collection
- GitHub: https://github.com/GoogleChrome/modern-web-guidance
- Tags: CSS, Performance, Accessibility
- Added: 2026-11-26

Web platform guidance for coding agents covering native CSS, browser APIs, responsive design, accessibility, performance, and compatibility, with browser-based evaluations.

## modern-php

- Type: Skill + Python scanners
- GitHub: https://github.com/garak/modern-php
- Tags: PHP, Code Quality
- Added: 2027-01-01

Modernises PHP within the versions a project must support. It works out the lowest and highest PHP version from Composer files, Docker, CI and tool settings, allows new syntax only up to the lowest and fixes deprecations up to the highest. A scanner with about 75 rules lists candidates, and a reference file for each version from PHP 7 to 8.6 says when a change alters behaviour, such as `match` comparing strictly where `switch` does not. Suggests by default, edits on request, and never changes the required PHP version itself.

**Limits:** The scanner matches patterns, so every hit has to be read in context. Not for framework upgrades. In the maintainer's own comparisons the skill helped a smaller model more than a larger one, and used 15 to 40% more tokens.

**Requires:** Python 3. Docker, Rector and PHPStan are optional.

**Status:** First published December 2026; maintained by Massimiliano Arione. MIT.

## Neo.mjs

- Type: JavaScript application framework + component library
- GitHub: https://github.com/neomjs/neo
- Tags: JavaScript
- Added: 2027-01-01

Runs a web application's logic, data and canvas drawing in background workers, leaving the page itself to display the result. One application can spread over several browser windows that share the same live state, with panels that are pulled out into their own window and docked again. Includes data grids, Gantt charts, calendars, task boards, forms and docking layouts. Interfaces are described as JSON-like component trees, and development needs no build step.

**Limits:** A complete framework with its own component model, not a widget to drop into an existing page. Extra windows need the browser's permission to open pop-ups. Letting a coding agent inspect and change the running application needs the project's separate agent packages.

**Requires:** Node.js 24+ for development. Supported browsers start at Chrome and Edge 120, Firefox 117 and Safari 17.2.

**Status:** In development since November 2019; version 14.3.0, December 2026. Much of the recent code is written by AI agents, with one person approving every merge. MIT.

**Tested:** January 2027 on Windows 10, hosted demos only. In Firefox 162, Gravity Desk opened a star and a black hole in separate windows showing the same running simulation. In a Chromium browser on integrated graphics, its main scene reported 60 fps, and a grid of 20,000 rows and 50 columns scrolled without gaps. Nothing was installed or built.

## Nudeps

- Type: CLI + import map generator + skill
- GitHub: https://github.com/nudeps/nudeps
- Tags: JavaScript
- Added: 2026-12-18

Bundler-free dependency management: copies the client-side part of npm dependencies to a local folder and generates an import map, so plain specifiers like `import x from "x"` work in the browser without a build step. Granular cache busting per module; handles dynamic `import()`, `import.meta.resolve()`, local and Git dependencies and npm aliases. Includes a SKILL.md for coding agents.

**Limits:** Setup adds `dependencies` and `prepare` scripts to package.json, so every npm install or uninstall regenerates the map. CommonJS support is experimental and needs a small client-side shim. On Windows, directory links are created as junctions; no Windows test run was found.

**Status:** Pre-1.0 (0.4.4). MIT.

## OpenSpec

- Type: CLI + skill collection
- GitHub: https://github.com/Fission-AI/OpenSpec
- Tags: Context Engineering
- Added: 2026-12-23

Specification workflow for coding agents: each change gets a folder of Markdown with the proposal, requirements and scenarios, technical design and task list, agreed before code is written. Finished changes are archived and merged into the project's specs. Works on existing projects and installs skills for Claude Code, Codex and other agents.

**Limits:** Sharing plans across repositories is in beta.

**Requires:** Node.js 22.20+ for the npm install. Anonymous usage statistics are sent unless switched off.

## PDD Kit

- Type: Skill collection + CLI + agent plugins
- GitHub: https://github.com/githubnext/pdd-kit
- Tags: TypeScript, Rust, Testing, Code Quality
- Added: 2026-12-20

Proof-driven development from Microsoft Research and GitHub Next. The agent asks plain-language questions to settle what a function should do, writes that as a formal spec next to the code, proves the code against it, and adds the proof check to CI. Backends: Lean, Verus for Rust, LemmaScript for TypeScript, and Pulse for C and C#; protocols and state machines get a TLA+ model tied to the code by tests. Mutation and differential checks test whether the spec itself is too strict or too loose. Reports mark each property as proven, tested or trusted.

**Limits:** A proof covers only what the spec states. Languages without a backend, such as Python, Go and PHP, stay trusted code checked by tests. A TLA+ model proof does not prove the implementation.

**Requires:** Node.js (current LTS) on macOS, Linux or Windows, x64 or arm64. Proof tools are downloaded on first use; TLA+ checks need Java, Verus on Linux needs glibc 2.38+, and the C# backend installs .NET and OCaml.

**Status:** Research prototype; can change significantly between releases (0.0.14, 20 December 2026). MIT; downloaded tools keep their own open-source licences.

## Peast

- Type: PHP library
- GitHub: https://github.com/mck89/peast
- Tags: JavaScript, PHP
- Added: 2026-12-29

Reads JavaScript in plain PHP and turns it into a standard ESTree syntax tree that can be searched with CSS-like selectors, changed and written back as formatted or compact code. Useful in WordPress and other PHP projects for checking scripts or finding translatable strings without Node.js.

**Limits:** No TypeScript. Some invalid code is accepted, such as declaring the same variable twice.

**Requires:** PHP 5.4+ with mbstring.

**Status:** Maintained since 2016 by a single maintainer; v2.0.0 (December 2026) has breaking changes. BSD-3-Clause.

**Tested:** December 2026 on Windows 10 with PHP 7.4: modern syntax and JSX were read, and jQuery and Lodash were rewritten into code that Node.js accepts.

## Peter Fox Agent Skills

- Type: Skill collection
- GitHub: https://github.com/peterfox/agent-skills
- Tags: PHP, Code Quality
- Added: 2026-11-26

Specialized PHP engineering skills for custom Rector rules, PHPStan extensions, Composer dependency upgrades, type safety, and GritQL structural transformations. Select individual skills.

**Status:** Adoption is relatively limited.

## PHP Modernization Skill

- Type: Skill + verification scripts
- GitHub: https://github.com/lufox-digital/php-modernization-skill
- Tags: PHP, Code Quality
- Added: 2026-11-26

Guides PHP 8.0–8.5 modernization through project inspection, static analysis, dry-run refactoring, and verification using PHPStan, Rector, PHP-CS-Fixer, PHPat, and Composer auditing. Adapt generic PHP conventions to WordPress projects; use working copies for legacy archives.

## Plannotator

- Type: Application + CLI + agent plugins
- GitHub: https://github.com/backnotprop/plannotator
- Tags: Code Quality
- Added: 2026-11-30

Local browser-based review of agent plans, documentation, code diffs, and running applications, with inline annotations and structured feedback to coding agents. Supports Claude Code, Codex, and others. Review sharing settings before using confidential material.

**Requires:** Windows support documented.

**Status:** Some hook integrations are experimental.

## Ponytail

- Type: Skill
- GitHub: https://github.com/DietrichGebert/ponytail
- Tags: Code Quality
- Added: 2026-11-20

Coding-agent skill for minimal, complete changes that reuse existing code and platform features, avoid unnecessary dependencies, and retain security checks and tests; includes code review and repository auditing workflows.

## profiler-md

- Type: CLI + TypeScript library + skill
- GitHub: https://github.com/TomerAberbach/profiler-md
- Tags: Performance, Debugging
- Added: 2026-12-10

Converts CPU profiles, heap snapshots and traces from many runtimes and profilers, including Chrome and Safari DevTools, Node.js, Deno, Bun, PHP (Excimer), py-spy, pprof and perf, into Markdown with call trees, hottest functions, retainer paths and source-mapped locations, and diffs two profiles to rank regressions and improvements. Includes a profile-and-optimise skill that keeps a change only when a profile diff shows the gain.

**Requires:** Node.js 22.18+, and profiles must be captured with each runtime's own profiler.

**Status:** Beta.

## Psalm

- Type: PHP static analyzer + MCP server + skill + language server
- GitHub: https://github.com/vimeo/psalm
- Tags: PHP, Security, Code Quality
- Added: 2026-12-11

PHP static analyzer whose version 7 runs taint (security) analysis by default alongside type checking, with graph-based dead-code detection and taint kinds such as LLM prompt injection. Ships psalm-mcp, an MCP server that keeps the codebase in memory and gives agents checks, inferred types, references, symbol search, cross-file taint traces and issue explanations, with fixes, renames and moves returned as previews and written only through a separate apply tool; a bundled skill and agent plugins also start the language server.

**Limits:** No WordPress-specific support is documented.

**Requires:** 64-bit PHP 8.2–8.6; on Windows the MCP server handles one call at a time.

**Status:** Version 7 was released in November 2026 with frequent releases since. MIT.

## REA

- Type: MCP server + CLI + skill
- GitHub: https://github.com/morluto/rea
- Added: 2026-12-23

Reverse-engineering toolkit that lets an agent inspect native binaries, JavaScript and Electron applications, websites, .NET assemblies, Android apps, firmware and saved network captures. Results come with their evidence and the limits of what was examined. Published case studies show recovered behaviour rebuilt and checked against the original.

**Limits:** For software you own or are authorised to examine. Ghidra support on Windows is experimental and read-only.

**Requires:** Node.js 22.23+, 24.22+ or 26.12+. Decompiling native code needs Ghidra (free), Hopper, IDA or Kuna, and Android analysis needs JADX and a JDK.

## Rector

- Type: CLI + PHP refactoring toolchain
- GitHub: https://github.com/rectorphp/rector
- Tags: PHP, Code Quality
- Added: 2026-12-12

Automated PHP upgrades and refactoring with roughly 850 rules grouped in sets: PHP version upgrades from 5.3, dead code, code quality, type declarations and coding style, bundled Symfony, Doctrine, PHPUnit and Pest sets, and downgrade sets that rewrite modern PHP to older syntax for distribution. Shows changes as a diff with a dry run, outputs JSON for CI, supports gradual adoption by level, and accepts custom rules written in PHP against the syntax tree.

**Limits:** Rewritten code needs a separate coding-standard tool for formatting, files mixing PHP and HTML such as templates need manual review, and parallel mode can fail on Windows under PowerShell 7. Core has no WordPress set; community sets cover WordPress.

**Requires:** Runs on PHP 7.4+.

**Status:** Maintained since 2017; MIT, with paid consulting offered by the maintainers.

## REDbot

- Type: CLI + self-hosted web interface
- GitHub: https://github.com/mnot/redbot
- Tags: Performance, Debugging
- Added: 2026-12-11

Lint for HTTP resources: fetches a URL and reports protocol and caching problems, including freshness and Cache-Control analysis, and actively tests compression negotiation, ETag and Last-Modified revalidation and range requests; can also check the assets an HTML page links to, with text, explained or HAR output. A public instance runs at redbot.org.

**Requires:** A local install (pipx or container) is needed to check localhost or staging servers, and results reflect only the responses REDbot itself receives. Native Windows use is not documented.

**Status:** MIT; maintained since 2008.

## Redhand

- Type: Skill + CLI + MCP server + agent hooks
- GitHub: https://github.com/crocs/redhand
- Tags: TypeScript, Python, Testing, Code Quality
- Added: 2026-12-21

Catches coding agents weakening tests before they report success. Compares the agent's changes with a baseline and blocks removed, skipped or loosened assertions, tests dropped from runner or CI configuration, `@ts-ignore` and `as any`, emptied `catch` blocks, unimplemented stubs, broken imports and callers left on an old API. Equivalent rewrites of an assertion pass. Runs as a Stop hook in Claude Code and Codex, a follow-up in Cursor and Antigravity, or a Git pre-commit hook; reads source text only and calls no model.

**Limits:** Static heuristics: dynamic imports, custom matchers and complex rewrites can evade it, and intentional test changes can trigger findings. Covers JavaScript, TypeScript, Python, Go and Rust; no PHP. Its benchmark (21 shortcuts caught, 21 controls clean) is maintainer-reported.

**Requires:** Node.js 20+ for checks and hooks; the review skill alone needs no Node.js.

**Status:** New (1.4.1, 20 December 2026; seven releases in two days). MIT.

## Replica

- Type: Skill collection + Claude plugin + Python utilities
- GitHub: https://github.com/Jakeschincariol/replica-skill
- Tags: Reference Reconstruction, Testing
- Added: 2026-11-20

Eleven skills that study an existing app from public pages, screenshots, store listings, and your own account, then plan, rebuild, test, score parity against the original, rebrand, and prepare the launch of a clean-room version. Includes standard-library Python 3.8+ tools for layout diffs, parity scores, and leftover-branding sweeps.

**Limits:** The maintainer states that it rebuilds features and flows, not code, assets, or content; trademark and legal checks remain the user's responsibility.

## Repomix

- Type: CLI + MCP server + browser extension
- GitHub: https://github.com/yamadashy/repomix
- Tags: Context Engineering
- Added: 2026-12-23

Packs a local or remote repository into one XML, Markdown, JSON or plain-text file for a language model, with include and ignore patterns, token counts per file and output splitting. Optional Tree-sitter compression keeps signatures and drops function bodies. Files matching known credential formats are left out.

**Limits:** Unless started with `--sandbox`, the MCP server can read any path the user can and runs the config file of the folder it packs. Compression is experimental.

**Requires:** Node.js 22+.

## RES

- Type: Skill + Claude plugin + Node.js scripts
- GitHub: https://github.com/alextnetto/res
- Tags: Design Systems, Reference Reconstruction
- Added: 2026-12-23

Studies a web product through the browser and writes a knowledge base for rebuilding it: screens and states, business rules, data model, API shapes, design tokens and obstacles to launch, plus an HTML report and a brief for a coding agent. Statements are marked as observed, captured, documented or inferred. Four safety levels limit what the agent may change, and every change is logged.

**Limits:** Web products only. Many services restrict reverse engineering in their terms, so check them first.

**Requires:** Node.js 22+ and an agent that can drive a browser, through Claude in Chrome, Playwright MCP or Chrome DevTools MCP. A separate trial account is recommended.

**Status:** Version 0.4.0, October 2026; single maintainer, with two published example studies.

## Reticle

- Type: MCP server + CLI + application verification SDK
- GitHub: https://github.com/reticlehq/reticle
- Tags: Testing, Debugging
- Added: 2026-12-03

Verifies application behavior using network responses, application state, console errors, and observable side effects, distinguishing pass, fail, and unknown outcomes; supports replay of saved interaction sequences without a model.

**Limits:** Equivalent vanilla JavaScript and WordPress coverage is unverified. Worker, IndexedDB, closed shadow-root, and cross-origin iframe inspection are not supported in the reviewed documentation.

**Requires:** Deep browser inspection requires a development SDK. Some desktop diagnostics are macOS-only.

## Rewrite it in Rust

- Type: Skill collection + Claude plugin + Rust CLI + MCP server
- GitHub: https://github.com/luckberonne/rewrite-it-in-rust
- Tags: Rust, Testing, Code Quality
- Added: 2026-12-22

Helps decide whether to move part of a codebase to Rust and how, one module at a time behind its existing interface. Thirteen skills cover migration from C, C++, Python, JavaScript and TypeScript (native addon or WebAssembly), Go, Java and other languages, and when not to migrate. The `cargo riir` CLI scans 35 languages, maps library names to crates, plans migration waves and grades `unsafe`. Its diff command runs the old and new programs on the same inputs, compares exit codes and output, alternates which runs first, and reports a speed change only when every round agrees.

**Limits:** Files written, network calls and database writes are not compared unless the program prints them. Timings include process start-up. The example contracts use POSIX commands.

**Requires:** The CLI installs from npm or cargo, with prebuilt binaries for Linux, macOS and Windows.

**Status:** Single maintainer; first release December 2026. MIT.

## safe-anything

- Type: CLI + MCP server + skill
- GitHub: https://github.com/erkamyaman/safe-anything
- Tags: JavaScript, PHP, Security
- Added: 2026-11-29

Rust-based source and configuration security scanner covering PHP, JavaScript, agent settings, exposed credentials, and dependency vulnerabilities, with baseline comparisons and JSON/SARIF reports.

**Limits:** Pattern-based findings need review.

**Requires:** OSV.dev checks require network access unless offline mode is selected.

## Sandbagging Audit Skill

- Type: Skill + Python static-analysis tools
- GitHub: https://github.com/edsmashd/sandbagging-audit-skill
- Tags: Testing, Code Quality
- Added: 2026-11-29

Audits implementation integrity for false success, placeholders, silent capability downgrades, weakened tests, undocumented limits, scope reductions, and performance regressions. Includes standalone scanners, diff analysis, and synthetic fixtures.

**Limits:** Findings require manual verification and do not establish intent.

**Requires:** Python 3.8+ without third-party dependencies.

## shrink-anything

- Type: CLI + MCP server + skill + Claude and Codex plugins
- GitHub: https://github.com/EL4CTEO/shrink-anything
- Tags: Code Quality
- Added: 2026-12-20

Removes dead code, unused files, unused dependencies and unreferenced images, fonts and sounds, then runs the project's own check after every cut: a cut stays only if the check passes with at least as many tests as before, failing batches are split until the breaking cut is found and put back, and `undo` restores files byte for byte. Finds unused definitions by counting name mentions in 18 languages, unused files in Python, JavaScript and TypeScript, PHP, Ruby, Dart and Lua, and unused dependencies for npm, pnpm, yarn, bun, Cargo, pip and Go modules. Duplicate code, public APIs and anything it cannot prove unused go to an agent instead. Also weighs a build folder by file type.

**Limits:** Without tests it can only scan. Counting names can miss dead code; names that a string could build are spared, and code reached in ways the scanner cannot see is caught only if a test fails. Assets in folders served as-is need `--aggressive`.

**Requires:** Prebuilt binaries for Windows, macOS and Linux through npm, or Cargo with Rust 1.89+.

**Status:** One main maintainer since November 2026 (v0.5.5, 8 December 2026). MIT.

**Tested:** December 2026 on Windows 10 with the npm release 0.5.5, on copies of its Python and web examples: it found the planted dead code and three unused assets, put back a function that a test reached through a name the scanner could not see, and `undo` restored the project exactly.

## SPX

- Type: PHP profiling extension + web interface
- GitHub: https://github.com/NoiseByNorthwest/php-spx
- Tags: PHP, Performance, Debugging
- Added: 2026-12-13

PHP extension that profiles CLI scripts and web requests without code instrumentation: set an environment variable, or switch profiling on for the browser session from its built-in web interface. Keeps the full call stack, so reports show an interactive timeline that scales to millions of calls, a flat profile and a flame graph, across up to 22 metrics including wall and CPU time, memory, included files, objects and I/O.

**Requires:** Data stays on the machine. Linux, macOS and FreeBSD on x86-64 or ARM64 only, so Windows needs WSL or a container; supports PHP 5.4–8.5.

**Status:** Self-described as experimental and for non-production use; developed since 2017, latest release 0.4.22 in October 2025. GPL-3.0.

## Tally

- Type: PHP benchmarking framework + agent skill
- GitHub: https://github.com/phpstan/tally
- Tags: PHP, Performance, Testing
- Added: 2026-12-14

Benchmarks PHP by counting executed instructions, estimated CPU cycles and memory instead of measuring time, so results are stable enough to check in CI. Each benchmark runs once under CodSpeed's CPU simulation, built on Valgrind, which Tally starts itself without a CodSpeed account or upload. Expected numbers live in attributes that tally accept rewrites. Complexity attributes (constant, logarithmic, linear, quadratic and others, or a custom formula) check how the instruction count grows with the size of the data instead of fixed numbers. The tally-rewind skill turns a project's past performance fixes into benchmarks, replays them across releases and looks for improvements that also hold in wall time.

**Limits:** Counts depend on the PHP build and system libraries, so expected numbers should come from the CI machine. The simulation runs PHP 50 to 200 times slower than native, according to the maintainer.

**Requires:** Linux on x86_64 or aarch64 and PHP 8.2+ with the POSIX extension; other systems need a Linux container. Releases include prebuilt Valgrind and a PHP extension for PHP 8.2 to 8.6.

**Status:** From PHPStan s.r.o., first released in November 2026 (1.0.2, 19 November 2026). MIT; the bundled Valgrind build is GPL-3.0-or-later.

## Tear

- Type: Testing framework + CLI + skill
- GitHub: https://github.com/anomalyco/tear
- Tags: TypeScript, Testing, Debugging
- Added: 2026-12-15

Property-based and model-based testing toolkit from Anomaly. Property tests run in Bun, Vitest, Jest, node:test, cargo test and Swift Testing. Model tests drive a real app, a system of processes or a browser component through seeded sequences of actions. They can run actions concurrently, choose the order of async tasks, and stand in for external services. Failures shrink to a minimal case and come with a replay token, and `tear view` steps through recorded runs. Determinism comes from an OS sandbox, a native shim injected into the process for clocks, entropy and file system calls, and runtime flags. The skill starts with one small test, proves that it catches a planted bug, and stops for the user before going further.

**Limits:** Replay is exact on the same OS and engine; cross-OS parity is not a goal. No PHP or Python. The documentation on the default `dev` branch is ahead of the latest release.

**Requires:** Node.js 18+ for the npm CLI, with binaries for Windows, macOS and Linux. TypeScript model tests need Bun on PATH. Rust, Swift and Kotlin hosts are also available.

**Status:** Pre-1.0 (0.3.1, 10 December 2026); on npm since 1 December. MIT.

## tinyjs

- Type: JavaScript desktop app framework + CLI + skill
- GitHub: https://github.com/tarwin/tinyjsapp
- Tags: JavaScript
- Added: 2026-12-25

Builds small desktop applications from plain HTML, CSS and JavaScript, using the system's own browser engine instead of shipping one. A JavaScript backend gives access to files, windows, menus and SQLite. No bundler or front-end framework is needed, and new projects include an agent skill.

**Limits:** The backend has full access to the computer and by default every page in the app can call it; restrict this before loading outside websites. macOS is the main platform, and several native features are missing on Windows.

**Status:** Version 0.83, in development since July 2026 with releases every few days, almost entirely by one maintainer. MIT.

**Tested:** December 2026 on Windows 10: a new app with a SQLite query was built and run. It took 7.5 MB on disk.

## TLA-ts

- Type: CLI + TypeScript library + skill
- GitHub: https://github.com/aidenybai/tla-ts
- Tags: TypeScript, Testing, Code Quality
- Added: 2026-12-20

Model-checks TypeScript and JavaScript state: transpiles a file into TLA+ and explores every reachable sequence of its exported actions with a TypeScript reimplementation of the TLC model checker, so no Java is needed. Exported checks act as invariants; a violation comes back with the steps that cause it. Also checks hand-written TLA+ specs, temporal properties and TLAPM proofs. Includes an agent skill.

**Limits:** Checks bounded values only: by default a `number` ranges over −3 to 3 and arrays hold up to 3 items, so a bug outside the bounds can go unnoticed. Speed comparisons with TLC are maintainer-reported.

**Requires:** Node.js; run with `npx tla`.

**Status:** Pre-1.0 (0.0.22 on npm as `tla`, 18 December 2026). MIT with added conditions: using the code as AI training or evaluation data, or selling it as a hosted or paid service built mainly on TLA-ts, needs the author's written permission. The npm metadata says plain MIT.

## Tray UI

- Type: Design system + CLI + skill
- GitHub: https://github.com/VladislavKorzh/trayui
- Tags: CSS, HTML, Design Systems
- Added: 2026-11-27

Framework-independent design system with reusable HTML/CSS components, page blocks, themes, a small JavaScript runtime, agent-readable documentation, and CLI markup validation. React integration is optional.

**Status:** Early-stage adoption.

## turbocov

- Type: PHP runtime extension
- GitHub: https://github.com/shipmonk-rnd/turbocov
- Tags: PHP, Testing
- Added: 2026-12-14

Collects line and branch code coverage for PHPUnit at a small fraction of the usual cost. Xdebug and PCOV do work for every instruction PHP executes. turbocov instead replaces the handler of the first opcode of each line with a probe that records the line once and puts the original back, so code runs without probes after its first execution, and files outside the configured paths get none. The paths can come from a list file, such as the files a branch changed, for coverage of a pull request only. A build that poses as PCOV works with older PHPUnit versions.

**Limits:** The speed figures are the maintainers' single run on one machine: 14 to 68 times less added time than PCOV and 122 to 421 times less than Xdebug across three test suites. No path coverage. Cannot run with Xdebug or PCOV, or with OPcache optimisation, JIT, file cache or preloading on the CLI.

**Requires:** PHP 8.4 to 8.6 on the command line; no Windows, PHP-FPM or web servers. PHPUnit 13.3+ for the native driver. Installed with PIE.

**Status:** Early (0.1.3, 4 December 2026), from ShipMonk since November 2026. MIT.

## Unslop Godot

- Type: Skill + CLI + MCP server
- GitHub: https://github.com/DeadInternetStudios/unslop-godot
- Tags: Games, Testing, Debugging, Code Quality
- Added: 2026-12-20

Finds the mistakes coding agents make in Godot 4 projects: scans GDScript, scenes, signal connections, resources, shaders and project settings offline against class names, signatures and Godot 3 to 4 renames generated from the engine's own source for each version from 4.0 to 4.8. Fixes come in three tiers: automatic, shown as a diff for review, or described for the user to make. A runtime probe plays a scene at 30 and 144 FPS and at different physics rates to catch frame-rate-dependent movement. Fixes can be tested on a copy of the game. Installs a skill and hooks for Codex, Claude Code and Cursor.

**Limits:** Godot 4 only; Godot 3 code is reported as such, not checked in depth. Some findings are marked as leads rather than verdicts.

**Requires:** Node.js 20+ and Git; the Godot version the game uses for runtime tests.

**Status:** Early (0.3.0, 16 December 2026). MIT.

## UXUI Studio

- Type: Skill collection + browser auditing CLI
- GitHub: https://github.com/BlackOwl242/uxui-studio
- Tags: Interface Design, Accessibility, Testing
- Added: 2026-12-02

Design and interface auditing toolkit combining static analysis with live Chromium inspection of computed contrast, overflow, alignment, keyboard focus, and desktop/mobile and light/dark states, with annotated screenshots.

**Limits:** Some design rules are opinionated and framework-oriented; select auditing workflows rather than adopting the complete methodology.

## Vercel Agent Skills

- Type: Skill collection
- GitHub: https://github.com/vercel-labs/agent-skills
- Tags: React, Interface Design, Performance, Accessibility
- Added: 2026-11-20

Vercel’s agent skills for React/Next.js performance, component design, UI quality, accessibility, and web interface best practices. Also includes Vercel deployment and optimization skills; some require a Vercel account or paid Observability Plus features.

## Web Performance Engineer

- Type: Skill + browser test fixtures + verification toolkit
- GitHub: https://github.com/open-southeners/web-performance-analysis-skill
- Tags: Performance, Debugging
- Added: 2026-12-03

Controlled browser performance investigation using reproducible scenarios, baseline measurements, source-level bottleneck identification, minimal changes, and repeat measurements to decide whether to retain or revert an optimization. Includes diagnostic workflows, evaluation cases, and browser fixtures for layout, memory, interaction, rendering, and paint problems.

**Limits:** Published evaluations do not establish effectiveness across all applications.

**Requires:** Chrome DevTools integration.

## Web Quality Skills

- Type: Skill collection
- GitHub: https://github.com/addyosmani/web-quality-skills
- Tags: Performance, Accessibility
- Added: 2026-11-26

Addy Osmani’s framework-independent collection for web performance, Core Web Vitals, accessibility, SEO, and browser-based quality diagnostics. Distinct from the general Addy Osmani Agent Skills collection.

## Workflow Verification Skills

- Type: Skill collection + Python verification scripts
- GitHub: https://github.com/vxxqv/workflow-verification-skills
- Tags: Testing
- Added: 2026-12-01

Five deterministic verification workflows covering artifact drift with SHA-256 receipts, CLI output and exit-code contracts, GitHub Actions cache restoration, source-archive comparison with exact Git commits, and scientific data handoffs. Includes executable scripts and test fixtures.

**Requires:** Python 3.11+.

## x18n

- Type: CLI + language server + editor extensions + skills
- GitHub: https://github.com/x18n-dev/x18n
- Tags: TypeScript, Code Quality
- Added: 2026-12-18

Framework-agnostic i18n toolkit and successor to i18n-ally. It detects over 45 frameworks and reads JSON, YAML, PO, Fluent, PHP and other locale formats. It lints missing, unused and invalid keys, placeholder mismatches and stale translations, extracts hard-coded strings, and searches by text. Its CLI gives JSON output for CI and agents, with a language server, VS Code and Zed extensions and three skills.

**Limits:** PHP support is a gettext preset that must be enabled by hand. WordPress functions such as `_e` and `esc_html__`, its language-file layout, and Polylang or ACF strings are not covered without custom configuration.

**Requires:** Optional AI translation needs a model provider or the Vercel AI Gateway.

**Status:** Pre-1.0 (0.2), started October 2026. Install `@x18n/cli`; the npm package `x18n` is unrelated. MIT.

## Xdebug MCP

- Type: CLI + MCP server + skill
- GitHub: https://github.com/koriym/xdebug-mcp
- Tags: PHP, Performance, Debugging
- Added: 2026-12-12

Runs a PHP command under Xdebug and returns what happened as schema-backed JSON for coding agents: the stack and variables at a breakpoint, execution traces, time and memory profiles, line coverage, how execution reached a line, and a variable diff between two runs with different inputs; an interactive mode steps through code. Each tool is a one-shot CLI command and an MCP tool, and the skill (also a Claude Code plugin) calls the CLI directly. It starts the PHP process itself, so it covers command-line scripts and test runs, including inside Docker, Podman or Kubernetes.

**Limits:** Debugging requests served by a web server is not documented.

**Requires:** PHP 8.2+ and Xdebug 3; CI runs on Linux only.

**Status:** Mainly one maintainer since August 2025. MIT is declared in composer.json; the repository has no licence file.
