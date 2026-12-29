# Browser Inspection & Automation

> 22 browser inspection & automation resources for creative developers, each checked against its source: a11ied, Agent Browser, API Anything, Bonker, Browser Harness, Browser Sense and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 485 resources, updated 2026-12-29. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/browser-inspection-automation/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## a11ied

- Type: CLI + MCP server + TypeScript test library + skills
- GitHub: https://github.com/hypothesi/a11ied
- Tags: Accessibility, Testing
- Added: 2026-12-10

Accessibility toolkit for developers and coding agents: axe scans, accessibility-tree inspection, WCAG and ARIA pattern lookups from pinned W3C data, scripted screen reader sessions with VoiceOver on macOS, NVDA on Windows, TalkBack over adb or a simulated reader on any machine, Vitest matchers for announcements, and agent-driven WCAG audits with resumable progress and HTML, Markdown and JSON reports.

**Limits:** Automated checks and agent judgements do not establish WCAG conformance.

**Requires:** Setting up a real screen reader changes system settings and downloads an automation build of NVDA; Linux has only the simulated reader.

**Status:** Early-stage, first released November 2026.

## Agent Browser

- Type: CLI tool + agent skills
- GitHub: https://github.com/vercel-labs/agent-browser
- Tags: Performance, Accessibility, Debugging
- Added: 2026-11-26

Framework-independent browser automation via CLI, with accessibility-tree inspection, element interaction, screenshots, console, error, and network inspection, performance tracing, profiling, and accessibility audits.

## API Anything

- Type: CLI + MCP server + Node.js library + skill
- GitHub: https://github.com/goodnight000/api-anything
- Tags: TypeScript, Agent Efficiency
- Added: 2026-12-11

Learns reusable read operations from a website's own data requests, captured in headless Chromium for two example inputs or read from a HAR file, without a language model; calls use plain HTTP where the site allows and fall back to the browser. Operations that stop working are re-learned and kept after a successful replay, which does not prove the result correct. Generates typed TypeScript clients for reads and OpenAPI 3.1 for its own local HTTP wrapper. Signed-in use decrypts browser cookies on macOS and Linux after a first confirmation, or attaches to a running Chrome; on Windows it uses a login window. Sessions are encrypted with the OS key store. Writes are off by default.

**Limits:** Shared operations are promoted by other installs' reports rather than review. Many sites' terms restrict automated access.

**Requires:** Searches go to the maintainer's shared catalogue unless local-only mode is on. Node.js 22.13+; CI runs on Linux only.

**Status:** MIT; one main maintainer since September 2026.

## Bonker

- Type: CLI + MCP server + test runner
- GitHub: https://github.com/andreaskruszakin/Bonker
- Tags: Animation, Testing, Debugging
- Added: 2026-12-27

Browser driver for agents and tests that runs existing Playwright test files unchanged and adds hints when an element is not found. It also measures motion: `track` recovers the easing curve or spring behind an animation, and `film` records it frame by frame at a fixed rate.

**Limits:** Covers most but not all Playwright functions and has no visual test interface. Speed comparisons in the README are the maintainer's own.

**Requires:** Node.js 22.15+ and Playwright's browsers; FFmpeg for films.

**Status:** Published 26 December 2026 by a single maintainer; version 0.4.1 on npm. Apache-2.0.

**Tested:** December 2026 on Windows 10 with Chromium: four Playwright tests gave the same results in 5 seconds instead of 41, and a known curve and spring were recovered exactly. Firefox and WebKit were not tested.

## Browser Harness

- Type: CLI + skill + browser automation engine
- GitHub: https://github.com/browser-use/browser-harness
- Tags: Python
- Added: 2026-11-27

Chrome DevTools Protocol automation with reusable Python interaction helpers and domain-specific skills. Use an isolated browser profile rather than unrestricted production-session access.

**Status:** The engine is now integrated into Browser Use.

## Browser Sense

- Type: Skill + Python CLI
- GitHub: https://github.com/Veer376/browser-sense
- Tags: Agent Efficiency
- Added: 2026-12-24

Lets a coding agent wait for something to happen in the browser instead of polling or being told. It sleeps until a watched part of the page changes, then receives the new text, so a person can sign in or decide something and the agent carries on. A small chat in the page lets the person interrupt, and the agent reads it before its next click. Also makes contact sheets of what happened over time. Built on Playwright CLI.

**Limits:** Pairing it with your own Chrome uses Microsoft's Playwright Extension, and the agent then acts with your logins.

**Requires:** Google Chrome, Node.js 20+ and Python 3.9+. Checks GitHub once a day for a new version.

**Status:** Published 22 December 2026, with several contributors. Apache-2.0.

**Tested:** December 2026 on Windows 10 in headless Chrome: it ignored unrelated page changes, woke about a second after the watched list changed, and timed out correctly. Pairing and the in-page chat were not run.

## Chrome DevTools MCP

- Type: MCP server + CLI + agent skills
- GitHub: https://github.com/ChromeDevTools/chrome-devtools-mcp
- Tags: Performance, Debugging
- Added: 2026-11-26

Browser-native Chrome debugging and automation with computed CSS inspection, network and console diagnostics, performance tracing, request mocking, and screenshots; complements Firefox MCP and Playwright MCP.

## Clipy

- Type: Screen recorder + CLI + Claude plugins + open recording format
- GitHub: https://github.com/clipy-recorder/clipy
- Tags: FFmpeg, Debugging
- Added: 2026-12-23

Turns a screen recording or an existing video into a folder an agent can read: a Markdown file in the open AREC format with the timestamped transcript, plus still images. In its own recordings, clicks, pointer rests, pen marks and highlights decide which stills are kept. The `/watch` plugin does the same for YouTube, Loom and X links and for local files. Recording, transcription and import can run entirely on the computer.

**Limits:** The agent sees stills, not motion, so easing, stutter and brief glitches between them are lost. Imported local files get evenly spaced stills, and choosing moments from speech needs a language model. The CLI's source is in a separate repository.

**Requires:** Node.js 18.17+ and FFmpeg for the CLI. On-device transcription downloads about 140 MB once. The hosted service is optional and paid after a trial.

**Status:** Repository public since November 2026; frequent releases. Apache-2.0.

**Tested:** December 2026 on Windows 10 with CLI 0.24.0: a 14-second file with supplied captions was imported without an account and gave a valid AREC file, but its three stills missed a 0.2-second fault that the captions pointed out. Recording and transcription were not tested.

## Design Mode

- Type: Browser extension + MCP server + CLI
- GitHub: https://github.com/SandeepBaskaran/design-mode
- Tags: CSS, Interface Design, Design Systems
- Added: 2026-12-08

Browser extension for visually editing rendered websites (CSS properties, typography, spacing, layout, text, DOM elements and CSS custom-property design tokens), then handing the changes to a coding agent as selector-level old and new values through Markdown, CSS, SCSS, Tailwind or JSX exports, or MCP tools.

**Limits:** Browser edits are previews, not source changes.

**Requires:** Works in Chromium browsers, Firefox 140+ and Safari on Mac (temporary manual install); pop-out, Picture-in-Picture and the screen eyedropper are Chromium-only. MCP defaults to the maintainer's hosted Cloud relay, which caps daily tool calls; Local MCP requires a repository checkout, and Copy as Prompt needs no connection. Release builds send usage analytics with a persistent installation ID, with no off switch on Chrome or Safari, and the extension can access every page.

## Firefox MCP

- Type: MCP server
- GitHub: https://github.com/mozilla/firefox-mcp
- Tags: Debugging
- Added: 2026-11-20

Mozilla’s MCP server for controlling a local Firefox browser and inspecting live pages, including DOM, console, network activity, screenshots, and debugging workflows.

## MCP Accessibility Scanner

- Type: MCP server + interactive CLI
- GitHub: https://github.com/JustasMonkev/mcp-accessibility-scanner
- Tags: Accessibility, Testing
- Added: 2026-12-02

Browser accessibility testing with axe-core, keyboard interaction scenarios, focus visibility and obstruction checks, accessible-name inspection, form-validation testing, annotated screenshots, and comparative scans across viewport, forced-colors, reduced-motion, and zoom settings.

**Limits:** Automated checks and accessibility-tree inspection do not replace screen-reader testing or establish WCAG conformance.

## Playwright CLI

- Type: CLI + skill
- GitHub: https://github.com/microsoft/playwright-cli
- Tags: Testing, Debugging
- Added: 2026-12-22

Microsoft's command-line interface to Playwright for coding agents. It opens a browser, saves the page as an accessibility snapshot with element references, clicks, types and fills by reference, evaluates JavaScript, resizes the viewport, takes screenshots, and records Playwright code. Snapshots, screenshots and console logs are written to files rather than returned into the agent's context, and the CLI installs its own skill for Claude Code and other agents.

**Limits:** Version 0.1, built on alpha Playwright releases. Local files are blocked by default and need to be served over HTTP.

**Requires:** Node.js 20+ and a Playwright browser or an installed Chrome or Edge.

**Status:** Maintained by Microsoft; version 0.1.27 (December 2026). Apache-2.0.

**Tested:** December 2026 on Windows 10 with Node.js 24 and Microsoft Edge: open, snapshot, evaluate, resize and screenshot on a locally served page.

## Playwright MCP

- Type: MCP server
- GitHub: https://github.com/microsoft/playwright-mcp
- Added: 2026-11-20

Browser automation MCP server using Playwright; lets AI agents navigate, interact with, and inspect web pages through structured accessibility snapshots and screenshots.

## PR Preview

- Type: CLI tool + MCP server
- GitHub: https://github.com/QwertyBit-Ventures/pr-preview
- Tags: Testing
- Added: 2026-11-21

Records reproducible browser journeys before and after frontend changes, producing comparison videos or GIFs for pull-request reviews.

**Requires:** Designed around a Git workflow.

## Public Browser

- Type: MCP server + Node.js library + Python automation client
- GitHub: https://github.com/silbercue/public-browser
- Tags: Agent Efficiency
- Added: 2026-12-01

Direct Chromium automation through the Chrome DevTools Protocol, with compact accessibility snapshots, stable element references, incremental DOM updates, and batched interactions.

**Limits:** Reported token and time savings come from a maintainer-designed September 2026 benchmark against Agent Browser 0.38.1; broader efficiency gains and subscription savings are unverified.

**Requires:** Node.js 20+ and a Chromium browser.

## Reverse API Engineer

- Type: CLI + browser capture + client generator
- GitHub: https://github.com/kalil0321/reverse-api-engineer
- Tags: JavaScript, TypeScript, Python
- Added: 2026-12-24

Records a website's network traffic to a HAR file, by hand or with a browser agent, and has a coding agent write a typed client for the calls it finds, in Python, JavaScript, TypeScript and other languages, optionally with a CLI and an MCP server. A scan stops the run when generated code contains hardcoded credentials. An isolated mode reduces the capture to its structure and uses only a local Ollama model. Compared with API Anything, a model writes the client, and it covers writes as well as reads.

**Limits:** Outside isolated mode, the capture keeps real cookies and tokens, and the model reads them. Coding agents run with permission prompts off. Manual capture includes scripts that hide automation from bot detection. Many sites' terms restrict automated access.

**Requires:** Python 3.11+ and a supported coding agent, provider key or local model.

**Status:** Developed since December 2025, with many contributors and frequent releases. MIT.

**Tested:** December 2026 on Windows 10 with made-up credentials: the scan caught a hardcoded token and a JWT, and the isolated reduction removed every credential but kept a username in a URL path. Capture and client generation were not run.

## TabRetake

- Type: CLI + skill + browser recording toolkit
- GitHub: https://github.com/gnawbit/tabretake
- Tags: FFmpeg, Documentation
- Added: 2026-12-16

Records a walkthrough of a web app as an editable JSON story and replays it with Playwright to export a README GIF under a size target, 16:9 and 9:16 MP4s and posters, with a drawn cursor, camera moves that frame each target, captions, themes and end cards. Steps find controls by role and accessible name or text before a CSS selector, so the same story can be retaken after a redesign. Supports variables for fresh data, logins, file uploads approved one by one, review sheets with the first and last frames, and a JSON report with warnings. Mark Studio adds zooms and captions to an existing MP4 or WebM. A skill lets Claude Code, Codex or Cursor plan and run stories.

**Limits:** Output videos are silent. Renamed controls still need their steps edited. Recordings can show private data, so use disposable demo data and check exports before sharing.

**Requires:** Node.js 22 or 24 and Chrome or Edge. FFmpeg comes from npm installer packages. Runs on Windows, macOS and Linux.

**Status:** Pre-1.0 (0.7.1, 16 December 2026), on npm since November 2026. MIT; the bundled FFmpeg binaries keep their own licences.

## trace-engine-cli

- Type: CLI tool
- GitHub: https://github.com/ChromeDevTools/trace-engine-cli
- Tags: Performance, Debugging
- Added: 2026-12-11

Analyses saved Chromium performance traces with Chrome DevTools' own trace engine and returns compact summaries for coding agents: an overview with Core Web Vitals and main-thread time, then follow-up commands for DevTools insights, long tasks, CPU profiles, interactions, layout shifts, network requests and navigations, a diff of two time windows, and search across many trace files. TOON, Markdown or JSON output.

**Limits:** Reads existing traces only; recording is done in DevTools or over CDP. Token savings are maintainer-reported.

**Requires:** Node.js 22.17+. Windows use is not documented.

**Status:** Early release (0.3) from the Chrome DevTools team. Apache-2.0.

## Tuppence

- Type: JavaScript instrumentation library
- GitHub: https://github.com/denodell/tuppence
- Tags: JavaScript, Web Components, Performance, Debugging
- Added: 2026-12-03

Profiles Web Component lifecycle events, custom-element registration, update causes, and execution durations in Chrome Performance tracks, with explicit instrumentation for arbitrary JavaScript operations.

**Limits:** Automatic rendering instrumentation is richer for Lit and Stencil; plain JavaScript rendering requires explicit instrumentation.

## Visual Fidelity

- Type: Skill + Node.js verification toolkit
- GitHub: https://github.com/AverageSeaTurtle/Visual-Fidelity
- Tags: JavaScript, Reference Reconstruction, Testing
- Added: 2026-12-22

Compares a frontend build with a reference page or screenshot in the system Edge or Chrome and gives a verdict on pixel difference and element geometry: boxes are paired by role and any shift over 1 px fails. It also runs required page checks, writes a heatmap and per-element attribution, and refuses a verdict when two renders of the build differ. With a screenshot reference the verdict is capped below "ready".

**Limits:** Pixel thresholds apply to the whole screenshot, so a defect confined to one element, such as a text colour, a 1 px smaller font, a border, a radius or a missing element, can pass; computed styles are recorded but not compared. A screenshot reference gets no geometry check and fails only changes over 2% of the image, and a JPEG reference can fail an unchanged page. Required checks fail any emoji or purple gradient. On Windows each run leaves a browser profile folder in the temporary directory.

**Requires:** Node.js 20+ and Edge or Chrome. SKILL.md and the protocol are in Chinese.

**Status:** Single maintainer; one code release, v0.2.0 (November 2026). MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24 and Microsoft Edge: 39 controlled variants of one test page against a page reference and a screenshot reference, run twice with identical results. With a page reference every layout change failed.

## WebdriverIO Browser Agent Benchmark

- Type: Benchmark framework + technical reference
- GitHub: https://github.com/webdriverio/benchmark
- Tags: Testing, Agent Efficiency
- Added: 2026-12-02

Reproducible browser-agent comparisons measuring task completion, token consumption, execution time, tool calls, and estimated API costs across browser automation configurations.

**Limits:** Results depend on model, task set, and configuration, and API-equivalent costs do not establish Claude Max subscription savings.

**Status:** Maintained by WebdriverIO.

## WebPerf Snippets

- Type: JavaScript reference library + skill collection + CLI + MCP server
- GitHub: https://github.com/nucliweb/webperf-snippets
- Tags: JavaScript, Performance, Debugging
- Added: 2026-12-03

Executable browser performance diagnostics covering long animation frames, forced layouts, interaction latency, long tasks, loading, Core Web Vitals, and media assets. Runs through DevTools, a Playwright-based CLI, or MCP.

**Limits:** Measurements do not replace dedicated GPU profiling or real-user data.

**Requires:** Chromium is the primary tested browser. Firefox coverage varies.
