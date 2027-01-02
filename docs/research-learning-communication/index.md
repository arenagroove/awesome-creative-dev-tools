# Research, Learning & Communication

> 26 research, learning & communication resources for creative developers, each checked against its source: Answer Me With HTML, Chalk it up, Diagram Design, Diagramsmith, drawio-design, excalictl and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 526 resources, updated 2027-01-02. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/research-learning-communication/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## Answer Me With HTML

- Type: Skill
- GitHub: https://github.com/QingYunA/answer-me-with-html
- Tags: HTML, Explainers
- Added: 2026-11-20

Turns a complex answer into one HTML page. Useful for technical reviews with screenshots and before-and-after comparisons.

## Chalk it up

- Type: Skill + Claude Code plugin + local whiteboard
- GitHub: https://github.com/baala3/chalk-it-up
- Tags: Audio, Diagrams, Explainers
- Added: 2026-12-21

Lets a coding agent explain a technical idea or the user's own code as a spoken lesson drawn live on a whiteboard in the browser. Handwriting and diagrams are paced to the narration using word timings from a local Kokoro voice. Clicking part of the drawing sends a question back to the agent, and the answer is drawn below. Lessons can be replayed and exported as PDF. The agent writes the lesson, so there is no API key.

**Limits:** Run by its author only with Claude Code on Linux under WSL; other agents and native Windows and macOS are untested.

**Requires:** uv with Python 3.12; the first run downloads the program and a voice of about 140 MB. Node.js only for the `npx skills` installer.

**Status:** New (0.1.3, 19 December 2026). GPL-3.0-or-later; handwriting font under the SIL Open Font License.

## Diagram Design

- Type: Skill
- GitHub: https://github.com/cathrynlavery/diagram-design
- Tags: HTML, SVG, Diagrams
- Added: 2026-11-27

Creates editorial and technical diagrams using 52 diagram types, including architecture, decision trees, timelines, and service blueprints. Produces standalone HTML with inline SVG and brand-specific typography and colors, without a JavaScript runtime or build step.

## Diagramsmith

- Type: Skill + CLI + MCP server + Claude plugin
- GitHub: https://github.com/Zune2004/diagramsmith
- Tags: HTML, SVG, Diagrams
- Added: 2026-12-02

Local technical diagram rendering and standalone interactive HTML exploration with Mermaid and Excalidraw-style graphics, inspectable nodes, nested diagrams, search, guided presentations, and SVG, PNG, and editable Excalidraw exports.

**Limits:** MCP host compatibility and export fidelity are not independently verified.

**Status:** Early-stage.

## drawio-design

- Type: Skill + Python toolkit + Claude plugin
- GitHub: https://github.com/MitchStares/drawio-design
- Tags: Diagrams
- Added: 2026-12-03

Port of Diagram Design for native editable draw.io documents, with reusable brand profiles, diagram examples, connector routing, structural validation, and preview rendering.

**Requires:** Python 3.10+; PNG, SVG, and PDF exports additionally require draw.io Desktop and relevant fonts.

## excalictl

- Type: CLI + Node.js library + skill
- GitHub: https://github.com/mizchi/excalictl
- Tags: TypeScript, SVG, Diagrams
- Added: 2026-12-28

Turns SVG diagrams into editable Excalidraw drawings and brings later changes back into the SVG source. A diagram can be written as labels and arrows; boxes are added automatically. Also compares, patches and merges drawings, and stops without writing a file when a change cannot be carried back.

**Limits:** Error messages and the skill's instructions are in Japanese; the README and guides are also in English.

**Requires:** Node.js 24.11+ and Playwright's Chromium.

**Status:** Version 0.1.5, December 2026, by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 with installed Chrome: a renamed and a moved box, changed through its own commands, were each carried back to the SVG source. Editing in the Excalidraw app was not tested.

## Explain This

- Type: Claude plugin + skill collection
- GitHub: https://github.com/analyticalmonk/explain-this
- Tags: HTML, Explainers
- Added: 2026-11-21

Three skills for generating standalone interactive HTML explainers from topics, documents, or codebases, including source checking and fact-verification workflows.

## Find Before Build

- Type: Skill + Python research toolkit
- GitHub: https://github.com/panbergco/find-before-build
- Added: 2026-12-02

Researches existing implementations before development through GitHub search, README indexing, alternative search terminology, and repository inspection. Includes standard-library Python scripts without mandatory API credentials.

**Limits:** Published evaluations are small and maintainer-conducted, and thorough searches can take considerable time.

**Status:** Early-stage.

## Founder

- Type: Skill collection + Claude plugin
- GitHub: https://github.com/Jakeschincariol/founder-skill
- Added: 2026-11-20

Eleven skills that pressure-test a business idea before launch with a simulated board and buyer panel, competitor research, pricing, unit economics, marketing, and launch planning, compiled into a business plan.

**Limits:** The buyers are model-simulated, not customer evidence; not financial, legal, or tax advice.

## Glassbox

- Type: Skill + JavaScript figure kit
- GitHub: https://github.com/GeorgeKiritsis/glassbox
- Tags: JavaScript, HTML, SVG, Explainers
- Added: 2026-12-24

Explains algorithms, machine learning and computer architecture with step-through figures in which every number comes from running the real computation. The agent writes a model, a view and a check that compares the model with an independent reference. A second checker opens the page in Chrome and looks for overlapping or tiny text, low contrast and numbers that disagree with the model, in light and dark themes and at phone width. Output is one standalone HTML file; eleven examples are included.

**Limits:** Correctness depends on the reference check the agent writes for each figure.

**Requires:** Node.js 20.10+; Chrome or Chromium for the page check.

**Status:** Version 0.1, published 21 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10: all eleven examples passed their model checks, and a new figure of Bresenham's line algorithm passed both checkers.

## Iris

- Type: Skill collection + Python and R figure toolkit
- GitHub: https://github.com/JLSteenwyk/iris
- Tags: Python, Illustration, Data Visualization, Accessibility
- Added: 2026-12-22

Seventeen skills for scientific figures in Claude Code, Codex and OpenCode: a main plotting skill and specialists for reviewing, stress-testing and verifying figures, composing panels and series, journal preparation, colour-blind-safe palettes, scientific illustration, infographics and graphical abstracts. The main skill includes Python and R renderers, templates and 22 editable example projects, among them three redrawn published studies. For its templates, verifiers read the exported SVG or PDF back (tick positions, point and bar positions, record IDs and counts) and compare them with the source table without using the drawing code.

**Limits:** Verifiers exist only for the bundled templates; for other figures the verification skill is instructions and the agent writes the check. The joint-plot verifier does not check counts stated in the caption and alt text. On Windows, Git's line-ending conversion makes the included exports fail their checksum check.

**Requires:** Python 3.12+ with matplotlib, pandas, seaborn and PyMuPDF (AGPL-3.0 or commercial); R for the R renderer.

**Status:** New (v2.1.0, 19 December 2026), one maintainer. MIT; the datasets keep their own CC0 and CC BY 4.0 terms.

**Tested:** December 2026 on Windows 10 with Python 3.13: the joint-plot template and its verifier with four tampered exports. It caught a moved point, a taller bar and a changed tick label, but not a wrong record count in the caption and alt text.

## iso-topology

- Type: Skill + CLI + MCP server + local diagram editor
- GitHub: https://github.com/NexusFox88/iso-topology
- Tags: SVG, Isometric, Diagrams
- Added: 2026-12-12

Creates and edits 2.5D isometric and top-down SVG architecture diagrams from D2, YAML or JSON, with a local browser editor, layout diagnostics and conservative repair. Saved projects keep layout state beside the source, so later agent or manual revisions can reuse earlier positions.

**Limits:** A lock holds a node's position within its parent, not on screen, and coordinates written in the source override it. Unlocked nodes can move when a change needs room. Crowded insertions and connector routes can still need review.

**Requires:** Native builds for Windows, macOS and Linux; PNG export needs an external rasterizer. The optional node-appearance generator downloads the GPL-3.0 Sculta (formerly Forma) WebAssembly program.

**Status:** Most commits are co-authored by Claude. Apache-2.0.

## Last30Days

- Type: Skill + multi-source research toolkit
- GitHub: https://github.com/mvanhorn/last30days-skill
- Added: 2026-11-29

Researches the last 30 days of a topic, person, company or product across Reddit, Hacker News, GitHub, YouTube transcripts and podcasts, X, TikTok, Instagram, Polymarket, arXiv, Techmeme and about 30 other sources, ranks what it finds by engagement and writes a cited brief. For companies it adds careers pages, patent filings and share prices; a local document folder can be searched too.

**Limits:** Popularity does not establish technical quality. Version 5 is built around looking up people and companies (LinkedIn posts, recent posts and transcripts), so research on named individuals calls for care.

**Requires:** Python 3.12+. Reddit, Hacker News, GitHub and Polymarket need no key; X, TikTok, Instagram and other social sources use ScrapeCreators (10,000 free calls, then paid), LinkedIn and Amazon a per-call treg balance or Bright Data credits, YouTube `yt-dlp`. First-run setup installs further command-line tools through npx. The Claude Desktop MCP bundle has no Windows build.

**Status:** Very active since January 2026 (v5.1.0, 19 December 2026). MIT.

## Lekhan

- Type: Skill + local Python PDF rendering toolkit
- GitHub: https://github.com/nayan-kunwar/lekhan-pdf-skill
- Tags: CSS, HTML
- Added: 2026-12-06

Creates designed PDF documents from HTML/CSS or Markdown with Chromium print rendering, reusable examples, repeated table headers, running page numbers, and page-by-page visual verification.

**Limits:** Professional prepress features remain unverified.

**Requires:** Python 3.10+, Playwright Chromium, and PDF-processing dependencies. Windows setup is documented.

## Moving Math

- Type: Skill + interactive animation gallery
- GitHub: https://github.com/stackloomdev/moving-math
- Tags: JavaScript, HTML, Canvas, WebGL, Animation, Explainers
- Added: 2027-01-01

Turns an idea from mathematics, physics, statistics or computer science into an animation to drag and play with, delivered as one HTML file. The skill has the agent check the numbers first, avoid the textbook figure, look for the setting where the idea breaks, and sketch three different pictures before choosing one by eye. A checker then photographs the page at several moments, while dragging and on a phone. The gallery has about 20 finished pieces, among them the curved slide that beats the straight one, honeycombs, eigenvectors and planetary orbits, which can also be embedded in other pages.

**Limits:** The maintainer says smaller models give plainer pictures. Gemini models are untested.

**Requires:** Node.js 22+ and Chrome, Chromium or Edge for the skill; the gallery needs only a browser.

**Status:** First published December 2026. MIT.

**Tested:** January 2027 on Windows 10 with Intel Iris Xe graphics: four gallery pieces ran at about 60 frames per second in Chrome and Firefox and responded to dragging. The skill was not run.

## OpenHop

- Type: Skill + CLI + interactive diagram renderer
- GitHub: https://github.com/naorsabag/openhop
- Tags: Animation, Diagrams, Explainers
- Added: 2026-12-03

Creates interactive sequential data-flow diagrams from YAML, with step-by-step playback, nested flows, schema validation, a local rendering server, and a browser playground.

**Limits:** Diagrams describe supplied data rather than verified execution traces; check generated flows against the source code.

## Pele

- Type: TypeScript library
- GitHub: https://github.com/obsidianmd/pele
- Tags: TypeScript, SVG, Diagrams
- Added: 2026-12-18

Renders Mermaid diagrams to SVG synchronously with no runtime dependencies and no browser needed, so diagrams can be rendered in a build step or on a server. Colours and fonts come from CSS variables, diagram types can be loaded one at a time, and in a browser `mount()` adapts the layout to its container.

**Limits:** Targets Mermaid 12.1.0 syntax with its own layout and visual style, so output differs from Mermaid's.

**Status:** MIT.

## ReDerive

- Type: Skill
- GitHub: https://github.com/EricJujianZou/rederive
- Added: 2026-11-26

Uses Socratic questioning to help developers reconstruct and understand design decisions in existing or AI-generated codebases, supporting technical understanding and ownership.

## Ref-to-PPTX

- Type: Skill + HTML rendering and PowerPoint export toolkit
- GitHub: https://github.com/forguse/ref-to-pptx-skill
- Tags: HTML, Reference Reconstruction
- Added: 2026-11-29

Reconstructs presentation visual styles from reference slides, PDFs, or screenshots using HTML previews, visual review, editable PPTX export via PPT Master, and final comparison.

**Limits:** Complex slide fidelity and editability remain unverified.

**Requires:** Python 3.12+, Node.js, and Playwright.

## Research Toolkit

- Type: Skill + Python toolkit + CLI + plugins
- GitHub: https://github.com/rrrrrredy/research-toolkit
- Tags: Python
- Added: 2026-12-17

Research and writing workflow in which an agent gathers primary sources and counterevidence and then has independent, non-author reviewers check the result. Local standard-library tools lock reviewed versions by fingerprint, keep a ledger of calculations and flag conflicting figures, units and directions, reuse reviews of unchanged sections, and validate a whole delivery before marking it complete. Routes for deep research, writing from fixed materials and review only.

**Limits:** The default deep route uses three reviewer groups across seven perspectives, which is costly for small tasks. Reviewer contexts come from the host agent or model backends you configure.

**Requires:** Python 3.10+ and a host agent with web search.

**Status:** Developed since June 2026 (4.4.0, 17 December 2026). MIT.

## SeeCode

- Type: Skill + CLI tool + diagram renderer
- GitHub: https://github.com/Aryanutkarsh/SeeCode
- Tags: JavaScript, HTML, SVG, Animation, Isometric, Diagrams, Data Visualization
- Added: 2026-12-23

Turns a validated JSON specification into diagrams, charts and isometric drawings as standalone HTML, using its own layout and connector routing. It covers 45 diagram types and imports Mermaid, Graphviz DOT, PlantUML, D2, draw.io, Excalidraw, SQL, CSV and OpenAPI. Specifications with overlapping nodes, missing targets, unknown fields or labels that are too long are rejected with a suggested fix. Also exports SVG, GIF and MP4.

**Limits:** A connector label with no clear space is left out of the drawing with only a warning. Brand colours are changed where contrast is too low, and the change is reported. Pages load Google Fonts unless system fonts are set, and carry a watermark that can be turned off.

**Requires:** Node.js 20+; Chrome or Edge for GIF and MP4 export from the command line.

**Status:** v0.6.5, November 2026. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24: its own tests passed (233, one skipped), and faulty specifications with a shared cell, a missing target, an unknown field and a long label were rejected. SVG, GIF and MP4 export were not run.

## Service Blueprint Brainstorm

- Type: Skill + standalone HTML template
- GitHub: https://github.com/QuangHo0911/service-blueprint-brainstorm
- Tags: HTML, Diagrams
- Added: 2026-11-30

Creates interactive service blueprints with service layers, actor filtering, stage inspection, alternative process branches, bottleneck analysis, and inventory mapping. Includes a standalone HTML implementation without CDN dependencies.

**Limits:** Operational timings and bottlenecks require supporting project data.

## Socratic Tutor

- Type: Skill
- GitHub: https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md
- Added: 2026-11-20

Teaches one question at a time, with diagnostic placement, levels 0–5, spaced review, and a final assessment.

## Standalone Document Skill

- Type: Skill
- GitHub: https://github.com/Tao-of-Sailing/standalone-doc-skill
- Tags: Documentation, Context Engineering
- Added: 2026-11-30

Reviews technical documents for missing definitions, unexplained decisions, unavailable file references, and incomplete instructions, then reconstructs context from supplied sources. Markdown-only workflow with optional context-isolated review.

**Limits:** Without an isolated agent, reports only a self-check.

## Visual Explainer

- Type: Skill + local MCP server
- GitHub: https://github.com/nicobailon/visual-explainer
- Tags: HTML, Diagrams, Explainers
- Added: 2026-11-27

Creates structured HTML technical reports and presentations with responsive navigation, automatic diagram layouts, numbered figures, cross-references, and visual validation. Local MCP server supports a restricted output directory and does not itself require an LLM API.

## VRD (Visual Requirements Doc)

- Type: Skill + HTML template + JavaScript CLI + Claude plugin
- GitHub: https://github.com/getdiby/agent-skills
- Tags: HTML, Interface Design, Documentation
- Added: 2026-12-14

Has a coding agent draw a proposed feature as one self-contained HTML page: web, iOS and Android screen mockups in story order, a player that steps through each role's journey, per-screen change lists, decisions, open questions, and the existing features the new one overlaps with. The project's design tokens and component shapes are copied once into a shared theme.js; a Node script creates pages from the template, moves them to newer templates while keeping each page's feature data, and checks that the data is consistent and every mock runs.

**Limits:** Screens are drawn with the kit's generic components in the app's colours, fonts and corner radii, with emoji in place of images, so they approximate the app rather than reuse its components. Reading the code and finding overlaps are instructions to the agent; the check validates structure, not that screens or overlaps match the code.

**Requires:** Node.js 18+ for the script; pages need Chrome 123, Safari 17.5 or Firefox 126 or newer, and load a web font from the internet only when the theme names one.

**Status:** Early-stage: first commit 10 December 2026, version 0.8.0 the next day, one maintainer, commits co-authored by Claude. MIT.
