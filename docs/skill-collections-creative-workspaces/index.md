# Skill Collections & Creative Workspaces

> 8 skill collections & creative workspaces resources for creative developers, each checked against its source: Anthropic Skills, Claude Code Playground, Garden Skills, Infinite, OpenCreator, OpenDesign and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 442 resources, updated 2026-12-23. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/skill-collections-creative-workspaces/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## Anthropic Skills

- Type: Skill collection
- GitHub: https://github.com/anthropics/skills
- Added: 2026-11-20

Anthropic’s reference collection of agent skills, examples, templates, and document workflows for PDF, DOCX, PPTX, and XLSX.

## Claude Code Playground

- Type: Experimental reference collection
- GitHub: https://github.com/anthropics/claude-code-playground
- Tags: Context Engineering
- Added: 2026-11-27

Anthropic developer-relations experiments with CLAUDE.md configurations, hooks, reusable skills, settings, and workflows, including implementation notes and limitations.

**Status:** Unsupported experiments rather than official best practices.

## Garden Skills

- Type: Skill collection
- GitHub: https://github.com/ConardLi/garden-skills
- Added: 2026-11-20

Collection of six agent skills for web design, motion graphics, web video presentations, image generation, knowledge retrieval, and article presentation. The web-video workflow scaffolds Vite, React, and TypeScript projects.

**Requires:** Image generation uses GPT Image 2 or another OpenAI-compatible API with your own key; optional narration uses external text-to-speech services such as MiniMax or OpenAI.

## Infinite

- Type: Desktop audiovisual workstation + CLI + MCP server + agent skills
- GitHub: https://github.com/n1m21n/Infinite
- Tags: Shaders, Animation, Procedural Generation, Generative Art, Visual Effects, Audio
- Added: 2026-12-07

Native node-based audiovisual workstation with GLSL effects, video compositing, procedural geometry, particles, cloth, modular synthesis, DSP, VST3 plugin hosting (plus AU on macOS), MIDI, OSC, Syphon, Spout and NDI. Includes Field, its own kernel language whose per-pixel kernels compile to GLSL and whose per-vertex and per-sample kernels drive geometry, audio and notes, plus headless rendering, a CLI, agent skill files and a 12-tool MCP server (requires the installed app) for synthesis, shader and mesh renders, MP4 rendering, patch validation and frame comparison.

**Limits:** Exports and MCP results carry attribution by default.

**Requires:** The path-traced and live 3D engines are Metal-only on macOS; Linux lacks AU, Syphon/Spout and arm64 builds; Windows builds are unsigned and macOS builds are not notarised. The standalone app is free; the VST3/AU plugin edition for other DAWs is paid.

**Status:** The default Linux build is GPLv3 because it bundles GPL FFmpeg with x264. Single maintainer; first release October 2026.

## OpenCreator

- Type: Application
- GitHub: https://github.com/krillinai/OpenCreator
- Added: 2026-11-20

Local AI creative workspace with reusable skills and Codex-powered agents for video, images, voice, translation, scripting, and editing.

**Requires:** Model tasks require a ChatGPT sign-in or API key, and image, video, and voice features use third-party APIs; desktop builds are for macOS and Windows.

## OpenDesign

- Type: Application + CLI + MCP server + skill collection
- GitHub: https://github.com/nexu-io/open-design
- Tags: HTML, HyperFrames, Animation, Design Systems
- Added: 2026-11-30

Agent-assisted creative workspace for HTML prototypes, design systems, presentations, images, and HyperFrames motion graphics, with reusable templates and coding-agent integrations.

**Limits:** Subscription-only Claude Max compatibility remains unverified.

**Requires:** Some image-generation and cloud workflows require external services.

## Siljangnim

- Type: Creative coding studio + desktop application + MCP server
- GitHub: https://github.com/okdalto/siljangnim
- Tags: WebGL, WebGPU, Shaders, Generative Art, Audio
- Added: 2026-11-30

Agent-operated generative graphics studio with WebGL2/WebGPU shaders, audio and camera inputs, MIDI/OSC, parameter controls, timelines, visual mixing, and media exports.

**Limits:** Installers are unsigned. Claude Max plan support is documented but not independently verified.

**Requires:** Windows and macOS builds are documented. Additional runtimes may be downloaded.

## Yoink Skills

- Type: Skill collection + Node.js measurement scripts
- GitHub: https://github.com/CruecialCode/yoink-skills
- Tags: Animation, Audio, Reference Reconstruction
- Added: 2026-12-13

Twelve agent skills for rebuilding the behaviour of a reference and testing it on a case the reference did not show, covering motion, sound, colour grades, flat physical objects, interfaces, code, writing and team procedures, plus skills for setup, blind comparison and distilling a practitioner's corrections into a new skill. Dependency-free Node.js 22+ scripts fit a one-dimensional damped spring or CSS easing curve to timed positions and keep velocity when the target changes, track one high-contrast point along a mostly horizontal or vertical move in short fixed-camera clips through FFmpeg, resynthesise a single struck note from up to twelve decaying partials with a residual difference file, learn a global colour grade as a .cube table, and turn a photographed rectangle of known size into a scaled SVG pattern.

**Limits:** The motion example recovers the known settings of a spring generated through SwiftUI's API, not from a screen recording; the instrument copy misses much of the strike's attack, and the maintainer's small trials found no demonstrated benefit from distilled skills.

**Requires:** Windows is not documented.

**Status:** Single maintainer; first release December 2026. MIT, with CC0 sample excerpts.
