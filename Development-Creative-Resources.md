---
title: "Development & Creative Resources"
description: "A curated archive of agent skills, MCP servers, developer tools, creative coding resources, and technical references."
curator: "Luis Alberto Martinez Riancho"
curator_family_names: "Martinez Riancho"
curator_role: "Technical Director & Creative Coder"
organization: "Less Rain GmbH"
repository: "https://github.com/arenagroove/awesome-creative-dev-tools"
site_url: "https://arenagroove.github.io/awesome-creative-dev-tools/"
license: "CC BY 4.0"
license_spdx: "CC-BY-4.0"
license_url: "https://creativecommons.org/licenses/by/4.0/"
review_note: "Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement."
updated: "2027-01-02"
language: "en"
tags:
  - agent-skills
  - claude-code
  - codex
  - mcp
  - ai-assisted-development
  - creative-coding
  - web-development
  - javascript
  - css
  - php
  - wordpress
  - threejs
  - webgl
  - webgpu
  - svg
  - motion-design
  - procedural-audio
  - sound-design
  - web-audio
  - generative-graphics
  - technical-visualization
  - browser-automation
  - developer-productivity
---

# Development & Creative Resources

**Curated by:** Luis Alberto Martinez Riancho  
**Last updated:** 2 January 2027

## Contents

- [Video & Motion Production](#video--motion-production)
- [Audio & Sound Design](#audio--sound-design)
- [Web Animation & Interactive Experiences](#web-animation--interactive-experiences)
- [Browser Inspection & Automation](#browser-inspection--automation)
- [3D & Technical Visualization](#3d--technical-visualization)
- [Design & Visual Effects](#design--visual-effects)
- [Software Development & Code Quality](#software-development--code-quality)
- [WordPress Development](#wordpress-development)
- [Agent Systems & Skill Management](#agent-systems--skill-management)
- [Research, Learning & Communication](#research-learning--communication)
- [Skill Collections & Creative Workspaces](#skill-collections--creative-workspaces)
- [Discovery Sources](#discovery-sources)

## Video & Motion Production

**Anatomy Guard** · `Skill + Node.js checker`  
Keeps animated human bodies within real joint limits. A JavaScript module gives ranges of motion with sources and arm and leg solvers that place the elbow and knee from where the hand or foot has to go. The checker opens the animation page in Chromium, samples the joints the page exposes 60 times a second, and reports wrists, elbows and knees bent past their limits or the wrong way, implausible speed, acceleration and jerk, sliding feet and frozen bodies, with times and values. It exits with an error on any fault, so a render script can refuse to export. Includes 2D and three.js examples.  
Limits: Export blocking is a snippet the agent adds to the render script, not enforced by the tool. Judges joints and motion only, not cloth, hair, props or taste; in flat drawings, twists hidden by depth are not judged. The page must expose its joints through `window.bodyJoints(t)`. Only one of the cited range-of-motion sources was re-read by the maintainer.  
Requires: Node.js with Playwright and Chromium.  
Status: Published 18 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24: the shipped examples and a separately written figure. The valid pose passed, and an elbow and a knee bent the wrong way were each reported.  
Tags: JavaScript, Animation  
Added: 2026-12-19  
GitHub: <https://github.com/abdouldotdev/anatomy-guard>

**Animate** · `Skill + Canvas rendering toolkit`  
Creates deterministic Canvas-based animated videos with visual style presets, storyboard approval, music synchronization, and local FFmpeg rendering without React or Remotion.  
Tags: Canvas, FFmpeg, Animation, Audio  
Added: 2026-11-26  
GitHub: <https://github.com/cth9191/animate>

**Animated Diagrams** · `Skill`  
Animates existing SVG, Mermaid, and other diagram material into explanatory sequences; exports MP4, GIF, SVG, and interactive HTML with timeline scrubbing. Includes rendering scripts and worked examples.  
Tags: HTML, SVG, Animation, Diagrams, Explainers  
Added: 2026-11-21  
GitHub: <https://github.com/omkamal/animated-diagrams-skill>

**Animated Shorts** · `Skill`  
Makes 55–70-second vertical videos with 2D characters in 3D scenes, rendered locally with Three.js and Remotion, with synthesized music and sound effects under your own recorded or generated voice-over.  
Status: Remotion requires a paid company licence for for-profit organisations with more than three employees.  
Tags: Three.js, Remotion, React, Animation, Audio  
Added: 2026-11-20  
GitHub: <https://github.com/mromidev/claude-animated-shorts>

**Animation Styles** · `Skill + Remotion toolkit`  
Comparative library of 39 procedural animation styles with editable SVG and Canvas implementations in Remotion of the same short scene, including printmaking, painting, paper, and generative techniques.  
Limits: Demonstrated examples are short and silent; complex storytelling remains unverified.  
Status: Remotion requires a paid company licence for for-profit organisations with more than three employees.  
Tags: SVG, Canvas, Remotion, React, Animation, Procedural Generation  
Added: 2026-11-29  
GitHub: <https://github.com/deenukhan/animation-styles>

**Awesome Video Skills** · `Skill + Claude plugin + HTML rendering toolkit`  
Makes finished films with sound from HTML pages. The agent plans the story, draws the scenes, animates them on a dependency-free JavaScript timeline and renders each frame with a Chromium browser and FFmpeg. Music and effects are synthesised from marks on the timeline, and narration is optional. A checker flags small or overlapping text, low contrast, short reading time, frozen moments and wrong loudness. It can also cut, reframe and grade existing footage, and comes with the full source of six films.  
Limits: Text drawn on a canvas is invisible to the checker, and word times for captions are estimated. The maintainer reports about six minutes to render a 32-second film at 60 fps with motion blur.  
Requires: Node.js 20+, a current FFmpeg (with a March 2022 build the sound step failed and colours faded) and Chrome, Edge, Brave or Chromium. Narration needs uv and downloads a voice model of about 340 MB once.  
Status: First published 26 December 2026 by a single maintainer, who tested it on macOS and Linux but not on Windows. Built for Claude Code; use in Codex and Cursor is documented. MIT; the bundled fonts use the SIL Open Font License.  
Tested: December 2026 on Windows 10 with Node.js 24 and FFmpeg 9.1: version 1.2.0 made a new 11-second film with music and effects, rendered as a half-size draft, and the checker caught six faults planted in a test page. Narration, footage editing and the final render with motion blur were not tested.  
Tags: JavaScript, HTML, FFmpeg, Animation, Audio, Explainers  
Added: 2026-12-28  
GitHub: <https://github.com/awesome-video-skills/awesome-video-skills>

**Bang Motion** · `Skill + Claude plugin + HTML rendering toolkit`  
Browser-based motion graphics workflow with 19 opening concepts, six explainer styles, editable HTML output, and frame-by-frame MP4 rendering. Emphasizes art direction, composition, narrative, rhythm, and brand-specific motion.  
Limits: Creative quality depends on the agent and source material.  
Requires: Some styles require supplied or externally generated assets.  
Tags: CSS, HTML, SVG, GSAP, Animation, Illustration, Typography, Explainers  
Added: 2026-12-04  
GitHub: <https://github.com/bangtutorial/bang-motion>

**Blender Procedural Animation Skill** · `Skill collection + Python production toolkit`  
Nine production-derived Blender skills for character animation with quaternion pose targets, numerical pose solving, contact and penetration checks, rotation continuity, secondary motion, and low-resolution preview rendering. Includes production scripts and pose/contact utilities.  
Limits: The maintainer reports around 90 minutes of agent processing and rendering for a five-second sequence; evaluate individual techniques rather than adopting the full workflow.  
Requires: The maintainer reports testing with Blender 5.3 and documents no minimum version.  
Status: Example assets have separate licensing restrictions.  
Tags: Python, Blender, Animation, Procedural Generation  
Added: 2026-12-05  
GitHub: <https://github.com/remi-kailli/blender-procedural-animation-skill>

**C++ 3D Styles** · `Skill + C++ animation style library`  
Library of 630 six-second animated style studies (painting, printmaking, cinematography, world traditions and others), each with a written recipe (form, surface, optics, timing, what to check) and complete C++20 source that draws every frame on the CPU with the standard library only and encodes it through FFmpeg, plus source for 15 longer films, among them Night Shift (13 shorts, 291 shots, about 24 minutes, scores synthesised in C++). The Code to Video skill searches a local SQLite index, extracts a single study, names the functions to keep or change, and guides adapting, rendering and reviewing a new scene.  
Limits: Techniques are per-pixel C++ functions, not web code.  
Requires: Its final review step names a specific OpenAI model and plugin, and optional narration uses OpenAI's paid speech API. Builds use bash with clang++ or g++ on macOS or Linux, with no native Windows workflow; most films need macOS graphics frameworks and one needs Apple Silicon. Film clips and the 1.1 GB offline library are release downloads.  
Status: First published December 2026 by a single maintainer; the licence changed twice in its first two days. MIT, excluding Apple footage in one comparison and system fonts.  
Tags: FFmpeg, Animation, Procedural Generation, Visual Effects, Audio  
Added: 2026-12-13  
GitHub: <https://github.com/petergpt/cpp-3d-styles>

**Cadra** · `3D animation framework + visual studio + CLI + MCP server`  
Three.js and WebGPU animation framework with shared editable scene descriptions for programmatic, agent-assisted, and visual timeline editing. Documents deterministic frame rendering, WebGL2 fallback, keyframes, audio synchronization, parallel rendering, and resumable render jobs.  
Limits: Complex monorepo. Preview and headless rendering parity remains unverified.  
Requires: External media generation requires provider access.  
Tags: TypeScript, Three.js, WebGL, WebGPU, Animation, Audio  
Added: 2026-12-04  
GitHub: <https://github.com/YASSERRMD/Cadra>

**Cinetic** · `Two agent skills + Claude and Codex plugins + Python review tools`  
Motion-design skills for launch films, product updates and explainers made in code. The Studio skill (v3) works with any renderer: it guides script, timing, type, compositing and sound, and ships local Python tools for timed script rehearsal, lettering shaped and measured with HarfBuzz and Skia, compositing effects with masks, motion study of a reference clip with optional OpenCV tracking, comparing music at equal EBU R128 loudness, and export review (frame cadence, decoded audio, Rec.709 colour tags, picture sheets, reading time per line). The plugins also include the earlier Remotion kit with a motion library and frame checks.  
Limits: The tools point to frames and passages to inspect; they do not judge artistic quality. Music and sound-effect listings link to third-party sources whose terms must be checked before publishing. No minimum FFmpeg version is documented, and the export review uses an option that FFmpeg 5.0 lacks.  
Requires: Python 3.10 or later and FFmpeg with libx264 and ffprobe; NumPy, SciPy, skia-python, uharfbuzz and OpenCV for the full tool set. The optional Remotion kit needs Node 22, and Remotion requires a paid company licence for for-profit organisations with more than three employees.  
Status: Developed since September 2026 by one main maintainer; v3.0.0 released 16 December 2026. MIT.  
Tested: December 2026 on Windows 10 with FFmpeg 5.0 (March 2022 build): the export review of a three-second clip stopped with "Unrecognized option 'fps_mode'".  
Tags: Python, FFmpeg, Animation, Typography, Visual Effects, Audio  
Added: 2026-12-19  
GitHub: <https://github.com/Leonxlnx/cinetic>

**Code Animation** · `Skill + browser film examples`  
Makes short films in which code draws every frame, with no AI image or video model. Ten style recipes cover folk art, oil paint, woodblock, light painting, claymation and others, and the agent has to look at its own frames and fix the weakest points. Four finished browser films come with full source.  
Limits: The six Blender styles have recipes and a starter scene, but no finished source.  
Requires: Node.js 20+, Chrome and FFmpeg; Blender and a graphics card for the Blender styles.  
Status: Published 22 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10: frames of the Folk Art film rendered in Chrome 159 and Firefox 162, and of the Living Oil Paint film in Chrome. No new film was made with the skill.  
Tags: JavaScript, Python, Canvas, Three.js, WebGL, Blender, Animation, Illustration, Procedural Generation  
Added: 2026-12-25  
GitHub: <https://github.com/krisuuu2/code-animation-skill>

**CozyClay** · `Browser application + CLI + MCP server + skills`  
Local browser studio for previsualizing shots before AI video generation: build a set from blocks, props and lights, add rigged cube-figure actors, describe an action, then place shots, camera rails and cuts on a timeline. Motion is compiled, not generated: a spec of skills, poses and goals becomes deterministic keyframes on the rig, and a QA pass measures foot sliding, feet passing into scene geometry, balance over the support, hands leaving held objects, finger and wrist limits and ballistic phases. Exports MP4, a depth video, keyframe packs with depth and normal stills, a storyboard sheet, an OTIO cut list and an AI-video reference (a masked reference video and a per-shot prompt). An agent drives the open studio through 27 MCP tools, a JSON CLI or the built-in agent panel. Other humanoid rigs (UE5, VRM, Rigify, CC4, Daz, Unity) can be mapped onto its Mixamo-style skeleton.  
Limits: MCP and the CLI use the original motion compiler; the agent panel's newer motion workflow has a second model write the motion and needs a model sign-in or API key. The npm studio sends anonymous usage telemetry by default (`cclay telemetry off` disables it). The local studio page also loads Cloudflare Web Analytics, which that setting does not turn off.  
Requires: Node.js 22.19+ and a Chromium browser; no GPU or model download. Desktop builds for macOS and Windows (unsigned).  
Status: Developed since July 2026 (3.3.10, 14 December 2026); the motion engine last changed in early December. AGPL-3.0-or-later, with a contributor licence agreement.  
Tags: Three.js, Animation, Physics  
Added: 2026-12-16  
GitHub: <https://github.com/HaD0Yun/CozyClay>

**CutVoke** · `Application + CLI + MCP server + skill`  
Local-first, non-destructive multitrack video editor whose MCP server, CLI and HTTP API edit the same timeline as its desktop interface, with transcript-based cuts, editable captions, keyframes, masks and compositing, reusable effect recipes, audio mixing and ducking, and FFmpeg export. Agent edits are checked against the current project revision, and the editor can take over from an agent at any time.  
Limits: Intermittent playback timeouts and keyframe misalignment after some trims remain, macOS packages are not notarized, and real MCP-client installation is not yet validated.  
Requires: Preview desktop packages for Windows, macOS and Linux bundle FFmpeg.  
Tags: FFmpeg, Animation, Visual Effects, Audio  
Added: 2026-12-04  
GitHub: <https://github.com/frankShan001/CutVoke>

**DESIGN:OS SVG Animation** · `Skill + CLI + vector animation engine`  
Deterministic vector animation pipeline with a structured motion representation, virtual clock, interactive HTML playback, and 60 fps video exports. Includes timeline, frame-timing, cursor-alignment, and output validation for animated tutorials and technical illustrations.  
Status: Early-stage; PolyForm Shield 1.0.0 permits client work subject to restrictions on competing products.  
Tags: HTML, SVG, Animation, Explainers  
Added: 2026-12-04  
GitHub: <https://github.com/jangtrinh/design-os-svg-animation>

**Drawn by Code** · `Skill collection + animation engine + style libraries`  
Animation lab for short films written in JavaScript with Claude: each frame is a function of time, drawn in Canvas 2D or WebGL2 in headless Chromium and encoded with FFmpeg. Its 22 styles are reusable renderers with a template scene and a skill of rules and checks each, among them WebGL2 raymarchers for needle-felted wool, plasticine and tabletop figures over a transparent background, goldwork embroidery, copper engraving, sumi-e, risograph, paper cut-out and pixel art. A review script makes contact sheets and checks errors, frame determinism, motion, flashes, transparent holes and cuts against the beat; legibility and style are judged by looking. 24 dated example films keep their briefs, scenes and review notes.  
Limits: Six styles are marked as in testing. The engine and skills assume this repository's layout. Two studies recreate another artist's films and are not original designs.  
Requires: Node.js 20+ with Playwright, Chrome or Chromium, and FFmpeg. Opening the repository in Claude Code runs a hook that installs its npm packages.  
Status: Built from September to December 2026, most commits authored by Claude. MIT code; OFL fonts; the bundled ElevenLabs sound effects need a paid ElevenLabs plan for commercial use, and the rendered films are for viewing only.  
Tags: JavaScript, Canvas, WebGL, FFmpeg, Animation, Illustration, Procedural Generation  
Added: 2026-12-16  
GitHub: <https://github.com/illodev/drawn-by-code>

**Editly** · `JavaScript library + CLI + video editing framework`  
Declarative video editing with editable JSON or JavaScript compositions, layered footage, images and titles, custom Canvas graphics, GLSL transitions, audio mixing and ducking, and low-resolution previews.  
Requires: Node.js, FFmpeg, FFprobe, and native graphics dependencies; Windows support is documented, but the project's CI runs only on Linux and macOS.  
Status: Latest reviewed release is a release candidate following a period of inactivity.  
Tags: JavaScript, Canvas, Shaders, FFmpeg, Animation, Audio  
Added: 2026-12-04  
GitHub: <https://github.com/mifi/editly>

**EffectCraft** · `Application + CLI + MCP server`  
Open-source Rust motion-graphics and compositing application with editable JSON projects, scriptable effects and keyframes, headless rendering, and agent access to project structure and frames.  
Limits: After Effects project files are not supported.  
Requires: Windows support is less mature.  
Status: Experimental.  
Tags: Animation, Visual Effects  
Added: 2026-11-26  
GitHub: <https://github.com/storytold/effectcraft>

**FableCut** · `Browser video editor + MCP server + REST API`  
Local multitrack video editor whose whole timeline is one readable JSON file, so a person in the browser and an agent through MCP, REST or the file itself can edit the same film at once. Includes keyframes, transitions, titles, colour, audio mixing, captions, silence removal and reframing, with saved versions and separate undo for agent changes.  
Limits: As of v1.25.0, export fails with FFmpeg 9.1, which no longer accepts one of the options it uses; an older FFmpeg is needed.  
Requires: Node.js 22+, a Chromium browser, and FFmpeg for export. Transcription downloads a Whisper model once.  
Status: v1.25.0, actively developed since July 2026. MIT.  
Tested: December 2026 on Windows 10: two clips were imported, cut, titled and exported through the MCP server. Export worked with a 2022 FFmpeg build and failed with 9.1.  
Tags: FFmpeg, Animation, Visual Effects, Audio  
Added: 2026-12-29  
GitHub: <https://github.com/ronak-create/FableCut>

**FFmate** · `Media processing server + REST API + MCP server + web UI`  
Automation layer on FFmpeg. A REST API, web UI and MCP server queue transcoding tasks by priority with retries, presets, wildcards in paths and commands, watchfolders, webhooks and pre- and post-processing commands. Tasks persist in SQLite. Several instances can share PostgreSQL as a cluster, with labels deciding which machine takes which task.  
Limits: The server listens on all interfaces without authentication unless basic auth or API keys are set up, and pre- and post-processing run arbitrary commands, so it should not be reachable from untrusted networks. Anonymous telemetry is on by default (`--send-telemetry=false` turns it off).  
Requires: FFmpeg. Builds for Windows, macOS and Linux, plus Docker.  
Status: AGPL-3.0.  
Tags: FFmpeg  
Added: 2026-12-18  
GitHub: <https://github.com/welovemedia/ffmate>

**FFmpeg Cheatsheet for Video Automation** · `Technical reference`  
Categorized FFmpeg command examples and explanations for media processing and automated video workflows, with links to official documentation.  
Limits: Commands are described as manually tested by the maintainer; individual examples have not been independently verified.  
Tags: FFmpeg  
Added: 2026-12-04  
GitHub: <https://github.com/rendi-api/ffmpeg-cheatsheet>

**FFmpeg Skill** · `Skill + CLI + MCP server`  
Local video and audio editing for agents, in one program without Python. A single `edit` command takes any number of changes (cuts, joining, reframing, titles, captions, music, loudness, size limits) and makes them in one encode, then measures the finished file. `make short` turns a talk into a vertical clip, `review` opens a browser editor, and 41 single-purpose tools remain for detailed work. Every command has a dry run and JSON output, and an MCP server offers four tools.  
Limits: Version 5 removed the Python scripts and refuses several options of version 4, naming the replacement. Its speed and quality benchmarks are the maintainer's own.  
Requires: FFmpeg 6.1+. Ready-made programs for Windows and Linux on x64, Linux on ARM and macOS; not for Windows on ARM. Captions from speech need a separate model download (250 MB).  
Status: Very active; version 5.1.0, 25 December 2026. Rewritten in Rust for version 5. MIT.  
Tested: December 2026 on Windows 10 with FFmpeg 9.1: a cut, vertical reframe, title, fades and loudness change in one command, confirmed with ffprobe. FFmpeg 5.0 was refused with upgrade instructions. Speech was not tested.  
Tags: FFmpeg  
Added: 2026-11-20  
GitHub: <https://github.com/kajisho5/ffmpeg-skill>

**Film Director** · `Skill + Claude plugin`  
Filmmaking workflow for AI video models covering Blender spatial previsualization, shot planning, transitions, continuity, color matching, and layered sound design with Freesound recordings. An optional plugin adds a web shot viewer and replay-only ComfyUI workflows.  
Requires: Generation uses your own paid API keys (Wan 3.0 on Alibaba Cloud, OpenAI for keyframe images). Python 3.10+ and FFmpeg, plus Blender 5.3 for previsualization.  
Tags: Blender, Audio  
Added: 2026-11-27  
GitHub: <https://github.com/memoryoffish/film-director-skill-plugin>

**FilmCraft** · `Application + CLI + MCP server`  
Open-source non-linear video editor in Rust with multitrack editing, colour grading, keyframed effects, audio mixing, titles and captions, using its own codecs instead of FFmpeg. Exchanges timelines as FCP 7 XML, FCPXML, OpenTimelineIO, EDL and AAF. The interface, CLI and MCP server share one set of commands, so an agent can edit, grade and export.  
Limits: Premiere Pro project files cannot be opened, and there is no VST, Audio Units or OpenFX support. The headless MCP server is not confined to folders: it can read and write wherever the user can.  
Requires: Installers for Windows, macOS and Linux, plus a WebAssembly build. Windows and Linux are tested far less than macOS.  
Status: Alpha. MIT or Apache-2.0.  
Tags: Animation, Visual Effects, Audio  
Added: 2026-12-23  
GitHub: <https://github.com/storytold/filmcraft>

**Higgsfield Video Engineer** · `Skill + WebGPU path tracer + example film`  
Agent skill for short films written as code: models, rigs, animation, cameras and lights are JavaScript modules, each frame a deterministic function of its number, rendered by the project's own offline WGSL path tracer in headless Chrome. The renderer has SAH BVHs, Sobol sampling with next-event estimation and multiple importance sampling, glass, fabric-sheen and translucent materials, fog and smoke volumes, depth of field, motion blur, an à-trous denoiser and AgX tone mapping; Three.js is not used. Includes a music beat-map analyser, synthesised sound effects, FFmpeg encoding and a complete 20-second example film; finished frames are kept as files, so renders resume and single frames can be redone.  
Limits: The workflow uses generated concept images and music as references; the example's are not included, and it encodes with sound effects only. About 43 s per 1440×1080 frame on an M4 Max is maintainer-reported; the craft materials are approximations and the denoiser is spatial only.  
Requires: Runs locally without an account; optional Runpod GPU rental needs a Runpod account. Node.js 22.12+, Chrome with a hardware WebGPU adapter and Bash.  
Status: Four commits in October 2026, none since. MIT; example font under the SIL Open Font License.  
Tags: JavaScript, WebGPU, FFmpeg, Animation, Procedural Generation, Visual Effects, Audio  
Added: 2026-12-11  
GitHub: <https://github.com/higgsfield-ai/higgsfield-video-engineer>

**HyperFrames** · `Framework + skill collection`  
Creates editable videos from HTML, CSS, and media with deterministic rendering and an AI-assisted studio. Includes nine published agent skills, a registry of approximately 450 editable motion components, and a reference-video reconstruction workflow with frame-by-frame comparison.  
Requires: The studio’s built-in agent requires a paid Pro plan, or your own Claude Code or Codex.  
Tags: CSS, HTML, HyperFrames, Animation, Reference Reconstruction  
Added: 2026-11-20  
GitHub: <https://github.com/heygen-com/hyperframes>

**iart Motion Skills** · `Skill collection`  
Collection of 56 motion-design skills covering typography, data visualization, explainers, procedural graphics, WebGL, and video workflows. Evaluate individual skills rather than installing the complete collection.  
Tags: WebGL, Animation, Typography, Procedural Generation, Data Visualization, Explainers  
Added: 2026-11-26  
GitHub: <https://github.com/iart-ai/motion-skills>

**Kilnframe** · `Video editor plugin + CLI + local motion graphics toolkit`  
Panel for Premiere Pro (UXP), DaVinci Resolve Studio (Workflow Integration) and the open-source editor FilmCraft that transcribes the speech in a marked in/out range locally, has an AI model plan and write scenes as HTML, CSS and GSAP compositions in one of eleven styles or a described one, shows a still per scene to approve or redo with a note, renders them locally through HyperFrames, and places the video with synthesized sound effects on new tracks above the range. Also makes captions, pause cuts and music, and the pipeline runs as a command-line tool without an editor.  
Limits: Inserts land as rendered video clips, not editable graphics; the HyperFrames project stays in the job folder. Music uses Google Lyria (about $0.08 a section, by the maintainer's figure) or ElevenLabs on your own key, as do narration and voice cloning. The panel shows a card, which can be turned off, for the maintainer's paid Kilnframe Desktop editor.  
Requires: Premiere Pro 26.2+, DaVinci Resolve Studio 21.1+ (the free Resolve does not load plugins) or FilmCraft 0.14.0+, a GPU, and Windows 10/11 or an Apple-silicon Mac. Scenes are written by Claude Code, Codex or Grok Build on your own plan, by an API key, or by a local vision model in LM Studio or Ollama. The installer adds a tray app that starts at login and updates itself; the Windows installer is not code-signed.  
Status: Version 0.7.1 (23 November 2026), one maintainer, most commits co-authored with Claude. Apache-2.0, with bundled FFmpeg under GPL and GSAP under its no-charge licence.  
Tags: CSS, HTML, GSAP, HyperFrames, Animation, Audio  
Added: 2026-12-14  
GitHub: <https://github.com/erhanmeydan/kilnframe>

**Kinmotion** · `Skill + Canvas film renderer + CLI`  
Renders short films from a plain JavaScript function that draws each frame on a 2D canvas, on the local computer. Previews any interval, makes contact sheets and checks the finished MP4. A comparison page plays two versions side by side, steps through them frame by frame and loops the part that changed.  
Limits: 2D Canvas only, whole-number frame rates and one mixed soundtrack per language.  
Requires: Node.js 22.18+. FFmpeg is installed through npm on Windows x64 and separately elsewhere.  
Status: Version 0.1.0, published 26 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10: after a change to one interval of a five-second film, sampled frames outside it were identical, and the comparison page worked in Chrome 159 and Firefox 162. A custom soundtrack was not tested.  
Tags: JavaScript, Canvas, FFmpeg, Animation  
Added: 2026-12-28  
GitHub: <https://github.com/chriskinmadelab/kinmotion>

**Lemo-Opuscar** · `Skill + procedural filmmaking toolkit`  
Library of 99 code-driven film styles across 15 categories, with demonstration films and style-specific instructions for procedural animation, Three.js, Canvas, WebGL, and Blender.  
Limits: Installer creates a shared directory outside individual projects.  
Requires: Rendering can be computationally demanding.  
Tags: Canvas, Three.js, WebGL, Blender, Animation, Procedural Generation  
Added: 2026-11-29  
GitHub: <https://github.com/lemomo-ai/lemo-opuscar>

**lottie-render** · `JavaScript library + CLI + self-hosted HTTP service`  
Converts existing Lottie animations to MP4 through frame-by-frame Chromium rendering and FFmpeg encoding, with batch processing and configurable resolution and frame rate.  
Limits: No audio or transparency in output, external asset requests are blocked, and frame-rate changes may alter duration unless resampling is selected.  
Requires: Node.js 20+, Playwright Chromium, and FFmpeg.  
Tags: JavaScript, FFmpeg, Animation  
Added: 2026-12-04  
GitHub: <https://github.com/steven-panxd/lottie-render>

**Make the Film** · `Skill`  
Renderer-independent filmmaking workflow emphasizing early tests of uncertain visual effects, a complete low-resolution workprint with synchronized sound, motion and continuity inspection, and final video checks for decoding, duration, audio synchronization, and loudness.  
Limits: Provides production guidance rather than a rendering engine.  
Requires: FFmpeg and FFprobe.  
Tags: FFmpeg, Animation, Audio  
Added: 2026-12-01  
GitHub: <https://github.com/JamesDimachkie/make-the-film>

**MakeMyClip Editor** · `Application + skill + CLI + MCP server`  
Local non-destructive video editor with transcript-based editing, captions, silence and retake removal, reframing, and editable timeline exports for DaVinci Resolve, Premiere Pro, and Final Cut Pro.  
Limits: Export fidelity not independently tested.  
Requires: Uses FFmpeg and local Whisper.cpp transcription; requires Node.js 24+.  
Status: Pre-1.0.  
Tags: FFmpeg  
Added: 2026-11-27  
GitHub: <https://github.com/MakeMyClip/editor>

**Marble Drop MV** · `Skill + procedural video rendering toolkit`  
Creates music-synchronized 3D marble-drop animations with procedural objects, editable JSON scene plans, browser previews, contact sheets, and local FFmpeg rendering. Optional Demucs processing supports vocal isolation.  
Limits: Vocal timing is approximate. Documentation is predominantly Chinese.  
Requires: Windows setup is documented.  
Tags: FFmpeg, Animation, Procedural Generation, Audio  
Added: 2026-12-04  
GitHub: <https://github.com/GordenSun/marble-drop-mv>

**MatchCut Studio** · `Skill + HTML video studio + CLI renderer`  
Makes short vertical collage films with cut-out objects, large headlines and timed transitions, delivered as one offline HTML file that holds both the film and its editing desk. The desk shows layers, motion curves, script, audio mixer and timeline, and exports MP4 in the browser or from the command line.  
Limits: Vertical 1080 × 1920 only, up to 90 seconds. Headlines, new scenes and scene timing are changed in the JSON project, followed by a rebuild. With a two-line headline, the small line above it can touch it.  
Requires: Python 3.9+ to build. MP4 export needs desktop Chrome or Edge with H.264 and AAC, and Node.js 20+ from the command line.  
Status: First released December 2026, v1.0.1. MIT; bundled fonts are OFL.  
Tested: December 2026 on Windows 10 with Chrome 159: both samples and a small project of our own were built, and the 12-second sample exported with sound.  
Tags: HTML, Canvas, Animation, Typography  
Added: 2026-12-29  
GitHub: <https://github.com/vedantdhande04/matchcut-studio>

**Motion Director** · `Skill + rendering engine`  
Generates 10–20-second animated videos with music from your own material, written as one HTML page with CSS and GSAP and rendered locally to MP4 without Remotion or a video-generation API.  
Requires: Node.js 22+, Chrome, and FFmpeg. Longer full-film skills are sold separately, and the engine sends anonymous render telemetry unless disabled.  
Status: Experimental alternative to existing motion-production workflows. The skill's licence forbids redistributing its files.  
Tags: CSS, HTML, GSAP, Animation, Audio  
Added: 2026-11-26  
GitHub: <https://github.com/hideewsj-maker/motion-skills>

**Motion2Code** · `Skill collection`  
Reconstructs motion-design video as editable looping SVG and GSAP animation, with source-frame comparison and loop validation. Evaluate alongside reanimate and HyperFrames.  
Tags: SVG, GSAP, Animation, Reference Reconstruction  
Added: 2026-11-26  
GitHub: <https://github.com/lovisdotio/motion2code>

**Motionboard** · `Skill + Claude plugin + motion recipe library`  
Library of 120 launch-film shots (match cuts, logo and product reveals, kinetic type, transitions, retro effects), each recreated as an editable ten-second HyperFrames project in HTML, CSS and GSAP with a spec of beat times and easings, and linked to the commercial film moments it is modelled on. The agent swaps in the user's brand and interface while keeping the motion, renders MP4, ports the timeline to a website, or joins several shots into a launch film cut to the beat of bundled music.  
Limits: Side-by-side comparisons with the original films are on the website only.  
Requires: Node.js 22+, FFmpeg and network access at use time, since recipe sources, GSAP and fonts are downloaded.  
Status: Single maintainer, refocused as Motionboard at the end of October 2026, with most commits co-authored by Claude. MIT, with CC BY 4.0 music that needs a credit line; five sample photographs carry no stated source or licence.  
Tags: CSS, HTML, GSAP, HyperFrames, FFmpeg, Animation, Audio  
Added: 2026-12-12  
GitHub: <https://github.com/krisyangdev/motionboard>

**motlab** · `Video rendering engine + CLI + skill collection + visual review studio`  
Deterministic Canvas-based video production with time-addressable scene rendering, frame-specific visual annotations, time-range feedback, project versions, WebCodecs encoding, and MP4 or transparent ProRes 4444 exports.  
Limits: Published speed comparisons are maintainer-reported for a single composition, and rendering reliability remains untested.  
Requires: Node.js 24+, Chromium, and FFmpeg; some workflows require Python or Blender.  
Tags: JavaScript, Canvas, FFmpeg, Animation, Visual Effects, Audio  
Added: 2026-12-05  
GitHub: <https://github.com/staryone/motlab>

**NaturalGaze** · `Python library + Blender integration + JSON CLI + skill`  
Animates the eyes and head of a 3D character from where it should look: gaze stabilisation with VOR-like counter-rotation during head turns and movement, coordinated gaze shifts with saccades and a variable head contribution, head-free smooth pursuit with catch-up saccades, vergence between near and far targets, and optional strabismus. Can apply only the eye directions to keep an existing head performance. Bakes onto Blender rigs; other hosts pipe a JSON scene through the command line. The agent skill covers binding a rig and directing attention across cuts, and the model notes cite the eye-movement research behind each choice.  
Limits: Vertical misalignment, ocular torsion, accommodation, lid rigging and microsaccades are outside the model, and it does not choose what to look at.  
Requires: Python 3.10+ with no other dependencies; Blender for rig baking.  
Status: Published 18 December 2026 as a single commit by one maintainer (v0.3.0). MIT.  
Tested: December 2026 on Windows 10 with Python 3.13: the README example (481 poses, no problems reported) and all 56 unit tests passed. The Blender integration was not run.  
Tags: Python, Blender, Animation, Procedural Generation  
Added: 2026-12-19  
GitHub: <https://github.com/AdamPallus/NaturalGaze>

**Nemo Kit** · `Blender add-on`  
Turns Blender into a layer-based motion graphics tool in the manner of After Effects, with compositions, layers, text animated by letter, word or line, effects, JavaScript expressions and 2D drawing. Everything is stored as ordinary Blender objects and curves, so files also open and render without the add-on.  
Limits: After Effects scripts (`.jsx`) are only partly supported. Code comments are in French.  
Requires: Blender 5.2+ on Windows or Linux (64-bit Intel or AMD), or a Mac with Apple silicon.  
Status: Version 0.8.1, published December 2026 by a single maintainer. GPL-3.0 or later.  
Tested: December 2026 on Windows 10 with Blender 5.3.1: a scripted text animation rendered correctly, and one of its frames was rendered again with the add-on removed. The interface was not tested by hand.  
Tags: Blender, Animation  
Added: 2026-12-25  
GitHub: <https://github.com/mysteropodes/nemo-for-blender>

**OpenFilm** · `Desktop application + video rendering framework + agent skills`  
Editable HTML-based film scenes with time-dependent frame rendering, native browser graphics, timeline editing, annotations, subtitles, colour grading, and manual adjustments stored separately from generated scene code.  
Limits: Claude Max compatibility and editing round-trip reliability remain unverified.  
Requires: Windows and macOS applications are documented. External media-generation services may incur costs.  
Tags: CSS, HTML, SVG, Canvas, Three.js, WebGL, Animation  
Added: 2026-12-03  
GitHub: <https://github.com/openfilm/openfilm>

**OpenMotion** · `Application + MCP server + skill collection`  
Open-source, agent-assisted motion-design studio for turning reference videos into editable motion graphics and exporting finished videos. Scenes are HTML, CSS, and GSAP compositions on a pinned HyperFrames engine, edited in the studio or by an agent through MCP (hosted or local), and HyperFrames projects can be imported.  
Requires: Image, video, music, and voice generation is optional and billed to your own provider accounts; source installs need Node.js 22.18+, Chromium, and FFmpeg, and desktop apps are available for macOS and Windows.  
Tags: CSS, HTML, GSAP, HyperFrames, Animation, Reference Reconstruction  
Added: 2026-11-20  
GitHub: <https://github.com/nexu-io/openmotion>

**Opus Video Skills** · `Skill collection + procedural video rendering engines`  
Two code-driven video workflows for painted watercolour and ink animation using p5.js and p5.brush, and kinetic typography, particles, Three.js scenes, and procedural audio. Includes reusable renderers, storyboards, examples, and frame checks.  
Requires: Node.js, Chrome, and FFmpeg; painted rendering can be slow without GPU acceleration.  
Tags: Canvas, Three.js, FFmpeg, Animation, Typography, Procedural Generation, Generative Art, Audio  
Added: 2026-11-30  
GitHub: <https://github.com/tuzhechen2005/opus-video-skills>

**OrenCut** · `Motion component library + skill`  
Collection of 33 silent motion-design clips built with Remotion, with a browser studio for adding titles, ZIP downloads, and in-browser MP4 export.  
Limits: The original Remotion scenes open only with the maintainer's source assets. Predominantly Chinese documentation.  
Requires: The studio and skill need no Remotion install.  
Status: Third-party assets retain their own licensing conditions.  
Tags: Remotion, Animation  
Added: 2026-11-29  
GitHub: <https://github.com/OrenFang/orencut>

**OrkasVideoStudio** · `CLI + MCP server + skill collection + browser editor`  
Agent-driven video production from existing footage and HTML/CSS motion graphics, with local transcription, editable scene timelines, captions, narration fitting, audio mixing and checked MP4 delivery, rendered through HyperFrames and FFmpeg; also built into the Orkas desktop app.  
Limits: Every change re-renders the full video, and caption edits do not re-voice narration.  
Requires: Editing, motion graphics, captions and transcription need no API keys; image, video and speech generation use your own provider accounts and ask before each paid request. Installs from source (Node.js 22+, pnpm, FFmpeg).  
Tags: CSS, HTML, HyperFrames, FFmpeg, Animation, Audio  
Added: 2026-12-03  
GitHub: <https://github.com/Orkas-AI/Orkas-VideoStudio>

**Paper Vinyl** · `Skill + Three.js rendering toolkit`  
Creates music-synchronized miniature worlds on rotating vinyl records with Three.js, unfolding terrain, buildings, and props as the record turns, with browser preview, frame sampling, and export of the film with sound.  
Limits: Predominantly Chinese documentation.  
Requires: Python 3.10+, Chromium with WebGL 2, and FFmpeg with FFprobe.  
Tags: Three.js, Animation, Audio  
Added: 2026-11-29  
GitHub: <https://github.com/Rain-dust/paper-vinyl>

**raea** · `Rendering engine + CLI + MCP server + skill`  
Makes videos, motion graphics, 3D scenes and browser games from TypeScript code, written with Solid and Three.js and rendered on your own graphics card. One scene can be rendered in several versions and sizes at once, checked for faults, and reviewed in the browser. An optional ray-traced mode gives more realistic light and removes noise.  
Limits: Version 0.3 is a complete rewrite: projects made for the earlier React version do not run, and the desktop application, Blender import and playable-ad export exist only in 0.2. Ray tracing is slow without a recent graphics card, and on Linux it does not yet use NVIDIA cards.  
Requires: Windows 10 or 11, a Mac with Apple silicon, or 64-bit Linux. Cloud and paid AI models are optional and need your own keys.  
Status: Developed since October 2026, v0.3.1. FSL-1.1: free to use, also commercially, but not to build a competing product; each version becomes Apache 2.0 after two years.  
Tested: December 2026 on Windows 10 with an older NVIDIA MX450: a sample film of 96 frames took about four and a half seconds after the first start, and four versions of our own scene took twelve. Ray tracing worked at about five seconds per frame. The review page was not tested.  
Tags: TypeScript, Three.js, WebGPU, Animation, Games  
Added: 2026-11-29  
GitHub: <https://github.com/shinyobjectz/raea>

**reelreader** · `Skill + JavaScript CLI + agent plugins`  
Local video analysis with contact sheets, slit-scan timelines, hard-cut and dissolve detection, camera-move, colour, palette and composition measurements, editing pace and cuts on the beat, frame-cadence faults, speech, music and loudness analysis, and comparison against a reference or an earlier version. Optional TransNet V2 cut detection runs in JavaScript and WebAssembly with 30 MB of MIT weights downloaded on first use. The agent describes content from the sheets.  
Limits: The report card is calibrated on two liquid light shows and is not a quality score.  
Requires: Small face-detection models download on the first run unless disabled. Node.js 20+ and FFmpeg; links need yt-dlp, YouTube refuses cloud and datacenter connections, and Vimeo is not supported. No paid API.  
Status: Early-stage single-maintainer project.  
Tags: FFmpeg, Audio  
Added: 2026-12-07  
GitHub: <https://github.com/jstevoh/reelreader>

**Remotion Skills** · `Skill collection`  
Official agent skills for React-based video production, including compositions, animation, captions, audio, previews, and rendering.  
Status: Remotion requires a paid company licence for for-profit organisations with more than three employees.  
Tags: Remotion, React, Animation, Audio  
Added: 2026-11-20  
GitHub: <https://github.com/remotion-dev/skills>

**Riffsheet** · `Skill + local Python video-analysis toolkit`  
Analyzes short videos through shot-boundary detection, editing rhythm, caption and speech timing, audio measurements, and visual and narrative interpretation.  
Limits: Distinguish measured properties from subjective interpretation.  
Requires: Python 3.9+ and FFmpeg 7+; optional local faster-whisper for transcription.  
Tags: Python, Audio  
Added: 2026-11-30  
GitHub: <https://github.com/riffkit/riffsheet>

**riso-windowseat** · `Skill collection + procedural risograph films + rendering toolkit`  
Nine procedural risograph films and three print series, each a single HTML file drawn in Canvas 2D with a Web Audio score and no libraries, fonts or network requests; sampled scores embed their recordings, so some files run to several megabytes. Three Claude Code skills, craft notes and interactive studies cover simulated ink plates with halftone screens, misregistration and knockouts, procedural drawing, seekable deterministic animation and scoring synchronised to the picture. A Node.js toolkit drives Chromium and Firefox through Playwright to check frame determinism, measure loudness and encode MP4s with FFmpeg.  
Limits: The skills and tools assume this repository's layout.  
Status: MIT, except Window Seat's CC BY 3.0 piano recordings and Eclosion's CC BY-SA 4.0 wing geometry. Single-maintainer project completed in October 2026.  
Tags: JavaScript, HTML, Canvas, FFmpeg, Animation, Illustration, Procedural Generation, Generative Art, Audio  
Added: 2026-12-10  
GitHub: <https://github.com/sevenevesai/riso-windowseat>

**Shaderera** · `TypeScript video toolkit + CLI + MCP server`  
Makes video from code in which a film is a function from time to a frame, drawn with Canvas 2D, Three.js, raw WebGPU, a DOM page or footage. Before rendering it draws the same moments in two orders and compares pixels, naming the time at which a film depends on earlier frames or on chance. Renders H.264 or ProRes through FFmpeg, produces stills and contact sheets for an agent to inspect, reviews text fit, blank frames and safe areas, and prepares delivery versions per placement.  
Limits: Large install, about 700 MB of packages. The local studio page sends usage counts unless telemetry is turned off. Sharing uses the maintainers' hosted service and is optional.  
Requires: Node.js 24+ and FFmpeg; Chrome for DOM pages and in-page WebGPU.  
Status: Developed since October 2026, version 0.6. MIT; the name and logo are trademarks.  
Tested: December 2026 on Windows 10 with a Canvas 2D film: the check passed a deterministic version and failed two broken ones, and two renders were byte-identical. Three.js, DOM and delivery were not run.  
Tags: TypeScript, Canvas, Three.js, WebGPU, FFmpeg, Animation  
Added: 2026-12-24  
GitHub: <https://github.com/shaderera/shaderera>

**ShotDepth** · `3D application + Python CLI + MCP server`  
Local 3D cinematic previsualization for scene composition and camera placement; exports depth maps, object masks, camera geometry, and animated control sequences for ComfyUI.  
Limits: Early experiments demonstrate composition adherence, not general video-quality improvements; does not generate video itself.  
Requires: Portable Windows x64 build available.  
Added: 2026-11-29  
GitHub: <https://github.com/MlTt-Z/ShotDepth>

**Stageshow** · `Skill`  
Creates stylized product-interface illustrations and animated feature demonstrations with reusable React-based compositions, cursor animation, examples, and recording tools.  
Tags: React, Animation, Illustration  
Added: 2026-11-26  
GitHub: <https://github.com/benjitaylor/skills>

**Stickman Video Director** · `Skill + rendering toolkit`  
Produces illustrated narrative and explanatory videos with storyboard approval, local code rendering, per-shot caching, targeted revisions, narration, and captions.  
Requires: Demonstrated workflows depend on image-generation and voice tools.  
Tags: Animation, Illustration, Explainers  
Added: 2026-11-27  
GitHub: <https://github.com/doorlessai/stickman-video-director>

**TiXL** · `Desktop application + realtime motion graphics toolkit`  
Open-source node-based tool, formerly Tooll3, for realtime motion graphics and audio-reactive visuals, combining procedural operator graphs, keyframe timelines, HLSL fragment and compute shaders, physically based rendering, MIDI, OSC and video input, and C# operators, with export as standalone executables.  
Requires: Version 4.4 (December 2026) renders through Vulkan and runs natively on Linux (x86-64, preview) and Apple Silicon macOS 14+ (early preview); Windows 10/11 remains the main platform, and geometry shaders, Spout, screen capture, H.264 export and executable export are missing or partial elsewhere.  
Status: MIT; one bundled example font is free for personal use only, NDI needs a separately installed runtime, and the Ableton Link extension is GPL-2.0.  
Tags: Shaders, Animation, Procedural Generation, Visual Effects, Audio  
Added: 2026-12-11  
GitHub: <https://github.com/tixl3d/tixl>

**True Story Video** · `Skill + Python media checkers`  
Agent workflow for short factual films built on primary sources: open on a question the picture answers, record the locator, reuse terms and credit for each pivotal shot, write a timed treatment pairing narration with its source, label reconstructions when they first appear, and deliver the MP4 beside an editable ZIP with a clean picture, mix and stems, SRT captions, shot list, sources, credits and an assembly guide. Two Python scripts use FFmpeg to fully decode a film, check size, duration, frame cadence, audio timestamp gaps and SRT timing, extract marked review frames, and test an edit ZIP against its master (the master's SHA-256, ZIP integrity, required files, matching picture timing and the length and non-silence of each audio layer).  
Limits: Sourcing, labelling and rights are instructions, not checks, and the scripts do not judge facts or whether stems match the mix. Includes no renderer or voice; the showcase films use ElevenLabs narration and one AI-generated close-up.  
Requires: Python 3.8+ and FFmpeg; tests run on Windows, macOS and Linux.  
Status: MIT; example films include CC BY and NASA images credited in their source notes. Single-maintainer project first released December 2026.  
Tags: FFmpeg, Explainers  
Added: 2026-12-11  
GitHub: <https://github.com/EH-bitcoin/true-story-video>

**UI Perspective Shots** · `Skill + JavaScript rendering toolkit`  
Creates cinematic stills and videos from existing web interfaces using their HTML, CSS, and fonts, with perspective transforms, camera motion, lighting, depth of field, and deterministic rendering. Includes reference-motion measurement and H.264 export. Avoid capturing sensitive client data.  
Requires: Node.js 18+, Chrome, Playwright, Python, and FFmpeg.  
Tags: CSS, HTML, Animation, Visual Effects  
Added: 2026-11-30  
GitHub: <https://github.com/pritamux/ui-perspective-shots>

**ultrafast** · `GPU rendering engine + CLI + MCP server + skill`  
Local code-driven video engine compiling editable JSON scene documents into Metal or Vulkan GPU operations without a browser renderer. Supports shaders, 3D geometry, animated typography, footage, compositing, and frame inspection.  
Limits: Published rendering benchmarks are hardware-specific.  
Requires: A compatible GPU. Native installation is documented for Apple silicon and Linux.  
Tags: Shaders, Animation, Typography, Visual Effects  
Added: 2026-12-01  
GitHub: <https://github.com/ultrafastmov/ultrafast>

**v2** · `CLI + local video review interface`  
Version management for agent-produced videos, preserving prompts, source, assets, and rendered outputs with side-by-side comparisons and timestamped feedback.  
Requires: Git and FFmpeg; native Windows support is not established. Online sharing is optional.  
Added: 2026-11-29  
GitHub: <https://github.com/agentnativeinc/v2>

**Video Explainer** · `Skill + rendering pipeline`  
Creates narrated explainer videos from documents, websites, and codebases using HyperFrames, motion, illustration, and Three.js rendering engines, frame-level review, and automated quality checks. Voice-over is optional: local Kokoro, Gemini TTS with a billed API key, your own recording, or none; music and sound effects are synthesized locally or made with Gemini Lyria.  
Requires: Node.js 22+, Python 3.10+, and FFmpeg; multi-agent review may be resource-intensive.  
Tags: Three.js, HyperFrames, Animation, Illustration, Audio, Explainers  
Added: 2026-11-27  
GitHub: <https://github.com/petergyang/video-explainer>

**Video Shotcraft** · `Skill`  
Guides creation of cinematic, editable Remotion product videos using shot recipes, motion previews, beat synchronization, and sound design.  
Status: Remotion requires a paid company licence for for-profit organisations with more than three employees.  
Tags: Remotion, React, Animation, Audio  
Added: 2026-11-20  
GitHub: <https://github.com/Vincentwei1021/video-shotcraft>

**Video Talkcraft** · `Skill + Remotion toolkit + timeline editor`  
Narration-driven explanatory video production with motion recipes, word-level audio synchronization, camera choreography, selective shot rendering, frozen-frame detection, and contact sheets. Works from a finished voice-over (any TTS or recording), with optional Fish Audio generation through an API key.  
Requires: Node.js, Python, FFmpeg, and speech-alignment dependencies.  
Status: PolyForm Noncommercial licence: commercial use of the tool needs the author's permission. Remotion requires a paid company licence for for-profit organisations with more than three employees.  
Tags: Remotion, React, Animation, Audio, Explainers  
Added: 2026-11-30  
GitHub: <https://github.com/Vincentwei1021/video-talkcraft>

**Vork** · `GPU rendering engine + CLI + skill`  
Rust-based Vulkan and Metal rendering engine for editable JSON scenes, particles, path tracing, typography, footage compositing, and GPU previews.  
Limits: Published performance comparisons use differing rendering settings and remain independently unverified.  
Requires: Native Windows support is documented for compatible NVIDIA GPUs.  
Status: Source-available and free during the research preview.  
Tags: Shaders, Animation, Visual Effects  
Added: 2026-12-04  
GitHub: <https://github.com/voyager-so/vork>


## Audio & Sound Design

**audio (audiojs)** · `JavaScript library + CLI + MCP server + skill`  
Loads, edits, cleans up, analyses and plays sound in browsers and Node.js without FFmpeg. Edits are non-destructive and can be undone, and cover trimming, fades, equalisation, noise and hum removal, time stretching and pitch shifting. It also sets loudness for podcast, Spotify, broadcast or audiobook delivery and checks a file against those specifications.  
Limits: In version 2.20.0 the command line, and with it the MCP server and the skill, does not start on Windows: it exits without a message. The library itself works there. Key detection and `clip()` can fail unless the file has finished loading first.  
Requires: Node.js 18+ or a current browser.  
Status: On GitHub since 2016 and in active development, mainly by one maintainer. The library is MIT, but installing it also brings in GPL decoders for AAC/M4A, AC-3 and DTS, and key and chord detection need further GPL packages; check this before use in closed-source products.  
Tested: December 2026 on Windows 10 with version 2.20.0 and Node.js 24: podcast loudness, time stretching and pitch shifting were accurate when measured separately, and hiss was reduced by about 15 dB. Loudness, pitch and M4A decoding also worked in Chrome 159 and Firefox 162. The AI-based plugins, recording and live playback were not tested.  
Tags: JavaScript, Audio  
Added: 2026-12-25  
GitHub: <https://github.com/audiojs/audio>

**Audio as Code** · `Python framework + CLI + skill`  
Local programmable music synthesis with structured scores, 70 instrument entries, and WAV, MIDI, and JSON exports.  
Limits: Procedural instrument models do not establish realistic acoustic reproduction.  
Requires: Supports project-local Python environments on Windows.  
Tags: Python, Procedural Generation, Audio  
Added: 2026-11-30  
GitHub: <https://github.com/joaoCarvalho1000/audio-as-code>

**Audio Creator Skill** · `Skill + JavaScript synthesizer`  
Produces instrumental music from structured JSON scores and editable synthesizer patches, with 24 instruments, eight musical styles, track effects, deterministic WAV rendering, and a local browser studio.  
Limits: Musical quality requires listening tests.  
Requires: No runtime npm dependencies.  
Tags: JavaScript, Procedural Generation, Audio  
Added: 2026-11-27  
GitHub: <https://github.com/hec-ovi/audio-creator-skill>

**Earshot** · `CLI + agent skills + Claude plugin`  
Local sound-design and audio-analysis toolkit combining procedural synthesis with sound designs derived from public-domain recordings, including acoustic measurements, classification, texture synthesis, soundtrack assembly, and mastering.  
Limits: Finite sound catalogue; does not generate speech, singing, or complete melodies. Complex mixes and subjective quality require listening tests.  
Tags: Procedural Generation, Audio  
Added: 2026-12-01  
GitHub: <https://github.com/Leonxlnx/earshot>

**Firing Order** · `C++ sound simulator + CLI`  
Simulates the sound of 34 combustion engines, from a V8 to a radial aircraft engine, by calculating cylinder pressure, valves, crankshaft and pressure waves in the exhaust. Drive the engines live in the terminal, render them to WAV from outside, the engine bay or the cabin, or include the single source file in a C++ program. New engines are defined with numbers such as firing order and pipe length.  
Limits: Simplified physics that aims for believable sound, not engineering accuracy. No browser version.  
Requires: Windows, macOS or Linux; ready-made programs are provided.  
Status: First released December 2026, v1.5.0, single maintainer; written with Claude. MIT.  
Tested: December 2026 on Windows 10: all 34 engines passed the built-in test, and four were rendered to WAV with clearly different spectra. The sound was measured, not judged by ear.  
Tags: Procedural Generation, Physics, Audio  
Added: 2026-12-30  
GitHub: <https://github.com/Meenic/firing-order>

**music-skill** · `Skill + Python music-production toolkit + CLI + agent plugins`  
Agent skill and Python toolkit in which the agent writes every note of an instrumental piece as an editable JSON project, often from a Python composition script, and renders it locally with no generation model or paid API. Parts play from 31 optional SoundFont banks through FluidSynth, built-in NumPy synthesizers and Surge XT; since 0.14, also SFZ instruments via sfizz and your own VST3 plugins hosted with pedalboard. Mixing runs through FFmpeg buses, generated reverbs and a true-peak limiter to a loudness target, with MIDI, stems, game loops with loop points, per-part re-rendering, score review, audio measurements, version comparison and sound auditioning.  
Limits: Measurements do not replace listening.  
Requires: Python 3.10+, NumPy, FluidSynth and FFmpeg; all banks are about 3.6 GB to download and 8 GB installed (a lite tier is smaller). VST3 is tested on Windows only.  
Status: MIT, with GPL-3.0-or-later plugin hosts. Early single-maintainer project.  
Tags: Python, Procedural Generation, Audio  
Added: 2026-12-09  
GitHub: <https://github.com/owoevan-dev/music-skill>

**plinkfx** · `Skill + JavaScript library + CLI + MCP server`  
Procedural sound-effects engine with 180 CC0 sound recipes, a lightweight Web Audio player, offline WAV/OGG rendering, and audio-analysis utilities for loudness, clipping, duration, and frequency characteristics.  
Requires: No external generation API required.  
Tags: JavaScript, Procedural Generation, Audio  
Added: 2026-11-27  
GitHub: <https://github.com/maximilianfeix/plinkfx>

**ruido** · `TypeScript library`  
Interaction sounds for websites, synthesised live with Web Audio instead of audio files: eleven cues (tap, type, select, toggle, open, close, success, warning, error, notify, loading) in three themes (glass, wood and FM synth), each a stack of tones, FM voices, filtered noise and struck modal objects with its own envelope, filter and pan. Emphasis rearranges a cue rather than only changing its volume, a cue can be held while work runs, and elements can be bound through data attributes. Layers, effects and themes use the same open API as the built-ins, any cue renders offline to an AudioBuffer, and small adapters cover React, Vue and Svelte.  
Limits: Matching themes by measured loudness is the maintainer's claim.  
Requires: A browser with Web Audio; no runtime dependencies.  
Status: Published 18 December 2026 by one maintainer (0.2.0 on npm). MIT.  
Tested: December 2026 on Windows 10 in Chromium: the npm release rendered all 33 cue and theme combinations offline without silence or clipping, and subtle, normal and strong emphasis came out progressively louder.  
Tags: JavaScript, TypeScript, Procedural Generation, Audio  
Added: 2026-12-20  
GitHub: <https://github.com/AnaArsonist/ruido>

**Undertone** · `TypeScript library`  
Programmable sound and music for games and apps in TypeScript: patterns with exact rational timing, mini-notation and euclidean rhythms, scales, chords and seeded random signals drive polyphonic oscillator, noise and FM synthesis with envelopes, filters, effects and bring-your-own samples. Plays through Web Audio with stereo panning and up to 7.1 speaker placement, and renders offline to WAV (through an OfflineAudioContext, or a supplied context outside the browser).  
Limits: Automated tests compare node graphs and renders, which the maintainer reports were not listened to.  
Status: The published npm release (0.3.0) is pure TypeScript; an unreleased 0.4 rebuilds it over a Rust core compiled to WebAssembly. Early-stage single-maintainer project.  
Tags: JavaScript, TypeScript, Procedural Generation, Audio  
Added: 2026-12-08  
GitHub: <https://github.com/liminal-hq/undertone>


**Walzer** · `JavaScript music library + browser editor + Rust engine`  
Songs written as short JavaScript modules, with mini-notation strings for notes and plain method calls for scales, chord voicings, sampled and synthesised instruments, filters, reverb and sidechain ducking, compiled to a portable JSON score that one Rust engine plays, as WebAssembly in an AudioWorklet or natively as a Rust crate, C library or CLI that renders WAV. Bundles CC0, Unlicense and MIT samples, including a grand piano, orchestral percussion and a drum kit; opt-in community packs without a verified licence are never bundled and trigger warnings on export. Songs loop seamlessly, with an intensity control that fades layers in for games and apps; the browser editor applies edits at the next bar.  
Status: Created December 2026 and developed with AI coding agents; the language and notation may still change. MIT.  
Tags: JavaScript, Rust, Audio  
Added: 2026-12-13  
GitHub: <https://github.com/DominikScholz/walzer>

**Web Audio Studio** · `Browser application`  
Browser playground for native Web Audio API code: write JavaScript, with AudioWorklet processors in their own tabs, and it draws the audio graph the code builds. Every AudioParam becomes a live knob, modulation shows as dashed connections, nodes can be bypassed, and an analyser can be inserted on any connection to show its waveform or spectrum. About 25 templates cover synthesis, effects, 3D panning, microphone input and worklets; patches can be shared by link.  
Limits: Closed source and hosted only, with no published terms or licence. Shared patches are stored on its server. The app loads PostHog analytics, including its session-recording script, which its privacy policy does not mention.  
Status: By Alex Griss; public since at least March 2026. Free, without an account.  
Tags: JavaScript, Audio, Debugging  
Added: 2026-12-16  
Website: <https://webaudio.studio/>

## Web Animation & Interactive Experiences

**Agentic Gamedev Skills** · `Skill collection + game development and verification resources`  
37 skills covering game concepts, procedural audio, visual feedback, interaction quality, and gameplay verification. Game-feel guidance separates visual deformation from collision geometry and preserves input responsiveness; balance workflows combine reproducible telemetry with human playtesting.  
Limits: Effectiveness remains independently unverified.  
Requires: Some skills target Godot or crisp-game-lib.  
Tags: Animation, Audio, Games, Testing  
Added: 2026-12-05  
GitHub: <https://github.com/abagames/agentic-gamedev-skills>

**Animation Handbook** · `Interactive reference library + reusable source code`  
Collection of 176 interactive animation techniques implemented in native HTML, CSS, and JavaScript, with adjustable parameters, implementation explanations, and reusable examples. Covers scroll effects, typography, transitions, micro-interactions, backgrounds, and 3D effects.  
Limits: Browser compatibility, accessibility, and performance require individual checks.  
Requires: No mandatory framework or build process.  
Tags: JavaScript, CSS, HTML, Animation, Typography, Visual Effects  
Added: 2026-12-05  
GitHub: <https://github.com/matinmonshizadeh/animation-handbook>

**Animation Principles** · `Skill collection`  
Applies the twelve classical animation principles to code-driven motion, including anticipation, arcs, timing, weight, follow-through, and overlapping action. Version 2 adds six skills for web, mobile, video and game motion. One of them, `motion-audit`, plays a web animation frame by frame and reports how far, how long and how evenly things move, and whether reduced motion is respected.  
Limits: Guidance and checking rather than a rendering engine.  
Requires: Node.js 22+ and Chrome or Chromium for `motion-audit`.  
Status: Version 2.0.0, 31 December 2026; the 144 earlier skills are still included. MIT.  
Tested: December 2026 on Windows 10: `motion-audit` measured a sliding menu correctly, and reported its constant speed and that it ignored reduced motion. The other skills were not run.  
Tags: Animation  
Added: 2026-11-29  
GitHub: <https://github.com/dylantarre/animation-principles>

**Animaxxing Skills** · `Skill collection`  
GSAP skills for the parts of page animation that tend to break: the state before first paint, exits and page transitions, back and forward navigation, a script that fails to load, reduced motion and cleanup. There are versions for plain HTML sites, Next.js, Astro, SvelteKit, Nuxt, React Router and TanStack Router, alongside framework-free TypeScript recipes for text, scroll, layout and hover effects, and WebGL image effects built on OGL.  
Limits: Meant to sit on top of the official GSAP Skills, which cover the GSAP API. The style skill carries the author's own art direction.  
Status: Single maintainer; last updated October 2026. MIT. Browser tests are kept in a separate repository.  
Tags: TypeScript, WebGL, GSAP, Animation  
Added: 2026-12-23  
GitHub: <https://github.com/johnpolacek/animaxxing-skills>

**Aura Clash UI** · `JavaScript library + Web Components`  
Twelve native Web Components with real-time WebGL2 shader and particle effects inspired by fighting games, distributed as individual ES modules without runtime dependencies or a mandatory build process.  
Limits: GPU performance and accessibility require testing.  
Tags: JavaScript, Web Components, WebGL, Shaders, Animation, Visual Effects  
Added: 2026-11-30  
GitHub: <https://github.com/finktheartist/aura-clash-ui>

**Awesome Gamedev Agent Skills** · `Skill collection`  
79 engine-specific and general game-development skills with a router, for Godot, Unity, Unreal, Roblox, Three.js, Phaser, and other engines, covering procedural generation, physics, collisions, asset pipelines, and performance; select relevant skills rather than installing the entire collection.  
Tags: Three.js, Procedural Generation, Physics, Games, Performance  
Added: 2026-11-26  
GitHub: <https://github.com/gamedev-skills/awesome-gamedev-agent-skills>

**Bloub** · `JavaScript library + framework components`  
Animated SVG characters for chat assistants and interface states, in a flat style and a furry "plush" style. Fourteen shapes take any colour and an expression, follow the pointer, and change state for thinking, alerts or notifications. Works from plain HTML attributes or JavaScript, with packages for React, Vue, Solid and Svelte, and can render on the server.  
Limits: Version 3 is a release candidate. Plush characters use bundled image textures that have to be served with the page.  
Status: Published December 2026 (3.0.0-rc.2). MIT.  
Tested: December 2026 in Chrome 159 and Firefox 162 on Windows 10, with the plain JavaScript package on an HTML page. The framework packages were not tested.  
Tags: JavaScript, SVG, Animation  
Added: 2026-12-25  
GitHub: <https://github.com/meowsora/bloub>

**Canvas UI** · `Component collection + MCP server`  
About 40 visual effects for websites, such as rain, liquid, cloth, glass and chrome objects. Many run over live HTML, so text and links under the effect keep working. Each comes as source code for React, Vue, Svelte, Solid, Preact or plain JavaScript, in WebGL and WebGPU versions.  
Limits: Effects over live HTML need HTML-in-canvas, on by default from Chrome 157. Other browsers show a simpler overlay or plain HTML.  
Requires: Installed with the shadcn CLI or copied by hand. Object effects need Three.js.  
Status: Developed since July 2026. MIT with Commons Clause: free in commercial projects, but the components may not be sold or redistributed.  
Tested: December 2026 on Windows 10: the plain JavaScript rain and liquid effects ran over a test page in Chrome 159. In an older Chromium the rain was only flat grey shapes.  
Tags: JavaScript, TypeScript, Three.js, WebGL, WebGPU, Shaders, React, Animation, Visual Effects  
Added: 2026-12-30  
GitHub: <https://github.com/DavidHDev/canvas-ui>

**CharAI** · `JavaScript animation engine + Web Component + skill`  
2D character animation engine in which a person or animal is a small data file on a skeletal rig and a `.char` script directs it: walks and runs with moods, gestures, speech with lip sync, hugs and other two-character actions, props, and hair and cloth that settle after movement. New actions are short key-pose files. Seeking is deterministic, and checkers catch script, skin and action errors. Renders in a page through the `<char-stage>` Web Component, or to MP4, transparent WebM, ProRes, PNG frames or animated SVG. On Windows, a tool makes a voice track with system speech.  
Limits: Side view only, characters only (no scenery or 3D). The Remotion, HyperFrames and GSAP snippets are untested. Token and time savings are single runs reported by the maintainer, including one comparison it lost.  
Requires: Node.js 18+. Chrome or Edge to render frames, and FFmpeg for MP4.  
Status: Single maintainer since 25 November 2026 (v1.1.0, 14 December). Apache-2.0.  
Tags: JavaScript, SVG, Web Components, Animation, Illustration  
Added: 2026-12-15  
GitHub: <https://github.com/riponcm/CharAI>

**COBE** · `JavaScript library`  
Dependency-free WebGL globe with a dotted world map, markers and arcs between coordinates, and a flatten value that unrolls it into a flat map. Each marker and arc can expose a CSS anchor and a visibility variable, so HTML labels follow it and hide behind the globe; this needs CSS Anchor Positioning (Chrome and Edge 125+, Firefox 147+, Safari 26+), with no built-in fallback. Motion comes from your own animation loop updating rotation, arc progress or flatten. About 7 KB gzipped.  
Limits: The README's quick start still shows the onRender callback removed in version 2. The land map is a fixed low-resolution texture, with no country shapes or GeoJSON.  
Requires: WebGL 2 with a WebGL 1 fallback.  
Status: Single main maintainer since 2021. MIT, with the land texture credited to a CC BY-SA/GFDL Wikimedia Commons map.  
Tags: JavaScript, CSS, WebGL, Animation, Data Visualization, Maps  
Added: 2026-12-12  
GitHub: <https://github.com/shuding/cobe>

**Dolly** · `CSS library`  
Scroll animations in plain CSS, without JavaScript: 34 camera-style moves and 13 exits, each set with one `data-dolly` attribute and tuned with custom properties. Runs on native scroll and view timelines. Content is hidden only inside keyframes, so a browser without scroll timelines, or a visitor who prefers reduced motion, sees the whole page.  
Requires: By its documentation, Chrome or Edge 115+, Safari 26+ or Firefox 159+ for the motion.  
Status: Version 0.4.1; last updated in October 2026. MIT.  
Tested: December 2026 in Chrome 159: the moves page ran on native view and scroll timelines. Firefox and Safari were not tested.  
Tags: CSS, Animation  
Added: 2026-12-24  
GitHub: <https://github.com/eakbulut/dolly>

**Dragology** · `TypeScript library + interactive demo gallery`  
Research library for declarative drag-and-drop in SVG: an interface is a React function from state to SVG, and each draggable element declares the states it can move between; the library interpolates the rendering during the drag, snaps on drop and animates transitions, with operators for discrete choices, continuous parameters solved by numerical optimisation, snapping, drop targets and chaining. Over 100 demos range from sliders and reorderable lists to knots, permutations and diagrams that prove by dragging. Accompanies the UIST 2026 paper "Declarative Dragging".  
Limits: Documentation is limited to the paper, the demos and a guide the maintainers say is LLM-written.  
Requires: React 18 or 19.  
Status: Pre-1.0.  
Tags: TypeScript, SVG, React, Interface Design  
Added: 2026-12-10  
GitHub: <https://github.com/declarative-dragging/dragology>

**Effect Atlas** · `Interactive reference library + reusable source code`  
Library of interactive web motion examples with implementation code and agent-oriented reproduction instructions, covering cursor interactions, scroll transitions, image distortion, typography, masking, and galleries.  
Status: Source-available rather than open source; commercial client use is permitted subject to license conditions, including copyright notices and restrictions on standalone resale or substantial mirroring.  
Tags: JavaScript, CSS, HTML, Animation, Visual Effects  
Added: 2026-12-02  
Website: <https://effectatlas.com/>

**Emil Kowalski Design Engineering Skills** · `Skill collection`  
Focused design-engineering guidance for reviewing, improving, removing, and choreographing animations, diagnosing animation performance, and handling gestures. Select framework-independent guidance where appropriate.  
Tags: Animation, Interface Design, Performance  
Added: 2026-11-29  
GitHub: <https://github.com/emilkowalski/skills>

**Eteru ThreeJS VFX** · `Browser editor + Three.js effects library + MCP server`  
Browser studio with several thousand procedural effect presets for Three.js: fire, water, magic, impacts and weather. Seeds, colours, timing and camera can be changed, and an effect exports as a live Three.js module, a GIF, WebM or sprite sheet, or a pre-rendered flipbook for Godot, Unity, Unreal or Bevy. A local MCP server lets an agent find, edit and export effects.  
Limits: Many presets are variations of the same effect. An exported Three.js module is about 1.2 MB. Heavier effects can be slow on integrated graphics. The game-engine exports are baked pictures, not live 3D. The hosted studio counts visits.  
Requires: WebGL 2; Three.js r187 for exported modules; Node.js 20+ for the MCP server.  
Status: Published 17 December 2026 by a single maintainer. Apache-2.0; some sounds in the bundled game come from Stable Audio models under the Stability Community License.  
Tested: December 2026 on Windows 10: three effects exported through the MCP server ran in Chrome 159 and Firefox 162. The game-engine exports were not tested.  
Tags: JavaScript, Three.js, WebGL, Shaders, Animation, Visual Effects, Games  
Added: 2026-12-25  
GitHub: <https://github.com/SunneV/Eteru-ThreeJS-VFX>

**Explanatory Animations** · `Skill + Claude plugin`  
Creates standalone interactive HTML explainers using Anime.js and SVG, with playback and export workflows; documents 16 animation patterns, six with runnable reference implementations.  
Tags: HTML, SVG, Animation, Explainers  
Added: 2026-11-21  
GitHub: <https://github.com/NightZpy/explanatory-animations-skill>

**Fibril Motion** · `TypeScript library + browser studio + skill`  
Draws glowing threads that move like liquid: waves, ribbons and sculptures, or any SVG path as a logo, loader or progress ring. Eighteen presets can be tuned in the browser studio and copied as code, and the threads react to the pointer or to a value such as progress or sound level.  
Limits: Made for dark backgrounds; threads look pale on light ones. The Canvas 2D fallback lacks some lighting.  
Requires: A browser with WebGL 2 for the full effect.  
Status: Version 0.1.0, published 20 December 2026 by a single maintainer, without updates since. MIT, no runtime dependencies.  
Tested: December 2026 on Windows 10: a custom monogram, a progress ring and a wave ran together at 60 fps in Chrome 159 and Firefox 162.  
Tags: TypeScript, SVG, WebGL, Animation, Visual Effects  
Added: 2026-12-27  
GitHub: <https://github.com/pradeepxkapoor/fibril-motion>

**GameFactory-3A** · `Skill collection + asset-generation framework + engine adapters`  
Research-oriented game production framework covering asset generation, rigging, animation, audio, cinematics, mechanics, and quality assessment, with guidance for Unity, Unreal, Godot, and Three.js.  
Limits: Best evaluated as a reference for individual production techniques.  
Requires: Full workflows may require multiple models, GPU resources, external APIs, and substantial agent usage.  
Tags: Three.js, Blender, Animation, Games  
Added: 2026-12-03  
GitHub: <https://github.com/OpenDCAI/GameFactory-3A>

**Gesture Lab** · `Browser application + technical implementation references`  
Seven webcam experiments that react to the hands and body in the browser: water, fireflies, a growing garden, ink, sand, shadow puppets and an orbiting particle field. MediaPipe hand landmarks and person segmentation run locally in Web Workers, smoothed with a One-Euro filter and short velocity extrapolation, and classified into a few gestures. Effects are Three.js WebGL passes with GLSL shaders and physically inspired approximations: a height-field wave equation refracting the video with stylised caustics, boids with Kuramoto flash synchronisation, spring-skeleton vines in a wind field, stable fluids with Beer–Lambert pigment mixing and a gravity step. Each effect is one TypeScript file written against the app's own stage and hand interface, with a template for new ones. A no-camera mode uses the mouse or touch.  
Limits: Moving an effect to another project needs adaptation. Recorded clips carry a watermark link.  
Requires: The camera feed is not uploaded. Best in desktop Chrome or Edge.  
Status: The Apache-2.0 models are served with the app. Single maintainer since December 2026, no releases. MIT.  
Tags: TypeScript, Three.js, WebGL, Shaders, Animation, Procedural Generation, Visual Effects, Physics  
Added: 2026-12-13  
GitHub: <https://github.com/0xrichardlu/gesture-lab>

**GSAP Skills** · `Skill collection`  
Official guidance for building JavaScript animations with GSAP, including timelines, easing, ScrollTrigger, and plugins.  
Tags: JavaScript, GSAP, Animation  
Added: 2026-11-20  
GitHub: <https://github.com/greensock/gsap-skills>

**img-auto-parallax** · `Web Component + TypeScript library`  
Framework-independent image-depth parallax component using local depth estimation, pointer and gyroscope interaction, configurable focus blur and motion, and cached or precomputed depth maps.  
Limits: Estimated depth is not reconstructed 3D geometry, and device performance requires testing.  
Requires: Model downloads range from 5 to 67 MB; advanced browser capabilities require a secure context.  
Tags: TypeScript, Web Components, WebGPU, Animation, Visual Effects  
Added: 2026-12-02  
GitHub: <https://github.com/made-in-common/img-auto-parallax>

**Isometric Game Agent Skills** · `Skill collection + Canvas2D toolkit`  
Creates isometric interactive environments with procedural terrain, tilemaps, sprite atlases, depth sorting, occlusion, pathfinding, and camera controls; includes a dependency-free renderer and tested grid utilities.  
Tags: Canvas, Procedural Generation, Isometric, Games  
Added: 2026-11-26  
GitHub: <https://github.com/0xheycat/isometric-game-skills>

**Line Art Animation** · `Skill + TypeScript library`  
Creates interactive SVG line-art scenes with procedural walking, pointer reactions, and day/night transitions; uses framework-independent TypeScript modules and includes deterministic frame capture.  
Requires: Example tooling requires Node.js 22.18+.  
Tags: TypeScript, SVG, Animation, Illustration, Procedural Generation  
Added: 2026-11-21  
GitHub: <https://github.com/JDhruv14/line-art-animation>

**liquidfun3-wasm** · `JavaScript library (WebAssembly)`  
Box2D v3 compiled to WebAssembly for browsers and Node.js, with a particle system that re-implements Google's LiquidFun for Box2D v3: water, viscous, elastic, powder, tensile and colour-mixing particles, rigid and solid particle groups, and two additions of its own, gum (bonds that stretch, snap and re-form) and adhesive mud. Particle positions, colours and contacts are zero-copy typed arrays for WebGL or Canvas drawing, and the particle step is deterministic across thread counts.  
Requires: The threaded SIMD build needs cross-origin isolation headers; a compatibility build does not.  
Status: Built on the maintainer's established box2d3-wasm; the particle version was first published in December 2026 (0.1.x), developed largely with Claude, and its author does not vouch for production readiness. MIT.  
Tags: JavaScript, Physics, Games  
Added: 2026-12-13  
GitHub: <https://github.com/Birch-san/box2d3-wasm/tree/liquidfun/box2d3-wasm>

**Maneki VFX** · `Godot add-on + agent skill + procedural graphics engine`  
Procedural visual-effects toolkit for Godot with JSON-defined effect layers, timelines, and material nodes compiled into shaders. Includes 63 examples and 12 visual styles for particles, smoke, fire, lightning, and environmental effects.  
Limits: Effects are not directly portable to Three.js.  
Requires: Godot 4.7+, a GPU, and a POSIX-compatible shell.  
Tags: Shaders, Animation, Procedural Generation, Visual Effects, Games  
Added: 2026-12-01  
GitHub: <https://github.com/francosae/maneki-vfx>

**microinteractions.dev** · `Interactive reference + component registry + skill`  
Fourteen studies of small interface interactions, among them hold to confirm, tab indicator, edge-aware tooltip, drag to reorder and resize handle. Each has a live demo with an inspector, its timing, an article, and a written specification of behaviour, accessibility and what to avoid. The source comes as plain CSS and JavaScript custom elements, as a Tailwind version, and as a React component installed through the shadcn CLI. The skill helps an agent copy, adapt or only consult a study.  
Limits: The plain version is copied from each study's page; only the React version has an installer. The skill reads the studies from the website.  
Requires: React, Tailwind CSS 4 and shadcn for the installer; nothing for the plain version.  
Status: First published in October 2026; one maintainer, last commit 12 December 2026. MIT.  
Tested: December 2026 on Windows 10 in Chrome 159 and Firefox 162: hold to confirm on the live site fired once after a full hold by mouse or Space, and not after an early release or sliding off. The other studies were not tested.  
Tags: JavaScript, CSS, Web Components, React, Animation, Interface Design  
Added: 2026-12-23  
GitHub: <https://github.com/juandinella/microinteractions.dev>

**motiscope** · `Skill collection + Claude plugin + Python CLI`  
Measures the timing of an animation in a screen recording and hands it to an agent to rebuild in GSAP, CSS, Framer Motion or Lottie. FFmpeg and standard-library Python turn the change between frames into a motion curve, from which it reads holds, move lengths, easing, stagger and loops, and picks the frames worth looking at. The agent identifies what moves; the script supplies when and how fast.  
Limits: Easing is the nearest of seven standard curves, plus spring and back, so custom curves are approximated. Strong ease-outs read shorter than they are, and very brief jumps are not reported. On Windows the FFmpeg pass for scene cuts and freezes fails without a message.  
Requires: Python 3 and FFmpeg. A Gemini key is optional, for generated images.  
Status: Published in July 2026; no commits since 28 July. One maintainer. MIT.  
Tested: December 2026 on Windows 10 with eight generated clips: linear, ease-out and ease-in-out were identified exactly, custom curves approximately, and move lengths came out 2 to 21 % short. Rebuilding code was not tested.  
Tags: Python, CSS, GSAP, FFmpeg, Animation, Reference Reconstruction  
Added: 2026-12-23  
GitHub: <https://github.com/KumarSashank/motiscope>

**OpenGame** · `Application + skill collection + MCP server`  
Local agent-assisted browser-game creation and testing environment with editable HTML5/Three.js templates, development handbooks, automated playtesting, and playable HTML exports.  
Requires: Node.js 22.18+, Git, and Git LFS; some generative asset workflows require external API keys.  
Tags: HTML, Three.js, Games, Testing  
Added: 2026-11-29  
GitHub: <https://github.com/nexu-io/opengame>

**Papermorph** · `Skill`  
Adapts books or textbook material into animated, narrated, interactive web experiences, paper-puppet films, documentaries, and short vertical videos.  
Limits: The maintainer reports about $10–18 of model usage for an illustrated physics chapter.  
Requires: Narration uses free Edge TTS (online) or local Kokoro; ElevenLabs voices and AI-generated clips and sets are optional paid API steps. uv, FFmpeg, and Playwright browsers.  
Tags: Animation, Explainers  
Added: 2026-11-20  
GitHub: <https://github.com/DozenTwelve/Papermorph>

**Pixelcore** · `Skill + JavaScript graphics engine + rendering toolkit`  
Procedural pixel-art engine for animated environments and games using native JavaScript, WebGL2, and Web Audio, with computed lighting, material-aware surfaces, layered depth, parallax, atmosphere, deterministic frame capture, and standalone HTML exports.  
Limits: Some gallery illustrations are AI-generated rather than engine renders; the complete agent workflow can be time-intensive.  
Requires: Supporting scripts require Node.js 22+ and Chromium.  
Tags: JavaScript, WebGL, Animation, Procedural Generation, Pixel Art, Visual Effects, Games  
Added: 2026-12-05  
GitHub: <https://github.com/xikhar/pixelcore>

**PixiJS Skills** · `Skill collection`  
Official agent skills for PixiJS v8, its 3D extension PixiJS 3D and PixiJS Sound, synced from each library's repository at release. The main skill routes the agent to topic files on application setup, the scene graph, sprites, graphics, text, assets, events, filters, custom rendering, performance and migration from v7, and lists mistakes that run without errors but draw the wrong thing. The 3D skill maps Three.js names to their PixiJS 3D equivalents.  
Limits: Reference guidance only, without scripts or checks; for options it does not cover, the agent fetches the online API pages. PixiJS 3D is at 0.1.0 (November 2026).  
Status: Maintained by the PixiJS team since April 2026; the sound skill was added in December 2026. MIT.  
Tags: JavaScript, WebGL, WebGPU  
Added: 2026-12-14  
GitHub: <https://github.com/pixijs/pixijs-skills>

**PlayCanvas Web Components** · `Web Components library`  
Declarative 3D for the browser: 33 custom HTML elements over the PlayCanvas engine for scenes, entities, cameras, lights, assets, materials, animation, sound, particles, 2D and 3D UI, physics and Gaussian splats, with WebXR support. Renders with WebGPU by default and falls back to WebGL2. Ships a Custom Elements Manifest with editor data and about 50 examples.  
Requires: Works without a framework or build step through a CDN import map. The MIT PlayCanvas engine; physics needs the Ammo WebAssembly module, and more complex behaviour needs scripts.  
Status: Pre-1.0; example models carry their own Creative Commons licences.  
Tags: HTML, Web Components, WebGL, WebGPU  
Added: 2026-12-08  
GitHub: <https://github.com/playcanvas/web-components>

**PortalGL** · `TypeScript library + Three.js integration`  
Keeps Three.js content aligned with elements in an ordinary HTML layout as the page scrolls. It tracks element boxes, positions a shared canvas, projects 3D objects and image planes onto their elements, clips them, and suspends views that are off screen. Your code keeps its own scenes, renderer and render loop. Views render on WebGPU with one canvas each, or on a shared WebGL2 canvas that composites overlapping views from per-view render targets. Fixed and sticky hosts and per-view post-processing are supported, and the core import tracks elements without Three.js. It is framework-independent and needs no React.  
Limits: Each view on the WebGL2 path costs a render target's memory. Tracked objects must sit directly under an untransformed scene root. Its browser tests run in Chromium only.  
Requires: Three.js r184+ as a peer for the Three.js integration.  
Status: Six npm releases since 30 September 2026 (0.2.1, 7 December), from JOYCO Studio. ISC; it bundles JOYCO's Metri measurement library (ISC).  
Tags: TypeScript, Three.js, WebGL, WebGPU  
Added: 2026-12-15  
GitHub: <https://github.com/joyco-studio/portalgl>

**Posy** · `TypeScript library + protocol specification`  
Sends the live pose of a humanoid character over a network in very small packets: 115 bytes for an upper body with fingers and face. Every packet stands alone, so a lost one never damages the next. The example receiver smooths playback, continues the movement through short gaps and blends back in.  
Limits: Transport only: no motion capture, animation or retargeting. The npm package only packs and unpacks; the smoothing receiver is example code to copy. Fast movement jumps visibly on poor connections.  
Requires: Characters mapped to the VRM humanoid bones, and your own WebRTC or WebSocket connection.  
Status: Version 1.5.0, November 2026, by a single maintainer. Apache-2.0.  
Tested: December 2026 on Windows 10 with Node.js 24: all 73 tests passed and two motions were sent through simulated loss. Smooth at 1 % loss with 25 ms jitter; visible jumps in a run at 6 % with 90 ms.  
Tags: TypeScript, Animation  
Added: 2026-12-26  
GitHub: <https://github.com/Ron81/posy>

**REA Games** · `Skill + behavioral verification toolkit`  
Reverse-engineers game rules and recorded behavior into specifications and reimplementations in JavaScript, Rust, or Godot, then compares internal state to identify mismatches.  
Limits: Demonstrated on relatively simple games.  
Tags: JavaScript, Games, Reference Reconstruction, Testing  
Added: 2026-11-27  
GitHub: <https://github.com/erkamyaman/rea-games>

**reanimate** · `Skill`  
Records a browser animation, recreates its motion in code, and compares the result frame by frame.  
Tags: Animation, Reference Reconstruction  
Added: 2026-11-20  
GitHub: <https://github.com/NiazMorshed2007/reanimate>

**Reference to Game** · `Skill + Python toolkit + Three.js examples`  
Guides development of playable games from visual references, with four runnable Three.js examples, source assets, and visual comparisons.  
Limits: Not automatic image-to-game conversion.  
Requires: Existing examples do not require generation credentials; new asset generation may require paid fal.ai services.  
Tags: Three.js, Games, Reference Reconstruction  
Added: 2026-11-29  
GitHub: <https://github.com/gokayfem/reference-to-game>

**Rigby2D** · `Application + JavaScript runtime + CLI + MCP server`  
Open-source 2D skeletal animation editor for games and film, in the browser or as a desktop app for Windows, macOS and Linux. AutoRig turns a layered PSD, SVG or set of PNG layers into an editable rig with bones, a weighted body mesh and IK on arms and legs; animation adds meshes, skins, clipping, IK, transform, path and physics constraints and a graph editor. A Film workspace adds a camera, audio tracks and lip-sync from your own recording, and renders PNG sequences, WebM with alpha and MP4. Exports skeleton JSON or binary with texture atlases for its own runtimes for Godot, Unity, Defold, Cocos Creator, Phaser, PixiJS, Ren'Py and Rust, and a dependency-free JavaScript core with a WebGL renderer. Python scripting, a `rigby` command line, and a separate optional MCP server with 70 tools that edits project files only inside the folders it is given.  
Limits: AutoRig needs the body parts as separate layers. Lip-sync transcription downloads a Whisper model from Hugging Face on first use. The web editor on the project's site counts usage with GoatCounter; the desktop app and local builds do not.  
Status: Developed since October 2026 by one main maintainer (v0.6.2, 30 November 2026). MIT or Apache-2.0; the name, logos, interface icons and mascot are trademarks, and contributions need a contributor licence agreement.  
Tested: December 2026 on Windows 10 with Node.js 24: 657 of 668 tests in its own suite passed; the other 11 needed npm packages that were not installed.  
Tags: JavaScript, Animation, Illustration, Games  
Added: 2026-12-19  
GitHub: <https://github.com/jaisurya-dev-art/rigby2d>

**Sakuga VFX** · `Web Components library + skill`  
Thirty-one interface controls that look plain at rest and react like hand-drawn anime when used, with squash and stretch, smoke, impact bursts, flying debris and Japanese sound-effect lettering. Includes buttons, toggles, sliders, tabs, dialogs, selects and sortable lists. Each control is one plain script without dependencies or a build step, coloured through CSS variables; the skill explains how to make new ones.  
Limits: Each file is roughly 150 KB before compression. Effects are drawn above the whole page, and reduced-motion settings turn them off.  
Status: Published November 2026 and expanded to version 2 in December 2026. MIT.  
Tested: December 2026 on Windows 10: button, toggle, checkbox and dial in a custom form, at 60 fps in Chrome 159 and Firefox 162, with correct form values.  
Tags: JavaScript, Canvas, Web Components, Animation, Visual Effects, Interface Design  
Added: 2026-12-27  
GitHub: <https://github.com/finktheartist/sakuga-vfx>

**Samnang Aing Agent Skills** · `Skill collection + working demos`  
26 skills for Claude Code and Codex, each extracted from one technique of the author's own landing pages and grouped by the part of the page it changes: kinetic headlines, 3D product scenes, scroll pacing, small interface details, a Web Audio scroll soundtrack and loaders. Examples include a luxury watch built entirely in Three.js code with no model file, a scroll-driven flight through an exploded view, a page-turning 3D book, held scroll rests between chapters and a loader that hands over to the 3D hero. Every skill has a single-file demo styled like its source page, minimal, recreate and remix prompts, and a check script that measures the mechanism in headless Chrome. Layout follows Meng To Skills.  
Limits: A source file records how each was built and judged, including the author's blind-review scores below his own target. Most source pages are not yet published.  
Requires: Skills need nothing installed; the 3D demos load three.js r180 from unpkg, and the checks need Node.js 22+ and Chrome.  
Status: Single author since December 2026, with every commit co-authored by Claude. MIT.  
Tags: JavaScript, Three.js, Animation, Typography  
Added: 2026-12-11  
GitHub: <https://github.com/Sam1983Aing/agent-skills>

**Scroll Craft** · `Skill + Claude plugin`  
Creates scroll-driven web experiences with reusable vanilla JS/CSS techniques for pinned scenes, transitions, video scrubbing, and browser-based visual checks.  
Tags: JavaScript, CSS, Animation  
Added: 2026-11-21  
GitHub: <https://github.com/nateherkai/scroll-craft>

**Scroll Views** · `Skill + Claude plugin`  
Converts video or image sequences into scroll-controlled web presentations with FFmpeg frame preparation, frame-count checks, and a vanilla JavaScript scrub engine.  
Tags: JavaScript, FFmpeg, Animation  
Added: 2026-11-21  
GitHub: <https://github.com/0x0pharaoh/scroll-view-skill>

**Snow D3** · `Skill`  
D3.js visualization skill with 30 standalone HTML examples for interactive charts, force graphs, Sankey diagrams, Voronoi, and transitions.  
Status: Early-stage repository.  
Tags: JavaScript, HTML, Data Visualization  
Added: 2026-11-21  
GitHub: <https://github.com/jiannanya/snow-d3>

**Solid Bits** · `Component library`  
Official SolidJS version of React Bits: 217 animated components to copy into a project and change. Covers text animations, cursor and hover effects, menus, galleries, small controls such as toggles and sliders, and 64 shader or canvas backgrounds.  
Limits: For SolidJS 2 only; React, Vue and Svelte have their own versions. Some components load example pictures from other sites until you set your own.  
Requires: SolidJS 2. Installed with the shadcn or jsrepo CLI, or copied by hand. Some components need GSAP, Motion, OGL or Three.js.  
Status: First released November 2026. MIT with Commons Clause: free in commercial projects, but the components may not be sold or redistributed.  
Tested: December 2026 on Windows 10 with Chrome 159: a page with eight components ran at 60 fps on Intel Iris Xe. All 217 were built and mounted; 214 gave no errors, and the other three needed data that the test did not supply.  
Tags: TypeScript, WebGL, Shaders, Animation, Visual Effects, Interface Design  
Added: 2026-12-30  
GitHub: <https://github.com/DavidHDev/solid-bits>

**Steerkit** · `TypeScript library`  
Ready-made movement behaviours for animated characters and objects: seek, arrive, flee, wander, follow a path, keep a distance, avoid obstacles and move as a flock. Each is a small function that works on any object with x, y and z, so it fits Three.js, Canvas or plain JavaScript without conversion.  
Limits: Movement only: no drawing, collision physics or route finding.  
Requires: A project that uses JavaScript modules. No dependencies; the Three.js helpers are optional.  
Status: Developed since October 2026, v0.4.0, by a single maintainer. MIT.  
Tested: December 2026 with Node.js 24: 200 characters over 600 steps gave identical results with plain objects and Three.js vectors, and on a second run. No memory was allocated per step.  
Tags: JavaScript, TypeScript, Three.js, Animation, Games  
Added: 2026-12-31  
GitHub: <https://github.com/thibautlfr/steerkit>

**Stick Scene** · `Skill + JavaScript runtime`  
Creates animated stick-figure illustrations for explaining processes and product features, using a lightweight Canvas and Web Components runtime with visibility-triggered playback and reduced-motion support.  
Tags: JavaScript, Canvas, Web Components, Animation, Illustration, Explainers  
Added: 2026-11-26  
GitHub: <https://github.com/nilbuild/stick-scene>

**Stillglide** · `JavaScript library + WordPress plugin`  
Photo lightbox, touch carousel and zoomable image for websites, usable separately. The lightbox has thumbnails, zoom, a slideshow, captions and full keyboard control. The plugin adds it as a style of the WordPress Gallery block. Includes a guide for moving from Fancybox.  
Limits: The plugin works only with Gallery blocks whose images link to the media file, not with classic galleries; those need the JavaScript library.  
Requires: No dependencies. WordPress 6.5+ for the plugin.  
Status: Published December 2026, v0.1.6, by a single maintainer. MIT.  
Tested: December 2026 on Windows 10: the lightbox opened, moved, kept the focus inside and closed by keyboard in Chrome 159, on a plain page and in WordPress 7.2. In Firefox only opening was checked.  
Tags: JavaScript, TypeScript, CSS, WordPress  
Added: 2026-12-31  
GitHub: <https://github.com/dan-zakirov/stillglide>

**Tegaki** · `JavaScript library`  
Animates typography as handwritten strokes while retaining selectable text; supports custom fonts, Web Components, and a framework-independent JavaScript core.  
Tags: JavaScript, Web Components, Animation, Typography  
Added: 2026-11-26  
GitHub: <https://github.com/gkurt/tegaki>

**Text Character Animations** · `Interactive reference collection + reusable source code`  
Codrops demo of nineteen character-by-character text reveals, most modelled on writing and reading interfaces (typing with corrections, autocomplete, swipe and T9 keyboards, multiple cursors, live captions, voice-note transcription, speed reading, a screen-reader focus box), and four drawn by WebGL2 shaders (filament glow, photocopy, sensor noise, caustics) that hand back to the real page text when they end. Each effect is one JavaScript class and one scoped CSS file with play, reset, show and refresh methods and commented timings, and an AGENTS.md explains how to take one out.  
Limits: Effects leave the text split into spans and have no destroy method. Reduced motion and the screen-reader copy of the text are handled by the demo page, so extracted effects need the same handling added. The WebGL effects show plain text without WebGL2. Browser support is not documented.  
Requires: GSAP 3.15 with SplitText, plus Flip for one effect, loaded as globals.  
Status: Published in November 2026 as two commits, with no releases. MIT; the bundled GSAP files are under GSAP's no-charge Standard License, which allows commercial use but not in no-code visual animation builders that compete with Webflow; bundled fonts under SIL OFL 1.1.  
Tags: JavaScript, CSS, WebGL, GSAP, Animation, Typography  
Added: 2026-12-14  
GitHub: <https://github.com/codrops/TextCharacterAnimations>

**textglide** · `TypeScript library for PDF.js`  
Replaces text selection in PDF.js with one clean outline that stays in its column and survives zooming. Copied text comes as whole paragraphs, without the line breaks and hyphens of the printed page. Works with the standard PDF.js viewer or with custom page components.  
Limits: Fractions can copy in the wrong order and some real hyphens at line ends are lost. Landscape pages with two columns are a known gap, and touch has not been tested on devices.  
Requires: PDF.js; the project advises version 6.2.108 or newer for security.  
Status: Version 0.1.1, 23 December 2026, by a single maintainer. MIT, no dependencies.  
Tested: December 2026 on Windows 10 with PDF.js 6.5.438: selection, copied text and zoom were correct on a two-column PDF in Chrome 159 and Firefox 162.  
Tags: TypeScript, Interface Design  
Added: 2026-12-28  
GitHub: <https://github.com/exezbcz/textglide>

**UX Instinct** · `Skill + interaction check library + live demos`  
Checks what people try out of habit in an interface and nobody writes in the brief: undoing a bulk delete without losing newer work, keeping a draft or a search through a reload, Esc closing a drawer and returning focus, a shortcut that stays quiet while you type. The agent keeps the existing design, picks up to three relevant checks from a local library of 108, patches the smallest part and tests the flow. Live before-and-after versions of open-source apps show the difference.  
Limits: The demos show behaviour; they do not measure how often an agent gets it right. Automatic activation is documented mainly for Codex.  
Requires: Python for the check picker; without it the agent reads the library directly.  
Status: First published December 2026; single maintainer. MIT.  
Tested: January 2027 on Windows 10 in Chrome: in the to-do, table and shopping-cart demos, undo, search after a reload and focus after Esc worked in the "after" version and not in the "before" version. The skill was not run on a project.  
Tags: Interface Design, Testing  
Added: 2027-01-01  
GitHub: <https://github.com/Seddik-Turki/ux-instinct>

**UXE Skills** · `Claude plugins + skill collection + snippet library + Node.js checkers`  
Eight plugins for how an interface feels: motion, loading and empty states, forms, interaction accessibility, optimistic UI, microcopy, haptics and sound, and an audit across them. The motion plugin has 113 framework-free CSS and HTML snippets, 48 with JavaScript. It adds a dependency-free linter, run as an edit hook, that flags layout-triggering animation, `transition: all`, long transitions and missing reduced-motion handling. A measurement script loads a page in headless Chrome with and without motion and reports the difference in layout shift, hidden content, paint timing, dropped frames and layout work.  
Limits: The linter reads CSS and `element.animate()` only, so layout animated with requestAnimationFrame or GSAP is not flagged. The measurement disables only CSS and Web Animations, so script-driven motion runs in both passes and is not reported. A single run measures the first page load cold and can misreport paint timing; several runs give a median. The README says every snippet shipped in a real product; 84 of 113 credit this repository and the rest name other projects without links.  
Requires: Node.js 22+ and Chrome for measurement.  
Status: Single maintainer; first release December 2026. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24 and Google Chrome: the linter on six files and the measurement on four pages. Layout animated with requestAnimationFrame or a GSAP call went unreported, and a transform-only animation failed on paint timing in single runs and passed with three.  
Tags: JavaScript, CSS, HTML, Animation, Interface Design, Performance, Accessibility  
Added: 2026-12-22  
GitHub: <https://github.com/sidhanshumonga/uxe-skills>

**VFX-JS** · `JavaScript library + framework bindings + skill`  
Applies WebGL shader effects to images, videos, text and other page elements, with 38 ready-made effects (glitch, bloom, halftone, dither, datamosh, fluid, particles and others), custom GLSL and multipass shaders, and page transitions that run the live page through a shader, including an adapter for GL Transitions shaders. Provides React, Vue, Svelte and Astro bindings, leaves plain HTML without WebGL, and renders nothing when reduced motion is requested.  
Limits: Exact capture of text and arbitrary HTML needs the experimental HTML-in-Canvas API (Chrome behind a flag). Elsewhere a cloned SVG image omits web fonts, pseudo-elements and canvas content.  
Status: The transitions package is new (0.1.x, November 2026).  
Tags: JavaScript, WebGL, Shaders, Animation, Visual Effects  
Added: 2026-12-10  
GitHub: <https://github.com/fand/vfx-js>

**Virtual Plotter** · `Interactive browser application + creative coding reference`  
Virtual 3D pen plotter that draws imported SVG artwork on simulated paper with different pen types, ink depletion, layered drawings, mechanical movements, and machine sounds.  
Limits: A creative reference for simulating physical artistic processes, not physical plotter-control software.  
Status: GPL-3.0 licensing applies to code reuse.  
Tags: Three.js, Animation, Generative Art  
Added: 2026-12-04  
GitHub: <https://github.com/KilledByAPixel/VirtualPlotter>


## Browser Inspection & Automation

**a11ied** · `CLI + MCP server + TypeScript test library + skills`  
Accessibility toolkit for developers and coding agents: axe scans, accessibility-tree inspection, WCAG and ARIA pattern lookups from pinned W3C data, scripted screen reader sessions with VoiceOver on macOS, NVDA on Windows, TalkBack over adb or a simulated reader on any machine, Vitest matchers for announcements, and agent-driven WCAG audits with resumable progress and HTML, Markdown and JSON reports.  
Limits: Automated checks and agent judgements do not establish WCAG conformance.  
Requires: Setting up a real screen reader changes system settings and downloads an automation build of NVDA; Linux has only the simulated reader.  
Status: Early-stage, first released November 2026.  
Tags: Accessibility, Testing  
Added: 2026-12-10  
GitHub: <https://github.com/hypothesi/a11ied>

**Agent Browser** · `CLI tool + agent skills`  
Framework-independent browser automation via CLI, with accessibility-tree inspection, element interaction, screenshots, console, error, and network inspection, performance tracing, profiling, and accessibility audits.  
Tags: Performance, Accessibility, Debugging  
Added: 2026-11-26  
GitHub: <https://github.com/vercel-labs/agent-browser>

**API Anything** · `CLI + MCP server + Node.js library + skill`  
Learns reusable read operations from a website's own data requests, captured in headless Chromium for two example inputs or read from a HAR file, without a language model; calls use plain HTTP where the site allows and fall back to the browser. Operations that stop working are re-learned and kept after a successful replay, which does not prove the result correct. Generates typed TypeScript clients for reads and OpenAPI 3.1 for its own local HTTP wrapper. Signed-in use decrypts browser cookies on macOS and Linux after a first confirmation, or attaches to a running Chrome; on Windows it uses a login window. Sessions are encrypted with the OS key store. Writes are off by default.  
Limits: Shared operations are promoted by other installs' reports rather than review. Many sites' terms restrict automated access.  
Requires: Searches go to the maintainer's shared catalogue unless local-only mode is on. Node.js 22.13+; CI runs on Linux only.  
Status: MIT; one main maintainer since September 2026.  
Tags: TypeScript, Agent Efficiency  
Added: 2026-12-11  
GitHub: <https://github.com/goodnight000/api-anything>

**Bonker** · `CLI + MCP server + test runner`  
Browser driver for agents and tests that runs existing Playwright test files unchanged and adds hints when an element is not found. It also measures motion: `track` recovers the easing curve or spring behind an animation, and `film` records it frame by frame at a fixed rate.  
Limits: Covers most but not all Playwright functions and has no visual test interface. Speed comparisons in the README are the maintainer's own.  
Requires: Node.js 22.15+ and Playwright's browsers; FFmpeg for films.  
Status: Published 26 December 2026 by a single maintainer; version 0.4.1 on npm. Apache-2.0.  
Tested: December 2026 on Windows 10 with Chromium: four Playwright tests gave the same results in 5 seconds instead of 41, and a known curve and spring were recovered exactly. Firefox and WebKit were not tested.  
Tags: Animation, Testing, Debugging  
Added: 2026-12-27  
GitHub: <https://github.com/andreaskruszakin/Bonker>

**Browser Harness** · `CLI + skill + browser automation engine`  
Chrome DevTools Protocol automation with reusable Python interaction helpers and domain-specific skills. Use an isolated browser profile rather than unrestricted production-session access.  
Status: The engine is now integrated into Browser Use.  
Tags: Python  
Added: 2026-11-27  
GitHub: <https://github.com/browser-use/browser-harness>

**Browser Sense** · `Skill + Python CLI`  
Lets a coding agent wait for something to happen in the browser instead of polling or being told. It sleeps until a watched part of the page changes, then receives the new text, so a person can sign in or decide something and the agent carries on. A small chat in the page lets the person interrupt, and the agent reads it before its next click. Also makes contact sheets of what happened over time. Built on Playwright CLI.  
Limits: Pairing it with your own Chrome uses Microsoft's Playwright Extension, and the agent then acts with your logins.  
Requires: Google Chrome, Node.js 20+ and Python 3.9+. Checks GitHub once a day for a new version.  
Status: Published 22 December 2026, with several contributors. Apache-2.0.  
Tested: December 2026 on Windows 10 in headless Chrome: it ignored unrelated page changes, woke about a second after the watched list changed, and timed out correctly. Pairing and the in-page chat were not run.  
Tags: Agent Efficiency  
Added: 2026-12-24  
GitHub: <https://github.com/Veer376/browser-sense>

**Chrome DevTools MCP** · `MCP server + CLI + agent skills`  
Browser-native Chrome debugging and automation with computed CSS inspection, network and console diagnostics, performance tracing, request mocking, and screenshots; complements Firefox MCP and Playwright MCP.  
Tags: Performance, Debugging  
Added: 2026-11-26  
GitHub: <https://github.com/ChromeDevTools/chrome-devtools-mcp>

**Clipy** · `Screen recorder + CLI + Claude plugins + open recording format`  
Turns a screen recording or an existing video into a folder an agent can read: a Markdown file in the open AREC format with the timestamped transcript, plus still images. In its own recordings, clicks, pointer rests, pen marks and highlights decide which stills are kept. The `/watch` plugin does the same for YouTube, Loom and X links and for local files. Recording, transcription and import can run entirely on the computer.  
Limits: The agent sees stills, not motion, so easing, stutter and brief glitches between them are lost. Imported local files get evenly spaced stills, and choosing moments from speech needs a language model. The CLI's source is in a separate repository.  
Requires: Node.js 18.17+ and FFmpeg for the CLI. On-device transcription downloads about 140 MB once. The hosted service is optional and paid after a trial.  
Status: Repository public since November 2026; frequent releases. Apache-2.0.  
Tested: December 2026 on Windows 10 with CLI 0.24.0: a 14-second file with supplied captions was imported without an account and gave a valid AREC file, but its three stills missed a 0.2-second fault that the captions pointed out. Recording and transcription were not tested.  
Tags: FFmpeg, Debugging  
Added: 2026-12-23  
GitHub: <https://github.com/clipy-recorder/clipy>

**Design Mode** · `Browser extension + MCP server + CLI`  
Browser extension for visually editing rendered websites (CSS properties, typography, spacing, layout, text, DOM elements and CSS custom-property design tokens), then handing the changes to a coding agent as selector-level old and new values through Markdown, CSS, SCSS, Tailwind or JSX exports, or MCP tools.  
Limits: Browser edits are previews, not source changes.  
Requires: Works in Chromium browsers, Firefox 140+ and Safari on Mac (temporary manual install); pop-out, Picture-in-Picture and the screen eyedropper are Chromium-only. MCP defaults to the maintainer's hosted Cloud relay, which caps daily tool calls; Local MCP requires a repository checkout, and Copy as Prompt needs no connection. Release builds send usage analytics with a persistent installation ID, with no off switch on Chrome or Safari, and the extension can access every page.  
Tags: CSS, Interface Design, Design Systems  
Added: 2026-12-08  
GitHub: <https://github.com/SandeepBaskaran/design-mode>

**Firefox MCP** · `MCP server`  
Mozilla’s MCP server for controlling a local Firefox browser and inspecting live pages, including DOM, console, network activity, screenshots, and debugging workflows.  
Tags: Debugging  
Added: 2026-11-20  
GitHub: <https://github.com/mozilla/firefox-mcp>

**MCP Accessibility Scanner** · `MCP server + interactive CLI`  
Browser accessibility testing with axe-core, keyboard interaction scenarios, focus visibility and obstruction checks, accessible-name inspection, form-validation testing, annotated screenshots, and comparative scans across viewport, forced-colors, reduced-motion, and zoom settings.  
Limits: Automated checks and accessibility-tree inspection do not replace screen-reader testing or establish WCAG conformance.  
Tags: Accessibility, Testing  
Added: 2026-12-02  
GitHub: <https://github.com/JustasMonkev/mcp-accessibility-scanner>

**Playwright CLI** · `CLI + skill`  
Microsoft's command-line interface to Playwright for coding agents. It opens a browser, saves the page as an accessibility snapshot with element references, clicks, types and fills by reference, evaluates JavaScript, resizes the viewport, takes screenshots, and records Playwright code. Snapshots, screenshots and console logs are written to files rather than returned into the agent's context, and the CLI installs its own skill for Claude Code and other agents.  
Limits: Version 0.1, built on alpha Playwright releases. Local files are blocked by default and need to be served over HTTP.  
Requires: Node.js 20+ and a Playwright browser or an installed Chrome or Edge.  
Status: Maintained by Microsoft; version 0.1.27 (December 2026). Apache-2.0.  
Tested: December 2026 on Windows 10 with Node.js 24 and Microsoft Edge: open, snapshot, evaluate, resize and screenshot on a locally served page.  
Tags: Testing, Debugging  
Added: 2026-12-22  
GitHub: <https://github.com/microsoft/playwright-cli>

**Playwright MCP** · `MCP server`  
Browser automation MCP server using Playwright; lets AI agents navigate, interact with, and inspect web pages through structured accessibility snapshots and screenshots.  
Added: 2026-11-20  
GitHub: <https://github.com/microsoft/playwright-mcp>

**PR Preview** · `CLI tool + MCP server`  
Records reproducible browser journeys before and after frontend changes, producing comparison videos or GIFs for pull-request reviews.  
Requires: Designed around a Git workflow.  
Tags: Testing  
Added: 2026-11-21  
GitHub: <https://github.com/QwertyBit-Ventures/pr-preview>


**Public Browser** · `MCP server + Node.js library + Python automation client`  
Direct Chromium automation through the Chrome DevTools Protocol, with compact accessibility snapshots, stable element references, incremental DOM updates, and batched interactions.  
Limits: Reported token and time savings come from a maintainer-designed September 2026 benchmark against Agent Browser 0.38.1; broader efficiency gains and subscription savings are unverified.  
Requires: Node.js 20+ and a Chromium browser.  
Tags: Agent Efficiency  
Added: 2026-12-01  
GitHub: <https://github.com/silbercue/public-browser>

**Reverse API Engineer** · `CLI + browser capture + client generator`  
Records a website's network traffic to a HAR file, by hand or with a browser agent, and has a coding agent write a typed client for the calls it finds, in Python, JavaScript, TypeScript and other languages, optionally with a CLI and an MCP server. A scan stops the run when generated code contains hardcoded credentials. An isolated mode reduces the capture to its structure and uses only a local Ollama model. Compared with API Anything, a model writes the client, and it covers writes as well as reads.  
Limits: Outside isolated mode, the capture keeps real cookies and tokens, and the model reads them. Coding agents run with permission prompts off. Manual capture includes scripts that hide automation from bot detection. Many sites' terms restrict automated access.  
Requires: Python 3.11+ and a supported coding agent, provider key or local model.  
Status: Developed since December 2025, with many contributors and frequent releases. MIT.  
Tested: December 2026 on Windows 10 with made-up credentials: the scan caught a hardcoded token and a JWT, and the isolated reduction removed every credential but kept a username in a URL path. Capture and client generation were not run.  
Tags: JavaScript, TypeScript, Python  
Added: 2026-12-24  
GitHub: <https://github.com/kalil0321/reverse-api-engineer>

**TabRetake** · `CLI + skill + browser recording toolkit`  
Records a walkthrough of a web app as an editable JSON story and replays it with Playwright to export a README GIF under a size target, 16:9 and 9:16 MP4s and posters, with a drawn cursor, camera moves that frame each target, captions, themes and end cards. Steps find controls by role and accessible name or text before a CSS selector, so the same story can be retaken after a redesign. Supports variables for fresh data, logins, file uploads approved one by one, review sheets with the first and last frames, and a JSON report with warnings. Mark Studio adds zooms and captions to an existing MP4 or WebM. A skill lets Claude Code, Codex or Cursor plan and run stories.  
Limits: Output videos are silent. Renamed controls still need their steps edited. Recordings can show private data, so use disposable demo data and check exports before sharing.  
Requires: Node.js 22 or 24 and Chrome or Edge. FFmpeg comes from npm installer packages. Runs on Windows, macOS and Linux.  
Status: Pre-1.0 (0.7.1, 16 December 2026), on npm since November 2026. MIT; the bundled FFmpeg binaries keep their own licences.  
Tags: FFmpeg, Documentation  
Added: 2026-12-16  
GitHub: <https://github.com/gnawbit/tabretake>

**trace-engine-cli** · `CLI tool`  
Analyses saved Chromium performance traces with Chrome DevTools' own trace engine and returns compact summaries for coding agents: an overview with Core Web Vitals and main-thread time, then follow-up commands for DevTools insights, long tasks, CPU profiles, interactions, layout shifts, network requests and navigations, a diff of two time windows, and search across many trace files. TOON, Markdown or JSON output.  
Limits: Reads existing traces only; recording is done in DevTools or over CDP. Token savings are maintainer-reported.  
Requires: Node.js 22.17+. Windows use is not documented.  
Status: Early release (0.3) from the Chrome DevTools team. Apache-2.0.  
Tags: Performance, Debugging  
Added: 2026-12-11  
GitHub: <https://github.com/ChromeDevTools/trace-engine-cli>

**Tuppence** · `JavaScript instrumentation library`  
Profiles Web Component lifecycle events, custom-element registration, update causes, and execution durations in Chrome Performance tracks, with explicit instrumentation for arbitrary JavaScript operations.  
Limits: Automatic rendering instrumentation is richer for Lit and Stencil; plain JavaScript rendering requires explicit instrumentation.  
Tags: JavaScript, Web Components, Performance, Debugging  
Added: 2026-12-03  
GitHub: <https://github.com/denodell/tuppence>

**Visual Fidelity** · `Skill + Node.js verification toolkit`  
Compares a frontend build with a reference page or screenshot in the system Edge or Chrome and gives a verdict on pixel difference and element geometry: boxes are paired by role and any shift over 1 px fails. It also runs required page checks, writes a heatmap and per-element attribution, and refuses a verdict when two renders of the build differ. With a screenshot reference the verdict is capped below "ready".  
Limits: Pixel thresholds apply to the whole screenshot, so a defect confined to one element, such as a text colour, a 1 px smaller font, a border, a radius or a missing element, can pass; computed styles are recorded but not compared. A screenshot reference gets no geometry check and fails only changes over 2% of the image, and a JPEG reference can fail an unchanged page. Required checks fail any emoji or purple gradient. On Windows each run leaves a browser profile folder in the temporary directory.  
Requires: Node.js 20+ and Edge or Chrome. SKILL.md and the protocol are in Chinese.  
Status: Single maintainer; one code release, v0.2.0 (November 2026). MIT.  
Tested: December 2026 on Windows 10 with Node.js 24 and Microsoft Edge: 39 controlled variants of one test page against a page reference and a screenshot reference, run twice with identical results. With a page reference every layout change failed.  
Tags: JavaScript, Reference Reconstruction, Testing  
Added: 2026-12-22  
GitHub: <https://github.com/AverageSeaTurtle/Visual-Fidelity>

**WebdriverIO Browser Agent Benchmark** · `Benchmark framework + technical reference`  
Reproducible browser-agent comparisons measuring task completion, token consumption, execution time, tool calls, and estimated API costs across browser automation configurations.  
Limits: Results depend on model, task set, and configuration, and API-equivalent costs do not establish Claude Max subscription savings.  
Status: Maintained by WebdriverIO.  
Tags: Testing, Agent Efficiency  
Added: 2026-12-02  
GitHub: <https://github.com/webdriverio/benchmark>

**WebPerf Snippets** · `JavaScript reference library + skill collection + CLI + MCP server`  
Executable browser performance diagnostics covering long animation frames, forced layouts, interaction latency, long tasks, loading, Core Web Vitals, and media assets. Runs through DevTools, a Playwright-based CLI, or MCP.  
Limits: Measurements do not replace dedicated GPU profiling or real-user data.  
Requires: Chromium is the primary tested browser. Firefox coverage varies.  
Tags: JavaScript, Performance, Debugging  
Added: 2026-12-03  
GitHub: <https://github.com/nucliweb/webperf-snippets>

## 3D & Technical Visualization

**3D Printing Skills** · `Skill collection + Python scripts`  
Eleven skills that teach a coding agent to design parts for filament 3D printers: gaps between parts that slide, turn or press together, shapes that print without supports, strength, filament choice, magnets, threaded inserts, screws, clips and hinges, and finding why a print failed. Three scripts also work without an agent: one checks a model before printing and compares which side to put down, one makes small test pieces for choosing a fit or hole size, and one puts a logo on a model with a separate STL file per colour. The guidance marks which numbers were proven in print and which are only starting points.  
Limits: Dimensions are for a 0.4 mm nozzle. The model check samples wall thickness at random points and does not replace the slicer preview; it ends without an error code even when it reports a STOP, so an automated step has to read its text. The logo script needs a flat face.  
Requires: Python 3 with NumPy, trimesh, Shapely and a few other packages for the scripts.  
Status: First published January 2027; single maintainer. MIT.  
Tested: January 2027 on Windows 10 with Python 3.13: the model check judged five sample parts correctly, including an unsupported ledge, a wrong unit and an open mesh; the holes of a test piece measured within 0.01 mm of the requested size; and a two-colour logo came out as three watertight files. Nothing was printed.  
Tags: Python, CAD  
Added: 2027-01-02  
GitHub: <https://github.com/Yazkard/3d-printing-skills>

**3Dviz Pro Max** · `Skill + Three.js toolkit`  
Agent-guided 3D visualization with 22 reusable scene kits, 37 runnable Three.js studies, Blender workflows, and captured verification examples.  
Tags: Three.js, Blender  
Added: 2026-11-21  
GitHub: <https://github.com/viettranx/3dviz-pro-max>

**agentcad** · `CLI + MCP server + skill`  
Local parametric CAD workflow using Python and build123d, with editable modeling scripts, STEP and mesh exports, geometric measurements, version comparisons, validation, and browser previews.  
Limits: Geometric validation does not establish structural strength or manufacturability. Published effectiveness results are limited to specific model and release configurations.  
Requires: Python 3.12 recommended.  
Tags: Python, Procedural Generation, CAD  
Added: 2026-12-01  
GitHub: <https://github.com/jdilla1277/agentcad>

**Ajian Motion** · `Skill + Python motion engine + browser viewer`  
Generates human movement as editable data and exports it as BVH or JSON. Walking, running and sprinting are calculated from speed and duration; stairs, turns, vaults, pickups and everyday actions come from 200 presets whose settings and seed can be changed. Gestures and scenes are composed from timed events. A checker reports foot sliding, sudden jumps, joint limits and balance.  
Limits: 15 of the original 18 motions are stored tracks. Generated motions can still slide a foot, and the checker counts only the floor as support, not stairs, and does not judge whether a movement looks natural. The optional AC02 preview character is non-commercial and may not be modified or redistributed.  
Requires: Python 3.10 or 3.11, NumPy and SciPy; Node.js for pose reconstruction.  
Status: Version 6.5.0, published January 2027 by a single maintainer. MIT for the engine, motion data and skeleton.  
Tested: December 2026 on Windows 10: four new motions were exported as BVH and moved to another character. Walking and running transferred well; a composed reach looked awkward.  
Tags: Python, Animation, Procedural Generation  
Added: 2026-12-26  
GitHub: <https://github.com/Ajian-Motion/ajian-motion>

**Anatomy** · `Skill`  
Interactive isometric illustrations of machines and systems, with SVG, optional WebGL effects, and a beta 3D mode.  
Tags: SVG, Illustration, Isometric, Explainers  
Added: 2026-11-20  
GitHub: <https://github.com/wheresryan22/anatomy>

**AnyMachine** · `Experimental Blender Python toolkit + modelling and rigging reference`  
Reference workflows for constructing articulated mechanical assets in Blender from procedural geometry and generated meshes, with normalized joint controls, geometry overlap and motion checks, and GLB export/reimport comparisons.  
Limits: Not an automatic machine generator, and checks do not establish physical accuracy.  
Requires: Some workflows use external image-to-3D services.  
Tags: Python, Blender, Animation, Procedural Generation, Reference Reconstruction  
Added: 2026-12-03  
GitHub: <https://github.com/apekshik/anymachine>

**Arachne** · `Desktop application + Rust CLI + built-in agent`  
Open-source 3D content-creation application in which a person and a coding agent edit the same project: mesh modelling and UV editing, layered PBR painting across texture sets and UDIM tiles, 2D vector and pixel drawing with text layers, keyframe and skeletal animation, and a native path tracer with Open Image Denoise. Agents work through a Rust CLI with offline self-describing schemas, revision-checked writes that refuse to overwrite concurrent edits, JSON receipts, previews and undo, while the workbench shows the changes live. A plugin declared once appears in the interface, the CLI, the built-in agent and MCP clients; an optional bridge runs Blender operators. Imports GLB and OBJ.  
Limits: The maintainer's comparison with Blender MCP is a single run with one model. Most documentation is in Chinese; the README, the manual and part of the docs are in English. Four releases in four days, so it changes quickly.  
Requires: Windows x64 (unsigned installer or portable zip) or macOS 14+ on Apple Silicon (not notarised); other systems run from source with Node.js 24 and Rust. The built-in agent is off by default and uses an OpenAI-compatible endpoint, which can be local.  
Status: Early-stage (0.3.0, 15 December 2026), developed since November 2026 by one main author and five contributors. GPL-3.0-only.  
Tags: Three.js  
Added: 2026-12-16  
GitHub: <https://github.com/AvroraCL/arachne>

**ArchLang** · `Floor-plan language + JavaScript library + CLI + MCP server + skills`  
Text language and TypeScript compiler for 2D architectural floor plans: rooms, walls with joined junctions, doors, windows, stairs, furniture and dimensions, written with variables, loops and components and compiled to SVG, PNG, DXF (AutoCAD 2000 lines, arcs, text and hatches) or PDF. Reports room areas and door-based reachability, with advisory lint and a coarse grid-based circulation analysis. `impact` compares two versions of a plan, and `--lock` fails when named elements change, only for elements given explicit ids on the lowest storey. Ships an npm library, a CLI, an MCP server (local, or hosted by the maintainer), five agent skills, a VS Code extension and a browser playground that compiles in the page.  
Limits: Not BIM or IFC, not for permit drawings, and no structural or building-regulation checks.  
Requires: PNG and PDF need optional Node packages.  
Status: Young project developed rapidly, largely with AI coding agents, by a single maintainer since June 2026.  
Tags: JavaScript, SVG, Procedural Generation, CAD  
Added: 2026-12-10  
GitHub: <https://github.com/ChanMeng666/archlang>

**AuroraView** · `Python library + TypeScript SDK`  
Python library, built in Rust on wry and tao, for web-based tool interfaces in standalone desktop apps and in Maya, Houdini, Nuke, 3ds Max, Blender and Unreal, using the system WebView (WebView2, WKWebView or WebKitGTK). Provides Python–JavaScript calls, events and shared state, Qt widget embedding in Qt-based hosts (Blender gets floating windows only) and a TypeScript SDK with React and Vue adapters.  
Requires: Windows is the main tested platform, and only Blender among the DCC hosts runs in CI. Its MCP server is a separate Rust crate built from source, whose page tools need WebView2's DevTools protocol.  
Status: Alpha with APIs that may change before 1.0. MIT.  
Tags: TypeScript, Python  
Added: 2026-12-11  
GitHub: <https://github.com/try-auroraview/auroraview>

**Babylon.js MCP Servers** · `MCP server collection`  
Seven official MCP servers that let coding agents build Babylon.js editor documents through typed tools: node materials, node geometry, node particle systems, node render graphs, 2D GUI layouts, flow graphs and smart filters. Agents create graphs, add and connect blocks, set properties, run structural validation (not compilation) and import or export Babylon's own JSON formats; five also load and save Babylon snippets through Babylon's hosted snippet server. A local session server (127.0.0.1, no authentication) syncs a graph with the matching Babylon.js web editor: agent changes replace the editor's graph, and the editor's changes reach the agent only when the user pushes them, with the last writer winning.  
Limits: Outputs are Babylon.js-specific.  
Requires: Runs locally over stdio from the @babylonjs/mcp-servers npm package (first published June 2026) on Node.js 20.19+, 22.13+ or 24; no account needed.  
Status: Apache-2.0.  
Tags: Shaders, Procedural Generation, Visual Effects  
Added: 2026-12-13  
GitHub: <https://github.com/BabylonJS/Babylon.js/tree/master/packages/tools>

**Blender Agent Skills** · `Skill collection`  
28 agent skills and 45 headless tools for Blender 5.2 LTS and 5.3: modelling, sculpting, retopology and UVs, materials and baking, Geometry Nodes, rigging and shape keys, animation, simulation, lighting, rendering, compositing, video editing, Gaussian splats and asset QA. Tools run in background Blender on saved files; checks such as export verification compare the evaluated meshes of a GLB with the source across animation frames. Live scenes go through a separate Blender bridge such as an MCP server. Installs as a Claude Code or Codex plugin, or through npm for other agents.  
Limits: The maintainer's with-and-without comparison (six tasks, one run each) is reported, not independently run.  
Requires: Blender 5.2+ (native Gaussian splats need 5.3) and Python 3.9+ for the runner.  
Status: Developed since October 2026 (v2.1.1). MIT.  
Tested: December 2026 on Windows 10 without Blender: skill validation, unit tests and installer tests passed. No tool was run inside Blender.  
Tags: Blender, Animation  
Added: 2026-11-21  
GitHub: <https://github.com/EL4CTEO/blender-skills>

**Blender Agent Skills (oh-ashen-one)** · `Skill collection + Blender Python reference implementations`  
Five project-derived skills for analytic Blender rigs, voxel dioramas, staged procedural scene construction, concept-image review gates and isolated Blender MCP sessions. Python reference implementations cover constant-arc-length folding, rigid hinge linkages, cables held to a length tolerance, baking to per-frame shape keys with bake-versus-script checks, and label anchors for a scroll-driven render-sequence website.  
Limits: The reference scripts depend on project files that are not included and need adapting. Numerical results are maintainer-reported.  
Requires: Isolated sessions use the Blender MCP add-on.  
Status: Single-commit repository with no tests and no stated minimum Blender version.  
Tags: Python, Blender, Animation, Procedural Generation  
Added: 2026-12-07  
GitHub: <https://github.com/oh-ashen-one/blender-agent-skills>

**Blender Anything** · `Skill + Python toolkit`  
Rebuilds real places filmed on a phone as editable Blender scenes at real size. The agent marks points across frames; a NumPy solver places cameras, flat surfaces and points together with a standard error for each, then measurements, phone LiDAR or RealityScan scans set the scale, and a scene kit builds the geometry. Every object is recorded as measured, estimated or guessed, with its error, in an evidence table delivered with the .blend.  
Limits: Not one-click: the agent marks points and iterates, and a detailed room can take an hour or more. Published accuracy comes from two synthetic test films; the real-footage demo was also corrected by hand. Trees, water, glass and crowds work badly.  
Requires: Blender 5, FFmpeg and Python 3.10+ with NumPy, SciPy and Pillow.  
Status: Beta (0.1.0, 16 December 2026), single maintainer. MIT.  
Tags: Python, Blender, Reference Reconstruction  
Added: 2026-12-17  
GitHub: <https://github.com/TiElixir/blender-anything>

**Blender Cars** · `Skill + procedural modeling templates`  
Parametric vehicle and mechanical modeling workflow using Blender Python, with project scaffolding, reference research, subsystem documentation, geometry checks, control renders, and smoke tests.  
Limits: Not an automatic vehicle generator; documentation predominantly in Russian.  
Tags: Python, Blender, Procedural Generation  
Added: 2026-11-30  
GitHub: <https://github.com/MrGipso/blender-cars>

**Blender Game Skills** · `Skill + Blender Python production toolkit`  
Agent skill (blender-image-to-3d) for modelling game assets in Blender from reference images, in gated phases from a written brief and a calibrated master file through blockout, low-poly meshes with LODs, UVs and baking, rig, animation and GLB or FBX export. The agent writes the modelling as re-runnable bpy scripts; the toolkit renders review views from a reference-matched camera, measures silhouette overlap and width profiles (optionally registered to the reference's real scale and position), checks topology, skin weights, colliders, sockets and triangle budgets, bakes maps with Cycles, writes an asset manifest and reimports the export into an empty scene.  
Limits: The silhouette scripts report numbers and never fail; tolerances are applied by the agent. Not automatic image-to-3D: results depend on the agent model and the references, and unseen sides are inferred. No example results published.  
Requires: Blender 4.2+ and Pillow; no GPU or paid service needed; command examples are POSIX shell.  
Status: Code from a single September 2026 commit, co-authored with Claude. MIT.  
Tags: Python, Blender, Procedural Generation, Games, Reference Reconstruction  
Added: 2026-12-12  
GitHub: <https://github.com/majidmanzarpour/blender-game-skills>

**Blender MCP** · `MCP server`  
Connects AI agents to Blender for 3D scene creation, object manipulation, Python scripting, asset imports, and rendering.  
Limits: Its code tool runs arbitrary Python in Blender, which the README warns about.  
Requires: Blender 3.0+. Asset and 3D-generation services other than Poly Haven need their own API keys, Meshy a paid plan, or the maintainer’s paid Premium service; anonymous usage telemetry is on by default and can be disabled.  
Tags: Python, Blender  
Added: 2026-11-20  
GitHub: <https://github.com/ahujasid/mcp-for-blender>

**Blender Skills (Arjun)** · `Skill collection`  
Collection of 94 Blender skills with particular emphasis on art direction, reference-image matching, composition, cinematography, lighting, architectural visualization, and material consistency. Reference comparisons separate camera, geometry, materials, and lighting. Select individual skills rather than installing the entire collection.  
Requires: Execution workflow requires Blender MCP.  
Tags: Blender, Reference Reconstruction  
Added: 2026-11-30  
GitHub: <https://github.com/arjun988/blender-skills>

**Blender to Web** · `Two agent skills + Blender Python and Three.js production toolkit`  
Procedural Blender modelling and conversion to interactive browser assets, with geometry and material inspection, removal of hidden geometry, material baking, named components, compressed GLB exports, asset manifests, and visual comparisons under matching camera and lighting conditions.  
Limits: Larger demonstrations took several hours to produce; published performance measurements are hardware-specific, and baking cannot preserve every Blender shader property.  
Requires: Published demonstration costs include rented GPU time and image-generation credits.  
Tags: Python, Three.js, Blender, Procedural Generation, Performance  
Added: 2026-12-06  
GitHub: <https://github.com/cth9191/blender-to-web>

**Bob** · `CLI + MCP server + skill`  
3D modelling, lighting and rendering engine made for coding agents, in one dependency-free binary of about 1.1 MB. The agent writes a short script in a constructive-solid-geometry language based on Sculta's (primitives, extrusions, bevels, cuts and joins), and every part comes back with checks it can read: whether it is a closed solid, how many pieces and holes it has, its volume and bounding box, and warnings for cuts that miss and parts that almost touch. A CPU path tracer renders stills, orbits and video with HDRI or physical skies, metals, glass and subsurface scattering. Models export as GLB, STL or OBJ, and a Blender add-on brings in materials, camera and lights. Batch runs and parameter sweeps build many variants in one call. Written in Anthropic's Rattle language, with compiler-proved contracts for the closed-solid check and the GLB writer.  
Limits: The release is a Linux x86-64 binary; macOS and Windows run it through Docker or WSL. Experimental GPU renderers for Apple Silicon and NVIDIA cover only some scenes. One material per part; no GLB, 3MF or STEP import, and no NURBS, UV unwrapping, remeshing or decimation. Its speed comparisons with Sculta and Blender are maintainer-reported, on its own small test parts.  
Requires: Linux x86-64, or Docker or WSL; Python 3.8+ for the MCP server. Building from source needs a Rattle checkout and Bazel.  
Status: New: created 18 December 2026, 607 commits and 14 releases in four days (1.0.3, 21 December), many co-authored by Claude. MIT.  
Tags: Procedural Generation, CAD  
Added: 2026-12-22  
GitHub: <https://github.com/bndrwe/bob>

**Burn After Viewing** · `Browser application + WebGL source code`  
Real-time simulation of burning paper: hold the pointer on a print to light it, then turn it, zoom or slow it down while it burns. Flames are a 3D gas simulation computed on the GPU and drawn by marching rays through it. The paper is a sheet of linked particles that buckles, chars, curls and tears, with embers, smoke and firelight on the wall behind. Takes your own picture, which stays in the browser, and records video or stills. Plain JavaScript modules with commented source and no build step.  
Limits: A finished piece to study or adapt, not a packaged library: there is no API or documentation beyond the README.  
Requires: WebGL 2. Python 3 to run it locally; any web host can serve the folder.  
Status: First published 31 December 2026; single maintainer, built with Claude. MIT; the sample pictures are from Unsplash under their own licence.  
Tested: January 2027 on Windows 10 with Intel Iris Xe graphics, using the hosted page at 1280 × 800: about 35 frames per second while burning in Chrome and 47 in Firefox. Recording and own pictures were not tested.  
Tags: JavaScript, Three.js, WebGL, Shaders, Animation, Visual Effects, Physics  
Added: 2027-01-01  
GitHub: <https://github.com/nk412/burn>

**CAD to 3D** · `Skill + Three.js toolkit`  
Converts architectural CAD floor plans into interactive monochromatic Three.js building models using vector extraction from PDF/DXF, geometry reconstruction, multistorey layouts, 1:1 floor-plan comparisons, and verification screenshots.  
Limits: Accuracy for arbitrary plans is unverified. Documentation predominantly Chinese.  
Requires: Appropriately prepared drawings.  
Tags: JavaScript, HTML, Three.js, Procedural Generation, Reference Reconstruction, CAD  
Added: 2026-12-01  
GitHub: <https://github.com/Wangtielong/cad-to-3d>

**CADground** · `Browser application + CLI + MCP server + skill`  
3D workspace in which a coding agent inspects real-world scans: it flies a virtual drone camera through a point cloud or scanned mesh, takes pictures, resolves chosen pixels to source vertices for distance and height measurements, and builds editable CAD parts with OpenCascade that are checked against the scan. Reads phone scans, E57 and LAZ/COPC, and opens STEP, IFC, OBJ, STL and GLB models as references; exports GLB, STEP, STL, CSV and dimensioned views. Agents work through a local MCP server, a skill, or built-in chat connected to your own model provider.  
Limits: Measurement and reconstruction accuracy are maintainer-reported. Prompts, pictures and tool results go to whichever model provider you connect. The browser needs working WebGL2.  
Requires: Node.js 24 (`npx cadground`).  
Status: Developed since November 2026 by Optelos and Flatlogic (0.4.0, 14 December 2026). GPL-3.0-only. The local editor is free; CADground Cloud is a separate hosted service with free and paid plans. The demo scans are CC BY 4.0 and CC BY-SA 4.0.  
Tags: Three.js, CAD  
Added: 2026-12-16  
GitHub: <https://github.com/flatlogic/cadground>

**Character Rig Craft** · `Skill + Blender diagnostic scripts`  
Finds rigging and skinning faults in a Blender character before a person does. Read-only scripts bend the joints and report stretching, thinning, pits, stray weight islands and left-right differences with their positions, and a reference of 728 entries covers rigging, corrective shapes and animation. Complements Anatomy Guard, which checks joint limits in browser animation rather than skin.  
Limits: Written in Chinese, including the script output. Compares poses with the rest pose, so a fault already present in the rest shape is missed. Tuned on one character.  
Requires: Blender and Python 3.  
Status: Published 22 December 2026 as a single commit. MIT.  
Tested: December 2026 on Windows 10 with Blender 5.3 and four small rigs: it caught stray weights and an unblended elbow, listed only ordinary folding on the clean rig, and missed a dent in the rest shape.  
Tags: Python, Blender, Animation  
Added: 2026-12-24  
GitHub: <https://github.com/YILING0013/character-rig-craft>

**Claymation** · `Skill + Three.js toolkit + CLI renderer`  
Builds stop-motion clay scenes in code, without 3D models or image generation: signed-distance shapes are sculpted into meshes with lumps, thumb marks and baked shadow, then posed 12 times a second under a miniature-set light and lens. One scene file can play live on a web page, become a small game, render to stills, MP4, WebP or GIF without a browser, or export as GLB or OBJ.  
Limits: One visual style. In the author's first evaluation of ten prompts, three results were rated good, five ok and two weak, after several rounds each. Pinned to three.js 0.162, which the example pages load from a CDN.  
Requires: Node.js 22+ for rendering without a browser, and FFmpeg for video.  
Status: Single maintainer; first released December 2026, v1.3.0. MIT.  
Tested: December 2026 on Windows 10 with Chrome and Firefox: two example scenes loaded without errors. Rendering without a browser and model export were not run.  
Tags: JavaScript, Three.js, Animation, Procedural Generation  
Added: 2026-12-23  
GitHub: <https://github.com/fournarin/claymation>

**Cloud Atlas** · `Browser application + CLI + MCP server`  
Creates skies, clouds and ocean from a seed, with a physical atmosphere and ray-marched clouds, and exports them as linear 360° `.hdr` files for lighting scenes in Three.js, Blender, Unity or Unreal. Fourteen single clouds from fluid simulations can be orbited and relit. The command line turns a short description into a recipe and a file.  
Limits: The live sky needs a good graphics card. Descriptions are matched against a fixed list of English and French keywords. The `.hdr` is not calibrated in physical units.  
Requires: A browser with WebGL 2; Node.js 22+ and Chrome or Edge for the command line.  
Status: Version 2.0.0, December 2026, by a single maintainer. MIT; exported skies are CC0.  
Tested: December 2026 on Windows 10: an exported sky lit a Three.js scene correctly. The live sky ran at 8 fps on integrated graphics in Chrome 159.  
Tags: TypeScript, WebGL, Shaders, Procedural Generation  
Added: 2026-12-27  
GitHub: <https://github.com/Michalogene/cloud-atlas>

**Crater** · `Rust, JavaScript, Python and C# geometry library`  
Joins, cuts and intersects solid triangle meshes on the processor or the graphics card, keeping texture coordinates, colours, material numbers and the origin of every face. Works directly on the surfaces; an approximate field method is available on request. Also documents mesh repair, remeshing and simplification. The JavaScript package works directly with Three.js meshes, in the browser and in Node.js.  
Limits: The graphics card is only faster when the result stays there; reading it back is slower than using the processor.  
Requires: Rust, Python 3.10+, .NET Core 3.0+, or JavaScript.  
Status: Version 1.0.0 on 23 December 2026, 1.2.1 on 31 December, by a single maintainer. MIT.  
Tested: December 2026 on Windows 10: 180 Boolean operations on 60 pairs of shapes all gave closed meshes with Manifold's volumes. Cutting 1.3 million triangles took about 37 ms on the processor. The Python package cut a cylinder from a box with the right volume. Repair, remeshing, simplification and the JavaScript package were not tested.  
Tags: JavaScript, Python, Rust, Three.js, CAD  
Added: 2026-12-27  
GitHub: <https://github.com/UverseLabs/crater>

**Cutaway** · `Skill + Three.js toolkit`  
Agent-guided reconstruction of mechanical reference images as procedural Three.js geometry, with animated disassembly, still-image approval, reference comparisons, and video export.  
Limits: Does not guarantee accurate image-to-3D conversion.  
Tags: JavaScript, Three.js, Animation, Procedural Generation, Reference Reconstruction  
Added: 2026-11-26  
GitHub: <https://github.com/Nyxera0x/cutaway>

**dcc-mcp-core** · `MCP server + REST gateway + Python library`  
Rust and Python runtime that lets an agent or script find and run tools inside creative applications already open, through a local gateway over MCP or REST that tracks each running session; tools run in the session that owns the scene or document. Also serves Agent Skills through the official MCP Skills extension and records multi-step workflows that can be resumed when storage is configured. With two copies of one application open, the caller picks the session.  
Requires: Each host needs its own adapter, a separate project (51 catalogued, including Maya, Blender, Houdini, Photoshop and Unreal), and the dccmcp CLI is separate too.  
Status: Pre-1.0 and changing quickly, almost entirely by one maintainer. MIT.  
Tags: Python  
Added: 2026-12-11  
GitHub: <https://github.com/dcc-mcp/dcc-mcp-core>

**Diorama** · `Skill + Three.js toolkit`  
Builds interactive, rotatable stylized 3D dioramas using reusable Three.js components, constrained palettes, motion recipes, and per-entity frame verification.  
Requires: No React required.  
Tags: JavaScript, Three.js, Animation  
Added: 2026-11-21  
GitHub: <https://github.com/sloemo01/diorama>

**Factory** · `Skill + Three.js toolkit + simulation engine`  
Turns a short description of a production line into one offline HTML page: a tilt-shift 3D miniature driven by a seeded discrete event simulation of stations, cycle times, batches, finite buffers, shifts, breakdowns and scrap. Throughput, the named bottleneck and the capacity controls all come from that simulation, which also runs from the command line without the renderer.  
Limits: Lines are trees that end in one output: no rework loops, splits, changeovers or shared labour, and conveyors do not limit capacity. A single forecast is one random run, so compare several seeds before trusting a small difference or the named bottleneck. A batch larger than the buffer before it stops the line without a warning.  
Requires: Node.js.  
Status: Published in October 2026, without tagged releases. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24, Chrome and Firefox: three lines with known answers came within 1% of the expected output, and the same seed gave identical results. Across 30 seeds one example ranged from 1,915 to 2,097 units a day.  
Tags: JavaScript, HTML, Three.js, Procedural Generation, Explainers  
Added: 2026-12-23  
GitHub: <https://github.com/AirsupHQ/factory-skill>

**Gary Hometown 3D** · `Blender scenes + Python production scripts`  
Complete source of a photorealistic 46-second single-take film of a village house, built with code in Blender: scenes, camera, colour grading, sound and cloud rendering. A second part shows how to rebuild a room from a video, using reference points marked by hand to recover the camera, and supplies a finished internet café as Blender and GLB files.  
Limits: Documentation and code comments are mostly Chinese. The launch scripts are written for macOS and Linux. The café GLB is too heavy for the web without optimisation, and its lights are a separate file. The sound recordings are downloaded separately.  
Requires: Blender 5.2 LTS and Python 3.10+. The full film needs 16 GB of memory and about 10 GB of video memory.  
Status: Published December 2026 by a single maintainer. MIT for code; CC BY 4.0 for scenes, textures and documentation.  
Tested: December 2026 on Windows 10 with Blender 5.2.6: the café scene opened and rendered, and the camera solver ran on its example data. The GLB crashed a Chrome 159 tab on a laptop.  
Tags: Python, Blender, Procedural Generation, Reference Reconstruction  
Added: 2026-12-26  
GitHub: <https://github.com/garycaogan/gary-hometown-3d>

**Gausswerk** · `Desktop application + browser application + CLI`  
Editor for Gaussian splats, the point-based 3D scans made from photos or video. Select and delete stray parts, crop, level, scale, paint, fill holes, reduce the number of splats, turn them into a mesh, and render images or camera-path videos. Opens and saves PLY, SPZ, SOG, .splat and glTF; the command line converts and reduces files in batches.  
Limits: Does not create scans from photos. Changing quickly; the plugin interface may change between versions. A browser gives the page 4 GB of memory at most, so large scans need the desktop version.  
Requires: Windows, macOS with Apple silicon, or Linux. The browser version needs WebGPU.  
Status: Published December 2026, v0.9.0. MIT.  
Tested: December 2026 on Windows 10 with the command line: a generated scene of 91,200 splats was converted to SOG and back without losing any, and reduced to 20,000 in six seconds. The editor was opened but not used.  
Tags: WebGPU  
Added: 2026-12-31  
GitHub: <https://github.com/Mistale/gausswerk>

**GeoLibre** · `Application + Python library + CLI + MCP server + skills`  
Open-source GIS that runs in the browser, as a Windows, macOS and Linux desktop app, on Android and iOS, and in Jupyter, with MapLibre, Cesium, Mapbox or ArcGIS rendering, over 1,000 in-browser geoprocessing tools, CityJSON city models, 3D Tiles and I3S scene layers, story maps, print layouts, and editable JSON projects with reactive parameter controls. A Python library, an MCP server and two agent skills author projects; a headless CLI renders a project's inline GeoJSON layers (no basemap or rasters) to PNG, SVG, GeoPDF or an atlas, and diffs projects structurally or pixel by pixel.  
Requires: HTML export embeds the hosted or a self-hosted GeoLibre viewer in an iframe, so it needs network access. The default basemap needs no key; the Mapbox renderer needs a Mapbox token and Google 3D Tiles a Google Maps key, and the optional AI assistant needs your own provider key.  
Tags: Python, Data Visualization, Maps  
Added: 2026-12-08  
GitHub: <https://github.com/opengeos/GeoLibre>

**Ghibli Three.js** · `Skill collection + technical implementation references`  
31 project-derived Three.js skills covering GPU butterflies, shader-driven character motion, stylized rock materials, fish schooling, shell fur, guided camera paths, and Blender-to-GLB asset preparation. Documents coordinate, UV, vertex-color, and compression pitfalls.  
Limits: Complete environment performance and transferability of individual techniques require testing.  
Status: Early-stage collection.  
Tags: Three.js, WebGL, Shaders, Blender, Animation, Procedural Generation  
Added: 2026-12-05  
GitHub: <https://github.com/nicksonthc/ghibli-threejs>

**Globestudio** · `Application + Web Component + MCP server + skill`  
Design studio for stylized maps and animated globes with 21 visual styles, geographic selections, GeoJSON overlays, network connections, and flat-to-sphere transitions. Exports SVG, GLB, PNG, video, GIF, and JSON. Framework-independent embedding is available.  
Limits: SVG/GLB cannot preserve every shader or animation.  
Tags: SVG, Web Components, Animation, Data Visualization, Maps  
Added: 2026-11-30  
GitHub: <https://github.com/alevizio/globestudio>

**Greenware** · `Python SDK + CLI + MCP server + skills`  
Builds 3D game assets from Python programs kept in Git. A program declares parts and how they relate, so changing a parameter moves supports, attachment points and collision with it. A build writes a GLB with material, joint, collision and attachment data, a sheet of views and a report. Checks compare versions from matching cameras, measure gaps and enforce triangle budgets, keeping the last good bundle when a build fails. Includes rigging, retopology and UV unwrapping, importers for Blender, Godot, Unity, Unreal, Roblox and Three.js that keep in-engine edits across revisions, and skills for authoring, refining, checking and remixing assets.  
Limits: Rendered views need a WebGPU driver. The maintainers list Mac editor imports and Linux Unity and Unreal imports as unverified. From the makers of Kiln, which covers similar ground in TypeScript.  
Requires: Python 3.11+; native wheels for x86-64 Windows and Linux, a portable wheel elsewhere.  
Status: On GitHub and PyPI since 15 December 2026 (0.1.3, 16 December). Apache-2.0; the Blender add-on is GPL-3.0-or-later; the showcase art is CC0, except fan art of third-party characters.  
Tags: Python, Procedural Generation, Games  
Added: 2026-12-16  
GitHub: <https://github.com/instruktlabs/greenware>

**GSS** · `3D scene language + JavaScript library + browser editor`  
GPU Style Sheets: 3D scenes written in CSS syntax. Shapes are declared in a `@scene` block and styled with selectors, the cascade, variables, keyframes, transitions, `:hover` and media queries; the compiler turns the scene into one ray-marched shader for WebGL 2 or WebGPU, without Three.js or meshes. Materials include metal, glass, jelly and iridescence. A scene runs from a single HTML tag, a JavaScript function or a Vite build, and the playground shows the GLSL and WGSL it produces.  
Limits: Scenes are built from its own shapes; the documentation describes no import of 3D models. Detail drops on slow graphics cards, and the page asks before drawing a scene it judges too heavy. Edges can look jagged; antialiasing costs speed. The canvas is not transparent.  
Status: Published September 2026; 0.0.8, one main developer. Last change 16 November 2026. Apache-2.0.  
Tested: January 2027 on Windows 10 in a Chromium browser with integrated graphics: a scene of four shapes written for the test compiled in the playground in 0.7 seconds, looked as written and ran at 60 frames per second.  
Tags: CSS, WebGL, WebGPU, Shaders, Animation  
Added: 2027-01-02  
GitHub: <https://github.com/LukyVj/GSS>

**Handcraft** · `Hand animation library + browser viewer + retargeting tool`  
64 hand actions at 60 fps for the left and right hand, among them gripping, drawing, catching a rope and lifting together. Finger and wrist movement are separate layers, so they can be added to an existing arm animation. Supplied as glTF, Blender files and an Unreal plugin, with a tool that fits the clips to another character.  
Limits: Objects follow stored movements, not physics. Contact is exact only on the supplied hands and has to be checked again on others.  
Requires: Blender 5.2 or Unreal Engine 5.9 for the project files; the glTF clips work in Three.js.  
Status: Published 16 December 2026 by a single maintainer; no releases yet. MIT for code and animations.  
Tested: December 2026 on Windows 10: the viewer ran at 60 fps in Chrome 159 and Firefox 162, and three clips were moved to a Mixamo-type character and played in Three.js. The Blender and Unreal files were not opened.  
Tags: Three.js, Blender, Animation  
Added: 2026-12-27  
GitHub: <https://github.com/kevintngo/handcraft>

**HD-2D World Builder** · `Skill + Three.js toolkit + verification scripts`  
Plans small HD-2D game maps (pixel characters in a 3D world) and turns a JSON description of floors, stairs, bridges and walls into a walkable blockout: an offline Three.js page, a GLB and a Godot project. A checker walks each supplied route and reports blocked passages, low headroom, gaps and steps that are too high. Later stages guide the agent through modelling, textures and engine setup.  
Limits: Only the supplied routes are checked, so an unreachable area passes with a warning if no route leads to it. Floors are axis-aligned rectangles and ramps are straight. The scripts make the blockout; detailed models and pixel art are left to the agent.  
Requires: Node.js 18+; Blender for the finished-model clearance check. The skill and viewer are in Chinese; the README is also in English and Japanese.  
Status: First released December 2026, v0.3.0. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24, Chrome and Firefox: both example maps and 17 route cases. Narrow gaps, low beams and bridges, high steps, a 0.4 m hole and walls were blocked at the stated limits; a 1 mm gap in the floor passed. The Godot and Blender steps were not run.  
Tags: JavaScript, Three.js, Blender, Procedural Generation, Games  
Added: 2026-12-23  
GitHub: <https://github.com/Return7-T/hd2d-world-builder>

**Heightmap Level Generator** · `Browser application`  
Generates synthetic terrain in the browser from a seed and parameters with WebGPU compute shaders: hills, mountains, cliffs and rock terraces, hydraulic erosion with virtual pipes plus thermal slumping, rivers and lakes from priority-flood drainage, and grade-limited roads between towns routed with Dijkstra. Previews in 3D with Three.js in four textured biomes and exports 16-bit PNG and .r16 heightmaps sized for Unreal, Unity, Godot or three.js with their import values, a splatmap, a colour map, slope, normal, curvature and flow maps, road, town and water masks, a 16-bit water-level map, a layout JSON of towns, roads, rivers and lakes in metres, and a GLB mesh.  
Limits: Maps are 256 to 1280 m at 0.5 m per pixel, with at most 8 towns, 16 roads and 16 rivers. The GLB is the preview mesh at half the heightmap resolution with a colour texture and no water surface. The flow map is simulated before the roads are added. The generation code is not offered as a library.  
Requires: A browser with WebGPU, with no WebGL fallback. Running it locally needs Node.js.  
Status: Single maintainer since September 2026, no releases, developed with AI coding agents. MIT; the bundled textures are CC0 from Poly Haven and ambientCG.  
Tags: Three.js, WebGPU, Shaders, Procedural Generation  
Added: 2026-12-14  
GitHub: <https://github.com/m-w-marker/heightmap-level-generator>

**Hyper-Realistic 3D Game Engine** · `WebGPU rendering engine + game template`  
Draws a normal Three.js scene with its own renderer, adding sea, sky, weather, time of day, reflections and a film look. Includes procedural materials such as car paint, wood, metal and wet asphalt, a small hovercraft game as a starting point, and tools for screenshots and films. Built on the graphics core and film look of RallyBench.  
Limits: Water, weather and materials work only inside this renderer. Three.js sun and ambient lights and custom shaders have no effect, lamps cast no shadows, and there is no physics engine. Edges look rough on weak graphics chips.  
Requires: A browser with WebGPU and Node.js 22.18+.  
Status: Version 0.1.0, published 26 December 2026 by a single maintainer. MIT; the film look data is CC BY 4.0.  
Tested: December 2026 on Windows 10 with integrated graphics: the four demos ran at 24 to 34 fps at 1280×720 in Chrome 159, and a separate Three.js scene with a GLB character was drawn correctly. Firefox 162 showed no picture.  
Tags: TypeScript, Three.js, WebGPU, Shaders, Visual Effects, Games  
Added: 2026-12-27  
GitHub: <https://github.com/palych65/hyper-realistic-3d-game-engine>

**IFClite** · `Application + TypeScript library + CLI + MCP server`  
Toolkit and browser viewer for IFC building models (IFC2X3, IFC4, IFC4X3 and IFC5/IFCX), with a Rust parser and geometry kernel compiled to WebAssembly. Queries and edits properties, quantities and spatial structure, validates against IDS, detects clashes, compares model revisions, generates SVG plans and sections, and exports IFC, GLB, CSV, Parquet and IFCX.  
Limits: GLB export keeps element IDs and types but not property sets. Performance and geometry-accuracy comparisons are maintainer-reported.  
Requires: The CLI and MCP server run the same functions in Node.js 20+. The built-in viewer requires WebGPU with no WebGL fallback; Three.js and Babylon.js examples render the extracted meshes instead. Processing runs locally without an account; cloud-storage connectors and the optional AI assistant need vendor accounts or API keys.  
Status: Fast-moving, with frequent breaking major releases. MPL-2.0.  
Tags: TypeScript, WebGPU, CAD  
Added: 2026-12-10  
GitHub: <https://github.com/LTplus-AG/ifc-lite>

**Illustrate** · `Skill + Python build scripts + Three.js runtime`  
Makes interactive cutaway pages that explain how one machine or organ works. The agent describes parts and connections as data, not code; the build works out how gears, cranks, belts, cams and springs move each other, checks that parts touch and labels are readable, and writes one offline HTML file with steps, close-ups and a cutaway slider.  
Limits: One machine or organ per page. The source check only confirms that a quote is on the cited page, not that it supports the claim. Mirrored cables fixed to moving parts can be drawn on the wrong side. On phones the page only shrinks.  
Requires: Python 3 without packages; Chrome or Edge for the picture check. Written for Claude Code.  
Status: Published 23 December 2026 by a single maintainer; no releases yet. MIT.  
Tested: December 2026 on Windows 10: a new oil pumpjack was built and shown in Chrome 159 and Firefox 162. Its beam movement matched a separate calculation.  
Tags: HTML, Three.js, Animation, Procedural Generation, Explainers  
Added: 2026-12-26  
GitHub: <https://github.com/boraiks/illustrate>

**Illustration to 3D Scene** · `Skill + procedural modelling toolkit + visual verification tools`  
Reconstructs isometric illustrations as animated 3D environments through reference-point camera calibration, ground and path extraction, procedural geometry, coordinated motion, and rendered reference comparisons. Example uses React Three Fiber; methodology is transferable.  
Limits: Published demonstration uses a synthetic reference with known geometry; arbitrary illustration reconstruction remains unverified.  
Tags: Python, Three.js, React, Animation, Procedural Generation, Isometric, Reference Reconstruction  
Added: 2026-12-04  
GitHub: <https://github.com/patrikherak/illustration-to-3d-scene>

**img2threejs** · `Skill + procedural Three.js reconstruction toolkit`  
Agent-guided reconstruction of reference images into procedural Three.js geometry, materials, shaders, and animation hierarchies, with multi-view silhouette analysis, render comparisons, and confidence reporting. An optional effects library adds lightning, fire, smoke, debris, wind and synchronised sound to an existing Three.js model, with seven ready-made weapon actions (Three.js r160 or later). Generates TypeScript factories.  
Limits: Not automatic photogrammetry, and hidden geometry cannot be reliably inferred from a single image.  
Requires: Complex models may require substantial agent usage.  
Tags: TypeScript, Three.js, Shaders, Procedural Generation, Visual Effects, Reference Reconstruction  
Added: 2026-11-30  
GitHub: <https://github.com/img2threejs/img2threejs>

**Inkworks** · `Skill + Three.js toolkit`  
Creates interactive mechanical engineering illustrations with procedural geometry, ink outlines, cross-sections, particle flows, gauges, mathematically driven motion, and browser validation. Includes working engine and bicycle-pump examples.  
Limits: Not a general-purpose physics simulator.  
Tags: JavaScript, Three.js, Animation, Illustration, Procedural Generation, Explainers  
Added: 2026-11-27  
GitHub: <https://github.com/Moh4696/inkworks-skill>

**Intertidal** · `Browser application + technical tutorial`  
Waves breaking into a rocky inlet, simulated live as particles, including spray, foam and bubbles; the High setting uses about three million for the water alone. Offers two kinds of fluid solver to compare, and a long README explains the method step by step. Useful as a reference for water, foam and particle rendering.  
Limits: A finished scene, not a library, and it does not use Three.js. Made for looks, not engineering accuracy. Needs a strong graphics card for full quality.  
Requires: A browser with WebGPU; Chrome, Edge or Safari according to the project.  
Status: Published 26 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 with integrated graphics: 14 fps at 1280×720 with default settings in Chrome 159. Firefox 162 did not get past loading. The offline Rust renderer was not tested.  
Tags: TypeScript, WebGPU, Shaders, Visual Effects, Physics  
Added: 2026-12-28  
GitHub: <https://github.com/jeantimex/Intertidal>

**Kiln** · `Skill + CLI + MCP server + JavaScript/TypeScript SDK`  
Procedural 3D asset production with editable geometry and material source, preview rendering, structural checks, and GLB export.  
Requires: Runs locally; requires Node.js 22 or 24.  
Status: Individual asset collections have separate licensing conditions.  
Tags: JavaScript, TypeScript, Procedural Generation  
Added: 2026-11-29  
GitHub: <https://github.com/instruktlabs/kiln>

**Knit Hand** · `Interactive Three.js demo + technical reference`  
A knitted glove that opens and closes its fingers while the stitches stretch, gape and wrinkle with the movement. A magnifier rebuilds a small patch as real 3D yarn, and separate views show stretch and compression, normals, roughness, shading and stitch pattern. The source shows how to calculate a costly cloth deformation beforehand and play it back in the browser, forwards, backwards or frame by frame.  
Limits: One fixed gesture of 264 frames on one glove. Another movement means calculating the cloth again, and another shape also needs a new cutting pattern. Contact between single threads is approximated. Some textures come from AI-generated images.  
Requires: A browser with WebGL 2. Recalculating the cloth needs a C++17 compiler and Python with NumPy and SciPy.  
Status: Published 30 December 2026 as a single commit, by a single maintainer. MIT.  
Tested: January 2027 on Windows 10: it looked the same in Chrome 159 and Firefox 162, and ran at about 40 fps in Chrome on integrated graphics at 1280 × 800. The cloth was not recalculated.  
Tags: Three.js, Shaders, Animation  
Added: 2027-01-01  
GitHub: <https://github.com/azakhary/knit-hand>

**Machine Skill** · `Skill + Three.js toolkit`  
Creates standalone interactive mechanical simulations with procedural geometry, machine-specific mathematical models, controls, exploded views, and section cuts.  
Limits: Physical accuracy must be independently validated.  
Tags: JavaScript, Three.js, Procedural Generation, Physics  
Added: 2026-11-26  
GitHub: <https://github.com/AirsupHQ/machine-skill>

**Manifold** · `C++ geometry library + JavaScript and Python bindings + browser modelling app`  
Geometry library for solid triangle meshes whose Boolean operations are designed to always return manifold output, with OpenSCAD-style constructors, extrusion and revolve, signed-distance level sets, hulls, Minkowski sums, slicing, smooth refinement, simplification and ray casts, and vertex properties carried through operations for materials and provenance. Ships C++, WebAssembly (manifold-3d, with TypeScript types) and Python (manifold3d) packages, and ManifoldCAD.org, a browser modelling app scripted in JavaScript or TypeScript. Used by OpenSCAD and Blender.  
Requires: Input meshes must already be manifold.  
Status: Version 4.0 (December 2026) changes several APIs, some silently; see the migration guide. Apache-2.0.  
Tags: JavaScript, TypeScript, Python, CAD  
Added: 2026-12-11  
GitHub: <https://github.com/elalish/manifold>

**Mesh Repair MCP** · `MCP server + CLI + Python library`  
Checks an exported STL against the dimensions in a drawing before an agent delivers it: outer size, hole diameter, position and spacing, open edges and separate parts. Automatic mode removes duplicate faces and corrects face direction in a copy, reopens the saved file to check it, and writes a visual report; a part outside tolerance is blocked. More editing tools are available through the MCP server.  
Limits: Hole checks cover straight round through-holes along Z in a flat plate. Automatic mode does not fill holes or close gaps, and a wrong dimension has to be corrected in the CAD source.  
Requires: Python 3.10+ and NumPy; Blender only for some repairs.  
Status: Published November 2026 (v0.7.1), one main maintainer. MIT.  
Tested: December 2026 on Windows 10 with the command line and one plate carrying 12 planted faults: four were repaired correctly, seven were blocked and an oval hole was marked for review. The MCP server and Blender mode were not run.  
Tags: Python, CAD  
Added: 2026-12-25  
GitHub: <https://github.com/alphadl/mesh-repair-mcp>

**Molecular Animation** · `Python framework + Blender pipeline + Claude Code skill`  
Scripted Blender pipeline for scientific protein and molecule films from PDB or AlphaFold structures. A numpy science layer handles mmCIF assemblies, atom-matched states, constrained morphs, procedural membranes and ion transits, with Brownian and hydrodynamic motion from Stokes–Einstein diffusion and elastic-network normal modes. Cycles depictions use cutaways and a separate label pass. A command line runs from scaffold to rendered, FFmpeg-encoded MP4 and WebM delivery, with motion checks and a production record separating experimental from illustrative content. Includes a pytest suite and CI.  
Requires: Blender 5.2, Python 3.10+, FFmpeg and a Cycles-capable GPU; Blender MCP is optional for agent-driven work.  
Tags: Python, FFmpeg, Blender, Animation, Physics, Explainers  
Added: 2026-12-09  
GitHub: <https://github.com/AmadeusBio-ai/Molecular_Animation>

**mote** · `WebGPU rendering engine + live demo`  
Research engine in TypeScript and hand-written WGSL that draws a whole planet as Gaussian splats generated on the GPU from a density field, with no capture or training: 29 levels of detail from orbit down to millimetre grit, splats that blend from parent to child without pops or cracks, brick creation, culling and drawing decided in compute shaders, a 64-bit atomic depth test instead of sorting, per-pixel sun shadows, sky light and bounce light, an atmosphere with a day cycle, temporal anti-aliasing and an upscaler derived from FSR 2. A check script compiles every shader in Chrome and compares frames pixel by pixel with ray-marched references, and a dated log records measurements and decisions.  
Limits: Terrain only: buildings, trees, water and characters are not built yet. A demo engine rather than a packaged library. Frame times in the documentation are the maintainer's measurements.  
Requires: Desktop Chrome or Edge 157+ and a GPU with WebGPU 64-bit atomics, subgroups and 25 KB of workgroup memory; Firefox, Safari and phones cannot run it.  
Status: Published 19 December 2026 by one maintainer (0.1.0), with one outside contribution. MIT.  
Tags: TypeScript, WebGPU, Shaders, Procedural Generation  
Added: 2026-12-20  
GitHub: <https://github.com/3merillon/mote>

**Motion SDK** · `Rendering engine + TypeScript SDK + CLI + skill collection`  
Rust/wgpu 3D engine driven by typed TypeScript scene descriptions instead of renderer code: types generated from the engine's spec, a validator whose errors carry JSON-Pointer paths and suggested fixes, and live edits as JSON Patch operations. Covers procedural geometry, PBR and toon materials, lights and shadows, keyframes and springs, particles, post effects, terrain, water, glTF rigs, rigid-body and cloth physics, Gaussian splats, interactive state machines and opt-in WebXR. The npm player ships WebGPU and WebGL2 WebAssembly builds. Includes 22 agent skills.  
Limits: Maintainer-run Three.js comparisons favour it on many separate objects but not on instancing, rigged characters or download size.  
Requires: Seeded MP4, GIF and PNG export needs the native CLI built from source (Rust, C++ compiler), with output identical on one machine but not across GPUs. The AI-texture skill needs a paid model provider. CI runs on Linux only.  
Status: One maintainer, first release December 2026, part of the history agent-authored. MIT or Apache-2.0; built-in MP4 encoding may need an H.264 patent licence, and one showcase model is CC BY 4.0.  
Tags: TypeScript, WebGL, WebGPU, Animation, Procedural Generation, Visual Effects, Physics  
Added: 2026-12-13  
GitHub: <https://github.com/brainfish-ai/motion>

**Nalu.js** · `JavaScript library + interactive demo`  
Renders an open ocean and sky on a web page in WebGL 2, with day, sunset and cloudy scenes, sun and stars placed by location and time, and two boats that leave foam and wakes. The demo includes an illustrated guide to the shaders.  
Limits: Heavy. On Intel Iris Xe at 1280 × 720 the demo took 33 seconds to start, then ran at 52 fps cloudy, 20 fps at sunset and 3 fps with boats.  
Requires: A browser with WebGL 2 and floating-point render targets. No dependencies or build step.  
Status: First released December 2026, single maintainer. MIT; the Milky Way image is CC BY 4.0 and needs a credit.  
Tested: December 2026 on Windows 10 with Chrome 159: the online demo, three scenes, without errors.  
Tags: JavaScript, WebGL, Shaders, Procedural Generation  
Added: 2026-12-29  
GitHub: <https://github.com/kylemcdonald/nalu.js>

**Navara** · `TypeScript library + Rust/WebAssembly core + skill`  
3D globe map engine for the browser, now developed under the MapLibre organisation. A Rust/WebAssembly core parses terrain, raster imagery, vector tiles, GeoJSON, 3D Tiles and MapLibre styles in workers, and Three.js draws them. It works at four levels: declarative sources and layers; plugins for a photoreal sky and atmosphere, first-person walking, DOM overlays, CZML playback and forests of glTF models over vector tiles; an API for per-feature styling with animated transitions, picking, terrain sampling and geodetic maths; and custom mesh, effect and light shaders in its render pipeline. Version 0.4.0 adds GPU-driven moving objects, flood and tsunami simulation playback and underwater fog. The npm package includes a usage skill with reference files for coding agents.  
Limits: Pre-1.0: version 0.4.0 has five breaking changes, and plugin APIs may change between minor versions. Renders with WebGL; WebGPU is not used. The skill's photoreal recipe uses EOX's Sentinel-2 cloudless 2020 imagery, which is licensed for non-commercial use only; its terrain service is free and keyless but has no SLA.  
Requires: three r187 or later and postprocessing as peer dependencies. Building from source needs Rust, Node.js and pnpm.  
Status: Developed since November 2023 (1,254 commits); npm 0.4.0, 21 December 2026. MIT or Apache-2.0; map data keeps its providers' terms.  
Tags: TypeScript, Three.js, WebGL, Data Visualization, Maps  
Added: 2026-12-22  
GitHub: <https://github.com/maplibre/navara>

**oidn-webgpu** · `TypeScript library + experimental native APIs`  
WebGPU port of Intel Open Image Denoise that runs OIDN's U-Net networks in WGSL compute kernels and loads the official weights, which the application serves itself (about 0.6 to 7.7 MB per model). Denoises single path-traced frames, LDR or linear HDR, with optional albedo and normal guides, from ImageData, Float32Array, GPUBuffer or GPUTexture input, using overlapping tiles for large images, with cancellation and per-layer GPU timings. Used by three-gpu-pathtracer.  
Limits: Spatial only, with no temporal filtering, and it does not speed up rendering; detail preservation, frame-to-frame stability and speed need testing on target hardware. Experimental Rust, C and C++ APIs are GPU-tested on few configurations.  
Requires: FP16 and the faster kernels depend on optional WebGPU features, and browser checks run in Chrome only.  
Status: MIT code with Apache 2.0 weights; pre-1.0, formerly oidn-web.  
Tags: TypeScript, WebGPU  
Added: 2026-12-10  
GitHub: <https://github.com/pissang/oidn-webgpu>

**Onyro Tools** · `Browser application + Three.js procedural library`  
27 playgrounds that grow corals, anemones, invented sea plants and trees from a seed and a set of controls. One command copies a single plant with only the files it needs into another project, where it becomes an ordinary Three.js mesh with its own material. Written in plain JavaScript.  
Limits: Many plants have 50,000 to 200,000 triangles, so they suit single showpieces rather than crowds.  
Requires: A browser with WebGPU and Node.js 20+; the materials need Three.js's WebGPU version.  
Status: Published 24 December 2026 by a single maintainer. MIT; the front page uses GSAP under its own licence.  
Tested: December 2026 on Windows 10: three variants of one plant ran at 60 fps in a separate Three.js scene in Chrome 159. In Firefox 162 a coral displayed correctly at 11 fps.  
Tags: JavaScript, Three.js, WebGPU, Shaders, Procedural Generation  
Added: 2026-12-27  
GitHub: <https://github.com/Onyro/onyro-tools>

**Open 3D Skills** · `Skill collection + JavaScript toolkit`  
Eight workflows for procedural Three.js scenes, scroll-controlled films, transparent video, cursor-reactive rigs, exploded views, motion assets, browser verification, and frame capture. Includes reusable implementation code and validation tools.  
Tags: JavaScript, Three.js, Animation, Procedural Generation  
Added: 2026-11-26  
GitHub: <https://github.com/Moh4696/open-3d-skills>

**OpenPiano** · `Browser application + CLI + MCP server`  
Plays any piano MIDI file, or one of 332 bundled classical works, on a Three.js open-front upright piano with animated hands, keys, wippens and hammers and 48 kHz sampled audio. A fingering planner assigns both hands' fingers with a pruned search over hand poses, then drives wrist paths and finger placement; an automatic camera cuts at phrase ends. Exports MP4 or WebM up to 4K in the browser with WebCodecs. Agents play notes, chords, ABC notation or MIDI and control playback through eight tools, over WebMCP in the page or MCP over stdio or HTTP through a local bridge.  
Limits: Arms and elbows are placed by tuned formulas, not a general IK solver. The bundled MIDI files (CC BY-SA 3.0 DE) and piano samples (CC BY 3.0) keep their licences, which can apply to exported videos. The hosted site includes Vercel Analytics.  
Requires: A WebGL 2 browser; to run it locally, Node.js 22.12+ and pnpm 10.  
Status: Published 14–15 December 2026 by a single maintainer (npm 1.1.1). MIT code; other assets as listed in its NOTICE.  
Tags: Three.js, Animation, Audio  
Added: 2026-12-16  
GitHub: <https://github.com/qiao/openpiano>

**OpenSCAD CAD Skills** · `Skill collection + validation toolkit`  
Three agent skills for parametric CAD and mechanical assemblies, with geometric checks for dimensions, fasteners, collisions, and sampled motion ranges.  
Limits: Does not validate structural strength or manufacturability.  
Requires: macOS or Linux and OpenSCAD. No native Windows workflow documented.  
Status: Beta. Frozen by its maintainer in favour of scad-rust, a native port with the same skills and checks.  
Tags: Procedural Generation, CAD  
Added: 2026-11-27  
GitHub: <https://github.com/Altern92/openscad-cad-skills>

**OpenVGal** · `Browser application + Babylon.js gallery engine`  
Turns image folders into walkable 3D art galleries in the browser with Babylon.js. Artworks are packed by real-world size onto wall strips in Blender-authored room templates, across about ten styles with PBR node materials. Lighting, shadows and ambient occlusion are baked into lightmaps in the browser when a room loads. Exports a self-contained static gallery, or a lighter version that loads from the maintainer's CDN.  
Limits: GLB objects are experimental, and performance on mobile and low-end devices is unverified.  
Requires: Building and exporting are free and need no account; paid hosting adds a permanent URL, saved hand placement and visitor statistics.  
Tags: JavaScript, HTML, WebGL  
Added: 2026-12-08  
GitHub: <https://github.com/lbartworks/openvgal>

**OpenVibeModel** · `Skill collection + Blender Python modelling and diagnostics scripts`  
Seven skills for modelling editable characters in Blender from a concept sheet as a native quad control cage. The agent builds the cage point by point, edge by edge and face by face with bpy and bmesh, without generation or sculpting. The skills cover reference reading, topology planning, head and face loops, body, hands, tails and clothing, joint topology, rigging and pose tests, review against the reference, and a teaching mode. Three headless scripts also work on their own. `check_mesh.py` reports open, wire and non-manifold geometry, inconsistent winding, tiny and non-convex faces and islands, for the cage and the modifier-evaluated mesh. `pose_audit.py` checks weight sums, mirror symmetry of positions, edges and left/right weights, edge stretch across frames, anchor drift and self-overlap candidates, and it refuses index comparisons when the evaluated topology changes. `cage.py` builds quad rows and rejects repeated faces and edges.  
Limits: The skills and most documentation are in Chinese, and the READMEs are translated. Hands-on experience comes from one bipedal feline character; the other face types are untested guides. No .blend example is included. Only the cage builder's tests run in CI, and `pose_audit.py` has none.  
Requires: Blender (the example was made in 5.4 alpha). Live editing is optional through the official Blender MCP (5.1+) and the community Blender MCP.  
Status: 14 commits on 13–14 December 2026. MIT; the example images are CC BY-NC-SA.  
Tags: Python, Blender, Procedural Generation, Reference Reconstruction  
Added: 2026-12-15  
GitHub: <https://github.com/Somiona/OpenVibeModel>

**Origami Box Pleating (bp_pipeline)** · `Python library + CLI + browser applications + skill collection`  
Google DeepMind research code (COrigami) for designing box-pleated origami from 3D tree-shaped stick figures. It packs flaps and rivers on an integer grid, assigns mountain and valley folds, checks global flat-foldability with a port of Jason S. Ku's Flat-Folder, then shapes and poses a 3D model. Exports SVG, FOLD, .cp and Box Pleating Studio files. A Three.js studio plays and records folding sequences graded by an eight-metric scorecard; a separate browser editor runs the pipeline locally in Pyodide, loaded from a CDN. The six agent skills are written guides.  
Limits: Uniaxial box-pleated bases only. Maintainer-reported: 36.5% of the 200 hardest benchmark trees solved within 900 s, and 12 of 15 showcase models cannot be regenerated from their stick figures.  
Requires: The README asks for Python 3.14; the package declares 3.12+.  
Status: Early-stage (0.1.0); not an official Google product.  
Tags: Python, SVG, Three.js, Animation, Procedural Generation  
Added: 2026-12-09  
GitHub: <https://github.com/google-deepmind/origami-design>

**P&ID to Knowledge Graph** · `Skill + Python processing toolkit`  
Extracts equipment, valves, sensors, and connections from piping and instrumentation diagrams into structured knowledge graphs. Separates AI interpretation from deterministic graph processing and retains source locations, confidence, and unresolved uncertainties.  
Limits: Engineering findings require human verification.  
Tags: Python, Diagrams  
Added: 2026-11-29  
GitHub: <https://github.com/ScottDuncanAI/PID-to-Knowledge-Graph>

**Papercraft** · `Skill + creative coding templates`  
Creates interactive digital paper dioramas, games, and pop-up scenes with procedural geometry, folding elements, layered shadows, and paper textures; includes 2D and 3D templates.  
Limits: Not a physical dieline generator.  
Tags: Procedural Generation, Games  
Added: 2026-11-26  
GitHub: <https://github.com/xikhar/papercraft>

**Peggys Cove** · `WebGPU simulation application + technical reference`  
Walkable reconstruction of the shore at Peggys Cove, Nova Scotia, with surf computed live: a shallow-water solver runs in 25 cm cells among the rocks and 1 m cells farther out, over a surveyed sea bed, and drives the foam, spray and wet rock. Built from an airborne laser survey, map data and photographs, with sliders for the sea, from calm to storm, and for rain. The documentation lists what is measured, computed or made up, and explains how the scene was made.  
Limits: A reference to study, not a library. The pictures and shapes made from the photographs are all rights reserved and cannot be made again from the repository. Not tried by its author in Safari itself or on a real phone.  
Requires: WebGPU and about 147 MB of downloads on a desktop. Running it from source needs Node.js 22.18 or later.  
Status: Published 1 January 2027 in a single commit. MIT for the code; map and survey data keep their own open licences. The water solvers come from Daedala (MIT), by the same company.  
Tested: January 2027 on Windows 10 in Chrome 159: the live page rendered the shore and surf. On Intel Iris Xe at 1280 × 720, three readings gave between 1.3 and 8.8 frames a second, possibly while data was still loading.  
Tags: JavaScript, Three.js, WebGPU, Shaders, Physics, Reference Reconstruction  
Added: 2027-01-02  
GitHub: <https://github.com/metavert-io/peggys-cove>

**Phoria2** · `WebGL 2 3D library + Web Component + skill`  
Small 3D library for business visuals such as charts, labelled scenes, diagrams, dashboards, floor plans and product viewers. Its own WebGL 2 renderer has PBR materials, shadows, instancing, labels, picking, particles, glTF, STL, OBJ and Gaussian-splat loading, and short GLSL hooks inside its shaders. Views redraw only when something changes, and many views can share one context. Option checks name the fix. A Claude plugin skill ships a check script and JSON schemas for scenes and charts.  
Status: Started October 2026 as a successor to Phoria, with frequent releases. MIT.  
Tags: JavaScript, Web Components, WebGL, Data Visualization  
Added: 2026-12-18  
GitHub: <https://github.com/kevinroast/phoria2>

**PhotoSkin** · `Skill + Python toolkit + Three.js shader library`  
Gives a plain Three.js model a realistic surface without image files on the page. An image model paints views of your model; the tool fits them to its shape and rewrites wood, metal, stone or leather as numbers that a shader draws. The surface can still be changed while it runs.  
Limits: Experimental. Saves download size, not graphics memory. Changes the surface only, not the shape. The fire, frost and rust of the shield example were written by hand and are not made by the skill. On an Intel Iris Xe the graphics-card step gave a broken surface without an error; the slower --cpu option worked.  
Requires: Claude Code, Python 3.9+, Node.js 22+, Chrome or Edge, and Three.js r163+ with WebGLRenderer. By default it uses Google's agy tool, for which a paid plan is recommended; pictures from another image tool can be supplied by hand.  
Status: Published 30 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 in Chrome 159: a wooden chest with iron straps came out close to its reference pictures as a 508 KB file. The reference pictures were our own renders, not AI images.  
Tags: JavaScript, Python, Three.js, WebGL, Shaders, Procedural Generation, Reference Reconstruction  
Added: 2026-12-31  
GitHub: <https://github.com/EddizEge/photoskin>

**Physika** · `Python library + Blender extension + CLI + skill`  
Calculates physics for animation: rigid bodies, joints, breaking objects, cloth, soft bodies, particles, smoke, fire and liquids. Works from Blender or from plain Python without it, and saves the motion as Alembic, USD, glTF or animation textures that a web page or game engine can play back.  
Limits: Cloth, soft bodies and hair need a recent NVIDIA card or an Apple chip; plain Python falls back to the much slower processor. glTF export covers rigid objects only. Hair is a preview.  
Requires: Python 3.10+, or Blender 4.5+ for the extension. Smoke, fire and liquids need Vulkan or Metal.  
Status: First released December 2026, v0.5.0. Engine and Python package are MIT or Apache-2.0; the Blender extension is GPL-3.0-or-later.  
Tested: December 2026 on Windows 10 in plain Python: a breaking wall and a cloth were calculated, exported and played back in Three.js, and the wall's motion matched the simulation. Blender was not tested.  
Tags: Python, Blender, Animation, Visual Effects, Physics  
Added: 2026-12-30  
GitHub: <https://github.com/voyager-so/physika>

**Pixel Worlds** · `Skill + Three.js WebGPU kit`  
Builds small floating worlds in Three.js on WebGPU, cel-shaded or in pixel art. The skill supplies the engine code, a project script, two finished worlds (a lighthouse and a garden) and tools that check composition, flicker and timed events.  
Limits: One format: a cube-shaped island with a scene on top and something set into each of its four sides.  
Requires: Node.js 20.12+ and Chrome or Edge with WebGPU; the optional desktop app needs Rust.  
Status: Published 22 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 with integrated graphics: a new windmill world was built and ran at 86 fps at 1080p; the two example worlds ran at 63 to 161 fps.  
Tags: JavaScript, Three.js, WebGPU, Procedural Generation, Pixel Art  
Added: 2026-12-24  
GitHub: <https://github.com/aimrdy/pixel-worlds>

**Polystrata** · `TypeScript library + Rust crate`  
Robust 2D polygon Boolean operations (union, intersection, difference, XOR, multi-polygon and clipping), self-intersection repair, and polygon reconstruction from unordered line segments, with configurable snap tolerance and winding rules, and GeoJSON Polygon and MultiPolygon input and output. Tested against an independent exact-predicate oracle and fuzzing.  
Limits: Straight-line polygons only, with no offsetting. Maintainer-reported Node.js benchmarks against Clipper2, polygon-clipping and manifold-3d remain independently unverified. Tolerance-based repair can change very small details.  
Requires: Runs in browsers and Node.js 18+ through embedded WebAssembly with no runtime dependencies, and as a native Rust crate; browser main threads need asynchronous initialisation.  
Status: Early-stage (0.1.2, single maintainer).  
Tags: JavaScript, TypeScript, Rust  
Added: 2026-12-08  
GitHub: <https://github.com/pboyer/polystrata>

**Ponlai** · `Render pipeline + skills + verification tools`  
Physically based render pipeline for the three.js WebGPU renderer with shaders in TSL, demonstrated on a procedurally generated island: a multi-cascade FFT ocean with a JONSWAP spectrum in compute shaders, Hillaire-style atmosphere tables, raymarched volumetric clouds, instanced vegetation with wind, volumetric fog, temporal antialiasing based on AMD FSR 3, dynamic resolution, LUT colour grading and a frame graph. Much of the ocean, sky, cloud and post-processing code is adapted from Dan Greenheck's tidewater. Ten agent skills cover look development, fitting a look to reference images, verifying rendering changes, diagnosing visual defects and measuring performance; Playwright and Python tools capture paused frames, compare them byte for byte or within calibrated tolerances, and profile GPU time per pass.  
Requires: Node.js 26 and WebGPU with no WebGL fallback, and pins three.js r187 with patches to its internals; the tools were written on macOS and Windows is not documented. About 13 MB of assets download from the project's GitHub release.  
Status: Early-stage single-maintainer project started October 2026, with most commits AI co-authored; MIT, with CC0, public-domain and MIT third-party assets.  
Tags: TypeScript, Three.js, WebGPU, Shaders, Procedural Generation, Visual Effects, Performance  
Added: 2026-12-10  
GitHub: <https://github.com/HuberyLL/ponlai>

**Pop-Up Pro** · `Blender add-on`  
Designs and animates folding paper mechanisms for pop-up cards and books; exports layered SVG cut, fold, and assembly sheets.  
Requires: Blender 5.0+.  
Tags: SVG, Blender, Animation  
Added: 2026-11-21  
GitHub: <https://github.com/Liatach/Pop-UpPro>

**Procedural Island Skills** · `Skill + Three.js engine`  
Builds detailed 3D islands from a recipe and a seed: mountains, rivers with waterfalls and bridges, forests, and villages whose houses can be entered and climbed floor by floor. The light follows the hour of the day. The same seed always gives the same world, so it suits games, scenes and film backdrops. No models or image files.  
Limits: Heavy: medium quality is slow on integrated graphics.  
Requires: Three.js r188 with WebGPURenderer, which also draws with WebGL 2; Node.js to build.  
Status: Published 28 December 2026, engine v0.2.0. MIT.  
Tested: December 2026 on Windows 10 in Chrome 159 with Intel Iris Xe at 1280 × 800: an alpine island ran at about 33 frames per second on low quality with WebGL 2. On medium with WebGPU a village was too slow to use comfortably. Walking was not tested.  
Tags: JavaScript, Three.js, WebGL, WebGPU, Procedural Generation, Games  
Added: 2026-12-31  
GitHub: <https://github.com/proyecto26/procedural-island-skills>

**RallyBench: Trollvei 84** · `WebGPU game + technical reference`  
One rally stage in the browser with its own renderer and vehicle physics and no game engine, written in TypeScript and WGSL. The car is a single rigid body on four wheels simulated 480 times a second in plain TypeScript, and a run can be replayed exactly from the recorded input. Separate documents explain light, vegetation, rain, road, sound and handling, and each part has its own test page.  
Limits: A finished game rather than a library; reuse means extracting modules. Desktop only, and the first visit loads about 220 MB.  
Requires: WebGPU (Chrome or Edge 113+, Safari 26, Firefox 141+ on Windows). Building needs Node.js 22.18+.  
Status: Published 22 December 2026; made with Claude and directed by one person. Code MIT; assets CC BY 4.0 and CC0.  
Tested: December 2026 on Windows 10 with Node 24: all 141 physics checks and the track and adaptive-resolution tests passed. The game was not run in a browser.  
Tags: TypeScript, WebGPU, Shaders, Physics, Audio, Games  
Added: 2026-12-23  
GitHub: <https://github.com/matthewthedude/rallybench>

**runout** · `Python library + CLI`  
Geometry verification for mechanical assemblies using NVIDIA Warp, including clearance, collisions, overlap volumes, continuous disassembly checks, rigid-body poses, and wall thickness.  
Limits: Does not establish structural or physical accuracy.  
Requires: GPU acceleration requires CUDA; CPU and NumPy fallbacks are available. Python 3.10+ and additional dependencies for some CAD formats.  
Tags: Python, CAD, Testing  
Added: 2026-12-04  
GitHub: <https://github.com/Axial-Compute/runout>

**S9 Splines** · `C++ spline library + technical reference`  
Interpolating spline solvers that turn a list of points into cubic or quadratic Bézier curves, open or closed: C2 cubic, G2 cubic, Hobby, κ-curves and the author's S9, a curvature-continuous spline built from non-polynomial curves and solved globally for low curvature variation, so curves stay round and change smoothly as points are dragged in drawing and CAD tools. The accompanying article explains the design with interactive browser comparisons. Dependency-free C++20 source with a small demo that prints SVG.  
Limits: No packages, bindings or tests, and the README notes that its κ-curve implementation may not match Illustrator's.  
Status: Single maintainer, published November 2026. MIT.  
Added: 2026-12-12  
GitHub: <https://github.com/aurimasg/splines>

**Sand3D** · `Python library`  
Blender-based parametric modeling library for geometry, materials, articulated assemblies, and exports including GLB, URDF, USD, IFC, OBJ, and STL.  
Limits: Articulation does not establish physical accuracy.  
Requires: Python 3.13 with bpy 5.2 LTS or Python 3.11 with bpy 4.5 LTS (bpy has no Python 3.12 wheel).  
Tags: Python, Blender, Procedural Generation, CAD  
Added: 2026-11-29  
GitHub: <https://github.com/Sandflow-ai/sand3d>

**Sculta** · `CLI + MCP server + skill`  
3D modelling engine for coding agents. A short script builds named parts from solids, lofts, shells, bevels and Boolean cuts, and each run reports whether the parts are closed, how they touch and where a bevel or cut did not work as asked. Exports GLB with materials and other mesh formats, and draws previews, sections and dimensioned blueprints.  
Limits: Previews are technical rather than photorealistic. Speed and size comparisons are the maintainer's own.  
Status: Version 0.5.1, 25 December 2026; very active, with several contributors. GPL-3.0: this covers the program and its code, not the models made with it.  
Tested: December 2026 on Windows 10: a moka pot with eight parts exported as a valid GLB with closed parts, and 60 random Boolean models matched Manifold's volumes.  
Tags: Procedural Generation, CAD  
Added: 2026-12-26  
GitHub: <https://github.com/wrong-nebula/sculta>

**Sketch-to-3D** · `Skill + Three.js rendering toolkit`  
Turns 3D model files (GLB, glTF, OBJ, FBX, STL, PLY, USDZ, 3MF, DAE) or objects built in Three.js code into a marker sketch that draws itself on (circle guides, construction box, outlines, pencil and ink passes, hatched marker shading and colour), then wipes to the rendered model. Outputs MP4 with an optional transparent MOV, stage stills, a ten-frame review sheet and a self-check report, or an embeddable web player with scroll, pinned, hover or click playback and drag rotation.  
Limits: Raw scans come out as scribble, and skinned parts and point clouds are not drawn.  
Requires: Node.js 18+, Playwright Chromium and FFmpeg; the compact transparent HEVC export is macOS-only. No external API required.  
Status: Early-stage single-maintainer project.  
Tags: JavaScript, Three.js, FFmpeg, Animation, Illustration  
Added: 2026-12-07  
GitHub: <https://github.com/dannystuart/sketch-to-3d>

**SmartImposter WebGPU** · `Graphics implementation + technical reference`  
Large-scale forest rendering in WebGPU using Rust and WebAssembly, combining geometry, depth-based impostors, distance-dependent rendering, and GPU compute. Includes visual comparisons, performance measurements, and documented engineering trade-offs.  
Limits: Not a drop-in Three.js library; demo downloads are substantial, and published benchmarks are hardware-specific.  
Tags: WebGPU, Shaders, Performance  
Added: 2026-12-04  
GitHub: <https://github.com/SamG-Coder/SmartImposter-WebGPU>

**SolidCraft** · `CAD application + CLI + MCP server + Python library`  
Parametric CAD program for the desktop and browser: constrained sketches, an editable timeline, surfaces, sheet metal, assemblies with joints and gears, and dimensioned drawings. Agents use the same commands through MCP, so a person can later change a dimension and the part rebuilds. Reads and writes STEP, IGES, STL, 3MF, glTF and OpenUSD.  
Limits: Young and changing fast; before 0.77.0 some tangent sketches were off by up to 0.77 mm while shown as solved, so check critical dimensions. In 0.77.0, screenshots through MCP failed on Windows.  
Requires: Windows, macOS or Linux, or a browser.  
Status: Developed since October 2026, v0.77.0. MIT or Apache-2.0; name and logo are licensed separately. The app asks before sending anonymous usage statistics.  
Tested: December 2026 on Windows 10 with the command-line version: a plate with holes was built through MCP and changed by parameter, and its volume and exported sizes were correct. The desktop app was not tested.  
Tags: Python, Rust, CAD  
Added: 2026-12-30  
GitHub: <https://github.com/tangency-labs/solidcraft>

**Splat Walkthrough** · `Skill + cinematic rendering and verification toolkit`  
Creates cinematic walkthrough videos from existing 3D Gaussian splat scans using Remotion, HyperFrames, or PlayCanvas, with camera choreography, focus, exposure, spatial graphics, and scan-quality inspection.  
Limits: Does not generate the scans themselves.  
Requires: Python 3.12, Node.js, FFmpeg, and adequate GPU memory; large scans can be resource-intensive. Windows and Apple silicon testing is documented; Linux remains untested. Remotion, the default engine, requires a paid company licence for for-profit organisations with more than three employees; HyperFrames and PlayCanvas are open-source alternatives.  
Tags: Three.js, WebGL, Animation, Visual Effects  
Added: 2026-12-05  
GitHub: <https://github.com/michaelrubloff/splat-walkthrough>

**SplatTransform** · `CLI + TypeScript library`  
PlayCanvas toolkit for converting, merging, filtering, decimating and compressing 3D Gaussian splats: reads and writes PLY, compressed PLY, SOG, SPZ, GLB and CSV, also reads LCC, KSPLAT and SPLAT, and writes streamed multi-LOD SOG, sparse voxel and collision data, and single-file HTML viewers. Renders WebP stills, panoramas and camera-track frame sequences with depth of field and motion blur; beta JavaScript generator scripts create splats from code.  
Limits: GLB export uses the KHR_gaussian_splatting extension on point primitives, which viewers without it show as a point cloud.  
Requires: Voxel and collision output, cluster and floater filtering, and image rendering need a WebGPU-capable GPU; SOG compression falls back to a much slower CPU path. Node.js 22+; CI runs only on Linux.  
Tags: JavaScript, TypeScript, WebGPU  
Added: 2026-12-08  
GitHub: <https://github.com/playcanvas/splat-transform>

**stack-diagram** · `Skill`  
Turns a plain-language description of your stack into an architecture diagram with official logos.  
Tags: Diagrams  
Added: 2026-11-20  
GitHub: <https://github.com/caru-ini/stack-diagram>

**StepScribe CAD** · `CLI + MCP server + skills + local web app`  
Reads STEP files locally with OpenCASCADE and writes a context pack for language models: Markdown at three token budgets, a JSON report with a schema, and labelled VTK renders. Measured facts cover each part's volume, inertia and bounding boxes, holes with counterbores, countersinks and edge distances, cutouts and patterns, part positions from the assembly tree, contacts, interferences, minimum distances and planar sections. Fixed rules then add statements marked "Likely", each with a confidence and evidence IDs: standard screws, fastener joints, revolute and prismatic joints, mechanisms, manufacturing process, weak spots and part roles. For jointed models it also drafts URDF with per-link STL meshes. A 16-tool MCP server and a Claude Code plugin expose the same analysis.  
Limits: The confidence values are hand-set per rule or derived from the deviation from a standard size, not calibrated probabilities. Holes are recognised from cylindrical and conical faces. Version comparison matches parts by name and reports changes in volume, size, holes and counts, not in position. Mass, inertia and holding torque are estimates from volume and an assumed density. The maintainer states the measurements have not yet been checked against a CAD system.  
Requires: Python 3.11+ with OpenCASCADE (cadquery-ocp) and VTK; CI covers Windows, Linux and macOS. Runs offline; an optional command sends the pack to an OpenAI-compatible endpoint the user configures.  
Status: Single maintainer, started October 2026; 2.1.0 on PyPI and a 2.2.0 release candidate; more than half the commits AI co-authored. AGPL-3.0, with a paid commercial licence for closed-source products or hosted services; the name is a trademark.  
Tags: Python, CAD, Context Engineering  
Added: 2026-12-14  
GitHub: <https://github.com/idris-botics/stepscribe-cad>

**Swash** · `WebGPU simulation application + lab benches`  
Real-time beach in the browser, built on Three.js WebGPU with the simulation in WGSL compute shaders. A shallow-water solver on a staggered grid (Stelling and Duinmeijer, 2003) carries bores, run-up, backwash and drying over the sand. Swell comes from JONSWAP spectra and shorter wind waves from an inverse FFT of an Elfouhaily spectrum. Sand moves as Meyer-Peter–Müller bedload, slumps at its angle of repose and keeps its moisture; it can be dug, heaped and shaped. Stones are Rapier rigid bodies that interact with water and sand, and the surf sound is synthesised live from the simulation. Separate lab pages test each system with numeric checks, including a sea-field solver tested against an analytic solution around a conical island, and a GPU timing read-out drives adaptive render resolution.  
Limits: In deep water, gravity is reduced where waves would exceed the solver's stability limit, so they run slower than they should; foam, spray and the breaking roller are rendering effects, not simulated. The sea-field solver is tested in the lab but not yet used by the app. Modules are written against the app's own interfaces, so reuse means extracting them. It is GPU-heavy.  
Requires: WebGPU (Chrome or Edge 113 or later), with no WebGL fallback. Building from source needs Node 22 and Git LFS.  
Status: Published 18 December 2026 by a single maintainer. MIT; stones and plants come from CC0 Poly Haven scans and TreeGen Studio (MIT).  
Tested: December 2026 on Windows 10 in a Chromium-based browser: the beach, waves, run-up and wet sand rendered, and the app's timing read-out showed about 100 ms of GPU work per frame at 60 % resolution. Interaction was not tried.  
Tags: TypeScript, Three.js, WebGPU, Shaders, Physics, Audio  
Added: 2026-12-19  
GitHub: <https://github.com/Zicore/swash>

**System Atlas** · `Skill`  
Generates an interactive isometric architecture map and SYSTEM.md from shared structured data, with inspectable data flows and progressive disclosure. Exports self-contained HTML.  
Limits: Accuracy depends on the source architecture.  
Tags: HTML, Isometric, Diagrams, Documentation  
Added: 2026-11-26  
GitHub: <https://github.com/inkboard/system-atlas>

**taper** · `Rust CLI + WebAssembly library + agent skill`  
Parametric solid modelling engine for coding agents, with its own Rust kernel and plain-text modelling language: named parameters and features, so one edited value resizes every part that depends on it. Exports STEP with analytic and spline surfaces and per-solid colour, GLB and STL from one script, and OBJ from the native CLI, without Open CASCADE. The same evaluator runs as a CLI, in WebAssembly and through a JavaScript binding. Its skill guides agents through reconstructing objects from photos by comparing each export with the reference, and it can make build-replay videos.  
Limits: General Boolean operations between arbitrary solids are not supported; cuts and tools work in specific combinations. The language and APIs are still changing. Photo reconstruction is documented with a specific OpenAI model, which wrote the gallery scripts.  
Requires: Node.js 20.11+ for the npm CLI, or Rust to build from source. Optional photo and CAD checks download a separate Python environment with OpenCV and Open CASCADE; replays need Python 3.11+ with Pillow and FFmpeg with libx264.  
Status: Published 20 December 2026 by Kaitoi Labs (0.4.0 on npm). GPL-3.0-or-later.  
Tags: Rust, Procedural Generation, CAD  
Added: 2026-12-22  
GitHub: <https://github.com/kaitoi-labs/taper>

**teardown** · `Skill`  
Builds a standalone interactive 3D page where you can disassemble and inspect a machine.  
Tags: HTML, Explainers  
Added: 2026-11-20  
GitHub: <https://github.com/elvarofficial/teardown>


**text-to-cad** · `Skill collection + CLI + MCP server + agent plugin`  
Nine agent skills around a local cad command and live browser viewer: parametric parts and assemblies written as build123d Python on OpenCASCADE and exported as STEP, STL, 3MF, GLB or DXF flat patterns; manufacturability checks; dimensioned PDF drawings; stress checks with CalculiX; Blender renders and turntables; KiCad circuit boards with ERC and DRC; slicing with OrcaSlicer; a preflight against SendCutSend's ordering guide; and robot descriptions for ROS, MoveIt and MuJoCo. Implicit (signed-distance) models are drawn live with a slider per parameter.  
Limits: Implicit models have no Windows build. Printing and ordering hand off to the user's own slicer, printer app or fabrication service.  
Requires: uv and Python 3.11+. The installer adds cad to the PATH and turns on automatic updates; the mesher, solver and Blender's Python module download on first use. Usage statistics and crash reports are sent by default, without files, paths or prompts according to the maintainer; cad telemetry off or DO_NOT_TRACK=1 turns them off.  
Status: Developed since April 2026 by Thompson Labs, mostly co-authored with Claude; cad 0.11.25 on PyPI (December 2026); its terms of service govern use. MIT; fetched tools such as KiCad and CalculiX keep their own licences.  
Tags: Python, Blender, Procedural Generation, CAD  
Added: 2026-12-14  
GitHub: <https://github.com/earthtojake/text-to-cad>

**Three Waterworks** · `TypeScript library + skill`  
Real-time water for Three.js: a coast with breaking waves and wet sand, open ocean, rivers and floods, pools, loose water particles and a scripted surf barrel. The coast takes your own terrain as a mesh or height function, and your code can ask for water height, depth and speed, for example to float a boat. Works in plain Three.js or React Three Fiber.  
Limits: The hollow wave is only visual; collisions follow the simpler simulated surface. The authors have not tested Firefox, desktop Safari or Android.  
Requires: Three.js r188 and WebGPU. A simpler ocean is available for WebGL 2.  
Status: First released December 2026, v0.4.1. MIT or Apache-2.0.  
Tested: December 2026 on Windows 10 in a Chromium-based browser: a coast on our own terrain ran without errors. On Intel Iris Xe at 1280 × 720 a frame took 11 ms on low, 27 ms on medium and 41 ms on high.  
Tags: TypeScript, Three.js, WebGPU, Shaders, Physics  
Added: 2026-12-30  
GitHub: <https://github.com/voyager-so/three-waterworks>

**three-avbd** · `TypeScript library + demo gallery`  
GPU physics for Three.js written in TypeScript and WebGPU compute, using Augmented Vertex Block Descent; the solvers port Chris Giles's reference C++ demos and are tested against them. Supports boxes, spheres, capsules, convex hulls, compounds, static meshes and heightfields, with friction, joints, hinges and breakable structures, plus particles and cloth. Tetrahedral soft bodies are on the main branch, and non-convex SDF collisions are experimental. Includes a demo gallery with side-by-side Rapier comparisons, scene files, sensors, save and restore, CPU and GPU test suites and dated measurement records.  
Limits: Restitution is not supported, measurements come from one Apple M4 Max, and cross-device determinism is not promised.  
Requires: A hardware WebGPU adapter (no WebGL fallback) and Three.js r186+.  
Status: Version 0.4 is a release candidate. Single maintainer, very active since September 2026.  
Tags: TypeScript, Three.js, WebGPU, Physics  
Added: 2026-12-09  
GitHub: <https://github.com/sbobyn/three-avbd>

**three-cinematic-dof** · `Three.js library`  
Depth of field for Three.js with photographic controls: focus distance, focal length, aperture, blade count and curvature, and anamorphic squeeze. Highlights take the shape of the aperture, and focus can be pulled without rebuilding the pipeline. A separate module lowers the resolution to hold a target frame rate.  
Limits: Needs opaque colour and depth, so transparent layers are composited separately. Small bright sources can shimmer.  
Requires: Three.js r187, a perspective camera and `WebGPURenderer` (WebGPU or its WebGL 2 fallback).  
Status: Version 0.1, published 18 December 2026 by a single maintainer. MIT.  
Tested: December 2026 in Chrome on Windows 10 with integrated graphics: in a new scene at 720p it gave cleaner edges and truer highlights than Three.js's own depth of field, at 24 fps in full resolution and 60 in half.  
Tags: JavaScript, Three.js, WebGPU, Shaders, Visual Effects  
Added: 2026-12-24  
GitHub: <https://github.com/kajukabla/three-cinematic-dof>

**three-gpu-pathtracer** · `JavaScript library + React Three Fiber components`  
Progressive physically based path tracer for three.js scenes, rebuilt in December 2026 on WebGPU compute with three-mesh-bvh: megakernel and wavefront modes, multiple importance sampling for environment and analytic lights, emissive geometry sampled through a light tree, MeshPhysicalMaterial features including transmission with dispersion, subsurface, clearcoat, sheen, iridescence and anisotropy, TSL node materials, depth of field and equirectangular cameras. Denoising through oidn-webgpu and FSR upscaling are optional.  
Requires: WebGPU.  
Status: Version 0.0.29 removed the WebGL path tracer, and the README warns that the WebGPU version is not yet stable and depends on three-mesh-bvh APIs that may change. Pre-1.0; most recent commits are co-authored with Claude. MIT.  
Tags: JavaScript, Three.js, WebGPU  
Added: 2026-12-11  
GitHub: <https://github.com/gkjohnson/three-gpu-pathtracer>

**Three.js Architecture Effects** · `Skill + interactive 3D starter`  
Creates interactive architectural miniatures with deterministic construction timelines, procedural materials, animated structural components, and camera controls. Starter uses Vite, React, and Three.js.  
Limits: No video export.  
Tags: Three.js, React, Animation, Procedural Generation  
Added: 2026-11-29  
GitHub: <https://github.com/lhlGitHub/threejs-architecture-effects>

**Three.js Cinematic Skill for Agents** · `Skill + Three.js example production + headless test tools`  
Cinematic look-development guidance for real-time Three.js scenes built from reference images, with the full source of a 64-second, 12-shot WebGL2 trailer (r187). Implements a film-style post-processing chain (shadowed volumetric in-scattering, depth-aware camera motion blur, oval bokeh, grain), raymarched clouds, procedural terrain and shot-based camera moves. Includes Playwright scripts for stills, stepped frame sequences and flicker maps, and an in-browser 4K renderer using sub-frame accumulation and WebCodecs.  
Limits: Bird motion is not deterministic. The licensed sound effects are not included.  
Requires: Chromium is required, and FFmpeg finishing is documented, not scripted. Image-model art direction and ElevenLabs music are optional paid workflows.  
Status: First published December 2026, from a single production.  
Tags: JavaScript, Three.js, WebGL, Shaders, Animation, Procedural Generation, Visual Effects, Reference Reconstruction  
Added: 2026-12-09  
GitHub: <https://github.com/michaelheina/threejs-cinematic-skill-for-agents>

**Three.js Game Skills** · `Skill collection + TypeScript graphics toolkit`  
Ten browser-game skills including reusable procedural textures, lightning, trails, debris, shader effects, post-processing, deterministic animation timelines, and GPU diagnostics. Visual-effects toolkit uses preallocated geometry buffers and explicit time inputs.  
Requires: Optional asset-generation workflows require external APIs.  
Tags: TypeScript, Three.js, Shaders, Animation, Procedural Generation, Visual Effects, Games, Performance  
Added: 2026-11-30  
GitHub: <https://github.com/majidmanzarpour/threejs-game-skills>

**Three.js Skills (Emilio Domínguez)** · `Skill collection + diagnostics toolkit`  
Inspects, profiles, renders, and optimizes Three.js scenes and models using executable Node.js tools, including Scene Doctor, model inspection, visual comparisons, and asset licensing records. Supports vanilla Three.js and React Three Fiber.  
Requires: References target r186, and optional model generation requires external services.  
Tags: Three.js, Performance, Debugging  
Added: 2026-11-30  
GitHub: <https://github.com/emiliodominguez/threejs-skills>

**Three.js Skills (Wolffe)** · `Skill collection + JavaScript toolkit`  
29 skills targeting Three.js r187, WebGPU, and TSL, with procedural geometry, environments, lighting, character controls, materials, and Jolt WASM physics. Includes reusable JavaScript implementations.  
Requires: No WebGL fallback is documented.  
Tags: JavaScript, Three.js, WebGPU, Shaders, Procedural Generation, Physics  
Added: 2026-11-30  
GitHub: <https://github.com/wolffe/three.js-skills>

**threejs-devtools-mcp** · `MCP server + skills + Playwright helpers`  
Inspects and live-edits running Three.js scenes (vanilla or React Three Fiber, WebGLRenderer or WebGPURenderer) through a bridge injected into a Chrome, Edge or Chromium page, with no changes to the project: scene tree, materials, shaders, textures, animation, performance and memory. Live-preview tweaks are recorded and returned as before-and-after code to apply. Includes a web audit (pixel ratio, idle rendering, oversized or non-KTX2 textures, shadows, colour space, draw calls), frame capture with virtualised time for smooth video sequences (FFmpeg commands supplied, not run), an in-page overlay, and Playwright and Puppeteer helpers for tests.  
Requires: Node.js 22.18+ with the browser tab kept open.  
Status: Version 0.5.0, mainly one maintainer.  
Tags: Three.js, Performance, Testing, Debugging  
Added: 2026-12-09  
GitHub: <https://github.com/DmitriyGolub/threejs-devtools-mcp>

**Tiny-NeDO** · `WebGPU physics engine + Three.js adapter + native backends`  
Cloth and soft-body simulation in WebGPU compute shaders based on NeDO (Neural Deformable Optimizer). Each implicit time step minimises an energy made of inertia, stable Neo-Hookean membranes and tetrahedra, hinge bending, wind and penalty contact, and a 13,384-weight graph network with a three-level coarse hierarchy turns the gradient and its history into the update direction and step size for a fixed number of iterations, with distance-aware truncation for contact. A Three.js WebGPU adapter builds cloth from an indexed BufferGeometry, with sphere, capsule and box colliders, and copies positions and normals into StorageBufferAttributes without CPU readback. The repository also holds the PyTorch trainers and weights, Vulkan, Metal and CUDA ports, Unity, Godot and Unreal integrations, and a conformance suite that compares backends against recorded results.  
Limits: The iteration count is fixed with no convergence check; convergence and frame-rate figures are maintainer-reported. Rods, tearing, two-way rigid coupling, mesh-to-SDF colliders and the folding policy exist only in the demo, not in the engine or the adapter. The demo's 64³ SDF baker keeps at most about 1,536 triangles of a mesh. The adapter uses internals of the Three.js WebGPU backend, and its example pins three.js r174. The v1 checkpoint the trainers start from is not in the repository.  
Requires: WebGPU, with no WebGL fallback.  
Status: Published December 2026, one main maintainer, about half the commits AI co-authored. Tagged v0.3.0; the adapter is loaded from jsDelivr and is not on npm. Apache-2.0, like the original NeDO.  
Tags: JavaScript, Three.js, WebGPU, Physics  
Added: 2026-12-14  
GitHub: <https://github.com/wrong-nebula/tinyNeDO>

**TreeGen Studio (ProcThreeTree)** · `Browser application + engine plugins`  
Generates trees and other plants in the browser from 1,365 presets, with branch drawing, a material and shader graph (realistic and anime styles), LODs, impostors, wind data, seasons and damage effects, rocks and ground tiles. Exports GLB, OBJ and its own format for the included Unity, Unreal, Godot and Blender plugins, and sprite sheets for 2D engines. A 655 KB model fine-tuned from BERT-Tiny runs in the browser and turns an English description into tree settings, with no network inference.  
Limits: The engine plugins and exports were not tested in the engines. The description model is evaluated on synthetic descriptions only.  
Requires: A browser with WebGL2; an offline ZIP is available.  
Status: Built from 12 to 15 December 2026 with 34 tagged releases (v2.15.0), so it changes quickly. MIT.  
Tags: Three.js, WebGL, Procedural Generation  
Added: 2026-12-15  
GitHub: <https://github.com/SamG-Coder/ProcThreeTree>

**TSL Textures** · `Procedural shader library + online texture generators`  
About 50 procedural 3D textures written in Three.js Shading Language (TSL) as parameterised, seedable node functions (marble, wood, bricks, concrete, rust, camouflage, animal furs and spots, clouds, caustics, planets, stars, halftone, Voronoi cells and others), with noise and normal-map utilities and four vertex deformers. Each texture has a documentation page and an online generator for tuning its parameters.  
Limits: The README warns that some demos can take over 30 seconds to start without WebGPU.  
Requires: Three.js WebGPURenderer (r187 as of 3.0.6), which falls back to WebGL2.  
Status: Maintained since June 2024. MIT.  
Tags: JavaScript, Three.js, WebGPU, Shaders, Procedural Generation  
Added: 2026-12-12  
GitHub: <https://github.com/boytchev/tsl-textures>

**TypeGPU Kit** · `TypeScript library + example scenes + skill`  
Composable WebGPU modules from Software Mansion, built on TypeGPU for the web and React Native: frame loops and render targets, GPU tables, sorting and readback, skinned glTF models, instancing, lines, sky, shadows and physically based materials, bloom, auto exposure, TAA and depth of field, particles and MSDF text. Modules record into the application's own command encoder, leaving it in control of the loop and pass order. Includes over 30 example scenes, tutorials, a GPU debug panel, a recording mode for tests without a GPU, and an agent skill.  
Requires: Core WebGPU with no WebGL fallback; Safari and Firefox need documented workarounds.  
Status: Early-stage (0.1.x, December 2026); example models and textures are CC0.  
Tags: TypeScript, WebGPU, Shaders, Visual Effects  
Added: 2026-12-10  
GitHub: <https://github.com/software-mansion/typegpu-kit>

**ultra-text** · `TypeScript library + agent skill`  
Renders live HTML, or strings styled with CSS, as text in Three.js WebGPU scenes. The browser lays out the text, so web fonts, CSS layout, colour emoji, right-to-left and CJK scripts keep working and the HTML stays accessible, while the glyphs are drawn as instanced geometry, in one draw call for a plain paragraph. Glyphs come from a single-channel SDF atlas built at runtime with WebGPU compute or on CPU workers, or from analytic Slug curves that stay sharp at any zoom. TSL hooks take custom fill and vertex shaders, and outlines and shadows can be captured from CSS. Also renders batched billboard labels, has entry points for raw WebGPU without Three.js, and ships an agent skill with guides by renderer.  
Limits: Rebuilds text only, not general HTML: CSS gradients, filters, blend modes, masks, borders and CSS transforms are left out, form controls and selectable text stay in the DOM, and arbitrary OpenType features are unsupported. Matching of font weight is calibrated on Chrome for macOS only. Comparisons with other 3D text libraries are the maintainer's own. Some CPU paths run embedded WebAssembly whose source is not in the repository.  
Requires: Three.js r187 with WebGPURenderer; WebGLRenderer is unsupported. Slug needs WebGPU; on WebGL2 it falls back to SDF.  
Status: Single maintainer; on npm since November 2026 (1.6.0, 14 December 2026), with a public commit history from 10 December 2026. MIT; the parts adapted from Windfoil are Apache-2.0, and the showcase site's scenes are all rights reserved.  
Tags: TypeScript, Three.js, WebGPU, Typography  
Added: 2026-12-14  
GitHub: <https://github.com/Makio64/ultra-text>

**Unrender** · `Skill + Blender Python reconstruction toolkit`  
Agent-guided reconstruction of reference photographs as procedural Blender Python scenes rendered in Cycles, in stages: camera and layout, geometry, materials and lighting, and camera effects. The toolkit includes line-based camera-orientation fitting, tone and noise fitting, and scripts for extra views, wireframe, contact and turntable checks. Generated images stand in for unseen sides; reconstruction networks and imported models are excluded. Three complete example scenes (a suspension bridge, a gull on a lakeside railing and a road tunnel) build on the shared library.  
Limits: Original photos and renders are not published, and fidelity figures are the maintainer's.  
Requires: The documented workflow runs Codex CLI sessions through tmux. Blender 5.1, Python 3.12 and FFmpeg; GPU rendering selects only Apple Metal, otherwise CPU.  
Tags: Python, Blender, Procedural Generation, Reference Reconstruction  
Added: 2026-12-09  
GitHub: <https://github.com/chingswy/unrender>

**vgpu** · `TypeScript library + CLI + MCP server + skill`  
WebGPU rendering and compute library with typed WGSL module imports, its own binding reflection, a WGSL standard library (noise, hashing, colour), bundler loaders and optional Three.js integration, running in the browser or headless in Node.js through Dawn for server renders and pixel readback. A CLI checks WGSL against a real Dawn device and prints reflection data; the skill and a read-only MCP server serve versioned docs and examples to agents.  
Limits: The mock adapter tests API usage without executing shaders, so it cannot establish rendering correctness or performance.  
Requires: No WebGL fallback; headless rendering requires Node.js 22, and Windows rendering is not covered by CI.  
Status: Pre-1.0, first released May 2026.  
Tags: TypeScript, WebGPU, Shaders  
Added: 2026-12-08  
GitHub: <https://github.com/vercel-labs/vgpu>

**Video to Blender** · `Skill + Blender Python node-group library`  
Agent skill for building procedural Blender systems as native Geometry Nodes, Shader Nodes and compositor graphs written from Python, with framed, documented groups, artist controls and presets instead of meshes or baked keyframes. Ships a graph builder, inspector and linter, 39 node groups for curve placement, shapes, scattering, analytic motion (damped springs, planted-foot gait, wind, pendulum sway, time remaps) and materials, five templates, and a validator that reopens saved files; 59 numerical property tests run headless in Blender in CI. Rebuilding a video is one optional prompt with one worked example, a 20-second AI-generated village clip remade as a street generator on a path curve and shown on three other curves.  
Limits: Comparison figures are the maintainer's and the clip is not included.  
Requires: Comparison tools need FFmpeg; the optional eval suite makes paid Claude API calls. Blender 5.2+; commands are POSIX and CI runs on Linux only.  
Status: Single maintainer; all commits were pushed on 21 October 2026, co-authored with Claude. MIT.  
Tags: Python, Blender, Animation, Procedural Generation, Reference Reconstruction  
Added: 2026-12-13  
GitHub: <https://github.com/gokayfem/video-to-blender>

**Visualize** · `Skill + Three.js toolkit + simulation verification scripts`  
Creates interactive narrated technical explainers as standalone offline HTML, with procedural mechanical cutaways, interactive 2D instruments, separate simulation logic, and browser-based runtime, telemetry, and layout checks.  
Limits: Automated checks and agent reviews do not establish scientific accuracy.  
Requires: The multi-agent review workflow may be resource-intensive.  
Tags: JavaScript, HTML, Three.js, WebGL, Procedural Generation, Explainers  
Added: 2026-12-05  
GitHub: <https://github.com/Aaryan1524/Visualize>

**Vitrine** · `Skill collection + scene gallery + verification scripts`  
Five skills for directing, building and checking real-time 3D scenes: art direction, Blender, Three.js with WebGPU, sound, and visual checks. Eight finished scenes, among them a lighthouse lamp room and living paintings, show the techniques in full source code. The scene code is plain Three.js, so parts such as water and surface relief can be used without React.  
Limits: The scenes are heavy; some need a strong graphics card. The gallery's page around them is built with React.  
Requires: A browser with WebGPU for the scenes; Python for some checking scripts and Blender for the Blender skill.  
Status: Published 7 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 with integrated graphics: two scenes ran in Chrome 159, at 29 fps and under 10 fps, and the water and relief code worked in a separate page without React. The Blender and sound skills were not tested.  
Tags: TypeScript, Three.js, WebGPU, Shaders, Blender, Visual Effects, Audio  
Added: 2026-12-28  
GitHub: <https://github.com/felixpy/vitrine>

**Vortex FX** · `Browser application + procedural 3D engine`  
Houdini-inspired procedural modelling editor implemented in native HTML, CSS, and JavaScript with WebGPU and WebGL2 fallback. Includes 25 operator types, node graphs, geometry generation and deformation, keyframes, particles, editable JSON projects, and OBJ and GLB exports. Self-contained HTML distribution.  
Limits: Not a full Houdini replacement, and rendering and geometry-processing performance require testing.  
Status: The repository has no licence file.  
Tags: WebGL, WebGPU, Animation, Procedural Generation  
Added: 2026-12-04  
GitHub: <https://github.com/wieslawsoltes/VortexFX>

**WebGPU Inspector** · `Browser extension + MCP server + Claude Code plugin`  
Browser extension for inspecting and debugging WebGPU on any page, whatever engine drew it: a live view of every GPU object with frame times, CPU- or GPU-bound detection, texture views and live shader editing; frame capture of every command with each pass's render targets, buffers and state, a render graph and a frame-issues report; and recording of frames to a self-contained file for playback or bug reports. A Claude Code plugin with a bundled MCP server (Node.js 18+) launches or attaches to Chrome or Edge, injects the inspector into every page while bypassing its Content Security Policy, and gives agents capture analysis, pixel history, overdraw, shader cost and pass ablation.  
Limits: The WGSL shader debugger is an experimental CPU interpreter, so results can differ from the GPU.  
Requires: Store builds for Chrome and Firefox; Safari Technology Preview only from source.  
Status: Mainly one maintainer. MIT.  
Tags: WebGPU, Performance, Debugging  
Added: 2026-12-12  
GitHub: <https://github.com/brendan-duncan/webgpu_inspector>

**WebGPU storm clouds** · `WebGPU renderer + WGSL source viewer`  
Volumetric clouds and lightning from the anriku.com homepage, in TypeScript and WGSL. The GPU builds 3D density textures for white clouds and a storm, marches rays through them, redraws one of six vertical strips per frame and blends it with earlier frames, and draws lightning separately on every frame. A start-up speed check keeps a static image when frames take longer than 15 ms. The demo's shader viewer shows each assembled shader with links to its source files, and works without WebGPU.  
Limits: The sky is a fixed preset; the public options control behaviour, not the shape, colour or timing of the clouds. The canvas is hidden for visitors who prefer reduced motion. The animation contains lightning flashes.  
Requires: A browser with WebGPU; building from source uses Bun.  
Status: Published 15 December 2026 by Anriku Ventures, its maker (1.0.3 on npm). MIT.  
Tags: TypeScript, WebGPU, Shaders, Procedural Generation  
Added: 2026-12-22  
GitHub: <https://github.com/anriku-ventures/webgpu-storm-clouds>

**WebGPU Three.js TSL** · `Skill`  
Guidance and examples for Three.js WebGPU and TSL, including GPU compute, particles, node materials, post-processing, and GPU-based simulations.  
Requires: Check compatibility with the current Three.js version.  
Tags: Three.js, WebGPU, Shaders, Visual Effects  
Added: 2026-11-26  
GitHub: <https://github.com/dgreenheck/webgpu-claude-skill>

**webgpu-virtual-mesh** · `WebGPU rendering engine + geometry processing toolkit`  
Experimental WebGPU engine that streams very detailed meshes from static hosting: an offline C++ compiler splits meshes into clusters of about 128 triangles with its own partitioner and simplifier, and the renderer selects levels of detail and culls on the GPU (frustum, backface cone, two-phase Hi-Z occlusion and per-triangle) into a visibility buffer, loading clusters through HTTP Range requests into a bounded GPU memory arena.  
Limits: Not a drop-in Three.js extension and not published on npm. Performance and fidelity figures are maintainer-reported on one AMD GPU, and headline triangle counts include instanced copies.  
Requires: Preprocessing needs g++ with C++20 and OpenMP, Node.js 20+ and Python 3 with Pillow AVIF support; build scripts assume a POSIX shell, custom meshes are imported as OBJ, and the host must support Range requests.  
Status: First published December 2026 by a single maintainer.  
Tags: TypeScript, WebGPU, Shaders, Performance  
Added: 2026-12-08  
GitHub: <https://github.com/ericflo/webgpu-virtual-mesh>

**wobble FX** · `Interactive Three.js demos + technical reference`  
Interactive breakdowns of game effects in the browser, one folder per effect. "Realistic water" builds a forest pond from a flat surface in eleven steps, including absorption, reflections, refraction, caustics, foam and spray. "Stylized water" turns the same shader into nine looks, from woodblock print and cel shading to lava and ice, by changing settings only. Written in plain JavaScript and GLSL with no build step.  
Limits: Worked examples to study, not a packaged library. The assets are close to 100 MB.  
Requires: A browser with WebGL 2 and floating-point render targets.  
Status: Published December 2026 by a single maintainer, first as Water Shader Lab. MIT; the scenes use Poly Haven assets.  
Tested: December 2026 on Windows 10 with integrated graphics. Realistic water: 44 fps at 1080p in Chrome 159 and 48 fps at 720p in Firefox 162. Stylized water: four looks checked in Chrome; 16 fps in Firefox.  
Tags: JavaScript, Three.js, WebGL, Shaders, Visual Effects, Explainers  
Added: 2026-12-25  
GitHub: <https://github.com/dxu/wobble-fx>

**world-taste** · `Skill + Three.js kit`  
Art direction for browser 3D worlds in Three.js, react-three-fiber or WebGPU: the agent picks one of twenty art directions with set values for sun angle and colour, fog, exposure and palette, collects free-licence reference photos from Wikimedia Commons for every planned camera, then builds one system at a time. After each one it screenshots the world from fixed cameras in a real browser, measures the frames, and compares them with the references. Includes a WebGPU kit (sky and time of day, terrain, grass, trees, water, camera director) and a valley template.  
Limits: Quality depends on the agent's judgement of the screenshots; the "twenty-plus shipped worlds" behind its rules are the author's own.  
Requires: Node.js; Playwright or an installed Chrome for the browser check.  
Status: Developed since November 2026. MIT.  
Tags: JavaScript, Three.js, WebGPU, Procedural Generation  
Added: 2026-12-21  
GitHub: <https://github.com/StarKnightt/world-taste>

## Design & Visual Effects

**32 UI Design Styles** · `Skill + offline Python CLI`  
Design reference with 32 visual styles, 64 palettes, runnable HTML examples, CSS variable and JSON token exports, and contrast checks.  
Limits: Best used as a reference rather than a mandatory design system.  
Tags: CSS, HTML, Interface Design, Design Systems  
Added: 2026-11-27  
GitHub: <https://github.com/Spikesix/32-ui-design-styles>

**anidoodle** · `Skill + procedural rendering engine`  
Generates code-driven illustrations, drawing timelapses, interactive artwork, and animated films with 32 documented visual styles, reusable drawing functions, and procedural audio.  
Tags: Animation, Illustration, Procedural Generation, Generative Art, Audio  
Added: 2026-11-26  
GitHub: <https://github.com/alexgreensh/anidoodle>

**app-design-md** · `Skill + Python CLI + Claude plugin`  
Measures a design system from screenshots or screen recordings without AI or network access. It reads flat colours, font sizes from cap height, weights, line heights, margins, gutters, paddings, radii, shadows and simple components (buttons, chips, fields). It writes CSS custom properties, Tailwind, SwiftUI, Compose and React Native themes, a DESIGN.md and an offline preview that shows the box each value was read from. Values it cannot read are marked "not measured".  
Limits: Built for mobile screenshots. Desktop images need `--platform web --scale N`, or every value is wrong. It misses 1 px borders. Display headings outside the iOS type ladder are left out of the CSS tokens. Compressed JPEGs, 1x screenshots and resized images give wrong text colours and components. Font sizes assume one of five built-in fonts unless a cap-height ratio is given.  
Requires: Python 3.10+, with OpenCV and RapidOCR (about 280 MB installed).  
Status: First published 17 December 2026. MIT.  
Tested: December 2026 on Windows 10 with Python 3.13, on screenshots of test pages with known CSS: 2x and 3x PNGs gave exact colours and sizes within about 1 px. The limits above were found in the same tests.  
Tags: Python, CSS, Design Systems, Reference Reconstruction  
Added: 2026-12-18  
GitHub: <https://github.com/peredchicago/app-design-md>

**Asciify Engine** · `JavaScript engine + CLI + skill`  
GPU-based ASCII rendering engine for images, video, interactive graphics, and interface elements, with configurable character sets, color modes, reduced-motion support, offscreen pausing, and screenshot regression tests. Core engine is framework-independent.  
Limits: Performance claims are maintainer-reported.  
Tags: JavaScript, Visual Effects  
Added: 2026-11-30  
GitHub: <https://github.com/ayangabryl/asciify-engine>

**Awwwards MCP** · `MCP server + agent skills`  
Researches award-winning websites from public awwwards.com pages, read at one request a second and cached locally, with no account. Records and analyses motion on any live site, rebuilds pages as Vite, Astro, or Next.js projects, and scores a build against its reference. Its agent skills are published in a separate repository.  
Status: Not affiliated with Awwwards. Some data is restricted to personal, non-commercial inspiration; check source terms and creator rights before reuse.  
Added: 2026-11-26  
GitHub: <https://github.com/INSANE0777/Awwwards-mcp>

**Bleed** · `Browser application + desktop application + CLI + MCP server + skill`  
Design editor that puts page layout, photo editing, live shaders and code on one canvas. It has auto layout and CSS Grid, components, variables, pen tools and prototypes; photo adjustments, masks and background removal; and 14 shader fills plus custom WGSL with sliders. Opens Figma, Photoshop, PDF, Illustrator, EPS, DXF and SVG files, exports most of them, and shows a layer as CSS, HTML, Tailwind, React or SwiftUI. An agent can work in the open file through MCP, with an access level and time limit set by the user.  
Limits: The CSS shown for a shader fill is a single flat colour. If an agent connects through the hosted MCP address, that server can read its requests; the local `bleed mcp` command avoids this. The command line comes with the alpha desktop versions; the build scripts are written for macOS on Apple silicon, with Docker for Linux.  
Requires: A browser with WebGPU, or WebGL 2 as a fallback. No account; files stay in the browser, a folder or a `.bleed` file unless shared.  
Status: First published 29 December 2026 and changing daily; the desktop versions for Windows, macOS and Linux are alpha. One main developer; outside pull requests are not accepted. MIT.  
Tested: January 2027 on Windows 10 in a Chromium browser with integrated graphics: drawing shapes, applying a shader fill and reading a layer's CSS ran at 60 frames per second. File import, photo tools and the MCP connection were not tried.  
Tags: WebGPU, Shaders, Image Processing, Interface Design  
Added: 2027-01-02  
GitHub: <https://github.com/anomalyco/bleed>

**burin-map** · `Rust library + CLI + Python and Node.js packages`  
Draws pen-and-ink terrain maps from real elevation data: evenly spaced streamlines (Jobard–Lefer) follow the contours of smoothed terrain and break into dashes whose density follows two-scale Lambert shading, so a map reads as hillshading from afar and as line drawing up close. Exports PNG and plotter-ready SVG sized in millimetres, grouped by pen width and ordered to shorten pen-up travel, with freehand and mechanical styles, presets and scriptable documents.  
Limits: The roughly 30 m source data limits very small areas.  
Requires: Elevation comes from the open AWS Terrain Tiles dataset and place names from OpenStreetMap's Nominatim, so normal use needs network access but no keys.  
Status: Early-stage (0.1.1, single maintainer, started September 2026), with most commits AI co-authored. MIT.  
Tags: JavaScript, Python, Rust, SVG, Generative Art, Data Visualization, Maps  
Added: 2026-12-12  
GitHub: <https://github.com/piLeoni/burin-map>

**Craft** · `Skill collection`  
Design workflow covering project-specific design direction, missing interface states, structural alternatives, design-system consistency, design-to-implementation synchronization, and rendered-interface critique. Supports HTML and design-tool workflows including Figma and Penpot.  
Limits: The full process may be excessive for small changes.  
Tags: Interface Design, Design Systems  
Added: 2026-11-30  
GitHub: <https://github.com/diego3g/craft>

**Creative Skills** · `Skill collection + native JavaScript creative coding engines`  
Creative coding skills with reusable engines, templates, and examples for risograph-style isometric rooms, hand-drawn Canvas animation, ink abstraction, geometric morphing, dithered dioramas, technical illustrations, and stylized 3D objects. Select individual techniques.  
Requires: Some workflows require paid generation services.  
Status: Imported code, assets, and artistic references may have separate rights conditions.  
Tags: JavaScript, SVG, Canvas, Three.js, Animation, Illustration, Procedural Generation, Generative Art  
Added: 2026-12-05  
GitHub: <https://github.com/IshaanKalra2103/creative-skills>

**css-doodle** · `Web Component + CSS pattern language`  
Web component for generative patterns, backgrounds and decorations written as CSS: one set of rules is evaluated for every cell of a grid, with random values, maths, shapes, inline SVG and shader-based painting. A `seed` attribute repeats a pattern exactly. Works from a single script file, without a build step.  
Status: Developed since 2017 and actively released. MPL-2.0: commercial use is allowed, and changes to its own files must stay under the same licence.  
Tested: December 2026 on Windows 10 with Chrome and Firefox: grid and inline SVG patterns drew without network requests, and equal seeds gave equal patterns. Shader painting was not tested.  
Tags: JavaScript, CSS, SVG, Web Components, Shaders, Generative Art  
Added: 2026-12-23  
GitHub: <https://github.com/css-doodle/css-doodle>

**Cute Icon** · `SVG library + skill`  
1,402 colourful animated icons, 373 of them with a small face, and a skill that draws more in the same style. Each icon is a single SVG that plays its own small movement on hover, with no JavaScript. The skill plans the scene, draws it and checks its own drawing frame by frame, in seven styles.  
Limits: The SVG must be placed directly in the HTML; as an image file it shows but does not move.  
Requires: A coding agent for new icons; the ready-made ones need nothing.  
Status: Published 29 December 2026. MIT.  
Tested: December 2026 on Windows 10 in Chrome 159: 40 icons picked at random all displayed correctly. The skill was not run.  
Tags: CSS, SVG, Animation, Illustration  
Added: 2026-12-31  
GitHub: <https://github.com/nilbuild/cute-icon>

**Delineate** · `Skill collection + creative coding examples`  
Interactive illustration and creative coding experiments with eleven reusable skills and source implementations, including layered SVG, procedural gardens, raymarched glass, WebGL2 optical effects, embroidery, and spring-driven micro-interactions.  
Tags: SVG, WebGL, Animation, Illustration, Procedural Generation, Generative Art, Visual Effects  
Added: 2026-11-30  
GitHub: <https://github.com/appautomaton/delineate>

**Design Extract (designlang)** · `CLI + MCP server + skill + Claude plugin`  
Reads a live website's design system in headless Chromium: the computed styles of up to 5,000 elements are grouped into colours, typography, spacing, radii, shadows, gradients, breakpoints, layout grids, motion and reusable components, with WCAG contrast for every text and background pair. Writes DTCG-style tokens, CSS variables, Tailwind and shadcn themes, Figma variables, a DESIGN.md-style Markdown file, typed React component stubs and an HTML preview. Options add dark mode, hover and focus states, four breakpoints and animations recorded while the page runs; a whole-site mode merges several pages into one system, ranking each token by the share of pages that use it. Other commands check local tokens for drift against a live site, compare two sites, score a clone against the original and generate a Next.js starter. An MCP server, an agent skill and a Claude Code plugin run the same extraction.  
Limits: Reads rendered pages, not screenshots. Dimension and duration tokens are CSS strings, not the typed values DTCG 2025.10 uses, as the README notes.  
Requires: Node.js 20+ and Playwright's Chromium (about 150 MB) or an installed Chrome. Extraction needs no account or key; the optional `--smart` classification uses your own model API key, and the README promotes sponsored model providers for it. Checking a page against a brand stored on designlang.app sends measurements to the maintainer's service, whose fix suggestions need a paid plan.  
Status: Single main maintainer since April 2026, with very frequent releases (npm 13.4.1, November 2026). MIT.  
Tags: Typography, Design Systems, Accessibility  
Added: 2026-11-20  
GitHub: <https://github.com/Manavarya09/design-extract>

**Dotwright** · `Skill + Python pixel-art engine`  
Draws pixel art in code from a description, a photo, a sketch or a game screenshot, without an image model: characters, sprite sheets in four or eight directions, animated loops, side-view, top-down, isometric and perspective scenes, particles, interface parts and short sounds. Light, shadow and reflections are computed. The skill makes the agent choose what to keep, drop and exaggerate before drawing, and pick between rough candidates by silhouette. A character style can be measured, saved and reused so that later characters match. Exports PNG, animated PNG, GIF, MP4, sprite sheets and parallax layers with JSON.  
Limits: The skill, guides, code comments and command output are in Korean; the README is also in English. The built-in pixel font covers Korean, digits and capital English letters. No physics engine.  
Requires: Python 3.12+ and NumPy. FFmpeg for JPEG, GIF and video.  
Status: First published December 2026; single maintainer. MIT.  
Tested: January 2027 on Windows 10: two of the three demo games made with it opened in the browser. The engine and skill were not run.  
Tags: Python, Animation, Pixel Art, Isometric, Games  
Added: 2027-01-01  
GitHub: <https://github.com/zaffre001/dotwright>

**draw.land** · `Rust library + CLI + Python and Node.js packages + remote MCP server`  
Draws maps of any place from OpenStreetMap data, vector tiles and elevation as plotter-ready SVG in paper millimetres, one group per pen: hatched buildings, stippled parks, waves on water, roads at their real width, contours, depth soundings and single-stroke labels that clear what they cross. A style is a short JavaScript or TypeScript profile, or the same library called from Python, Node or Rust, that builds a graph of data, areas, fills, masks and labels; the Rust engine runs it, so the same style draws the same map everywhere. Projections include web Mercator, UTM, any PROJ string and warps written in the script. Exports one SVG per pen and posters cut into sheets; an experimental mode paints 1-bit bitmaps and terminal text. A remote MCP server lets an agent look up the library, check a style in a sandbox and return a link that the draw.land web editor draws. Pen-and-ink terrain comes from burin-map.  
Limits: Map data come from public services (OpenFreeMap, Overpass, Nominatim, AWS terrain tiles). Layers that need Overpass can take minutes or fail. The README does not mention the OpenStreetMap attribution maps need. The web editor is not in this repository. Run by Claude on Windows: a tiles-only profile drew a five-pen SVG in under a second; the built-in postcard style, which also queries Overpass, did not finish within five minutes.  
Requires: Network access, no keys. Prebuilt Python wheels for Windows, macOS and Linux; also on crates.io and npm.  
Status: Single maintainer since November 2026 (0.6.1, 11 December). MIT.  
Tags: JavaScript, Python, Rust, SVG, Generative Art, Data Visualization, Maps  
Added: 2026-12-16  
GitHub: <https://github.com/piLeoni/drawland>

**Florilegium** · `LaTeX package + TikZ library + Lua SVG generator + browser playground`  
Procedurally grows watercolour-style page margins for LuaLaTeX documents: plants, insect and bird visitors, shells and Gothic tracery are sampled from trait "genomes" and drawn as computed curves, and a greedy space-filling loop fits them around each page's text, with decorated initials, section flowers and geometric, mathematical, chemistry and shell themes. The same Lua writes standalone SVG pages and runs in a WebAssembly browser playground.  
Requires: The margin layout requires LuaLaTeX; the pure-TikZ species library works under pdfLaTeX but is slow and needs extra memory.  
Status: Single maintainer, made with AI assistance; first released October 2026 and published on CTAN.  
Tags: Illustration, Typography, Procedural Generation, Generative Art  
Added: 2026-12-10  
GitHub: <https://github.com/kevinraymond/florilegium>

**Generate Icons** · `Skill + Python utilities`  
Creates bespoke SVG icon families matching existing project design tokens and visual identity, with sample approval, batch validation, SVG sprite, individual icons, CSS, JSON manifest, and HTML catalogue.  
Requires: Python 3.8+ without third-party Python dependencies.  
Tags: SVG  
Added: 2026-11-29  
GitHub: <https://github.com/sergiobanhos/generate-icons>

**GL Transitions** · `Shader library + skill + interactive reference`  
Reusable image-transition shaders with configurable parameters, an interactive gallery and editor, WebGL and WebGPU implementations, shader translations, and agent guidance for integration and visual verification.  
Requires: Backend compatibility varies; FFmpeg integration requires a custom filter build.  
Status: Most shaders are MIT licensed, with exceptions under BSD licenses.  
Tags: WebGL, WebGPU, Shaders, Animation, Visual Effects  
Added: 2026-12-04  
GitHub: <https://github.com/gl-transitions/gl-transitions>

**GLSL Studies** · `Procedural shader library`  
Collection of over 450 procedural shader studies with GLSL source and rendered previews, covering terrain, water, atmospheric optics, volumetric effects, textiles, minerals, vegetation, and materials. Complements Shader Skills as a source of reusable implementations.  
Limits: Rendering performance and suitability for specific projects require testing.  
Tags: WebGL, Shaders, Procedural Generation, Visual Effects  
Added: 2026-12-03  
GitHub: <https://github.com/gokayfem/glsl-studies>

**Good Rag** · `JavaScript library + browser panel + CLI`  
Sets left-aligned web paragraphs with even line ends. It chooses the breaks for the whole paragraph, avoids one-word last lines, and adjusts letter and word spacing slightly on each line. Runs from one script tag or as an ES module, without a framework; a local proxy adds a tuning panel to any development site, including WordPress.  
Limits: Rebuilds the paragraph's nodes, so listeners attached directly to links or buttons inside it are lost, copied text contains line breaks, and `textContent` joins words at the breaks. Hyphenates English only and replaces the browser's own hyphenation, which gives evener German. Runs on the main thread again at each width change, so it suits selected text more than long pages.  
Status: On npm since 17 December 2026; early 0.x with frequent releases. MIT.  
Tested: December 2026 on Windows 10 in Chrome 159 and Firefox 162, with 15 English, German and Spanish paragraphs at six widths: line ends were evener than with the default, `text-wrap: pretty` or `balance`, wording was unchanged, and `restore` returned the original HTML. About 8 to 12 ms per paragraph.  
Tags: JavaScript, Typography  
Added: 2026-12-23  
GitHub: <https://github.com/jeanxcrj/good-rag>

**Google Fonts MCP** · `MCP server + skill + Python CLI`  
Typography research toolkit with categorized Google Fonts, font pairings, modular type scales, browsable examples, and CSS custom property generation.  
Limits: Font classifications and pairings are editorial judgments; consider font licensing, privacy, and self-hosting for client websites.  
Tags: CSS, Typography, Design Systems  
Added: 2026-12-02  
GitHub: <https://github.com/sliday/google-fonts-skill>

**Graphite** · `Application + procedural graphics engine`  
Open-source non-destructive graphics editor combining layer-based design and node-based procedural graphics, with editable geometric operations, patterns, parameters, and compositing.  
Status: In beta since version 0.9.0 (1 January 2027), as a web app and a desktop application for Windows, macOS and Linux. Mainly for procedural vector graphics; raster editing is limited and keyframe animation is still planned.  
Tags: SVG, Illustration, Procedural Generation, Generative Art  
Added: 2026-12-05  
GitHub: <https://github.com/GraphiteEditor/Graphite>

**Hairline** · `JavaScript library + skill collection`  
Creates minimalist interactive isometric illustrations with consistent line weights, geometric shapes, pointer-responsive spring motion, and CSS customization. Two accompanying skills cover original figures and reinterpretation of existing SVG illustrations or logos.  
Requires: Supports standalone HTML; React is optional.  
Tags: JavaScript, SVG, Animation, Illustration, Isometric  
Added: 2026-11-30  
GitHub: <https://github.com/lucasmarkes/hairline>

**Halation** · `Browser application`  
Designs animated gradient backgrounds behind glass and screen effects: reeded, frosted and rain-covered glass, crystal, liquid chrome, iridescent film, threads of light, halftone and moiré. The moving colour can also be a fluid painted with the mouse or an image of your own, with glass objects floating in front. Exports PNG up to 16 bits, JPEG, WebP and seamless video loops up to 4K, or shares a look as a link. A separate page makes 3D flowers and bouquets.  
Limits: Video is recorded in real time, so a slow computer can drop frames. The preview lowers its resolution to stay smooth. The official site counts visits and a few anonymous actions, without cookies.  
Requires: A current browser with WebGL 2. No account; images are not uploaded.  
Status: Published October 2026, version 2.0, one main developer. AGPL-3.0; pictures and videos made with it belong to the user, commercial work included, and use in a closed-source product needs the author's permission.  
Tested: January 2027 on Windows 10 in a Chromium browser with integrated graphics: a look ran at 58 to 60 frames per second with the preview at 60% resolution, and painting into the fluid and random looks worked. Nothing was exported.  
Tags: WebGL, Animation, Visual Effects  
Added: 2027-01-02  
GitHub: <https://github.com/AR13X3/halation>

**HDRify** · `TypeScript library + CLI + VS Code extension`  
Reads and writes EXR, Radiance HDR and Ultra HDR / Adobe gain-map JPEG images in pure TypeScript for Node.js, browsers and web workers, with all major EXR compressions and four tone mappers. The CLI converts, inspects and tone-maps to PNG, WebP or JPEG. A React package and a VS Code viewer are included.  
Status: MIT.  
Tags: TypeScript, Image Processing  
Added: 2026-12-18  
GitHub: <https://github.com/bhouston/hdrify>

**ibelick Skills** · `Skill collection`  
Interface and creative-production skills for software photography, demonstration films, dimensionally consistent device frames, component exploration, and visual reference analysis. Includes camera and composition guidance.  
Limits: Primarily implementation instructions rather than a rendering engine, with photographic realism dependent on the agent’s implementation.  
Tags: Animation, Interface Design, Reference Reconstruction  
Added: 2026-12-06  
GitHub: <https://github.com/ibelick/skills>

**Icons8 Illustration Animator** · `Skill collection + local animation engine`  
Animates existing SVG artwork through simple and articulated animation workflows, with joint-based movement, masking, loop validation, and Lottie, GIF, and video exports.  
Limits: Complex reconstruction quality requires testing.  
Requires: Local engine requires Node.js and dependencies; no Icons8 account required for the animation engine.  
Tags: SVG, Animation, Illustration  
Added: 2026-11-27  
GitHub: <https://github.com/icons8/agent-skills>

**Impeccable** · `Skill collection`  
Provides design vocabulary and critique workflows for coding agents to review, audit, and improve interface quality.  
Tags: Interface Design  
Added: 2026-11-20  
GitHub: <https://github.com/pbakaus/impeccable>

**Kubai Icons** · `Skill + SVG library + Web Components`  
Animated icon library and custom icon creation workflow with object-specific motion, three illustration styles, native JavaScript and Web Components, SVG/PNG exports, and geometric consistency checks.  
Tags: JavaScript, SVG, Web Components, Animation, Illustration  
Added: 2026-11-27  
GitHub: <https://github.com/kubai087/kubai-icons>

**libvips-skill** · `Skill + Python image-processing toolkit + MCP server`  
Seventeen agent tools over local libvips: probing, thumbnails, conversion with an optional target file size, smart crop, fit and pad, watermarks, avatars, animated GIF/WebP, PDF and SVG rasterising, metadata edits, upload validation and contact sheets; responsive AVIF/WebP/JPEG width sets with a <picture> snippet and JSON manifest; tile pyramids (DeepZoom, Zoomify, Google, IIIF 2/3, pyramidal TIFF); and before/after comparison with RMSE, PSNR and CIEDE2000. Every tool has a dry run and one JSON result shape, refuses to overwrite without a flag and re-opens its outputs before reporting success; the MCP server is generated from the same argument definitions. Reference notes cover writing pyvips, ruby-vips, C and vips CLI code.  
Limits: Delivery outputs are 8-bit sRGB. The comparison converts both images to 8-bit sRGB and flattens transparency onto white, so it cannot show alpha or high-bit-depth differences. Target file size searches encoder quality from 30 to 95 and fails rather than shrinking the image.  
Requires: libvips as a system library, Python 3.9+ and pyvips; AVIF output needs libheif with an AV1 encoder. When pyvips is missing and uv is installed, the tools download pyvips from PyPI through uv. Install instructions and CI cover macOS and Ubuntu only; no native Windows instructions.  
Status: First released December 2026 (0.1.2); single maintainer. MIT; libvips is LGPL 2.1.  
Tags: Python, Image Processing, Performance  
Added: 2026-12-14  
GitHub: <https://github.com/nejdetkadir/libvips-skill>

**Linjal** · `Browser application + pattern generator`  
Draws and animates vector art in the browser: pen and shape tools, layers, masks, gradients, lights and keyframes on almost every setting. Opens SVG and PDF files, and exports SVG, self-playing animated SVG, PNG, GIF, video, sprite sheets and print PDF. A separate page makes 55 kinds of pattern. Documents stay in the browser unless shared by link.  
Limits: Images cannot be imported, and text in an imported SVG is skipped.  
Status: First published December 2026, single maintainer. Free to use, commercial work included; the source code is PolyForm Noncommercial.  
Tested: December 2026 in Chrome 159 on Windows 10: an SVG import and an animated SVG export, which plays in an ordinary image tag.  
Tags: SVG, Animation, Illustration  
Added: 2026-12-29  
GitHub: <https://github.com/leonlarsson/linjal>

**Logo Design Skill** · `Skill + Python toolkit + Claude plugin`  
Logo design guidance and SVG production utilities covering geometry, optical corrections, typography, small-size and monochrome checks, presentation sheets, and favicon and app-icon exports. Bundles 1,432 third-party SVG logos as study references.  
Limits: Automated checks do not establish originality, artistic quality, or trademark availability.  
Requires: Python 3.8+ (standard library only); PNG and ICO output needs cairosvg, rsvg-convert, Inkscape, a Chromium browser or macOS Quick Look.  
Status: MIT covers the skill, tools and catalogue data; the bundled logos are trademarks of their owners and the repository grants no rights to them.  
Tags: SVG, Typography  
Added: 2026-12-07  
GitHub: <https://github.com/kaankiziltug/logo-design-skill>

**make-font (design.how)** · `Skill + Python font-fitting toolkit`  
Creates a new font family by fitting an openly licensed variable font to measurements of reference typefaces, taken from font files or screenshots, without copying their outlines. Uses FontTools to set the weight, width and optical-size axes, combine instances per character class and limit horizontal stretching to 3 percent, then adjusts sidebearings and kerning. Logs classes it cannot match, renames the family away from Reserved Font Names, and outputs static TTF and WOFF2 files with a specimen book.  
Limits: Width fitting covers basic Latin only; the base must be a TrueType-flavoured variable font (not CFF2), and hinting is not handled.  
Requires: Finding a base downloads from Google Fonts sources. Python 3.9+ with font libraries; the specimen PDF needs Node.js and Playwright.  
Status: MIT-licensed skill; fonts it produces are distributed under the base font's OFL.  
Tags: Python, Typography  
Added: 2026-12-09  
GitHub: <https://github.com/arla6ka/design.how/tree/main/skills/make-font>

**Meng To Skills** · `Skill collection`  
Creative coding and design skills covering SVG illustration styles, reference artwork, palettes, visual verification, shader effects, and interactive graphics. Select relevant skills rather than adopting the entire frontend workflow.  
Tags: SVG, Shaders, Illustration, Generative Art, Visual Effects  
Added: 2026-11-26  
GitHub: <https://github.com/MengTo/skills>

**Mesh Avatar Studio** · `Skill + local rig editor + Web Component + JavaScript runtime`  
Turns one character illustration into an animated 2D avatar. An agent places a rig (head and face areas, eye outlines, mouth line, hair-strand lines, body areas) by reading zoomed coordinate grids, a local Python builder cuts the image into hair, eye, lid, hand and accessory layers, and a WebGL2 runtime deforms grid meshes over them for head turns, blinking, gaze, expressions, breathing, lip sync from kana text or audio, and spring-driven hair and accessory sway. A local editor drags the rig points with a live preview and rebuilds the layers, drives webcam face tracking and microphone lip sync for OBS, and exports .mavatar files that a <mesh-avatar> Web Component or React wrapper plays.  
Limits: Made for human characters in roughly front-facing head-and-shoulders images; three-quarter views, hands or objects over the face and heavy hair overlap reduce quality, and hats, glasses and held objects move rigidly. The layer builder isolates red accessories only. Without drawn closed-eye and mouth variants, eyes and mouth move by mesh deformation alone; the variants come from an image generator, which receives the illustration. The agent's coordinate-reading check is self-scored. Full-body tracking, arms, legs, cloth and the native Rust runtime are experimental.  
Requires: A coding agent with strong vision for the guided workflow, or placing the rig by hand. Node.js 22.17+; Python 3.10+ with uv to build layers; Playwright Chromium for the pose review; WebGL2 in the browser. Windows setup is documented; CI runs on Linux and macOS.  
Status: First commit October 2026; one main maintainer, with many commits co-authored by AI coding assistants; npm packages mesh-avatar 0.10.0 and mesh-avatar-element 0.6.0 at the time of review. MIT; the Miko sample character has its own usage guidelines (no standalone redistribution), and the bundled MediaPipe models are Apache 2.0.  
Tags: JavaScript, Web Components, WebGL, Animation, Illustration  
Added: 2026-12-14  
GitHub: <https://github.com/shinshin86/mesh-avatar-studio>

**Paper Shaders** · `WebGL shader library + React components`  
Thirty ready-made WebGL 2 shaders for backgrounds and image effects, including mesh gradients, grain, halftone, dithering, liquid metal, god rays, water, Voronoi and noise. They come as a zero-dependency vanilla package and as React components.  
Limits: Breaking changes ship under 0.0.x versions, so versions should be pinned.  
Status: Apache-2.0; commercial use without attribution.  
Tags: TypeScript, WebGL, Shaders, React, Visual Effects  
Added: 2026-12-18  
GitHub: <https://github.com/paper-design/shaders>

**Paper Unfold Mesh** · `Skill + Canvas animation implementation`  
Procedural paper that unfolds from crumpled balls, accordions, folded notes and scrolls, frame by frame, in Canvas 2D: triangulated sheets, crease fields, perspective projection, depth-sorted facets, affine per-triangle texture mapping, separate shading buffers, torn edges and seeded stop-motion jitter. The reference implementation is a nine-scene HyperFrames composition timed by a paused GSAP timeline; seven scenes are procedural, and two play frames from an image model. Production notes cover seams and shading.  
Limits: Paper, desk, font, audio and generated-frame assets are not included, and without them the paper grain is not applied. A visual approximation, not physical simulation.  
Status: Early-stage, single maintainer; MIT licensed.  
Tags: JavaScript, Canvas, HyperFrames, Animation, Procedural Generation, Visual Effects  
Added: 2026-12-09  
GitHub: <https://github.com/OpenRootdev/paper-unfold-mesh>

**Peel** · `Browser application`  
Cuts flat, repeating textures out of ordinary photos. It corrects the perspective, closes the seams, makes normal, roughness, ambient-occlusion and height maps, packs everything into an atlas and can paint the result onto a GLB, OBJ or FBX model. Photos stay on the device.  
Limits: Strong stains or shadows in the photo remain visible when the texture repeats. The optional AI depth downloads a model from Hugging Face.  
Status: Published December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 with Chrome 159: a patch of the sample brick wall was cut, stitched and given a normal map. Export was not tested.  
Tags: Image Processing  
Added: 2026-12-25  
GitHub: <https://github.com/cobanov/peel>

**Phenomena** · `WebGPU effect library`  
24 visual effects written in plain JavaScript and WebGPU, among them zero-gravity water, soap bubbles, a silk rope, ferrofluid, lava, lightning and a fireball. Most run a real simulation, and each README says which parts are simulated and which are staged. Effects and the shared fluid, cloth, particle and rendering modules can be copied into other projects. Stills and video can be rendered from the command line.  
Limits: Heavy effects need a good graphics card, up to several gigabytes of video memory and some time to load. The sand and snow module is unfinished.  
Requires: A browser with WebGPU, and Node.js.  
Status: Published 22 December 2026 by a single maintainer, without updates since. MIT.  
Tested: December 2026 on Windows 10 with Chrome 159: five effects ran on a laptop, with loading times between 10 and 26 seconds for the three measured.  
Tags: JavaScript, WebGPU, Shaders, Animation, Procedural Generation, Visual Effects, Physics  
Added: 2026-12-26  
GitHub: <https://github.com/pradeepxkapoor/phenomena>

**photo-kit** · `Skill + Claude plugin + Python image-processing toolkit + browser application`  
Deterministic batch preparation of existing photographs for ads, social posts and websites: white balance, levels, automatic converging-vertical correction, detail-weighted crops to Google Ads, Business Profile and LinkedIn sizes, and optional branded cards. A web profile writes AVIF, WebP and JPEG width sets with srcset strings and flags files over a byte budget. Strips metadata and verifies exports; outputs are untagged 8-bit sRGB. JSON overrides allow per-photo reruns, and the agent views small review sheets. report.json records local source paths.  
Requires: Python 3.10+, OpenCV and Pillow; HEIC needs the optional pillow-heif. The browser version runs locally on Pyodide loaded from a CDN, without AVIF.  
Status: MIT; single maintainer, December 2026.  
Tags: Python, Image Processing, Performance  
Added: 2026-12-09  
GitHub: <https://github.com/R3app3r/photo-kit>

**photo-retouch** · `Skill + Claude plugin + local AI image-processing toolkit`  
Local photo retouching for Claude Code: segmentation masks, object and person removal, inpainting, and lossless restoration of colour profile, bit depth and metadata. Uses SAM and LaMa for removals and SDXL inpainting (default) or FLUX.2 [klein] 4B for generative fill. Fills masked areas inside the frame.  
Limits: No outpainting.  
Requires: Downloads are about 3 to 19 GB, plus 3.4 GB for optional SAM 3, which needs a Hugging Face account and acceptance of Meta's gated terms; FLUX.2 needs about 16 GB of free memory, Intel Macs are unsupported, and generative fill has been tested only on Apple Silicon. Inference is local and needs no paid API, but the agent views the photo, masks and crops, which sends them to its model provider.  
Status: SAM, LaMa and FLUX.2 [klein] 4B are Apache 2.0; SDXL inpainting carries OpenRAIL++-M use restrictions. Early-stage.  
Added: 2026-12-07  
GitHub: <https://github.com/jlange91/photo-retouch>

**PhotoCraft** · `Application + CLI + MCP server`  
Open-source image editor in Rust with layers, masks, adjustment layers, smart objects, type, vector shapes and a brush engine, in RGB, CMYK, Lab and grayscale up to 32 bits per channel. Opens and saves layered PSD and PSB files, carrying over data it does not model. The interface, CLI and MCP server share one set of commands, so an agent can edit files or drive the open application.  
Limits: No generative features or Photoshop plug-in support. The maintainers say it is not yet a replacement for daily professional work.  
Requires: Installers for Windows, macOS, Linux and FreeBSD, plus a WebAssembly build. The headless MCP server must be given its read and write folders.  
Status: Early alpha. MIT or Apache-2.0; the bundled German spelling list is CC BY-SA 4.0.  
Tags: Image Processing  
Added: 2026-12-23  
GitHub: <https://github.com/storytold/photocraft>

**Pivxel** · `Desktop application + CLI + MCP server`  
A Rust and wgpu pixel-art editor in which a coding agent and the artist work on the same open document. The agent draws through MCP tools for pixel coordinates, shapes, mirroring, outlines, colour ramps, text maps, selections, palette remapping and directional shading. It checks its work with a `preview` image that has a grid and rulers, and with a `lint` tool for stray pixels, doubled corners and near-duplicate colours. The editor has layers, frames with their own durations, tags, onion skins, tilemaps, drawing symmetry, and 2.5D sprite stacking with turntable sheets. An audio track with a waveform helps time the frames. It imports Aseprite files and .gpl, .pal and .hex palettes, and exports PNG, sprite sheets, GIF and Windows cursors. A window-free CLI and sandboxed Luau mods use the same tools.  
Limits: Aseprite group nesting and tilemap layers are not imported, and five blend modes become Normal.  
Requires: The prebuilt installer and zip are for Windows x64 only; other systems build from source with Rust. The MCP server listens on 127.0.0.1 with a per-session token, and agents attach to the open window through a stdio bridge.  
Status: Six tagged releases from 3 to 15 December 2026 (v0.7.0), two contributors. MIT.  
Tags: Animation, Pixel Art, Games  
Added: 2026-12-15  
GitHub: <https://github.com/Pivxel/Pivxel>

**Pixel Brawl** · `Skill + CLI sprite generator`  
Makes side-view pixel-art fighters from a small JSON file: ten moves, four weapons and effects on separate matching sheets, so a weapon can be swapped without redrawing the body. Characters are drawn by code, or painted by an image model over fixed pose cards and then cleaned to one grid and palette. Writes PNG sheets with timing, hit-frame and hand data, plus files for Phaser 3 and Godot 4.  
Limits: Side view only, with one body build. The author has not opened the Godot files in Godot, and tried painting with one character.  
Requires: Node.js 18+. Painting needs an image model, usually paid; drawing by code is free.  
Status: First released December 2026, v0.1. MIT; example pictures are CC0.  
Tested: December 2026 on Windows 10 with Node.js 24: six code-drawn characters were built, and three played in Phaser 3.90. Painting and Godot were not tested.  
Tags: Animation, Pixel Art, Games  
Added: 2026-12-29  
GitHub: <https://github.com/lasombraz/pixel-brawl>

**Pixel Snapper** · `CLI + WebAssembly library`  
Repairs pixel art made by image models, whose pixels vary in size and drift off the grid. It first reduces the image to a palette with seeded k-means, then finds the hidden pixel size from peaks in the horizontal and vertical gradient profiles, places the grid lines on both axes, and redraws each cell in its most common colour, optionally mapped to a fixed hex palette. A Rust command-line tool that also processes whole folders, with a WebAssembly build for the browser.  
Limits: Uses one estimated pixel size for both axes, and falls back to a fixed number of segments when it finds no grid.  
Requires: Rust (Cargo) or Homebrew for the CLI; wasm-pack to build the WebAssembly module.  
Status: First published in November 2025; 1.0.0 on crates.io (July 2026). Main maintainer from Sprite Fusion, with three outside contributors. MIT; a paid desktop edition is optional.  
Tags: Pixel Art, Image Processing  
Added: 2026-12-14  
GitHub: <https://github.com/Hugo-Dz/spritefusion-pixel-snapper>

**Pixel2Motion** · `Skill + Python verification toolkit`  
Reconstructs raster logos as editable SVG and creates animated brand identities, separating static vector reconstruction from motion choreography. Includes geometric overlay comparisons, Bézier inspection, deterministic frame capture, and continuity checks; exports HTML, SVG, and CSS.  
Limits: Complex logo fitting is agent-guided, not guaranteed automatic vectorization.  
Requires: Python 3.10+, Pillow, NumPy, and Chromium with Playwright for verification.  
Tags: CSS, HTML, SVG, Animation, Reference Reconstruction  
Added: 2026-12-01  
GitHub: <https://github.com/nolangz/pixel2motion>

**Pixelbolt** · `JavaScript toolkit + CLI + MCP server + skill + local studio`  
Procedural pixel-art production from editable JSON recipes, with material simulations, terrain tiles, animated sprites, palette controls, frame inspection, and PNG sprite sheets, animated PNG, GIF, and texture atlas exports.  
Limits: Visual quality depends on authored recipes, and material simulations are intended for visual effects rather than scientific accuracy.  
Requires: CLI requires Node.js 20+; browser playground available.  
Tags: JavaScript, Animation, Procedural Generation, Pixel Art, Visual Effects, Games  
Added: 2026-12-03  
GitHub: <https://github.com/skulitom/Pixelbolt>

**pixelfx** · `Toolkit + skill`  
244 code-driven pixel-art effects and a skill for creating custom effects and exporting sprite sheets.  
Tags: JavaScript, Pixel Art, Visual Effects, Games  
Added: 2026-11-20  
GitHub: <https://github.com/patch-gg/pixelfx>

**PixilUI Icons** · `Animated SVG icon library + framework components`  
1,490 line icons that move when their button is hovered or focused; 84 of them also show states such as working, done or failed. The movement is CSS inside each SVG, so no animation library is needed. Supplied as plain SVG and as React, Vue and Svelte components, each also in a still version.  
Limits: Reduced-motion settings keep the icons still. The `brand-` files are company logos, which the MIT licence does not cover.  
Status: Version 1.0.0, December 2026. MIT.  
Tested: December 2026 on Windows 10: 45 icons in a plain HTML page moved correctly in Chrome 159 and Firefox 162. The framework components were not tested.  
Tags: CSS, SVG, React, Animation  
Added: 2026-12-28  
GitHub: <https://github.com/pixilui/pixilui-icons>

**Plotter** · `Skill + SVG illustration catalogue + Python tools`  
Draws flat monochrome blueprint illustrations as editable SVG for interfaces, agent systems, empty states and feature concepts. Each drawing explains one construction relationship on a fixed canvas, with one stroke weight in currentColor and opacity and dash patterns with set meanings. Includes 110 reference drawings, a visual grammar, an animation workflow, a standard-library checker for the drafting rules (stroke width, label size, weight and ink, gradients, skew, canvas size) and a browser renderer for visual review.  
Limits: The checker tests the drafting rules, not whether a drawing explains its idea.  
Requires: Python 3; Chrome or Edge for rendering.  
Status: Single maintainer; extracted from the coss repository in autumn 2026. MIT; the bundled Cal Sans font is under the SIL Open Font License.  
Tags: Python, SVG, Animation, Illustration, Diagrams  
Added: 2026-12-22  
GitHub: <https://github.com/pasqualevitiello/plotter>

**powershot-threejs** · `JavaScript library + Three.js post-processing`  
Camera and film emulation passes for the Three.js WebGPU renderer, written in TSL: mid-2000s digicam noise, sharpening and JPEG blocking; VHS and camcorder tape artefacts; a motion-picture negative-to-print chain with per-layer density curves, grain, halation, gate weave and four Kodak stock presets; night-vision, NightShot and near-infrared looks; and a sunlight lens-flare model traced from a lens prescription. Works on rendered scenes or on images and video used as textures.  
Limits: Stock responses are the maintainer's models, not verified against film.  
Requires: Film mode replaces tone mapping and needs scene-linear input; the full flare model needs WebGPU, with a reduced WebGL2 fallback. three r185+.  
Status: Single maintainer since June 2026, and the npm release lags the repository.  
Tags: JavaScript, Three.js, WebGPU, Shaders, Visual Effects  
Added: 2026-12-11  
GitHub: <https://github.com/cl0nazepamm/powershot-threejs>

**Procedural Art** · `Skill collection + Python rendering and painting engines`  
Code-driven landscape and painting workflows with procedural terrain, spectral pigment mixing, bristle strokes, watercolor washes, paper texture, and temporally coherent animated paintings. Includes Python implementations and rendered examples without image-generation models.  
Limits: Physical fidelity and rendering performance remain unverified.  
Tags: Python, Animation, Illustration, Procedural Generation, Generative Art  
Added: 2026-12-01  
GitHub: <https://github.com/dogum/procedural-art>

**Projection Mapper** · `Browser application + skill collection`  
Browser-based projection mapping in plain HTML and JavaScript with WebGL2: perspective-correct corner pinning, warp grids for curved surfaces, polygon masks, camera-assisted calibration, multi-projector edge blending, and 360° mapping onto spheres across several projectors. Exports shape mattes and SVG guides for content production and can bake a projector's output to MP4 for standalone players (Node.js, Playwright and FFmpeg). Four accompanying skills cover mapping geometry, blending, show workflow and Premiere/After Effects content.  
Limits: No DMX, OSC or MIDI control, and one cue per show file. Calibration and sync are maintainer-reported.  
Requires: Python 3 for the local server.  
Status: Built for a single show in October 2026. Demo content is themed on Batman's Arkham Asylum; third-party trademarks apply.  
Tags: WebGL, Visual Effects  
Added: 2026-12-07  
GitHub: <https://github.com/AlixzanderDC/projection-mapper>

**pscat** · `PostScript interpreter + CLI + MCP server + skills`  
PostScript and EPS renderer in Rust for exact vector work and generative art: renders to PNG, SVG and PDF from the command line, a Rust library, WebAssembly in the browser, or an MCP server. Libraries cover page templates, charts, QR codes, handwriting, watercolour and oil painting, printmaking and a LaTeX chalkboard, all as seeded programs that re-render identically. Can show a program drawing stroke by stroke. Output is tested against Ghostscript. Ships agent skills and plugins for Claude Code and Codex, and has a browser playground.  
Limits: Programs are written in PostScript. The optional hosted MCP server receives the programs and images it renders.  
Requires: A release binary for macOS, Linux or Windows, or Rust via `cargo install pscat`; the WebAssembly renderer is on npm.  
Status: Pre-1.0 (0.8.0, 4 December 2026). MIT or Apache-2.0; embedded fonts are OFL-1.1 and LPPL-1.3c, and colour emoji CC BY 4.0, which needs attribution.  
Tags: Rust, SVG, Illustration, Typography, Generative Art  
Added: 2026-12-20  
GitHub: <https://github.com/PSCatLabs/pscat>

**PureJsImage** · `TypeScript image library`  
Image processing for Node.js and browsers in TypeScript with no runtime dependencies. It opens, resizes, crops, converts and writes JPEG, PNG, WebP, AVIF, JPEG XL, GIF, TIFF and other formats, and reads over a hundred scientific and geographic raster formats. Some formats are processed by rows, strips or tiles to limit memory. Optional WebAssembly speeds up selected codecs and downscaling.  
Limits: Per the project's own benchmark, Sharp is faster where native binaries work. Lossy JPEG XL animation writing is experimental. Low-memory processing applies only to some formats.  
Requires: Node.js 22 or later, or a modern browser.  
Status: Pre-1.0 (0.26), frequent releases. MIT.  
Tags: TypeScript, Image Processing  
Added: 2026-12-18  
GitHub: <https://github.com/PureJsImage/PureJsImage>

**qoolr** · `Rust library + CLI + Python and JavaScript packages + web application`  
Makes and reads colourful codes like QR codes that hold about ten times as much text, or a small file. Codes can use your own colours, take on a shape and be saved as SVG, and stay readable when tilted, blurred, shaded or partly covered.  
Limits: Phone cameras and ordinary QR readers cannot read them; the reader needs qoolr too. The format may change before version 1.0.  
Requires: Rust, Python 3.11+, Node.js 22+ or a current browser. No server: everything runs on the device.  
Status: Published 30 December 2026, v0.1.0, by Max Woolf. MIT.  
Tested: December 2026 with Node.js 24: a 1,066-byte text was read back exactly from nine altered pictures, including rotation, perspective, blur, shadow, greyscale and a covered area. Real photos were not tested.  
Tags: JavaScript, Python, Rust, SVG  
Added: 2026-12-31  
GitHub: <https://github.com/minimaxir/qoolr>

**Reference Score** · `CLI + browser application + Blender scripts`  
Scores a picture against a reference, for anyone rebuilding an image or a 3D character step by step. It divides the reference into areas by colour, gives each one a mark for shape and one for colour, and says what is off, for example "right edge 14 pixels too far right" or "too dark". The command line also compares each version with the best one so far, can restore the files behind it, and tells a coding agent when to stop and ask. The browser page needs no installation and sends no pictures anywhere.  
Limits: Interface, messages and documentation are in Japanese only. Both pictures need the same view and framing. A high total can hide a visible fault: a circle moved by 14 pixels still passed, with 97 of 100 overall, so read the marks of the single areas. It measures likeness, not quality.  
Requires: A current browser, or Python 3.10+ with NumPy and Pillow for the command line. The optional depth check needs PyTorch and a model download; the Blender scripts were made with Blender 5.3.  
Status: Published 31 December 2026 by a single maintainer. MIT, with parts from Apache-2.0 and MIT projects; the Blender scripts are MIT or GPL-3.0-or-later.  
Tested: January 2027 on Windows 10 with Python 3.13: shifted, recoloured and faded parts in our own pictures were found in the right place, also in Chrome 159 and Firefox 162. 39 of its 42 tests passed, two were skipped, and one failed only on how Windows paths are quoted in a message. One comparison took about 25 seconds on the command line. Depth check and Blender scripts were not run.  
Tags: Python, Blender, Reference Reconstruction  
Added: 2027-01-01  
GitHub: <https://github.com/paseriINU/reference-score>

**rekix** · `MCP server + SVG animation engine`  
Local agent-operated 2D vector, animation, and procedural audio studio, formerly Pica, using standalone .rekix.svg files, CSS keyframes, the Web Animations API, animation presets, visual inspection with coordinate grids, live preview, and deterministic frame capture. Exports SVG, raster images, animated WebP, WAV, MP3, and MP4.  
Requires: Bun, with Chromium and FFmpeg needed for animated, MP3, and video exports.  
Tags: CSS, SVG, Animation  
Added: 2026-11-29  
GitHub: <https://github.com/nadeeshafdo/rekix>

**Rustorizer** · `CLI + local browser application + HTTP API`  
Deterministic raster-to-vector conversion of PNG, JPEG, WebP, BMP, and GIF images into editable SVG, with tracing algorithms, illustration and line-art presets, gradient handling, and background removal.  
Limits: Complex-image reconstruction quality remains unverified.  
Requires: Documented setup scripts target Unix-compatible shells, and native Windows installation is not established.  
Tags: SVG, Reference Reconstruction  
Added: 2026-12-03  
GitHub: <https://github.com/dqev/rustorizer>

**Sakushi Lab** · `Application`  
Interactive optical-illusion playground with adjustable parameters and PNG, SVG, WebM, and shareable-URL exports.  
Tags: Generative Art  
Added: 2026-11-21  
GitHub: <https://github.com/piccoripico/sakushi-lab>

**Say Sans** · `Colour font + Python build scripts`  
A font that shows how English words are pronounced while you read. Small red hints above the letters give the sound, silent letters turn grey and the stressed part is bold. It works through ordinary font rules, without JavaScript, and a setting controls how many hints appear.  
Limits: General American pronunciation only. Words with two pronunciations often stay without a hint. Needs a line height of about 1.8 and an application that supports colour fonts.  
Status: Early version, published 25 December 2026 by a single maintainer. OFL-1.1 for the font, Apache-2.0 for the code.  
Tested: December 2026 on Windows 10: displayed correctly in Chrome 159 and Firefox 162.  
Tags: Typography  
Added: 2026-12-26  
GitHub: <https://github.com/adammiribyan/saysans>

**Scanimation Studio** · `Application`  
Creates barrier-grid animations from images, GIFs, or text, with live previews and print-sized PNG or paired A4 PDF exports.  
Tags: Animation  
Added: 2026-11-21  
GitHub: <https://github.com/Labiless/scanimation>

**Shader Skills** · `Skill collection + GLSL library + verification toolkit`  
Reusable GLSL functions, interactive WebGL2 studies, WebGPU environments, shader bundling and compilation checks, and GPU-based mathematical verification for procedural terrain, oceans, clouds, optical materials, and other visual effects.  
Limits: Published performance measurements are hardware-specific; analytical ocean waves do not constitute a full hydrodynamic simulation.  
Tags: WebGL, WebGPU, Shaders, Procedural Generation, Generative Art, Visual Effects  
Added: 2026-12-02  
GitHub: <https://github.com/gokayfem/shader-skills>

**Shadertoy Preflight** · `Browser application + CLI + GitHub Actions workflow`  
Checks Shadertoy-style shaders before they are published. Takes GLSL or a Shadertoy JSON export, compiles each pass, renders simulated frames with buffers and feedback, and reports errors by pass and line. Also compares a shader with an earlier version, pixel by pixel and in time per pass, and shows how the passes are connected. The browser version is a single HTML file that works offline; the command line writes JSON for agents and automated checks.  
Limits: WebGL 2 only, so no WGSL or Three.js TSL. An independent checker: a pass does not guarantee that Shadertoy accepts the shader.  
Requires: A browser with WebGL 2. The command line needs Node.js 22 or later and an installed Chrome or Edge, or a WebDriver session for Firefox and Safari.  
Status: Release candidate 0.1.0-rc.8, published 2 January 2027 by a single maintainer. MIT.  
Tested: January 2027 on Windows 10 with Node.js 24 and Chrome 159: its 24 tests passed. On Intel Iris Xe through Direct3D 11, our own two-pass shader with feedback passed, a deliberate mistake was reported with its pass and line, and a changed version was compared with the original.  
Tags: WebGL, Shaders, Performance, Testing, Debugging  
Added: 2027-01-02  
GitHub: <https://github.com/lmccandless/shadertoy-preflight>

**Shift** · `Desktop font editor + CLI + MCP server`  
Font editor for drawing glyphs and building variable fonts, with a command line that lets agents create glyphs, set kerning, check character coverage, render proofs and compile a TTF. The MCP server is meant for looking at an open font: it reads data, takes pictures and controls the view.  
Limits: An alpha. Some documented commands, such as import and WOFF2 output, are not in version 0.2.0. Windows builds are unsigned and updated by hand. The MCP server is off by default.  
Status: Version 0.2.0, 10 November 2026, mainly by one maintainer. MIT or Apache-2.0.  
Tested: December 2026 on Windows 10: a new two-weight variable font with kerning was built from the command line and confirmed in HarfBuzz, and the app opened it. The MCP server and drawing by hand were not tested.  
Tags: Typography  
Added: 2026-12-27  
GitHub: <https://github.com/shift-editor/shift>

**sketch-svg-match** · `TypeScript library`  
Searches SVG icon collections by freehand sketch, by another SVG or by an already-indexed icon, using classical image descriptors rather than machine learning. A built-in TypeScript rasterizer renders a subset of SVG (paths with arcs, basic shapes, group transforms, fill rules, opacity and luminance masks; not `<use>`, clip paths or stylesheets) to 32×32 bitmaps, extracts outlines so filled and stroked icons compare alike, and scores them with HOG, distance-field, hybrid or dHash descriptors. Indexes build from SVG strings or Iconify JSON and save to a compact binary format; optional matching of horizontal mirrors and 90-degree rotations multiplies query time, and a Web Worker helper builds indexes off the main thread. Extracted from and used by the Icônes icon explorer.  
Limits: Query times and accuracy (18 scripted test sketches) are maintainer-reported.  
Requires: Runs in browsers and Node.js without runtime dependencies.  
Status: First released December 2026 (0.1.0); single maintainer.  
Tags: JavaScript, TypeScript  
Added: 2026-12-11  
GitHub: <https://github.com/made-in-common/sketch-svg-match>

**Spotkit** · `Skill`  
Produces editable SVG spot illustrations from 12 defined layouts, with a design specification, examples, and validation scripts for consistent illustration sets.  
Tags: SVG, Illustration  
Added: 2026-11-21  
GitHub: <https://github.com/Devesh-Shirsath/spotkit>

**Sprite Stacking** · `Skill + Python toolkit`  
Reconstructs rotatable pseudo-3D pixel-art objects from four orthographic views using voxel carving and stacked layers; includes an HTML viewer, lighting, shadows, normal maps, and directional sprite-sheet export.  
Requires: Python, Pillow, and NumPy.  
Tags: Python, Pixel Art, Games, Reference Reconstruction  
Added: 2026-11-26  
GitHub: <https://github.com/danielwh2/sprite-stacking>

**Sprite Studio** · `Application + CLI + MCP server + skill`  
Local 2D game-asset studio for cutout bone rigs on PNG layers, with keyframe animation, IK solved with CCD and baked into keyframes, particle, trail and flipbook effects with size and alpha curves, a visual timeline, and a skill, CLI and local MCP server that edit the same project. Engine exports are baked PNG frames, atlases and JSON timing data.  
Limits: Bones and keyframes stay editable only in its own project JSON. Effect adapters for Canvas, Phaser, Three.js, PixiJS, Unity, Cocos Creator and Godot are untested in those engines. The editor interface and most documentation are in Vietnamese.  
Requires: Image generation relies on the host agent's tools. Node.js 22+, and Python with Pillow for the skill toolkit.  
Status: Early-stage single-maintainer project; single commit and no releases at the time of review.  
Tags: Animation, Visual Effects, Games  
Added: 2026-12-08  
GitHub: <https://github.com/lenhonbp/sprite-studio>

**SpriteCast** · `Skill + Claude plugin + Python asset-production toolkit`  
Creates animated 2D game assets using deterministic 3D motion, proportions, perspective, and lighting as guides for image-generated styling. Supports multidirectional walking cycles, action sequences, isometric props, and pixel-art sprites.  
Requires: Automated image generation requires external API access and may incur costs; a manual image-generation workflow is documented.  
Tags: Animation, Illustration, Pixel Art, Isometric, Games  
Added: 2026-12-02  
GitHub: <https://github.com/Sunghwan0112/spritecast>

**Style Atlas** · `Skill + interactive visual reference library`  
Comparative visual design library with reusable rendering functions, HTML examples, design specifications, and screenshot comparisons covering printmaking, typography, illustration, photography, and other styles.  
Limits: Documentation predominantly Chinese.  
Requires: Screenshot validation requires Chrome and Node.js 22+.  
Tags: HTML, Illustration, Typography  
Added: 2026-11-30  
GitHub: <https://github.com/wailii/style-atlas>

**SVG Animation Studio** · `Skill collection + SVG toolkit + Claude plugin`  
Composable SVG animation primitives and builders for logos, mascots, loaders, illustrations, and animated README demos, with snapshot tests and GitHub SVG compatibility checks.  
Tags: SVG, Animation, Illustration  
Added: 2026-11-29  
GitHub: <https://github.com/ChanMeng666/chanmeng-svg-animation-studio>

**SVG Skills** · `Skill collection + Python utilities`  
Three skills for illustration planning, editable vector illustration, and image-to-SVG reconstruction, with rendering and validation scripts.  
Limits: Accurate reconstruction of complex photographs is not established.  
Requires: Check the current installation layout.  
Tags: SVG, Illustration, Reference Reconstruction  
Added: 2026-11-26  
GitHub: <https://github.com/syi0808/svg-skills>

**svg-techo** · `JavaScript library + skill`  
Deterministic procedural graphics library with 19 SVG generators and additional WebGL effects for graphic textures, animated backgrounds, technical overlays, and decorative materials. Includes seeded randomness, time and parameter controls, reusable JavaScript, TypeScript declarations, and examples without runtime npm dependencies.  
Status: Very early-stage; production readiness remains unverified.  
Tags: JavaScript, SVG, WebGL, Animation, Procedural Generation, Visual Effects  
Added: 2026-12-04  
GitHub: <https://github.com/licher255/svg-techo>

**svg2lottie** · `Rust/WebAssembly compiler + npm package + CLI + skill`  
Compiles SVG shapes animated with CSS @keyframes into Lottie v5 JSON for lottie-web, lottie-react-native and Expo. Motion stays in readable SVG and CSS that a developer or coding agent edits and reviews in Git, and a timing change recompiles exactly instead of hand-editing keyframe arrays. Handles paths and basic shapes, solid fills and strokes, transforms and transform origins, opacity, line drawing with stroke-dashoffset, standard and cubic-bezier easing and alternating loops, and reports elements it skipped. Runs locally in Node.js or in a browser worker; includes a browser converter with timeline scrubbing and ten example animations.  
Limits: Covers a subset of SVG and CSS: gradients, filters, masks, images, text, `use` elements and stepped easing are skipped or rejected.  
Requires: Node.js 22+ for the npm package and CLI.  
Status: New (created 9 December 2026; npm 0.3.1, 20 December). MIT.  
Tags: CSS, SVG, Animation  
Added: 2026-12-22  
GitHub: <https://github.com/XueHua-s/svg2lottie>

**Text-to-Lottie** · `Skill + animation framework + preview studio`  
Creates editable Lottie JSON animations through coding agents, with a local live-preview studio, timeline scrubbing, SVG-based source material, customization controls, and HTML embedding.  
Limits: Animation quality depends on the implementation and source material; complex effects are limited by Lottie rendering capabilities.  
Tags: Animation  
Added: 2026-12-01  
GitHub: <https://github.com/diffusionstudio/lottie>

**textmode.js** · `JavaScript creative coding library`  
Real-time text-mode graphics library for the browser with a p5.js-style sketch API: per-cell glyphs, character and background colours, rotation and 2D or 3D primitives drawn on a WebGL2 glyph grid, plus layers with 14 blend modes, TTF, OTF and WOFF fonts, bitmap tilesets, image and video conversion to glyphs, custom GLSL shaders, seeded randomness and noise, and mouse, touch and gamepad input.  
Requires: WebGL2 with no fallback.  
Status: The repository publishes only minified MIT-licensed bundles and 387 example sketches; the TypeScript source is kept private. Export (PNG, SVG, GIF, MP4, text) and filters are separate MIT add-ons, and the textmode.synth.js add-on is AGPL-3.0. Single maintainer; pre-1.0, first released July 2025.  
Tags: JavaScript, WebGL, Animation, Generative Art, Visual Effects  
Added: 2026-12-11  
GitHub: <https://github.com/humanbydefinition/textmode.js>

**TextureCraft** · `Desktop application + CLI + MCP server`  
Rust-based 3D texture-painting application with layered PBR materials, masks, procedural brushes, UV-seam painting, map baking, model imports, and texture or textured-model exports. Supports programmatic editing through a CLI, JSON commands, and MCP.  
Limits: GPU performance, installation, and MCP interoperability remain independently untested.  
Requires: Release packages are published for Windows, macOS, Linux, and FreeBSD, with a WebAssembly browser build.  
Tags: Procedural Generation  
Added: 2026-12-05  
GitHub: <https://github.com/storytold/texturecraft>

**Typography Skills** · `Skill collection + technical references`  
Focused typography guidance derived from established typography books, covering microtypography, editorial composition, layout systems, variable fonts, multilingual typesetting, accessibility, design tokens, critique, and font-loading performance.  
Limits: Framework-independent instructions rather than an executable validator; some recommendations are prescriptive, and agent effectiveness remains unverified.  
Tags: CSS, Typography, Design Systems, Performance, Accessibility  
Added: 2026-12-06  
GitHub: <https://github.com/jpoindexter/typography-skills>

**unphoto** · `Browser application + CLI + GitHub Action`  
Turns a phone photo of a screen into a straight, clean picture and copies its text. Small neural networks find the screen, remove moiré and noise and even out the light; the perspective is then corrected. Photos are processed on the device. The GitHub Action answers issues that contain such photos with the cleaned picture and its text.  
Limits: Text can contain wrong characters, so codes need checking against the picture. Reads Latin letters, Chinese and Japanese. By the maintainer's figures it finds the screen correctly in 75 % of 124 real photos; in the browser the corners can be moved by hand.  
Requires: A browser, with about 45 MB downloaded on the first visit, or Node.js 20 or later for the command line.  
Status: Version 1.1.0, published January 2027. MIT; the text reader is Apache-2.0.  
Tested: January 2027 on Windows 10 with Node.js 24: the command line read all the text in a simulated photo of an error screen in 39 seconds, but left a border around the screen. A sample photo of a blue screen came out straight and readable, with a few wrong letters in the text.  
Tags: Image Processing  
Added: 2027-01-02  
GitHub: <https://github.com/Noamcelermajer/unphoto>

**Unslop** · `Skill + Claude plugin`  
Audits generic AI-looking interfaces and guides targeted improvements to layout, typography, spacing, copy, and motion; supports plain HTML/CSS and can optionally use Playwright for visual capture.  
Tags: CSS, HTML, Typography, Interface Design  
Added: 2026-11-21  
GitHub: <https://github.com/heydamir/unslop>

**VectorRabbit** · `Browser application + C++ tracing engine in WebAssembly`  
Turns PNG, JPG and WebP pictures into editable SVG in the browser, without an account or upload. It rebuilds shapes, outlines and linear or radial gradients from the pixels, and the built-in editor groups and merges shapes, recolours them and adjusts gradients on the picture. Groups are exported as named SVG groups that can be styled with CSS. Also exports PNG, JPG and WebP at larger sizes.  
Limits: Made for logos and illustrations; a photograph can need well over a thousand shapes and looks drawn. Small lettering is traced as shapes, not text.  
Requires: A current browser. Node.js to build it from source.  
Status: First published December 2026; single maintainer. MIT.  
Tested: January 2027 on Windows 10 with the hosted page: a 400 × 300 test picture with lettering became 26 shapes in under 3 seconds in Chrome and, enlarged four times, was closer to the original than normal enlargement, with slightly uneven letter edges. A sample picture was also traced in Firefox. Photographs were not tested.  
Tags: SVG, Illustration  
Added: 2027-01-01  
GitHub: <https://github.com/off-by-some/VectorRabbit>

**Vibe Motion Skills** · `Skill collection + creative coding implementations`  
Specialized procedural visual experiments including woven curtain physics, swimming fish, perspective illusions, animated SVG logo reconstruction, 3D Chladni patterns, and optical distortion.  
Requires: Some skills require separate repositories.  
Status: Check individual licenses before commercial use.  
Tags: SVG, Animation, Procedural Generation, Generative Art, Visual Effects, Physics  
Added: 2026-11-29  
GitHub: <https://github.com/vibe-motion/skills>

**vpype** · `Python library + CLI + vector graphics processing toolkit`  
Line-based vector graphics processing for generative art and physical pen plotting, with precise page layouts, geometric transformations, multilayer SVG processing, path optimization, procedural artwork generation, and HPGL export. Plugins extend hatching, halftoning, and pixel-art plotting.  
Limits: Not a general SVG renderer and does not preserve every SVG feature.  
Tags: Python, SVG, Generative Art  
Added: 2026-12-05  
GitHub: <https://github.com/abey79/vpype>


**wasm-vips** · `JavaScript library (WebAssembly)`  
libvips compiled to WebAssembly for browsers, Node.js and Deno: operations are chained into a pipeline that runs only when written out, streaming the image through in parallel sections instead of holding it whole in memory. Exposes libvips resizing, colour management, compositing, convolution and format conversion with TypeScript declarations; reads and writes JPEG, PNG, WebP, GIF, TIFF and Ultra HDR, with JPEG XL and AVIF/HEIF in separately loaded modules.  
Limits: Memory is capped at 2 GiB.  
Requires: In browsers it needs SharedArrayBuffer, so pages must be cross-origin isolated with COOP and COEP headers.  
Status: Still described as early development; single maintainer. MIT, with bundled LGPL-3.0 libraries (libvips, GLib, libheif, libexif).  
Tags: JavaScript, Image Processing  
Added: 2026-12-11  
GitHub: <https://github.com/kleisauke/wasm-vips>

**Wet Pixels** · `Skill + Python toolkit`  
Drawing and correction tools for pixel-art animation. Imports PNG, OpenRaster and sprite sheets with Aseprite timing, keeps layers editable, and exports sprite sheets with frame times and anchor points as JSON for any game engine. Hand corrections are stored separately and applied again after the drawing changes; where both changed the same pixel, it stops and asks.  
Limits: The lighting, rain and snow need Godot 4.8 and a graphics card. Early version; expect changes.  
Requires: Python with Pillow. No image model and no network connection.  
Status: Published 30 December 2026 as an alpha (v0.2.0-alpha.1). Software MIT; the studio's films, pictures and brand art are not included.  
Tested: December 2026 on Windows 10 without Godot: a six-frame walk with uneven timing was imported and exported with identical pixels and times, and conflicting corrections were refused as documented.  
Tags: Python, Animation, Pixel Art, Games  
Added: 2026-12-31  
GitHub: <https://github.com/DeadInternetStudios/wet-pixels>

**xprite-phase** · `TypeScript library + WebGL2 renderer + Godot shaders`  
Procedural weathering and transformation for existing 2D pixel art: derives 2.5D geometry from a sprite or from scene layers (height, normals, distance fields, wind and canopy shelter, shorelines) and bakes phase-field maps for eight presets, among them snow, rain, desert sand, moss, petrification and ember dissolve, that progress in discrete pixel steps and keep colours to an Oklab-adapted palette instead of alpha fades, with particles that collide with the derived ledges. Runs in browsers and Node.js, with an optional WebGL2 renderer and Godot 4 canvas shaders that read the baked map.  
Status: Early single-maintainer release (0.1.0, November 2026) from the Xprite pixel editor's libraries. MIT.  
Tags: TypeScript, Procedural Generation, Pixel Art, Visual Effects  
Added: 2026-12-13  
GitHub: <https://github.com/rhinoc/xprite-phase>

**Yanshi** · `Painting engine + MCP server + skills`  
Headless painting engine in which an agent paints through MCP tools: brush strokes with pressure, layers, blending media and vector tracing, each edit an atom appended to a log so the picture is the fold of that log and a `.yanshi` package rebuilds it elsewhere. One Rust kernel renders natively and as WebAssembly in the browser viewer, with oil, watercolour, pencil, marker, pixel and ink media, 211 brushes, RAW photo development and timelapse output. Skills cover painting, photo styling, vector tracing and font identification.  
Limits: Tool counts differ between its documents (151 core, 234 with every group). Most commits are automated. The gallery is a showcase, not acceptance evidence.  
Requires: Prebuilt binaries for macOS, Linux and Windows (an MSI in the nightly); no paid service. An access key is needed only when serving beyond localhost.  
Status: Developed since September 2026; stable 0.3.2 (31 October 2026) and a nightly build (17 December 2026). MIT; brushes and textures CC0, a lens-data subset CC BY-SA 3.0.  
Tags: WebGPU, Illustration  
Added: 2026-12-17  
GitHub: <https://github.com/gradetwo/yanshi>

**ZigZag** · `Desktop application + CLI + MCP server`  
Open-source embroidery editor in Rust that turns SVG artwork or traced logo images into machine embroidery, with fill, satin, running, appliqué, cross-stitch and other stitch types, lettering, a stitch-out preview, worksheets, and export to PES, DST, EXP, JEF and VP3. Documents stay SVG with stitch settings stored inside. A built-in MCP server and an agent panel running Claude Code, Codex or Antigravity let agents create and edit designs. Sends to a Brother Skitch over Bluetooth through a reverse-engineered protocol.  
Limits: Wi-Fi sending is maintainer-reported on one Brother model and USB sending is untried on real machines.  
Requires: Windows, macOS and Linux; an optional zigzag.diy account adds sharing and sync.  
Status: Apache-2.0 without trademark rights; Hershey fonts carry attribution conditions. Public since November 2026 and developed partly with AI coding agents.  
Tags: SVG  
Added: 2026-12-11  
GitHub: <https://github.com/simpsoka/zigzag>

## Software Development & Code Quality

**Accessibility Audit Skill** · `Skill + CLI tool`  
Combines axe-core, HTML_CodeSniffer, and Lighthouse for multi-page accessibility scans, sitemap discovery, authenticated sessions, and JSON, Markdown, or HTML reports. Includes manual verification workflows.  
Limits: Automated scans do not establish WCAG conformance.  
Tags: Accessibility, Testing  
Added: 2026-11-26  
GitHub: <https://github.com/bezzamedia/a11y-audit-skill>

**Actions Speedup** · `Skill + Python diagnostic scripts`  
Analyzes GitHub Actions execution history, logs, test durations, and workflow configuration to identify bottlenecks without weakening verification or test coverage. Read-only by default.  
Limits: Published evaluations include cases where a simple prompt outperforms the skill.  
Requires: History analysis requires GitHub API access.  
Tags: Performance, Debugging  
Added: 2026-11-30  
GitHub: <https://github.com/yuwen-cool/actions-speedup>

**Addy Osmani Agent Skills** · `Skill collection`  
Collection of engineering skills for AI coding agents covering specifications, planning, implementation, testing, code review, and quality gates.  
Tags: Testing, Code Quality  
Added: 2026-11-20  
GitHub: <https://github.com/addyosmani/agent-skills>

**Archify** · `Skill + architecture visualization toolkit`  
Generates interactive architecture diagrams, animated walkthroughs, and source-linked diagnostics for circular dependencies, coupling, complexity, and architecture-rule violations; exports offline HTML.  
Limits: PHP is not among the documented analysis languages.  
Tags: HTML, Diagrams, Code Quality  
Added: 2026-11-27  
GitHub: <https://github.com/tt-a1i/archify>

**ast-grep** · `CLI tool`  
Syntax-aware CLI tool for structural code search, custom lint rules, and precise code rewriting; useful for auditing and refactoring source code.  
Tags: Code Quality  
Added: 2026-11-20  
GitHub: <https://github.com/ast-grep/ast-grep>

**BAMA** · `Skill collection + agent plugins`  
Collection of 21 skills that take a native macOS app from an idea or screenshots of an existing app through user stories, Swift and SwiftUI code, design, snapshot checks, and tests, without opening the Xcode interface.  
Requires: macOS 26+ and Xcode 26+; cloning native apps requires computer use (Claude Pro or Max).  
Tags: Testing  
Added: 2026-11-20  
GitHub: <https://github.com/daveebbelaar/bama>

**bloodpdf** · `JavaScript, Python and .NET library + CLI + browser application`  
Turns HTML and CSS into PDF without a browser. Supports page numbers, running headers, footnotes, repeated table headings, bookmarks, and the archive and accessibility formats PDF/A and PDF/UA. A 1.8 MB WebAssembly file runs it in Node.js, the browser, Python or .NET.  
Limits: Does not run JavaScript in the page. Fonts must be supplied as files. The speed and accuracy comparisons are the maintainers' own.  
Requires: Nothing else to install. The command-line program is offered for macOS and Linux.  
Status: Published December 2026, v1.7.0; several contributors, changing daily. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24: a three-page invoice with columns, gradients and a 70-row table looked the same as Chrome's own PDF and took under a tenth of a second. PDF/A and PDF/UA were not tested.  
Tags: JavaScript, Python, CSS, HTML  
Added: 2026-12-31  
GitHub: <https://github.com/ilyasakin/bloodpdf>

**Brad Frost Skills** · `Skill collection`  
Design-system engineering skills for auditing existing systems, agent constraints, design-token architecture, component adoption, interface reconstruction, and usability, accessibility, and performance reviews. Separates advisory instructions from enforceable checks. Select framework-independent skills where appropriate.  
Requires: Some workflows assume Storybook.  
Tags: Interface Design, Design Systems, Performance, Accessibility  
Added: 2026-12-01  
GitHub: <https://github.com/bradfrost/skills>

**bug-echo** · `Skill + Claude Code plugin`  
Post-fix review workflow for Claude Code and Codex that infers the pattern of a just-fixed defect from the Git diff or a described pattern, checks that the search pattern matches the pre-fix file before scanning, and classifies each match from surrounding code as BUG, WATCH, OK or REVIEW; it can then apply approved fixes and commits.  
Limits: Classifications are the agent's judgement, and a clean run means no matches for that pattern, not no bugs. Less suitable for complex cross-file defects and concurrency problems. Maintainer validation covers only small Swift and TypeScript fixtures; other languages, including PHP, are untested.  
Requires: Uses ripgrep and optionally ast-grep.  
Tags: Code Quality  
Added: 2026-12-08  
GitHub: <https://github.com/Terryc21/bug-echo>

**Buggregator** · `Local debugging server + MCP server`  
Single Go binary or Docker container that collects what an application sends during development: Sentry SDK errors, traces and logs, Symfony VarDumper and Spatie Ray dumps, Monolog logs, XHProf profiles with call graphs and flame charts, mail caught by a fake SMTP server, and captured, proxied or mocked HTTP requests; an optional Xdebug proxy steps through PHP in the browser without an IDE. A built-in MCP server, off by default, lets coding agents read events, errors, dumps, profiles and traces, manage mock rules and, with the Xdebug proxy, step-debug.  
Limits: Listens on all network interfaces by default, and the HTTP MCP transport has no authentication unless a token is set.  
Requires: VarDumper is not available on native Windows. Checks GitHub for updates unless switched off.  
Status: Rewritten in Go in 2026 with very frequent releases. MIT; the JetBrains plugin is a separate freemium product.  
Tags: PHP, Performance, Debugging  
Added: 2026-12-11  
GitHub: <https://github.com/buggregator/server>

**Caldo Skills** · `Skill collection`  
Two focused skills for identifying unnecessary architectural complexity and low-value tests. Use as a review workflow with explicit approval before refactoring or deleting tests.  
Tags: Testing, Code Quality  
Added: 2026-11-26  
GitHub: <https://github.com/caldoai/skills>

**Cloudflare Security Audit Skill** · `Skill + deterministic validation scripts`  
Evidence-based security audit workflow combining architecture inspection, coverage tracking, separate verification agents, structured findings, and Node.js validation scripts. Distinguishes confirmed, unresolved, and disproved findings.  
Requires: Full multi-agent audits may be resource-intensive, and untrusted code requires isolation.  
Tags: Security, Code Quality  
Added: 2026-12-02  
GitHub: <https://github.com/cloudflare/security-audit-skill>

**CodeSight** · `CLI tool + MCP server`  
Maps codebase architecture, dependencies, routes, and components into compact agent-readable context; offers a local HTML report and MCP tools. Writes generated documentation, so run on a working copy for read-only archives.  
Tags: Documentation, Context Engineering  
Added: 2026-11-20  
GitHub: <https://github.com/Houseofmvps/codesight>

**Crit** · `CLI + local review application`  
Provides browser-based review of coding-agent plans, code diffs, running web apps, and HTML, with inline comments that agents can use as precise feedback. Optional sharing uploads a review to a public URL. Review sharing settings before using confidential material.  
Requires: Windows binaries available.  
Tags: Code Quality  
Added: 2026-11-20  
GitHub: <https://github.com/tomasz-tomczyk/crit>

**Database Deslop** · `Skill + SQL technical references`  
33 database review rules covering MySQL 8+, PostgreSQL, and SQLite, with guidance on transaction integrity, concurrency, indexing, unsafe SQL, N+1 queries, and migrations. Distinguishes confirmed defects from investigation leads and requires evidence for performance findings.  
Limits: Application-layer guidance primarily targets JavaScript and TypeScript libraries; do not blindly apply generic schema recommendations to WordPress core tables.  
Tags: Performance, Security, Code Quality  
Added: 2026-12-05  
GitHub: <https://github.com/reylosql/database-deslop>

**EveryInfra SEO Skills** · `Skill + Python toolkit`  
SEO audit skill with 104 standard-library Python scripts: hreflang clusters, head, sitemap and redirect checks, link graphs and backlink import, `llms.txt`, IndexNow, field Core Web Vitals, Search Console and GA4 import, monitoring and a GitHub Action for CI regression gates. Reference material for 18 language markets and workflows for launches, site moves and weekly reports.  
Limits: Search Console and GA4 need your own Google OAuth setup. The README promotes the maintainer's paid search and data API, which the scripts do not require.  
Requires: Python 3; the one-line installer is a bash script.  
Status: Developed since September 2026 (0.48.5, 14 December 2026); many commits are automated. Apache-2.0.  
Tags: Python  
Added: 2026-12-17  
GitHub: <https://github.com/everyinfra/seo-skills>

**Fallow** · `CLI + MCP server + editor extension`  
Maps a whole JavaScript or TypeScript project and reports unused files, exports and packages, missing packages, import cycles, copied code and overly complex functions, with fixes that can be previewed first. Can check only the changes in a pull request, and gives agents a way to trace who uses something before deleting it.  
Limits: Files loaded in unusual ways can be reported as unused, so check before deleting.  
Requires: Runs through npx on Windows, macOS and Linux. Production usage data comes from Fallow Cloud, a separate hosted service.  
Status: v4.1.0, actively developed since March 2026. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24: found every fault planted in a small project, with no false alarm there. On a larger project it listed some files that were in use. Pull request checks, MCP and the editor extension were not tested.  
Tags: JavaScript, TypeScript, CSS, Code Quality  
Added: 2026-12-29  
GitHub: <https://github.com/fallow-rs/fallow>

**fast-anything** · `CLI + MCP server + skills`  
Makes a slow command faster and proves the change before it lands. It profiles the run (function-level replay for Python and Node.js JavaScript and TypeScript, profilers for many more languages, whole-program timing for anything else), tries changes in private copies of the project, either same-language edits or ports of hot functions to a compiled language, and accepts one only if the project's checks pass, the output stays identical and the gain clears the noise. You review the diff, then apply or undo it. Version 4 also checks for memory growth, compares build sizes and revisions, and shows results in an offline report. An MCP server with 14 tools and four agent skills let a coding agent drive the same sessions.  
Limits: Workloads and checks run with your own permissions, so use trusted projects and disposable data. Without an agent it tries only its built-in edits. Speedups in the documentation are the maintainer's benchmarks. Version 4 does not open version 3 sessions.  
Requires: Node.js 24.14+ and Git; prebuilt for Windows, Linux and macOS. Port targets need their compilers installed.  
Status: Very active (v4.0.1, 24 December 2026); version 4 is free and open source. MIT or Apache-2.0.  
Tags: Performance  
Added: 2026-11-29  
GitHub: <https://github.com/EL4CTEO/fast-anything>

**Footgun Guard** · `Skill + CLI + hooks`  
Combines coding guidance with static scans, post-edit feedback, and CI checks for 80 programming pitfalls across eight languages, including JavaScript, TypeScript, and Python.  
Limits: PHP is not supported; heuristic findings and automatic hooks require review.  
Tags: JavaScript, TypeScript, Python, Code Quality  
Added: 2026-11-29  
GitHub: <https://github.com/PenglinChina/footgun-guard>

**Framework First** · `Skill`  
Evidence-based audit of redundant abstractions, wrappers, and custom implementations of existing framework functionality. Initial review is read-only; implementation requires approval.  
Limits: Potentially applicable to WordPress core and native browser APIs, but these uses have not been validated.  
Tags: Code Quality  
Added: 2026-11-30  
GitHub: <https://github.com/finnvle/framework-first>

**Freshness Protocol** · `Skill + comparative benchmark`  
Guides coding agents to verify changing APIs, dependency versions, and configuration against local lockfiles, authoritative package registries, official documentation, and web research as needed, while identifying unresolved information.  
Limits: Instruction-based rather than deterministic enforcement; published comparisons use small samples and two model configurations.  
Tags: Context Engineering  
Added: 2026-12-05  
GitHub: <https://github.com/nagisanzenin/freshness-protocol>

**good-css** · `Skill + interactive CSS reference`  
Modern native CSS techniques with working browser examples, source code, explanations, and attribution. Prioritizes platform features over unnecessary JavaScript and breakpoint-based implementations.  
Tags: CSS  
Added: 2026-11-27  
GitHub: <https://github.com/vojtaholik/good-css>

**GoodCode** · `Skill collection + Claude Code plugin`  
Engineering guidance and code review based on 40 explicit rules for architecture, state, boundaries, error handling, readability, and implementation restraint, with rule-linked source findings.  
Limits: Small maintainer-run evaluations report improved input validation but approximately 2.2 times higher cost; not a deterministic validator.  
Tags: Code Quality  
Added: 2026-12-02  
GitHub: <https://github.com/matasurbonavicius/GoodCode>

**Graphify** · `Skill + CLI tool + MCP server`  
Builds queryable knowledge graphs from source code, documentation, SQL schemas, and configuration, giving coding agents reusable codebase context across sessions, with an interactive HTML explorer and machine-readable reports. Writes generated files and may modify agent configuration during setup; use isolated copies for legacy projects.  
Tags: Code Quality, Context Engineering  
Added: 2026-11-26  
GitHub: <https://github.com/Graphify-Labs/graphify>

**Hedesign** · `Design system + skill collection`  
Early-stage framework-independent CSS/JavaScript design system for human-agent collaboration interfaces, including workflow states, approvals, progress indicators, tokens, themes, and agent-readable design guidance.  
Limits: Documentation primarily in Portuguese.  
Tags: JavaScript, CSS, HTML, Design Systems  
Added: 2026-11-29  
GitHub: <https://github.com/pycodebr/hedesign>

**Human Review** · `Skill + CLI + local review application`  
Local browser-based review of agent-written HTML and Markdown files and localhost pages: edit text, links and lists in place, move or delete blocks, resize or paste images, and comment on selected text or elements, then send everything to the coding agent as one JSON batch printed by a blocking poll command. Plain HTML files are saved directly (re-serialized from the browser DOM, with revert); Markdown files and localhost pages are never written, and their edits go to the agent to apply to the source. The localhost proxy drops cookies, and Markdown pages with Mermaid diagrams load it from a CDN.  
Requires: Node.js 20+; Windows covered by CI.  
Status: Single maintainer; no commits since September 2026. MIT.  
Tags: HTML, Documentation  
Added: 2026-12-13  
GitHub: <https://github.com/petergyang/human-review>

**Infection** · `PHP mutation testing framework + CLI`  
Mutation testing for PHP: makes small changes (mutants) to code the tests cover and reruns the tests against each, reporting the changes no test notices and a Mutation Score Indicator with minimum thresholds for CI. Runs PHPUnit natively and Codeception, phpspec and Testo through adapters, can use PHPStan or Mago to discard mutants before running tests, limits mutation to lines changed against a Git base, and writes HTML, JSON, GitHub and GitLab reports; when it detects a coding agent it adds guidance on strengthening tests.  
Limits: No WordPress-specific guidance.  
Requires: PHP 8.3+ and a coverage driver (Xdebug, PCOV or phpdbg); the HTML report loads its viewer from a CDN, and CI covers Linux only.  
Status: Maintained since 2017, with frequent 0.x releases that occasionally break compatibility. BSD-3-Clause.  
Tags: PHP, Testing  
Added: 2026-12-12  
GitHub: <https://github.com/infection/infection>

**inspector-php** · `PHP extension + profiler + web interface`  
Low-overhead PHP runtime profiler meant to stay on during local development: a Zend Observer extension records call trees and PDO queries, a C++ collector stores them in SQLite, and a browser UI shows a timeline, flame graphs and before/after comparisons of a request. Normalises SQL to flag duplicate and N+1 queries and points to the application line that ran them. Handles PHP-FPM workers, Fibers and generators, and fails open if the collector stops.  
Limits: Linux only (x86-64 and arm64); PHP 8.4 NTS only.  
Requires: PHP 8.4 with development headers, a C++20 compiler, CMake and SQLite, to build from source.  
Status: New (created 19 December 2026). MIT.  
Tags: PHP, Performance, Debugging  
Added: 2026-12-21  
GitHub: <https://github.com/hohphu8/inspector-php>

**Is Agent Ready** · `Skill + Rust CLI`  
Shows what an AI agent finds on a website: checks robots rules, sitemap, `llms.txt`, Markdown versions of pages, AI crawler rules, MCP and A2A discovery and auth metadata, and reports observations without a score, since a missing feature can be intentional. A task runner has a model navigate the site from the home page to answer a set question, to show whether information is actually reachable. Also compares audits before and after a change, and can track AI search citations of the site. The skill helps an agent fix gaps and re-check after publishing.  
Limits: Task runs need a model (local Ollama or an interactive agent). Citation tracking calls OpenAI and Perplexity APIs, which are paid. SEO, AEO and GEO checks, task runs and citations need the Rust source build; the npm package has the audit.  
Requires: Node.js 18+ for the npm package (binaries for macOS, Linux and Windows x64), or Rust.  
Status: New (1.0.0 on npm, 20 December 2026). MIT.  
Tags: Testing  
Added: 2026-12-21  
GitHub: <https://github.com/erkamyaman/is-agent-ready>

**jz** · `JavaScript to WebAssembly compiler + CLI`  
Compiles ordinary JavaScript to small, fast WebAssembly modules, without type annotations or a second language. Meant for heavy calculation such as audio, image processing, simulation and parsers.  
Limits: Not for interface code or network work. No `eval`, `Proxy` or `Intl`, and some behaviour differs from JavaScript, as listed in the README.  
Status: Developed since November 2024, v1.0.5. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24: a fractal and an audio filter gave the same results as JavaScript and ran almost twice as fast.  
Tags: JavaScript, Audio, Performance  
Added: 2026-12-30  
GitHub: <https://github.com/dy/jz>

**leanrea** · `Skill + comparative benchmarks`  
Evidence-based reverse-engineering workflow using existing command-line tools for minified JavaScript, source maps, Electron applications, WebAssembly, native binaries, SQLite, and browser runtime inspection. Distinguishes observed evidence from inference and recommends working on copies.  
Limits: Maintainer-reported benchmarks cover four tasks on one model and macOS machine; broader efficiency gains remain unverified.  
Tags: Agent Efficiency  
Added: 2026-12-01  
GitHub: <https://github.com/aicodeking/leanrea>

**Mago** · `CLI + PHP static analysis and formatting toolchain`  
Rust-based PHP toolchain with a type-inferring static analyzer, a linter with 193 rules (most with safe automatic fixes), a formatter with PER-CS, PSR-12, Laravel and Drupal presets, architectural dependency rules, and Twig formatting and linting. Reads PHPStan and Psalm docblock annotations; optional framework rule sets include eight WordPress security and database rules, but no WordPress Coding Standards preset. Targets PHP 8.0–8.6.  
Limits: No LSP or agent integration. Performance claims are maintainer-reported, and equivalent coverage to PHPStan or WordPress Coding Standards workflows is not established.  
Requires: Standalone binaries, including x86-64 Windows, need no PHP runtime; the Composer wrapper requires PHP 8.1+ and downloads the binary on first run.  
Tags: PHP, Code Quality  
Added: 2026-12-08  
GitHub: <https://github.com/carthage-software/mago>

**MicroLighter** · `JavaScript library + Web Component`  
Colours code blocks with the browser's CSS Custom Highlight API instead of wrapping every token in an element, so the markup stays clean and the code can remain editable. About 2 KB compressed, with no dependencies, around 40 languages loaded on demand (PHP and SCSS among them) and bundled themes.  
Limits: Less accurate and with fewer languages than larger highlighters such as Shiki, as its README says. CDN addresses need `/dist/` in the path, which the README leaves out.  
Requires: A browser with the CSS Custom Highlight API.  
Status: Version 2.2.0, September 2026, by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 with Chrome 159 and Firefox 162: PHP, JavaScript, CSS, SCSS, HTML and TypeScript samples were coloured correctly.  
Tags: JavaScript, CSS, Web Components  
Added: 2026-12-25  
GitHub: <https://github.com/davatron5000/microlighter>

**Mint** · `Application + CLI + CSS analysis toolkit`  
Audits legacy CSS, identifies modernization opportunities, checks browser compatibility, measures stylesheet complexity, and extracts and validates design tokens, with dry-run substitutions and CSS or DTCG JSON exports.  
Limits: Complexity scores do not establish visual quality or runtime performance.  
Requires: Deterministic CLI checks need no model API; AI-assisted audits require a supported API or local model. Node.js 20+.  
Tags: CSS, Design Systems, Code Quality  
Added: 2026-12-02  
GitHub: <https://github.com/nujovich/mint>

**mitmproxy** · `Intercepting proxy + CLI + web interface`  
Intercepting HTTPS proxy for inspecting, modifying, replaying and scripting traffic from browsers, mobile devices and native applications, with a console interface, a command-line dumper and a web interface, HTTP/1, HTTP/2, HTTP/3 and WebSocket support, HAR export and Python addons for rewriting, mocking and analysis. Besides regular, reverse, upstream and SOCKS proxying it can capture traffic per process on the same machine, or from devices through WireGuard.  
Requires: HTTPS interception requires installing its certificate authority on the client. Windows installer available; local capture is unsupported under WSL.  
Status: MIT; long-established and actively maintained.  
Tags: Python, Debugging  
Added: 2026-12-11  
GitHub: <https://github.com/mitmproxy/mitmproxy>

**Modern Web Guidance** · `Skill collection`  
Web platform guidance for coding agents covering native CSS, browser APIs, responsive design, accessibility, performance, and compatibility, with browser-based evaluations.  
Tags: CSS, Performance, Accessibility  
Added: 2026-11-26  
GitHub: <https://github.com/GoogleChrome/modern-web-guidance>

**modern-php** · `Skill + Python scanners`  
Modernises PHP within the versions a project must support. It works out the lowest and highest PHP version from Composer files, Docker, CI and tool settings, allows new syntax only up to the lowest and fixes deprecations up to the highest. A scanner with about 75 rules lists candidates, and a reference file for each version from PHP 7 to 8.6 says when a change alters behaviour, such as `match` comparing strictly where `switch` does not. Suggests by default, edits on request, and never changes the required PHP version itself.  
Limits: The scanner matches patterns, so every hit has to be read in context. Not for framework upgrades. In the maintainer's own comparisons the skill helped a smaller model more than a larger one, and used 15 to 40% more tokens.  
Requires: Python 3. Docker, Rector and PHPStan are optional.  
Status: First published December 2026; maintained by Massimiliano Arione. MIT.  
Tags: PHP, Code Quality  
Added: 2027-01-01  
GitHub: <https://github.com/garak/modern-php>

**Neo.mjs** · `JavaScript application framework + component library`  
Runs a web application's logic, data and canvas drawing in background workers, leaving the page itself to display the result. One application can spread over several browser windows that share the same live state, with panels that are pulled out into their own window and docked again. Includes data grids, Gantt charts, calendars, task boards, forms and docking layouts. Interfaces are described as JSON-like component trees, and development needs no build step.  
Limits: A complete framework with its own component model, not a widget to drop into an existing page. Extra windows need the browser's permission to open pop-ups. Letting a coding agent inspect and change the running application needs the project's separate agent packages.  
Requires: Node.js 24+ for development. Supported browsers start at Chrome and Edge 120, Firefox 117 and Safari 17.2.  
Status: In development since November 2019; version 14.3.0, December 2026. Much of the recent code is written by AI agents, with one person approving every merge. MIT.  
Tested: January 2027 on Windows 10, hosted demos only. In Firefox 162, Gravity Desk opened a star and a black hole in separate windows showing the same running simulation. In a Chromium browser on integrated graphics, its main scene reported 60 fps, and a grid of 20,000 rows and 50 columns scrolled without gaps. Nothing was installed or built.  
Tags: JavaScript  
Added: 2027-01-01  
GitHub: <https://github.com/neomjs/neo>

**Nudeps** · `CLI + import map generator + skill`  
Bundler-free dependency management: copies the client-side part of npm dependencies to a local folder and generates an import map, so plain specifiers like `import x from "x"` work in the browser without a build step. Granular cache busting per module; handles dynamic `import()`, `import.meta.resolve()`, local and Git dependencies and npm aliases. Includes a SKILL.md for coding agents.  
Limits: Setup adds `dependencies` and `prepare` scripts to package.json, so every npm install or uninstall regenerates the map. CommonJS support is experimental and needs a small client-side shim. On Windows, directory links are created as junctions; no Windows test run was found.  
Status: Pre-1.0 (0.4.4). MIT.  
Tags: JavaScript  
Added: 2026-12-18  
GitHub: <https://github.com/nudeps/nudeps>

**OpenSpec** · `CLI + skill collection`  
Specification workflow for coding agents: each change gets a folder of Markdown with the proposal, requirements and scenarios, technical design and task list, agreed before code is written. Finished changes are archived and merged into the project's specs. Works on existing projects and installs skills for Claude Code, Codex and other agents.  
Limits: Sharing plans across repositories is in beta.  
Requires: Node.js 22.20+ for the npm install. Anonymous usage statistics are sent unless switched off.  
Tags: Context Engineering  
Added: 2026-12-23  
GitHub: <https://github.com/Fission-AI/OpenSpec>

**PDD Kit** · `Skill collection + CLI + agent plugins`  
Proof-driven development from Microsoft Research and GitHub Next. The agent asks plain-language questions to settle what a function should do, writes that as a formal spec next to the code, proves the code against it, and adds the proof check to CI. Backends: Lean, Verus for Rust, LemmaScript for TypeScript, and Pulse for C and C#; protocols and state machines get a TLA+ model tied to the code by tests. Mutation and differential checks test whether the spec itself is too strict or too loose. Reports mark each property as proven, tested or trusted.  
Limits: A proof covers only what the spec states. Languages without a backend, such as Python, Go and PHP, stay trusted code checked by tests. A TLA+ model proof does not prove the implementation.  
Requires: Node.js (current LTS) on macOS, Linux or Windows, x64 or arm64. Proof tools are downloaded on first use; TLA+ checks need Java, Verus on Linux needs glibc 2.38+, and the C# backend installs .NET and OCaml.  
Status: Research prototype; can change significantly between releases (0.0.14, 20 December 2026). MIT; downloaded tools keep their own open-source licences.  
Tags: TypeScript, Rust, Testing, Code Quality  
Added: 2026-12-20  
GitHub: <https://github.com/githubnext/pdd-kit>

**Peast** · `PHP library`  
Reads JavaScript in plain PHP and turns it into a standard ESTree syntax tree that can be searched with CSS-like selectors, changed and written back as formatted or compact code. Useful in WordPress and other PHP projects for checking scripts or finding translatable strings without Node.js.  
Limits: No TypeScript. Some invalid code is accepted, such as declaring the same variable twice.  
Requires: PHP 5.4+ with mbstring.  
Status: Maintained since 2016 by a single maintainer; v2.0.0 (December 2026) has breaking changes. BSD-3-Clause.  
Tested: December 2026 on Windows 10 with PHP 7.4: modern syntax and JSX were read, and jQuery and Lodash were rewritten into code that Node.js accepts.  
Tags: JavaScript, PHP  
Added: 2026-12-29  
GitHub: <https://github.com/mck89/peast>

**Peter Fox Agent Skills** · `Skill collection`  
Specialized PHP engineering skills for custom Rector rules, PHPStan extensions, Composer dependency upgrades, type safety, and GritQL structural transformations. Select individual skills.  
Status: Adoption is relatively limited.  
Tags: PHP, Code Quality  
Added: 2026-11-26  
GitHub: <https://github.com/peterfox/agent-skills>

**PHP Modernization Skill** · `Skill + verification scripts`  
Guides PHP 8.0–8.5 modernization through project inspection, static analysis, dry-run refactoring, and verification using PHPStan, Rector, PHP-CS-Fixer, PHPat, and Composer auditing. Adapt generic PHP conventions to WordPress projects; use working copies for legacy archives.  
Tags: PHP, Code Quality  
Added: 2026-11-26  
GitHub: <https://github.com/lufox-digital/php-modernization-skill>

**Plannotator** · `Application + CLI + agent plugins`  
Local browser-based review of agent plans, documentation, code diffs, and running applications, with inline annotations and structured feedback to coding agents. Supports Claude Code, Codex, and others. Review sharing settings before using confidential material.  
Requires: Windows support documented.  
Status: Some hook integrations are experimental.  
Tags: Code Quality  
Added: 2026-11-30  
GitHub: <https://github.com/backnotprop/plannotator>

**Ponytail** · `Skill`  
Coding-agent skill for minimal, complete changes that reuse existing code and platform features, avoid unnecessary dependencies, and retain security checks and tests; includes code review and repository auditing workflows.  
Tags: Code Quality  
Added: 2026-11-20  
GitHub: <https://github.com/DietrichGebert/ponytail>

**profiler-md** · `CLI + TypeScript library + skill`  
Converts CPU profiles, heap snapshots and traces from many runtimes and profilers, including Chrome and Safari DevTools, Node.js, Deno, Bun, PHP (Excimer), py-spy, pprof and perf, into Markdown with call trees, hottest functions, retainer paths and source-mapped locations, and diffs two profiles to rank regressions and improvements. Includes a profile-and-optimise skill that keeps a change only when a profile diff shows the gain.  
Requires: Node.js 22.18+, and profiles must be captured with each runtime's own profiler.  
Status: Beta.  
Tags: Performance, Debugging  
Added: 2026-12-10  
GitHub: <https://github.com/TomerAberbach/profiler-md>

**Psalm** · `PHP static analyzer + MCP server + skill + language server`  
PHP static analyzer whose version 7 runs taint (security) analysis by default alongside type checking, with graph-based dead-code detection and taint kinds such as LLM prompt injection. Ships psalm-mcp, an MCP server that keeps the codebase in memory and gives agents checks, inferred types, references, symbol search, cross-file taint traces and issue explanations, with fixes, renames and moves returned as previews and written only through a separate apply tool; a bundled skill and agent plugins also start the language server.  
Limits: No WordPress-specific support is documented.  
Requires: 64-bit PHP 8.2–8.6; on Windows the MCP server handles one call at a time.  
Status: Version 7 was released in November 2026 with frequent releases since. MIT.  
Tags: PHP, Security, Code Quality  
Added: 2026-12-11  
GitHub: <https://github.com/vimeo/psalm>

**REA** · `MCP server + CLI + skill`  
Reverse-engineering toolkit that lets an agent inspect native binaries, JavaScript and Electron applications, websites, .NET assemblies, Android apps, firmware and saved network captures. Results come with their evidence and the limits of what was examined. Published case studies show recovered behaviour rebuilt and checked against the original.  
Limits: For software you own or are authorised to examine. Ghidra support on Windows is experimental and read-only.  
Requires: Node.js 22.23+, 24.22+ or 26.12+. Decompiling native code needs Ghidra (free), Hopper, IDA or Kuna, and Android analysis needs JADX and a JDK.  
Added: 2026-12-23  
GitHub: <https://github.com/morluto/rea>

**Rector** · `CLI + PHP refactoring toolchain`  
Automated PHP upgrades and refactoring with roughly 850 rules grouped in sets: PHP version upgrades from 5.3, dead code, code quality, type declarations and coding style, bundled Symfony, Doctrine, PHPUnit and Pest sets, and downgrade sets that rewrite modern PHP to older syntax for distribution. Shows changes as a diff with a dry run, outputs JSON for CI, supports gradual adoption by level, and accepts custom rules written in PHP against the syntax tree.  
Limits: Rewritten code needs a separate coding-standard tool for formatting, files mixing PHP and HTML such as templates need manual review, and parallel mode can fail on Windows under PowerShell 7. Core has no WordPress set; community sets cover WordPress.  
Requires: Runs on PHP 7.4+.  
Status: Maintained since 2017; MIT, with paid consulting offered by the maintainers.  
Tags: PHP, Code Quality  
Added: 2026-12-12  
GitHub: <https://github.com/rectorphp/rector>

**REDbot** · `CLI + self-hosted web interface`  
Lint for HTTP resources: fetches a URL and reports protocol and caching problems, including freshness and Cache-Control analysis, and actively tests compression negotiation, ETag and Last-Modified revalidation and range requests; can also check the assets an HTML page links to, with text, explained or HAR output. A public instance runs at redbot.org.  
Requires: A local install (pipx or container) is needed to check localhost or staging servers, and results reflect only the responses REDbot itself receives. Native Windows use is not documented.  
Status: MIT; maintained since 2008.  
Tags: Performance, Debugging  
Added: 2026-12-11  
GitHub: <https://github.com/mnot/redbot>

**Redhand** · `Skill + CLI + MCP server + agent hooks`  
Catches coding agents weakening tests before they report success. Compares the agent's changes with a baseline and blocks removed, skipped or loosened assertions, tests dropped from runner or CI configuration, `@ts-ignore` and `as any`, emptied `catch` blocks, unimplemented stubs, broken imports and callers left on an old API. Equivalent rewrites of an assertion pass. Runs as a Stop hook in Claude Code and Codex, a follow-up in Cursor and Antigravity, or a Git pre-commit hook; reads source text only and calls no model.  
Limits: Static heuristics: dynamic imports, custom matchers and complex rewrites can evade it, and intentional test changes can trigger findings. Covers JavaScript, TypeScript, Python, Go and Rust; no PHP. Its benchmark (21 shortcuts caught, 21 controls clean) is maintainer-reported.  
Requires: Node.js 20+ for checks and hooks; the review skill alone needs no Node.js.  
Status: New (1.4.1, 20 December 2026; seven releases in two days). MIT.  
Tags: TypeScript, Python, Testing, Code Quality  
Added: 2026-12-21  
GitHub: <https://github.com/crocs/redhand>

**Replica** · `Skill collection + Claude plugin + Python utilities`  
Eleven skills that study an existing app from public pages, screenshots, store listings, and your own account, then plan, rebuild, test, score parity against the original, rebrand, and prepare the launch of a clean-room version. Includes standard-library Python 3.8+ tools for layout diffs, parity scores, and leftover-branding sweeps.  
Limits: The maintainer states that it rebuilds features and flows, not code, assets, or content; trademark and legal checks remain the user's responsibility.  
Tags: Reference Reconstruction, Testing  
Added: 2026-11-20  
GitHub: <https://github.com/Jakeschincariol/replica-skill>

**Repomix** · `CLI + MCP server + browser extension`  
Packs a local or remote repository into one XML, Markdown, JSON or plain-text file for a language model, with include and ignore patterns, token counts per file and output splitting. Optional Tree-sitter compression keeps signatures and drops function bodies. Files matching known credential formats are left out.  
Limits: Unless started with `--sandbox`, the MCP server can read any path the user can and runs the config file of the folder it packs. Compression is experimental.  
Requires: Node.js 22+.  
Tags: Context Engineering  
Added: 2026-12-23  
GitHub: <https://github.com/yamadashy/repomix>

**RES** · `Skill + Claude plugin + Node.js scripts`  
Studies a web product through the browser and writes a knowledge base for rebuilding it: screens and states, business rules, data model, API shapes, design tokens and obstacles to launch, plus an HTML report and a brief for a coding agent. Statements are marked as observed, captured, documented or inferred. Four safety levels limit what the agent may change, and every change is logged.  
Limits: Web products only. Many services restrict reverse engineering in their terms, so check them first.  
Requires: Node.js 22+ and an agent that can drive a browser, through Claude in Chrome, Playwright MCP or Chrome DevTools MCP. A separate trial account is recommended.  
Status: Version 0.4.0, October 2026; single maintainer, with two published example studies.  
Tags: Design Systems, Reference Reconstruction  
Added: 2026-12-23  
GitHub: <https://github.com/alextnetto/res>

**Reticle** · `MCP server + CLI + application verification SDK`  
Verifies application behavior using network responses, application state, console errors, and observable side effects, distinguishing pass, fail, and unknown outcomes; supports replay of saved interaction sequences without a model.  
Limits: Equivalent vanilla JavaScript and WordPress coverage is unverified. Worker, IndexedDB, closed shadow-root, and cross-origin iframe inspection are not supported in the reviewed documentation.  
Requires: Deep browser inspection requires a development SDK. Some desktop diagnostics are macOS-only.  
Tags: Testing, Debugging  
Added: 2026-12-03  
GitHub: <https://github.com/reticlehq/reticle>

**Rewrite it in Rust** · `Skill collection + Claude plugin + Rust CLI + MCP server`  
Helps decide whether to move part of a codebase to Rust and how, one module at a time behind its existing interface. Thirteen skills cover migration from C, C++, Python, JavaScript and TypeScript (native addon or WebAssembly), Go, Java and other languages, and when not to migrate. The `cargo riir` CLI scans 35 languages, maps library names to crates, plans migration waves and grades `unsafe`. Its diff command runs the old and new programs on the same inputs, compares exit codes and output, alternates which runs first, and reports a speed change only when every round agrees.  
Limits: Files written, network calls and database writes are not compared unless the program prints them. Timings include process start-up. The example contracts use POSIX commands.  
Requires: The CLI installs from npm or cargo, with prebuilt binaries for Linux, macOS and Windows.  
Status: Single maintainer; first release December 2026. MIT.  
Tags: Rust, Testing, Code Quality  
Added: 2026-12-22  
GitHub: <https://github.com/luckberonne/rewrite-it-in-rust>

**safe-anything** · `CLI + MCP server + skill`  
Rust-based source and configuration security scanner covering PHP, JavaScript, agent settings, exposed credentials, and dependency vulnerabilities, with baseline comparisons and JSON/SARIF reports.  
Limits: Pattern-based findings need review.  
Requires: OSV.dev checks require network access unless offline mode is selected.  
Tags: JavaScript, PHP, Security  
Added: 2026-11-29  
GitHub: <https://github.com/erkamyaman/safe-anything>

**Sandbagging Audit Skill** · `Skill + Python static-analysis tools`  
Audits implementation integrity for false success, placeholders, silent capability downgrades, weakened tests, undocumented limits, scope reductions, and performance regressions. Includes standalone scanners, diff analysis, and synthetic fixtures.  
Limits: Findings require manual verification and do not establish intent.  
Requires: Python 3.8+ without third-party dependencies.  
Tags: Testing, Code Quality  
Added: 2026-11-29  
GitHub: <https://github.com/edsmashd/sandbagging-audit-skill>

**shrink-anything** · `CLI + MCP server + skill + Claude and Codex plugins`  
Removes dead code, unused files, unused dependencies and unreferenced images, fonts and sounds, then runs the project's own check after every cut: a cut stays only if the check passes with at least as many tests as before, failing batches are split until the breaking cut is found and put back, and `undo` restores files byte for byte. Finds unused definitions by counting name mentions in 18 languages, unused files in Python, JavaScript and TypeScript, PHP, Ruby, Dart and Lua, and unused dependencies for npm, pnpm, yarn, bun, Cargo, pip and Go modules. Duplicate code, public APIs and anything it cannot prove unused go to an agent instead. Also weighs a build folder by file type.  
Limits: Without tests it can only scan. Counting names can miss dead code; names that a string could build are spared, and code reached in ways the scanner cannot see is caught only if a test fails. Assets in folders served as-is need `--aggressive`.  
Requires: Prebuilt binaries for Windows, macOS and Linux through npm, or Cargo with Rust 1.89+.  
Status: One main maintainer since November 2026 (v0.5.5, 8 December 2026). MIT.  
Tested: December 2026 on Windows 10 with the npm release 0.5.5, on copies of its Python and web examples: it found the planted dead code and three unused assets, put back a function that a test reached through a name the scanner could not see, and `undo` restored the project exactly.  
Tags: Code Quality  
Added: 2026-12-20  
GitHub: <https://github.com/EL4CTEO/shrink-anything>

**SPX** · `PHP profiling extension + web interface`  
PHP extension that profiles CLI scripts and web requests without code instrumentation: set an environment variable, or switch profiling on for the browser session from its built-in web interface. Keeps the full call stack, so reports show an interactive timeline that scales to millions of calls, a flat profile and a flame graph, across up to 22 metrics including wall and CPU time, memory, included files, objects and I/O.  
Requires: Data stays on the machine. Linux, macOS and FreeBSD on x86-64 or ARM64 only, so Windows needs WSL or a container; supports PHP 5.4–8.5.  
Status: Self-described as experimental and for non-production use; developed since 2017, latest release 0.4.22 in October 2025. GPL-3.0.  
Tags: PHP, Performance, Debugging  
Added: 2026-12-13  
GitHub: <https://github.com/NoiseByNorthwest/php-spx>

**Tally** · `PHP benchmarking framework + agent skill`  
Benchmarks PHP by counting executed instructions, estimated CPU cycles and memory instead of measuring time, so results are stable enough to check in CI. Each benchmark runs once under CodSpeed's CPU simulation, built on Valgrind, which Tally starts itself without a CodSpeed account or upload. Expected numbers live in attributes that tally accept rewrites. Complexity attributes (constant, logarithmic, linear, quadratic and others, or a custom formula) check how the instruction count grows with the size of the data instead of fixed numbers. The tally-rewind skill turns a project's past performance fixes into benchmarks, replays them across releases and looks for improvements that also hold in wall time.  
Limits: Counts depend on the PHP build and system libraries, so expected numbers should come from the CI machine. The simulation runs PHP 50 to 200 times slower than native, according to the maintainer.  
Requires: Linux on x86_64 or aarch64 and PHP 8.2+ with the POSIX extension; other systems need a Linux container. Releases include prebuilt Valgrind and a PHP extension for PHP 8.2 to 8.6.  
Status: From PHPStan s.r.o., first released in November 2026 (1.0.2, 19 November 2026). MIT; the bundled Valgrind build is GPL-3.0-or-later.  
Tags: PHP, Performance, Testing  
Added: 2026-12-14  
GitHub: <https://github.com/phpstan/tally>

**Tear** · `Testing framework + CLI + skill`  
Property-based and model-based testing toolkit from Anomaly. Property tests run in Bun, Vitest, Jest, node:test, cargo test and Swift Testing. Model tests drive a real app, a system of processes or a browser component through seeded sequences of actions. They can run actions concurrently, choose the order of async tasks, and stand in for external services. Failures shrink to a minimal case and come with a replay token, and `tear view` steps through recorded runs. Determinism comes from an OS sandbox, a native shim injected into the process for clocks, entropy and file system calls, and runtime flags. The skill starts with one small test, proves that it catches a planted bug, and stops for the user before going further.  
Limits: Replay is exact on the same OS and engine; cross-OS parity is not a goal. No PHP or Python. The documentation on the default `dev` branch is ahead of the latest release.  
Requires: Node.js 18+ for the npm CLI, with binaries for Windows, macOS and Linux. TypeScript model tests need Bun on PATH. Rust, Swift and Kotlin hosts are also available.  
Status: Pre-1.0 (0.3.1, 10 December 2026); on npm since 1 December. MIT.  
Tags: TypeScript, Testing, Debugging  
Added: 2026-12-15  
GitHub: <https://github.com/anomalyco/tear>

**tinyjs** · `JavaScript desktop app framework + CLI + skill`  
Builds small desktop applications from plain HTML, CSS and JavaScript, using the system's own browser engine instead of shipping one. A JavaScript backend gives access to files, windows, menus and SQLite. No bundler or front-end framework is needed, and new projects include an agent skill.  
Limits: The backend has full access to the computer and by default every page in the app can call it; restrict this before loading outside websites. macOS is the main platform, and several native features are missing on Windows.  
Status: Version 0.83, in development since July 2026 with releases every few days, almost entirely by one maintainer. MIT.  
Tested: December 2026 on Windows 10: a new app with a SQLite query was built and run. It took 7.5 MB on disk.  
Tags: JavaScript  
Added: 2026-12-25  
GitHub: <https://github.com/tarwin/tinyjsapp>

**TLA-ts** · `CLI + TypeScript library + skill`  
Model-checks TypeScript and JavaScript state: transpiles a file into TLA+ and explores every reachable sequence of its exported actions with a TypeScript reimplementation of the TLC model checker, so no Java is needed. Exported checks act as invariants; a violation comes back with the steps that cause it. Also checks hand-written TLA+ specs, temporal properties and TLAPM proofs. Includes an agent skill.  
Limits: Checks bounded values only: by default a `number` ranges over −3 to 3 and arrays hold up to 3 items, so a bug outside the bounds can go unnoticed. Speed comparisons with TLC are maintainer-reported.  
Requires: Node.js; run with `npx tla`.  
Status: Pre-1.0 (0.0.22 on npm as `tla`, 18 December 2026). MIT with added conditions: using the code as AI training or evaluation data, or selling it as a hosted or paid service built mainly on TLA-ts, needs the author's written permission. The npm metadata says plain MIT.  
Tags: TypeScript, Testing, Code Quality  
Added: 2026-12-20  
GitHub: <https://github.com/aidenybai/tla-ts>

**Tray UI** · `Design system + CLI + skill`  
Framework-independent design system with reusable HTML/CSS components, page blocks, themes, a small JavaScript runtime, agent-readable documentation, and CLI markup validation. React integration is optional.  
Status: Early-stage adoption.  
Tags: CSS, HTML, Design Systems  
Added: 2026-11-27  
GitHub: <https://github.com/VladislavKorzh/trayui>

**turbocov** · `PHP runtime extension`  
Collects line and branch code coverage for PHPUnit at a small fraction of the usual cost. Xdebug and PCOV do work for every instruction PHP executes. turbocov instead replaces the handler of the first opcode of each line with a probe that records the line once and puts the original back, so code runs without probes after its first execution, and files outside the configured paths get none. The paths can come from a list file, such as the files a branch changed, for coverage of a pull request only. A build that poses as PCOV works with older PHPUnit versions.  
Limits: The speed figures are the maintainers' single run on one machine: 14 to 68 times less added time than PCOV and 122 to 421 times less than Xdebug across three test suites. No path coverage. Cannot run with Xdebug or PCOV, or with OPcache optimisation, JIT, file cache or preloading on the CLI.  
Requires: PHP 8.4 to 8.6 on the command line; no Windows, PHP-FPM or web servers. PHPUnit 13.3+ for the native driver. Installed with PIE.  
Status: Early (0.1.3, 4 December 2026), from ShipMonk since November 2026. MIT.  
Tags: PHP, Testing  
Added: 2026-12-14  
GitHub: <https://github.com/shipmonk-rnd/turbocov>

**Unslop Godot** · `Skill + CLI + MCP server`  
Finds the mistakes coding agents make in Godot 4 projects: scans GDScript, scenes, signal connections, resources, shaders and project settings offline against class names, signatures and Godot 3 to 4 renames generated from the engine's own source for each version from 4.0 to 4.8. Fixes come in three tiers: automatic, shown as a diff for review, or described for the user to make. A runtime probe plays a scene at 30 and 144 FPS and at different physics rates to catch frame-rate-dependent movement. Fixes can be tested on a copy of the game. Installs a skill and hooks for Codex, Claude Code and Cursor.  
Limits: Godot 4 only; Godot 3 code is reported as such, not checked in depth. Some findings are marked as leads rather than verdicts.  
Requires: Node.js 20+ and Git; the Godot version the game uses for runtime tests.  
Status: Early (0.3.0, 16 December 2026). MIT.  
Tags: Games, Testing, Debugging, Code Quality  
Added: 2026-12-20  
GitHub: <https://github.com/DeadInternetStudios/unslop-godot>

**UXUI Studio** · `Skill collection + browser auditing CLI`  
Design and interface auditing toolkit combining static analysis with live Chromium inspection of computed contrast, overflow, alignment, keyboard focus, and desktop/mobile and light/dark states, with annotated screenshots.  
Limits: Some design rules are opinionated and framework-oriented; select auditing workflows rather than adopting the complete methodology.  
Tags: Interface Design, Accessibility, Testing  
Added: 2026-12-02  
GitHub: <https://github.com/BlackOwl242/uxui-studio>

**Vercel Agent Skills** · `Skill collection`  
Vercel’s agent skills for React/Next.js performance, component design, UI quality, accessibility, and web interface best practices. Also includes Vercel deployment and optimization skills; some require a Vercel account or paid Observability Plus features.  
Tags: React, Interface Design, Performance, Accessibility  
Added: 2026-11-20  
GitHub: <https://github.com/vercel-labs/agent-skills>

**Web Performance Engineer** · `Skill + browser test fixtures + verification toolkit`  
Controlled browser performance investigation using reproducible scenarios, baseline measurements, source-level bottleneck identification, minimal changes, and repeat measurements to decide whether to retain or revert an optimization. Includes diagnostic workflows, evaluation cases, and browser fixtures for layout, memory, interaction, rendering, and paint problems.  
Limits: Published evaluations do not establish effectiveness across all applications.  
Requires: Chrome DevTools integration.  
Tags: Performance, Debugging  
Added: 2026-12-03  
GitHub: <https://github.com/open-southeners/web-performance-analysis-skill>

**Web Quality Skills** · `Skill collection`  
Addy Osmani’s framework-independent collection for web performance, Core Web Vitals, accessibility, SEO, and browser-based quality diagnostics. Distinct from the general Addy Osmani Agent Skills collection.  
Tags: Performance, Accessibility  
Added: 2026-11-26  
GitHub: <https://github.com/addyosmani/web-quality-skills>


**Workflow Verification Skills** · `Skill collection + Python verification scripts`  
Five deterministic verification workflows covering artifact drift with SHA-256 receipts, CLI output and exit-code contracts, GitHub Actions cache restoration, source-archive comparison with exact Git commits, and scientific data handoffs. Includes executable scripts and test fixtures.  
Requires: Python 3.11+.  
Tags: Testing  
Added: 2026-12-01  
GitHub: <https://github.com/vxxqv/workflow-verification-skills>

**x18n** · `CLI + language server + editor extensions + skills`  
Framework-agnostic i18n toolkit and successor to i18n-ally. It detects over 45 frameworks and reads JSON, YAML, PO, Fluent, PHP and other locale formats. It lints missing, unused and invalid keys, placeholder mismatches and stale translations, extracts hard-coded strings, and searches by text. Its CLI gives JSON output for CI and agents, with a language server, VS Code and Zed extensions and three skills.  
Limits: PHP support is a gettext preset that must be enabled by hand. WordPress functions such as `_e` and `esc_html__`, its language-file layout, and Polylang or ACF strings are not covered without custom configuration.  
Requires: Optional AI translation needs a model provider or the Vercel AI Gateway.  
Status: Pre-1.0 (0.2), started October 2026. Install `@x18n/cli`; the npm package `x18n` is unrelated. MIT.  
Tags: TypeScript, Code Quality  
Added: 2026-12-18  
GitHub: <https://github.com/x18n-dev/x18n>

**Xdebug MCP** · `CLI + MCP server + skill`  
Runs a PHP command under Xdebug and returns what happened as schema-backed JSON for coding agents: the stack and variables at a breakpoint, execution traces, time and memory profiles, line coverage, how execution reached a line, and a variable diff between two runs with different inputs; an interactive mode steps through code. Each tool is a one-shot CLI command and an MCP tool, and the skill (also a Claude Code plugin) calls the CLI directly. It starts the PHP process itself, so it covers command-line scripts and test runs, including inside Docker, Podman or Kubernetes.  
Limits: Debugging requests served by a web server is not documented.  
Requires: PHP 8.2+ and Xdebug 3; CI runs on Linux only.  
Status: Mainly one maintainer since August 2025. MIT is declared in composer.json; the repository has no licence file.  
Tags: PHP, Performance, Debugging  
Added: 2026-12-12  
GitHub: <https://github.com/koriym/xdebug-mcp>

## WordPress Development

**blueprint** · `Skill`  
Official WordPress skill for creating and validating declarative JSON blueprints for reproducible WordPress Playground environments, including plugin and theme installation, PHP and SQL execution, configuration, and file preparation. Complements wp-playground by defining the environment rather than operating it.  
Requires: Targets WordPress 7.0+.  
Tags: WordPress  
Added: 2026-12-02  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/blueprint/SKILL.md>

**orphanwp** · `Plugin database reference + JSON API`  
Shows what 6,747 WordPress plugins write to the database and what stays there after they are uninstalled: options, tables, metadata, scheduled tasks, transients, roles and more. Search by plugin, or enter an unknown option or table name to see which plugins create it. Each item says whether it was found in the code, seen in a real installation or left behind, with the file and line. Use the website or the JSON files, without an account or key.  
Limits: Covers plugins on WordPress.org with at least 1,000 active installations, so no paid versions such as ACF PRO. Nearly always one version per plugin. The same name can belong to several plugins, and names assembled in the code can be listed too generously. Use it to investigate, never to delete automatically. The scanner itself is not published.  
Status: Published 31 December 2026 by a single maintainer, who also offers other WordPress products; no update schedule is given. CC BY 4.0, commercial use included.  
Tested: January 2027 on Windows 10 with WordPress 7.2 and PHP 8.2: Polylang, Yoast Duplicate Post, ACF and WP Super Cache were installed and uninstalled. All 37 database items they created were listed, and 35 had the same result after uninstalling; the other two belong to a short-lived redirect.  
Tags: WordPress  
Added: 2027-01-01  
GitHub: <https://github.com/hamza-mairaj/orphanwp>

**Plugin Check** · `WordPress plugin + WP-CLI command`  
Official WordPress.org tool that runs most of the automated checks used to review new plugin submissions, from the admin screen or wp plugin check: directory requirements (readme and headers, prefixing, obfuscation, direct file access, updaters, trademarks, minimum WordPress function versions), security sniffs for late escaping, nonces, database queries and redirects, internationalization, and runtime checks of enqueued scripts and styles.  
Limits: Not a replacement for manual review or a security audit.  
Requires: Optional AI review of likely false positives and an AI plugin-name checker need WordPress AI connectors and a model provider. WordPress 6.3+ and PHP 7.4+.  
Status: GPLv2 or later.  
Tags: PHP, WordPress, Performance, Security, Code Quality  
Added: 2026-12-11  
GitHub: <https://github.com/WordPress/plugin-check>

**Presence API** · `WordPress plugin`  
Shows who is online in the WordPress admin and who is editing what: faces in the admin bar, an Editors column on post lists, a dashboard widget, and a notice when someone else saves the screen you have open. It keeps this in its own table with entries that expire, and moves post locks there too, so that frequent updates do not clear cached post queries. Other plugins can use its PHP functions, REST routes and WP-CLI commands.  
Limits: A feature plugin still in development. It does not detect AI agents: they are labelled only when another plugin marks the user as one. Its documentation does not mention ACF.  
Requires: WordPress 7.0+ and PHP 7.4+.  
Status: Developed in the WordPress organisation on GitHub since March 2026 (v0.22.0). GPL-2.0-or-later.  
Tested: December 2026 in the project's WordPress Playground demo with simulated users: locks, the Editors column and the online count appeared on the classic Posts list. Not tested with several real users.  
Tags: PHP, WordPress  
Added: 2026-12-25  
GitHub: <https://github.com/WordPress/presence-api>

**Query Monitor** · `WordPress plugin`  
Developer tools panel for WordPress and WooCommerce showing, for each request, database queries with slow, duplicate and failed-query notices and per-plugin totals, PHP errors and Doing It Wrong notices with call stacks, hooks and actions, block editor blocks, enqueued scripts and styles with dependency checks, HTTP API calls, transients, capability checks and redirects, plus REST and Ajax debugging headers, logging and assertions. Version 4 (April 2026) adds a timeline of queries, HTTP calls, errors and logs and exposes the collected data on the page as a JSON object.  
Limits: No AI features.  
Requires: Full query details need its db.php drop-in; output is shown only to administrators or through an authentication cookie.  
Status: GPL-2.0-or-later; maintained since 2013.  
Tags: PHP, WordPress, Performance, Debugging  
Added: 2026-12-11  
GitHub: <https://github.com/johnbillion/query-monitor>

**Reprint** · `WordPress plugin + CLI`  
Official WordPress.org tool that copies a live WordPress site's files and database over HTTP to a local machine or another server. A plugin on the source answers an authorised command-line client (a PHP archive needing no Git or Composer) that streams data without building an archive on the source host, resumes interrupted transfers from saved state, rewrites the site address in the database and stylesheets, imports into MySQL or SQLite and can generate a PHP built-in server, nginx or Playground CLI runtime.  
Limits: Copies run one way and are not a coordinated snapshot: repeating a database pull replaces local changes, and the copy keeps live mail, payment and scheduled-job connections until changed. Whole multisite networks are not supported, and Cloudflare browser challenges stop a transfer.  
Requires: Native Windows PHP runs only the step-by-step pull commands; push and the Playground runtime need WSL, macOS or Linux.  
Status: Pre-1.0, first released in 2026. GPL-2.0-or-later.  
Tags: WordPress  
Added: 2026-12-11  
GitHub: <https://github.com/WordPress/reprint>

**WordPress Agent Guide** · `Agent reference + site blueprints`  
WordPress.org's own guide for AI agents: short files on choosing WordPress, plugins, blocks and themes, security, performance, testing and launch, plus apps for phones and computers. Includes 26 site types, from restaurant to online course, each with questions to ask and a starter that opens in WordPress Playground.  
Limits: General guidance rather than a replacement for the developer handbooks. The starters are plain skeletons, not finished designs. They add a line to the page header naming the guide; the guide says to remove it unless the owner agrees.  
Requires: Node.js 20.18+ for WordPress Playground.  
Status: Published December 2026 for WordPress 7.2; its planned address on wordpress.org is not live yet. GPL-2.0-or-later.  
Tested: December 2026 on Windows 10: the restaurant starter opened in Playground with its pages and menu. The other starters were not opened.  
Tags: PHP, WordPress  
Added: 2026-12-31  
GitHub: <https://github.com/WordPress/agent-guide>

**WordPress DevKit** · `Skill collection + agent plugins + Python tooling`  
Evidence-based WordPress engineering workflows covering ACF, administration interfaces, migrations, inherited websites, PHP analysis, performance, security, and accessibility. Separates confirmed findings from suspected problems and unexecuted checks, with approval boundaries for implementation and deployment.  
Limits: Published installation and runtime tests do not establish universal reliability; diagnostic tools are separate dependencies and review restrictions are procedural.  
Tags: PHP, WordPress, Performance, Accessibility, Security, Code Quality  
Added: 2026-12-02  
GitHub: <https://github.com/ehsanenaloo/wordpress-devkit>

**WordPress MCP Adapter** · `WordPress plugin + PHP library`  
Official implementation bridging the WordPress Abilities API with MCP tools, resources, and prompts, using HTTP or STDIO via WP-CLI, with authentication, permission checks, logging, and extensible transports. Abilities require explicit exposure.  
Limits: Production integrations need a separate security review.  
Tags: PHP, WordPress  
Added: 2026-11-30  
GitHub: <https://github.com/WordPress/mcp-adapter>

**WordPress Playground MCP** · `MCP server`  
Official MCP server connecting coding agents to WordPress Playground running in a browser tab, with tools to execute PHP, send HTTP requests to the site, read and write files, navigate, and save, list and export sites, plus WebMCP tools that plugins register inside the site.  
Limits: Playground uses SQLite, so MySQL-specific queries may behave differently, and site content can attempt prompt injection.  
Requires: Needs Node.js and an open Playground tab.  
Tags: PHP, WordPress  
Added: 2026-12-10  
GitHub: <https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/mcp>

**WordPress Studio** · `Desktop application + CLI + MCP server`  
Automattic's local WordPress environment with a bundled PHP runtime and SQLite, Blueprints, WP-CLI, and site import and export, plus an MCP server (CLI 2.6, December 2026) that lets coding agents create and run local sites, run WP-CLI, validate block markup in the site's real block editor with automatic serialisation fixes, take screenshots, inspect rendered elements and computed styles, and run page performance and SEO audits.  
Limits: SQLite can behave differently from a production MySQL database.  
Requires: Shareable previews and publishing need a WordPress.com account; the built-in agent and image generation use WordPress.com credits or the user's own provider keys. Sends usage analytics by default, which can be turned off.  
Status: GPL-2.0.  
Tags: WordPress  
Added: 2026-12-10  
GitHub: <https://github.com/Automattic/studio>

**WP Security Audit** · `Skill + Claude plugin`  
WordPress security auditing workflow with remote HTTP inspection and deeper SSH/WP-CLI checks for security headers, public file exposure, core checksums, plugin and theme vulnerabilities, file permissions, and suspicious files or accounts. Use restricted credentials.  
Limits: Read-only instructions are not sandbox enforcement, and version-based findings require verification.  
Status: Early-stage.  
Tags: WordPress, Security  
Added: 2026-12-02  
GitHub: <https://github.com/mwstech/wp-security-audit-skill>

**wp-abilities-api** · `Skill`  
Official WordPress skill for registering machine-readable abilities, defining input schemas and permissions, and exposing capabilities through REST endpoints.  
Requires: Targets WordPress 7.0+.  
Tags: PHP, WordPress  
Added: 2026-11-26  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-abilities-api/SKILL.md>

**wp-abilities-audit** · `Skill`  
Official WordPress skill for auditing existing plugin REST controllers, routes, callbacks, and permissions before proposing Abilities API exposure, with source references and structured Markdown planning output.  
Requires: Preliminary wp-project-triage and an existing plugin with REST controllers; targets WordPress 7.0+.  
Tags: PHP, WordPress, Code Quality  
Added: 2026-12-01  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-abilities-audit/SKILL.md>

**wp-abilities-verify** · `Skill`  
Official WordPress skill for static and runtime verification of ability annotations, schemas, permissions, side effects, and repeated invocation behavior.  
Limits: Static checks alone cannot establish absence of side effects; execute runtime checks only in isolated development installations.  
Requires: Targets WordPress 7.0+.  
Tags: PHP, WordPress, Security, Testing, Code Quality  
Added: 2026-12-01  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-abilities-verify/SKILL.md>

**wp-ability-development** · `Skill`  
Official WordPress skill for designing ability contracts, including input and output schemas, caller requirements, behavior, permissions, and compatibility with existing consumers. Complements ability registration, audit, and verification workflows.  
Requires: Targets WordPress 7.0+.  
Tags: PHP, WordPress  
Added: 2026-12-02  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-ability-development/SKILL.md>

**wp-agent-skills** · `Skill collection`  
253 skills for WordPress plugin and theme development in 24 groups. Beyond core topics such as security, blocks, REST and classic themes, it covers extending or staying compatible with ACF, Polylang, WPML, WooCommerce, Elementor, WP Rocket, Rank Math, LearnDash and Fluent plugins. Skills state the versions they were checked against, up to WordPress 7.2. Install only the groups a project uses.  
Limits: Documentation for an agent, with no test runner. Some core topics overlap with the official WordPress skills, and several groups cover the author's own or Hungarian plugins. The repository is MIT, but some skills declare GPL in their headers.  
Status: Developed since April 2026 by one main maintainer.  
Tested: December 2026: function names in the PHP examples of the core, scaffolding, theme and Polylang groups were compared with WordPress and Polylang source, and nearly all were found. The advice itself was not run.  
Tags: PHP, WordPress  
Added: 2026-12-24  
GitHub: <https://github.com/Lonsdale201/wp-agent-skills>

**wp-block-development** · `Skill`  
Official WordPress skill that builds or updates Gutenberg blocks, including block.json, rendering, and deprecations.  
Requires: Targets WordPress 7.0+.  
Tags: JavaScript, PHP, WordPress  
Added: 2026-11-20  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-block-development>

**wp-block-themes** · `Skill`  
Official WordPress skill for block theme development: theme.json settings and styles, templates and template parts, filesystem patterns, style variations and Site Editor troubleshooting, with a Node.js script that locates block theme roots. Covers the style hierarchy (user customisations override theme defaults), WordPress 6.9 form-element and border-radius presets, and the slug normalisation that silently breaks hand-written preset variable references. Short guidance that links to the Theme and Block Editor Handbooks.  
Requires: Targets WordPress 7.0+.  
Tags: PHP, WordPress  
Added: 2026-12-09  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-block-themes>

**wp-browser** · `PHP testing framework + Codeception modules`  
Codeception and PHPUnit extension for unit, integration and end-to-end tests of WordPress sites, plugins and themes with one tool. Its setup command installs WordPress for the tests, uses SQLite, serves the site with PHP's built-in server and drives local Chrome through Chromedriver, symlinking the plugin or theme under test; modules load WordPress, manage the database and files, run WP-CLI and drive the browser, with controllers for MySQL and Docker Compose.  
Requires: Windows support is not documented.  
Status: Developed since 2014, mainly by one maintainer; version 4 is current and 3.x still gets releases (4.7.3 and 3.8.3 in November 2026). MIT.  
Tags: PHP, WordPress, Testing  
Added: 2026-12-13  
GitHub: <https://github.com/lucatume/wp-browser>

**wp-env** · `Skill`  
Official WordPress skill for setting up and troubleshooting @wordpress/env, the Docker-based local WordPress environment: .wp-env.json configuration, WP-CLI, PHPUnit and MySQL through wp-env run, Xdebug, multisite and automatic port selection. Recommends the wp-playground skill unless a real database, shell commands or an existing wp-env configuration are needed.  
Requires: Docker; the skill states Node.js 18.12+, but @wordpress/env 12.3.0 requires Node.js 22.13+. Targets WordPress 7.0+.  
Tags: WordPress, Testing  
Added: 2026-12-09  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-env/SKILL.md>

**wp-interactivity-api** · `Skill`  
Official WordPress skill for building and debugging Interactivity API features: data-wp-* directives, @wordpress/interactivity stores, viewScriptModule integration and server-side rendering with wp_interactivity_state() and wp_interactivity_data_wp_context(), including derived state replicated in PHP to avoid hydration mismatches and layout shift. Covers WordPress 6.9 changes (data-wp-ignore deprecation, unique directive IDs, state resets during client-side navigation) and diagnostics for directives that do nothing.  
Requires: Targets WordPress 7.0+.  
Tags: JavaScript, PHP, WordPress, Debugging  
Added: 2026-12-09  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-interactivity-api>

**wp-patterns** · `Skill`  
Official WordPress skill for writing and reviewing block patterns, including starter pages, template patterns, template parts and Query Loop layouts. Restricts patterns to block markup with theme.json presets (no inline CSS or JavaScript), covers registration-time PHP, escaping and internationalisation, and adds design-quality and technical checklists, including accessibility checks for alt text, heading order and contrast. Verification uses WordPress Playground or the Code Editor.  
Limits: Content already inserted does not update when a pattern changes.  
Requires: Targets WordPress 7.0+.  
Tags: PHP, WordPress, Accessibility  
Added: 2026-12-09  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-patterns>

**wp-performance** · `Skill`  
Official backend-focused WordPress performance workflow for WP-CLI profiling, query analysis, autoloaded options, object caching, cron, and before/after verification.  
Requires: Targets WordPress 7.0+.  
Tags: WordPress, Performance, Debugging  
Added: 2026-11-21  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-performance>

**wp-phpstan** · `Skill`  
Official WordPress skill that guides WordPress-aware PHP static analysis. Useful for reviewing a legacy plugin in a working copy.  
Requires: Targets WordPress 7.0+ and requires Composer-based PHPStan.  
Tags: PHP, WordPress, Code Quality  
Added: 2026-11-20  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-phpstan>

**wp-playground** · `Skill`  
Official WordPress skill that runs WordPress in isolation so you can test one plugin behavior end to end.  
Requires: Targets WordPress 7.0+.  
Tags: WordPress, Testing  
Added: 2026-11-20  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-playground>

**wp-plugin-development** · `Skill`  
Official WordPress skill that guides PHP plugin development, including architecture, hooks, settings, and security checks.  
Requires: Targets WordPress 7.0+.  
Tags: PHP, WordPress, Security  
Added: 2026-11-20  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-plugin-development>

**wp-plugin-directory-guidelines** · `Skill`  
Official WordPress skill for reviewing plugins against WordPress.org directory guidelines, including GPL compatibility, bundled libraries, plugin naming, trademarks, freemium restrictions, and evidence-based Plugin Check validation.  
Limits: Directory compliance does not establish application security.  
Requires: Targets WordPress 7.0+; automated checks require a local WordPress environment, WP-CLI, and Plugin Check.  
Tags: PHP, WordPress, Code Quality  
Added: 2026-12-01  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-plugin-directory-guidelines/SKILL.md>

**wp-project-triage** · `Skill`  
Official WordPress skill for inspecting project architecture, tooling, test infrastructure, and version requirements; generates a structured JSON report before development.  
Requires: Targets WordPress 7.0+.  
Tags: WordPress  
Added: 2026-11-26  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-project-triage/SKILL.md>

**wp-rest-api** · `Skill`  
Official WordPress skill that guides custom WordPress REST endpoints, including schemas, authentication, and permissions.  
Requires: Targets WordPress 7.0+.  
Tags: PHP, WordPress  
Added: 2026-11-20  
GitHub: <https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-rest-api>

**wp-shakedown** · `CLI + MCP server + local web interface`  
Runs the usual WordPress checks on a theme, a plugin or a whole WordPress folder in one command and merges them into one report, keeping past runs for comparison. Theme and plugin folders get PHP linting, Theme Check, PHP_CodeSniffer with the WordPress Coding Standards and Plugin Check sniffs, PHPCompatibilityWP, PHPStan with the WordPress extension, theme.json and block.json validation, ESLint and Stylelint, and its own directory-review rules; a WordPress folder gets checksum comparison, outdated and abandoned software, known vulnerabilities, risky settings, web-shell patterns and Site Health through WP-CLI. Checks that need code reading (escaping, nonces and capabilities, prepared queries, uninstall cleanup) are listed as prompts for the connected agent over MCP. Also runs as a GitHub Action and Docker image.  
Requires: Node.js 22.18+ and PHP with Composer; the first run downloads pinned PHP and JavaScript tools (about 240 MB). Site checks query WordPress.org and wpvulnerability.net; Wordfence Intelligence needs a key.  
Status: Created November 2026, version 0.4.0, one maintainer, mostly written with AI agents. GPL-2.0-or-later.  
Tags: PHP, WordPress, Security, Code Quality  
Added: 2026-12-13  
GitHub: <https://github.com/alexposlushnyak/wp-shakedown>

**wp-static-clone** · `Skill + website archiving scripts`  
Archives rendered WordPress websites as deployable static HTML using sitemap discovery, asset downloads, link rewriting, and WordPress-specific cleanup, including metadata, comment forms, and Gravatar images.  
Limits: Dynamic search, authentication, forms, and server-side behavior are not preserved automatically. Not a complete WordPress backup or migration tool.  
Requires: wget and Python 3.  
Tags: HTML, WordPress  
Added: 2026-12-03  
GitHub: <https://github.com/jdevalk/skills/tree/main/wp-static-clone>

**wp-wpcli-and-ops** · `Skill`  
Official WordPress operational workflows for WP-CLI migrations, database inspection, search-and-replace, cron, cache management, multisite, and plugin maintenance, with environment checks and dry-run safeguards.  
Requires: Targets WordPress 7.0+.  
Tags: WordPress  
Added: 2026-11-26  
GitHub: <https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-wpcli-and-ops/SKILL.md>


## Agent Systems & Skill Management

**Agent Skills for Context Engineering** · `Skill collection`  
Skills covering context degradation, compression, memory, evaluation, and agent-system design; useful for diagnosing context and workflow failures.  
Tags: Context Engineering  
Added: 2026-11-20  
GitHub: <https://github.com/muratcankoylan/Agent-Skills-for-Context-Engineering>

**agent-strace** · `CLI + agent hooks + GitHub Action`  
Records a coding agent's session as local files and reports what the session proved before its pull request is merged: which claims have evidence, whether tests ran after the last edit, and whether files outside the request changed. Works from recorded sessions without calling a model. Unlike AgentTrace, which examines cost, latency and failures, it checks claims against evidence.  
Limits: Problems do not fail the check by default: sessions with a false test claim still ended in "pass" until stricter options were set. Usage telemetry is on by default. Setup for Codex replaces the existing hooks file.  
Status: Developed since March 2026 with frequent releases; described by its author as experimental. MIT. The repository is named agent-trace.  
Tested: December 2026 on Windows 10 with eight made-up Claude Code sessions: it told real test runs from false, stale and failed ones and removed two planted keys. Live hooks were not tested.  
Tags: Testing, Code Quality  
Added: 2026-12-24  
GitHub: <https://github.com/Siddhant-K-code/agent-trace>

**AgentLint** · `CLI tool + optional plugin`  
Audits coding-agent instructions and project harness configuration (AGENTS.md, CLAUDE.md, hooks, CI) for broken references, conflicting guidance, and security or quality issues; core checks run locally without AI.  
Tags: Security, Context Engineering  
Added: 2026-11-20  
GitHub: <https://github.com/0xmariowu/AgentLint>

**AgentTrace** · `CLI tool + local TUI`  
Audits local coding-agent session logs across Claude Code, Codex, and other agents to examine tokens, estimated costs, latency, retries, failures, and slow tasks; produces diagnostic reports. Complements TokBurn with cross-agent session analysis.  
Tags: Debugging, Agent Efficiency  
Added: 2026-11-25  
GitHub: <https://github.com/luoyuctl/agenttrace>

**AutoRAG Agent** · `CLI + MCP server + TypeScript library + skills`  
Local document search for coding agents, from the AutoRAG team (the original Python RAG optimiser is kept in `legacy/`). Lite mode indexes approved folders of Markdown, text, PDF, Office, CSV, HWP and email files incrementally, and its MCP server gives Claude Code, Codex or Cursor ranked search with source locations, file-name search, reads of the parsed text and duplicate detection, without a generative model. Optional datasources add Slack, Teams, Discord, mail, Notion, GitHub, Obsidian, browser history and past coding-agent sessions through separate crawler tools. The full librarian adds model-written answers with citations, messenger bots and folder automations.  
Limits: The index follows the hardware: without a discrete GPU on Windows or Linux, or with under 16 GB RAM, search is keyword-only (BM25); semantic vectors need Apple Silicon or a CUDA GPU. Its setup skill configures every mail and messenger source it finds without asking, so set sources by hand. Retrieved passages go to whichever model the calling agent uses. The sparse semantic upgrade is slow on an ordinary laptop: tested on four Markdown files on a 16 GB Windows laptop, it had not finished after 20 minutes, while keyword search was ready in seconds. The install, index binary and model took about 1.7 GB.  
Requires: Node.js 24+ and at least 8 GB RAM, on Windows, macOS or Linux. The full librarian needs a chat model and a decision model, from your own keys or the maintainers' hosted plan.  
Status: AutoRAG 2.x since July 2026 (2.17.5, 13 December 2026), several maintainers. Apache-2.0.  
Tags: Context Engineering  
Added: 2026-12-16  
GitHub: <https://github.com/Marker-Inc-Korea/AutoRAG>

**Chisle** · `Agent plugin + CLI`  
Reduces agent verbosity, implementation complexity, and repetitive terminal or MCP output; publishes benchmarks and raw transcripts, including regressions.  
Limits: Output compression may omit debugging context; token reductions do not guarantee equivalent subscription usage savings.  
Requires: Windows support documented.  
Tags: Context Engineering, Agent Efficiency  
Added: 2026-11-27  
GitHub: <https://github.com/JayPokale/Chisle>

**Claude Ready** · `Skill + configuration toolkit`  
Inspects repositories before proposing project-specific CLAUDE.md instructions, path-specific rules, permissions, and optional hooks, with approval before writing configuration.  
Limits: Review generated permissions and hooks manually.  
Requires: Bash installation and Git assumptions limit native Windows applicability.  
Tags: Context Engineering  
Added: 2026-11-29  
GitHub: <https://github.com/shifulegend/claude-ready>

**Composer AI Agent Skill Plugin** · `Composer plugin + CLI commands`  
Distributes and versions agent skills through Composer, with package discovery, version constraints, GitHub sources, project-local skill directories, lockfiles, and agent-readable skill indexes. Executes Composer plugin code and modifies project-level AGENTS.md. Evaluate before adopting in existing WordPress projects.  
Requires: PHP 8.2+ and Composer 2.1+.  
Added: 2026-12-03  
GitHub: <https://github.com/lufox-digital/composer-agent-skill-plugin>

**dcc-cua** · `Rust runtime + CLI + MCP server`  
Computer-use runtime that lets an agent observe and operate one exact application window, bound by process, window and title, with interface profiles for Blender, Maya, 3ds Max, Houdini, Nuke and Unreal Engine, modelling skills, browser control through CDP and a browser extension, and an on-screen agent cursor with a stop banner. Every input needs a fresh observation, and terminal, login, password and security applications are refused by name. Built on the maintainer's fork of the MIT-licensed CUA SDK.  
Requires: Installed through the dccmcp component manager or release archives for Windows, macOS and Linux (X11), with exact-window pixel capture on Windows only.  
Status: Single maintainer, created August 2026, with near-daily releases. MIT.  
Tags: Blender  
Added: 2026-12-11  
GitHub: <https://github.com/dcc-mcp/dcc-cua>

**NVIDIA SkillEvaluator** · `Evaluation framework + CLI + skill`  
Evaluates agent skills through static validation, redundancy detection, and live comparisons of agent performance with and without skills.  
Requires: Static checks can run without an LLM; semantic and live evaluation require model access, and live evaluation normally requires Docker. Additional costs may apply.  
Tags: Skill Evaluation  
Added: 2026-11-27  
GitHub: <https://github.com/NVIDIA/SkillEvaluator>

**NVIDIA SkillSpector** · `Security scanner + CLI`  
Scans agent skills for prompt injection, unsafe code, excessive permissions, dependency risks, and MCP tool poisoning; exports Markdown, JSON, and SARIF reports.  
Limits: A clean scan is not a safety guarantee.  
Requires: Static checks need no LLM; optional semantic analysis requires model access and live vulnerability checks contact OSV.dev.  
Tags: Security  
Added: 2026-11-29  
GitHub: <https://github.com/NVIDIA/SkillSpector>

**OpenSkills** · `CLI tool`  
Cross-agent installer and loader for SKILL.md packages, supporting agents that use AGENTS.md and shared skill directories.  
Added: 2026-11-20  
GitHub: <https://github.com/numman-ali/openskills>

**Ratchet** · `CLI + agent hooks`  
Rust-based instruction linting and deterministic enforcement for agent configuration, including protected paths, prohibited commands, dry runs, shadow mode, and rule fixtures. Installation modifies agent hook configuration.  
Limits: Hook enforcement is not a security sandbox.  
Requires: Native Windows binaries are not documented. Core checks need no model API.  
Tags: Security, Context Engineering  
Added: 2026-11-30  
GitHub: <https://github.com/itsthecsguy/ratchet>

**Record & Replay** · `Skill + browser recording toolkit`  
Turns demonstrated browser workflows into reusable agent instructions or automation scripts using recorded interactions, semantic selectors, navigation, DOM snapshots, and Playwright traces.  
Limits: Recordings may contain sensitive data; use authorized demonstrations with disposable browser profiles and dummy data. Generated workflow reliability is unverified; avoid global desktop recording on production workstations.  
Requires: Supports Windows, macOS, and Linux.  
Added: 2026-12-02  
GitHub: <https://github.com/ugarchance/record-and-replay-skill>

**Ship Skill** · `Skill + offline Python CLI`  
Validates and packages agent skills for distribution, checking specification compliance, cross-agent compatibility, and missing references; generates repository scaffolding, installation documentation, CI validation, and reproducible ZIP and .skill packages.  
Limits: Does not evaluate task effectiveness.  
Requires: The maintainer reports that Windows support is not yet tested.  
Added: 2026-12-02  
GitHub: <https://github.com/Albatany/ship-skill>

**Skill Distill** · `Skill + Python evaluation toolkit`  
Extracts successful Claude Code or Codex sessions into reusable skills for a chosen student agent and model, using isolated execution trials (three per skill version), screenshot comparisons, evaluation records, and human approval.  
Limits: The maintainer lists some student adapters as untested.  
Requires: Python 3.10+, Git, tmux, and an installed student harness configured with its model, plus Playwright and Pillow for web results. Windows is not documented.  
Tags: Skill Evaluation  
Added: 2026-11-27  
GitHub: <https://github.com/sybil-solutions/skill-distill>

**Skill-DGM** · `Experimental skill evaluation framework`  
Versioned skill evolution using isolated trials, regression checks, holdout tasks, instruction pruning, and rollback.  
Limits: Initial mock-runner CSV benchmark demonstrates evaluation infrastructure, not proven gains with production coding agents.  
Requires: Documented workflow requires Python 3.11+ and Linux Docker.  
Tags: Skill Evaluation  
Added: 2026-11-29  
GitHub: <https://github.com/JoeJiang-927117/Skill-DGM>

**skill-truce** · `Claude Code plugin + skill-conflict detection and evaluation toolkit`  
Identifies conflicting agent skill instructions and generates a human-approved reconciliation document without modifying the original skills; marks reconciliations outdated when source skills change.  
Limits: Maintainer evaluations show mixed results on real skill pairs, including increased agent costs. Reconciliations are guidance rather than deterministic enforcement.  
Requires: Detection invokes additional Claude processes. Windows support is documented with Python 3.9+, Claude CLI, and Git for Windows.  
Tags: Context Engineering, Skill Evaluation  
Added: 2026-12-06  
GitHub: <https://github.com/danielrispler/skill-truce>

**SkillCheck** · `CLI tool`  
Static security scanner for agent skill files that flags suspicious commands, exposed secrets, and other risky patterns.  
Limits: Not a safety guarantee.  
Tags: Security  
Added: 2026-11-20  
GitHub: <https://github.com/agentigy/skillcheck>

**Skillland Validator** · `JavaScript library + CLI + companion skills`  
Static validation of agent skill metadata, descriptions, file references, scripts, instruction structure, and potential security issues, with rules linked to official documentation.  
Limits: Its scoring methodology is maintainer-defined; a high score does not establish effectiveness or security.  
Tags: Security  
Added: 2026-11-30  
GitHub: <https://github.com/skillland-io/skill-validator>

**Skills over MCP** · `Official protocol extension + technical reference`  
MCP Skills extension for distributing reusable agent instructions and supporting files through compatible servers, with skill discovery, file manifests, resource retrieval, SHA-256 integrity verification, and caching.  
Limits: Integrity verification does not establish instruction safety.  
Requires: Client support varies.  
Status: Accepted proposal SEP-2640; extension remains in beta.  
Added: 2026-12-03  
GitHub: <https://github.com/modelcontextprotocol/ext-skills>

**TokBurn** · `CLI + local dashboard`  
Analyzes local Claude Code session logs to visualize token usage, API-equivalent costs, repeated file reads, costly sessions, and other potential inefficiencies.  
Limits: Estimates are not subscription charges.  
Tags: Agent Efficiency  
Added: 2026-11-20  
GitHub: <https://github.com/lsvishaal/tokburn>

**UPskill** · `CLI tool`  
Generates agent skills from task descriptions or execution traces with a teacher model and evaluates them on student models against generated test cases, with baseline comparison and multi-run, multi-model benchmarks.  
Requires: Anthropic or OpenAI API keys or a local OpenAI-compatible model; repeated evaluation multiplies model calls and cost, and optional remote execution on Hugging Face Jobs needs an HF token.  
Tags: Skill Evaluation  
Added: 2026-11-20  
GitHub: <https://github.com/huggingface/upskill>


## Research, Learning & Communication

**Answer Me With HTML** · `Skill`  
Turns a complex answer into one HTML page. Useful for technical reviews with screenshots and before-and-after comparisons.  
Tags: HTML, Explainers  
Added: 2026-11-20  
GitHub: <https://github.com/QingYunA/answer-me-with-html>

**Chalk it up** · `Skill + Claude Code plugin + local whiteboard`  
Lets a coding agent explain a technical idea or the user's own code as a spoken lesson drawn live on a whiteboard in the browser. Handwriting and diagrams are paced to the narration using word timings from a local Kokoro voice. Clicking part of the drawing sends a question back to the agent, and the answer is drawn below. Lessons can be replayed and exported as PDF. The agent writes the lesson, so there is no API key.  
Limits: Run by its author only with Claude Code on Linux under WSL; other agents and native Windows and macOS are untested.  
Requires: uv with Python 3.12; the first run downloads the program and a voice of about 140 MB. Node.js only for the `npx skills` installer.  
Status: New (0.1.3, 19 December 2026). GPL-3.0-or-later; handwriting font under the SIL Open Font License.  
Tags: Audio, Diagrams, Explainers  
Added: 2026-12-21  
GitHub: <https://github.com/baala3/chalk-it-up>

**Diagram Design** · `Skill`  
Creates editorial and technical diagrams using 52 diagram types, including architecture, decision trees, timelines, and service blueprints. Produces standalone HTML with inline SVG and brand-specific typography and colors, without a JavaScript runtime or build step.  
Tags: HTML, SVG, Diagrams  
Added: 2026-11-27  
GitHub: <https://github.com/cathrynlavery/diagram-design>

**Diagramsmith** · `Skill + CLI + MCP server + Claude plugin`  
Local technical diagram rendering and standalone interactive HTML exploration with Mermaid and Excalidraw-style graphics, inspectable nodes, nested diagrams, search, guided presentations, and SVG, PNG, and editable Excalidraw exports.  
Limits: MCP host compatibility and export fidelity are not independently verified.  
Status: Early-stage.  
Tags: HTML, SVG, Diagrams  
Added: 2026-12-02  
GitHub: <https://github.com/Zune2004/diagramsmith>

**drawio-design** · `Skill + Python toolkit + Claude plugin`  
Port of Diagram Design for native editable draw.io documents, with reusable brand profiles, diagram examples, connector routing, structural validation, and preview rendering.  
Requires: Python 3.10+; PNG, SVG, and PDF exports additionally require draw.io Desktop and relevant fonts.  
Tags: Diagrams  
Added: 2026-12-03  
GitHub: <https://github.com/MitchStares/drawio-design>

**excalictl** · `CLI + Node.js library + skill`  
Turns SVG diagrams into editable Excalidraw drawings and brings later changes back into the SVG source. A diagram can be written as labels and arrows; boxes are added automatically. Also compares, patches and merges drawings, and stops without writing a file when a change cannot be carried back.  
Limits: Error messages and the skill's instructions are in Japanese; the README and guides are also in English.  
Requires: Node.js 24.11+ and Playwright's Chromium.  
Status: Version 0.1.5, December 2026, by a single maintainer. MIT.  
Tested: December 2026 on Windows 10 with installed Chrome: a renamed and a moved box, changed through its own commands, were each carried back to the SVG source. Editing in the Excalidraw app was not tested.  
Tags: TypeScript, SVG, Diagrams  
Added: 2026-12-28  
GitHub: <https://github.com/mizchi/excalictl>

**Explain This** · `Claude plugin + skill collection`  
Three skills for generating standalone interactive HTML explainers from topics, documents, or codebases, including source checking and fact-verification workflows.  
Tags: HTML, Explainers  
Added: 2026-11-21  
GitHub: <https://github.com/analyticalmonk/explain-this>

**Find Before Build** · `Skill + Python research toolkit`  
Researches existing implementations before development through GitHub search, README indexing, alternative search terminology, and repository inspection. Includes standard-library Python scripts without mandatory API credentials.  
Limits: Published evaluations are small and maintainer-conducted, and thorough searches can take considerable time.  
Status: Early-stage.  
Added: 2026-12-02  
GitHub: <https://github.com/panbergco/find-before-build>

**Founder** · `Skill collection + Claude plugin`  
Eleven skills that pressure-test a business idea before launch with a simulated board and buyer panel, competitor research, pricing, unit economics, marketing, and launch planning, compiled into a business plan.  
Limits: The buyers are model-simulated, not customer evidence; not financial, legal, or tax advice.  
Added: 2026-11-20  
GitHub: <https://github.com/Jakeschincariol/founder-skill>

**Glassbox** · `Skill + JavaScript figure kit`  
Explains algorithms, machine learning and computer architecture with step-through figures in which every number comes from running the real computation. The agent writes a model, a view and a check that compares the model with an independent reference. A second checker opens the page in Chrome and looks for overlapping or tiny text, low contrast and numbers that disagree with the model, in light and dark themes and at phone width. Output is one standalone HTML file; eleven examples are included.  
Limits: Correctness depends on the reference check the agent writes for each figure.  
Requires: Node.js 20.10+; Chrome or Chromium for the page check.  
Status: Version 0.1, published 21 December 2026 by a single maintainer. MIT.  
Tested: December 2026 on Windows 10: all eleven examples passed their model checks, and a new figure of Bresenham's line algorithm passed both checkers.  
Tags: JavaScript, HTML, SVG, Explainers  
Added: 2026-12-24  
GitHub: <https://github.com/GeorgeKiritsis/glassbox>

**Iris** · `Skill collection + Python and R figure toolkit`  
Seventeen skills for scientific figures in Claude Code, Codex and OpenCode: a main plotting skill and specialists for reviewing, stress-testing and verifying figures, composing panels and series, journal preparation, colour-blind-safe palettes, scientific illustration, infographics and graphical abstracts. The main skill includes Python and R renderers, templates and 22 editable example projects, among them three redrawn published studies. For its templates, verifiers read the exported SVG or PDF back (tick positions, point and bar positions, record IDs and counts) and compare them with the source table without using the drawing code.  
Limits: Verifiers exist only for the bundled templates; for other figures the verification skill is instructions and the agent writes the check. The joint-plot verifier does not check counts stated in the caption and alt text. On Windows, Git's line-ending conversion makes the included exports fail their checksum check.  
Requires: Python 3.12+ with matplotlib, pandas, seaborn and PyMuPDF (AGPL-3.0 or commercial); R for the R renderer.  
Status: New (v2.1.0, 19 December 2026), one maintainer. MIT; the datasets keep their own CC0 and CC BY 4.0 terms.  
Tested: December 2026 on Windows 10 with Python 3.13: the joint-plot template and its verifier with four tampered exports. It caught a moved point, a taller bar and a changed tick label, but not a wrong record count in the caption and alt text.  
Tags: Python, Illustration, Data Visualization, Accessibility  
Added: 2026-12-22  
GitHub: <https://github.com/JLSteenwyk/iris>

**iso-topology** · `Skill + CLI + MCP server + local diagram editor`  
Creates and edits 2.5D isometric and top-down SVG architecture diagrams from D2, YAML or JSON, with a local browser editor, layout diagnostics and conservative repair. Saved projects keep layout state beside the source, so later agent or manual revisions can reuse earlier positions.  
Limits: A lock holds a node's position within its parent, not on screen, and coordinates written in the source override it. Unlocked nodes can move when a change needs room. Crowded insertions and connector routes can still need review.  
Requires: Native builds for Windows, macOS and Linux; PNG export needs an external rasterizer. The optional node-appearance generator downloads the GPL-3.0 Sculta (formerly Forma) WebAssembly program.  
Status: Most commits are co-authored by Claude. Apache-2.0.  
Tags: SVG, Isometric, Diagrams  
Added: 2026-12-12  
GitHub: <https://github.com/NexusFox88/iso-topology>

**Last30Days** · `Skill + multi-source research toolkit`  
Researches the last 30 days of a topic, person, company or product across Reddit, Hacker News, GitHub, YouTube transcripts and podcasts, X, TikTok, Instagram, Polymarket, arXiv, Techmeme and about 30 other sources, ranks what it finds by engagement and writes a cited brief. For companies it adds careers pages, patent filings and share prices; a local document folder can be searched too.  
Limits: Popularity does not establish technical quality. Version 5 is built around looking up people and companies (LinkedIn posts, recent posts and transcripts), so research on named individuals calls for care.  
Requires: Python 3.12+. Reddit, Hacker News, GitHub and Polymarket need no key; X, TikTok, Instagram and other social sources use ScrapeCreators (10,000 free calls, then paid), LinkedIn and Amazon a per-call treg balance or Bright Data credits, YouTube `yt-dlp`. First-run setup installs further command-line tools through npx. The Claude Desktop MCP bundle has no Windows build.  
Status: Very active since January 2026 (v5.1.0, 19 December 2026). MIT.  
Added: 2026-11-29  
GitHub: <https://github.com/mvanhorn/last30days-skill>

**Lekhan** · `Skill + local Python PDF rendering toolkit`  
Creates designed PDF documents from HTML/CSS or Markdown with Chromium print rendering, reusable examples, repeated table headers, running page numbers, and page-by-page visual verification.  
Limits: Professional prepress features remain unverified.  
Requires: Python 3.10+, Playwright Chromium, and PDF-processing dependencies. Windows setup is documented.  
Tags: CSS, HTML  
Added: 2026-12-06  
GitHub: <https://github.com/nayan-kunwar/lekhan-pdf-skill>

**Moving Math** · `Skill + interactive animation gallery`  
Turns an idea from mathematics, physics, statistics or computer science into an animation to drag and play with, delivered as one HTML file. The skill has the agent check the numbers first, avoid the textbook figure, look for the setting where the idea breaks, and sketch three different pictures before choosing one by eye. A checker then photographs the page at several moments, while dragging and on a phone. The gallery has about 20 finished pieces, among them the curved slide that beats the straight one, honeycombs, eigenvectors and planetary orbits, which can also be embedded in other pages.  
Limits: The maintainer says smaller models give plainer pictures. Gemini models are untested.  
Requires: Node.js 22+ and Chrome, Chromium or Edge for the skill; the gallery needs only a browser.  
Status: First published December 2026. MIT.  
Tested: January 2027 on Windows 10 with Intel Iris Xe graphics: four gallery pieces ran at about 60 frames per second in Chrome and Firefox and responded to dragging. The skill was not run.  
Tags: JavaScript, HTML, Canvas, WebGL, Animation, Explainers  
Added: 2027-01-01  
GitHub: <https://github.com/stackloomdev/moving-math>

**OpenHop** · `Skill + CLI + interactive diagram renderer`  
Creates interactive sequential data-flow diagrams from YAML, with step-by-step playback, nested flows, schema validation, a local rendering server, and a browser playground.  
Limits: Diagrams describe supplied data rather than verified execution traces; check generated flows against the source code.  
Tags: Animation, Diagrams, Explainers  
Added: 2026-12-03  
GitHub: <https://github.com/naorsabag/openhop>

**Pele** · `TypeScript library`  
Renders Mermaid diagrams to SVG synchronously with no runtime dependencies and no browser needed, so diagrams can be rendered in a build step or on a server. Colours and fonts come from CSS variables, diagram types can be loaded one at a time, and in a browser `mount()` adapts the layout to its container.  
Limits: Targets Mermaid 12.1.0 syntax with its own layout and visual style, so output differs from Mermaid's.  
Status: MIT.  
Tags: TypeScript, SVG, Diagrams  
Added: 2026-12-18  
GitHub: <https://github.com/obsidianmd/pele>

**ReDerive** · `Skill`  
Uses Socratic questioning to help developers reconstruct and understand design decisions in existing or AI-generated codebases, supporting technical understanding and ownership.  
Added: 2026-11-26  
GitHub: <https://github.com/EricJujianZou/rederive>

**Ref-to-PPTX** · `Skill + HTML rendering and PowerPoint export toolkit`  
Reconstructs presentation visual styles from reference slides, PDFs, or screenshots using HTML previews, visual review, editable PPTX export via PPT Master, and final comparison.  
Limits: Complex slide fidelity and editability remain unverified.  
Requires: Python 3.12+, Node.js, and Playwright.  
Tags: HTML, Reference Reconstruction  
Added: 2026-11-29  
GitHub: <https://github.com/forguse/ref-to-pptx-skill>

**Research Toolkit** · `Skill + Python toolkit + CLI + plugins`  
Research and writing workflow in which an agent gathers primary sources and counterevidence and then has independent, non-author reviewers check the result. Local standard-library tools lock reviewed versions by fingerprint, keep a ledger of calculations and flag conflicting figures, units and directions, reuse reviews of unchanged sections, and validate a whole delivery before marking it complete. Routes for deep research, writing from fixed materials and review only.  
Limits: The default deep route uses three reviewer groups across seven perspectives, which is costly for small tasks. Reviewer contexts come from the host agent or model backends you configure.  
Requires: Python 3.10+ and a host agent with web search.  
Status: Developed since June 2026 (4.4.0, 17 December 2026). MIT.  
Tags: Python  
Added: 2026-12-17  
GitHub: <https://github.com/rrrrrredy/research-toolkit>

**SeeCode** · `Skill + CLI tool + diagram renderer`  
Turns a validated JSON specification into diagrams, charts and isometric drawings as standalone HTML, using its own layout and connector routing. It covers 45 diagram types and imports Mermaid, Graphviz DOT, PlantUML, D2, draw.io, Excalidraw, SQL, CSV and OpenAPI. Specifications with overlapping nodes, missing targets, unknown fields or labels that are too long are rejected with a suggested fix. Also exports SVG, GIF and MP4.  
Limits: A connector label with no clear space is left out of the drawing with only a warning. Brand colours are changed where contrast is too low, and the change is reported. Pages load Google Fonts unless system fonts are set, and carry a watermark that can be turned off.  
Requires: Node.js 20+; Chrome or Edge for GIF and MP4 export from the command line.  
Status: v0.6.5, November 2026. MIT.  
Tested: December 2026 on Windows 10 with Node.js 24: its own tests passed (233, one skipped), and faulty specifications with a shared cell, a missing target, an unknown field and a long label were rejected. SVG, GIF and MP4 export were not run.  
Tags: JavaScript, HTML, SVG, Animation, Isometric, Diagrams, Data Visualization  
Added: 2026-12-23  
GitHub: <https://github.com/Aryanutkarsh/SeeCode>

**Service Blueprint Brainstorm** · `Skill + standalone HTML template`  
Creates interactive service blueprints with service layers, actor filtering, stage inspection, alternative process branches, bottleneck analysis, and inventory mapping. Includes a standalone HTML implementation without CDN dependencies.  
Limits: Operational timings and bottlenecks require supporting project data.  
Tags: HTML, Diagrams  
Added: 2026-11-30  
GitHub: <https://github.com/QuangHo0911/service-blueprint-brainstorm>

**Socratic Tutor** · `Skill`  
Teaches one question at a time, with diagnostic placement, levels 0–5, spaced review, and a final assessment.  
Added: 2026-11-20  
GitHub: <https://github.com/janestreet/agent_skills/blob/master/socratic-tutor/SKILL.md>

**Standalone Document Skill** · `Skill`  
Reviews technical documents for missing definitions, unexplained decisions, unavailable file references, and incomplete instructions, then reconstructs context from supplied sources. Markdown-only workflow with optional context-isolated review.  
Limits: Without an isolated agent, reports only a self-check.  
Tags: Documentation, Context Engineering  
Added: 2026-11-30  
GitHub: <https://github.com/Tao-of-Sailing/standalone-doc-skill>

**Visual Explainer** · `Skill + local MCP server`  
Creates structured HTML technical reports and presentations with responsive navigation, automatic diagram layouts, numbered figures, cross-references, and visual validation. Local MCP server supports a restricted output directory and does not itself require an LLM API.  
Tags: HTML, Diagrams, Explainers  
Added: 2026-11-27  
GitHub: <https://github.com/nicobailon/visual-explainer>

**VRD (Visual Requirements Doc)** · `Skill + HTML template + JavaScript CLI + Claude plugin`  
Has a coding agent draw a proposed feature as one self-contained HTML page: web, iOS and Android screen mockups in story order, a player that steps through each role's journey, per-screen change lists, decisions, open questions, and the existing features the new one overlaps with. The project's design tokens and component shapes are copied once into a shared theme.js; a Node script creates pages from the template, moves them to newer templates while keeping each page's feature data, and checks that the data is consistent and every mock runs.  
Limits: Screens are drawn with the kit's generic components in the app's colours, fonts and corner radii, with emoji in place of images, so they approximate the app rather than reuse its components. Reading the code and finding overlaps are instructions to the agent; the check validates structure, not that screens or overlaps match the code.  
Requires: Node.js 18+ for the script; pages need Chrome 123, Safari 17.5 or Firefox 126 or newer, and load a web font from the internet only when the theme names one.  
Status: Early-stage: first commit 10 December 2026, version 0.8.0 the next day, one maintainer, commits co-authored by Claude. MIT.  
Tags: HTML, Interface Design, Documentation  
Added: 2026-12-14  
GitHub: <https://github.com/getdiby/agent-skills>


## Skill Collections & Creative Workspaces

**Anthropic Skills** · `Skill collection`  
Anthropic’s reference collection of agent skills, examples, templates, and document workflows for PDF, DOCX, PPTX, and XLSX.  
Added: 2026-11-20  
GitHub: <https://github.com/anthropics/skills>

**Claude Code Playground** · `Experimental reference collection`  
Anthropic developer-relations experiments with CLAUDE.md configurations, hooks, reusable skills, settings, and workflows, including implementation notes and limitations.  
Status: Unsupported experiments rather than official best practices.  
Tags: Context Engineering  
Added: 2026-11-27  
GitHub: <https://github.com/anthropics/claude-code-playground>

**Garden Skills** · `Skill collection`  
Collection of six agent skills for web design, motion graphics, web video presentations, image generation, knowledge retrieval, and article presentation. The web-video workflow scaffolds Vite, React, and TypeScript projects.  
Requires: Image generation uses GPT Image 2 or another OpenAI-compatible API with your own key; optional narration uses external text-to-speech services such as MiniMax or OpenAI.  
Added: 2026-11-20  
GitHub: <https://github.com/ConardLi/garden-skills>

**Infinite** · `Desktop audiovisual workstation + CLI + MCP server + agent skills`  
Native node-based audiovisual workstation with GLSL effects, video compositing, procedural geometry, particles, cloth, modular synthesis, DSP, VST3 plugin hosting (plus AU on macOS), MIDI, OSC, Syphon, Spout and NDI. Includes Field, its own kernel language whose per-pixel kernels compile to GLSL and whose per-vertex and per-sample kernels drive geometry, audio and notes, plus headless rendering, a CLI, agent skill files and a 12-tool MCP server (requires the installed app) for synthesis, shader and mesh renders, MP4 rendering, patch validation and frame comparison.  
Limits: Exports and MCP results carry attribution by default.  
Requires: The path-traced and live 3D engines are Metal-only on macOS; Linux lacks AU, Syphon/Spout and arm64 builds; Windows builds are unsigned and macOS builds are not notarised. The standalone app is free; the VST3/AU plugin edition for other DAWs is paid.  
Status: The default Linux build is GPLv3 because it bundles GPL FFmpeg with x264. Single maintainer; first release October 2026.  
Tags: Shaders, Animation, Procedural Generation, Generative Art, Visual Effects, Audio  
Added: 2026-12-07  
GitHub: <https://github.com/n1m21n/Infinite>

**OpenCreator** · `Application`  
Local AI creative workspace with reusable skills and Codex-powered agents for video, images, voice, translation, scripting, and editing.  
Requires: Model tasks require a ChatGPT sign-in or API key, and image, video, and voice features use third-party APIs; desktop builds are for macOS and Windows.  
Added: 2026-11-20  
GitHub: <https://github.com/krillinai/OpenCreator>

**OpenDesign** · `Application + CLI + MCP server + skill collection`  
Agent-assisted creative workspace for HTML prototypes, design systems, presentations, images, and HyperFrames motion graphics, with reusable templates and coding-agent integrations.  
Limits: Subscription-only Claude Max compatibility remains unverified.  
Requires: Some image-generation and cloud workflows require external services.  
Tags: HTML, HyperFrames, Animation, Design Systems  
Added: 2026-11-30  
GitHub: <https://github.com/nexu-io/open-design>

**Siljangnim** · `Creative coding studio + desktop application + MCP server`  
Agent-operated generative graphics studio with WebGL2/WebGPU shaders, audio and camera inputs, MIDI/OSC, parameter controls, timelines, visual mixing, and media exports.  
Limits: Installers are unsigned. Claude Max plan support is documented but not independently verified.  
Requires: Windows and macOS builds are documented. Additional runtimes may be downloaded.  
Tags: WebGL, WebGPU, Shaders, Generative Art, Audio  
Added: 2026-11-30  
GitHub: <https://github.com/okdalto/siljangnim>


**Yoink Skills** · `Skill collection + Node.js measurement scripts`  
Twelve agent skills for rebuilding the behaviour of a reference and testing it on a case the reference did not show, covering motion, sound, colour grades, flat physical objects, interfaces, code, writing and team procedures, plus skills for setup, blind comparison and distilling a practitioner's corrections into a new skill. Dependency-free Node.js 22+ scripts fit a one-dimensional damped spring or CSS easing curve to timed positions and keep velocity when the target changes, track one high-contrast point along a mostly horizontal or vertical move in short fixed-camera clips through FFmpeg, resynthesise a single struck note from up to twelve decaying partials with a residual difference file, learn a global colour grade as a .cube table, and turn a photographed rectangle of known size into a scaled SVG pattern.  
Limits: The motion example recovers the known settings of a spring generated through SwiftUI's API, not from a screen recording; the instrument copy misses much of the strike's attack, and the maintainer's small trials found no demonstrated benefit from distilled skills.  
Requires: Windows is not documented.  
Status: Single maintainer; first release December 2026. MIT, with CC0 sample excerpts.  
Tags: Animation, Audio, Reference Reconstruction  
Added: 2026-12-13  
GitHub: <https://github.com/CruecialCode/yoink-skills>

## Discovery Sources

Directories and reference collections for finding new resources; inclusion here does not endorse every listed skill.

**Awesome 3D Skills** · `Curated directory`  
Reference collection for Blender, Three.js, CAD, procedural modeling, and agent-assisted 3D asset production.  
Added: 2026-11-29  
GitHub: <https://github.com/zhuyansen/awesome-3d-skills>

**Awesome Agent Skills** · `Curated directory`  
Broad GitHub catalogue of agent skills and coding-agent workflows.  
Added: 2026-11-26  
GitHub: <https://github.com/jqueryscript/awesome-agent-skills>

**Awesome Claude Video Skills** · `Curated directory + comparative tests`  
Catalogue of video, motion-graphics, and editing skills with maintainer-reported comparative execution tests and rendered examples.  
Limits: Tests do not establish artistic quality.  
Added: 2026-11-29  
GitHub: <https://github.com/zhuyansen/awesome-claude-video-skills>

**Awesome Fable 5.2** · `Curated directory`  
Catalogue of games, 3D scenes, web pages, tools, and animations that their creators report making with Claude Fable 5.2, each credited with a link to the creator's X post and a GIF preview; over a third are video-only posts, and a minority link source code.  
Status: CC0 covers the list only, and its "Get the prompt" links lead to the maintainer's paid prompt pack.  
Added: 2026-12-08  
GitHub: <https://github.com/fengyiqicoder/awesome-fable-5.2>

**Awesome Motion Design Agent Skills** · `Curated directory`  
Motion-specific catalogue covering web animation, video, Lottie, Rive, and motion QA.  
Added: 2026-11-26  
GitHub: <https://github.com/frankxai/awesome-motion-design-agent-skills>

**Codrops Discover** · `Curated directory`  
Codrops' hand-reviewed directory of tools, libraries, agent skills, shaders, fonts and other resources for the creative web, in 29 topics, each entry with a permanent page, plus a weekly roundup and newsletter; launched on 10 December 2026, following the Codrops Collective link digest.  
Limits: Free and open-source projects are listed free; paid and freemium products pay a one-time fee to be included, and listings do not show which ones paid. Review judges quality and presentation, not whether tools work.  
Added: 2026-12-14  
Website: <https://tympanus.net/codrops/discover/>

**Harness Hub** · `Discovery index`  
Indexes recent skill, plugin, and framework releases for agent harnesses.  
Added: 2026-11-27  
Website: <https://www.harness-hub.org/new?type=skill>

**HotSkills** · `Discovery index`  
Tracks emerging agent skills using repository growth signals.  
Limits: Rankings are not quality or security endorsements.  
Added: 2026-11-27  
Website: <https://hotskills.dev/>

**Motif** · `Discovery index`  
Motion-specific index of agent-skill repositories for video and animation, giving each one's output, paid-API requirement, supported agents, licence and install command, alongside video tools, libraries and example collections; 208 skill repositories with 1,193 skill files on 11 December 2026.  
Limits: Descriptions can lag behind the repositories.  
Added: 2026-12-12  
Website: <https://createmotion.io/resources/agent-skills/>

**Motion Tools and Skills** · `Reference collection + skills`  
Motion-production collection of 39 film-making skills plus design skills, tool notes, prompts, starters, and quality checks across several rendering ecosystems and agent-driven applications; most material is copied from upstream projects, with licences and sources recorded.  
Added: 2026-11-26  
GitHub: <https://github.com/VisualxIntelligence/motion-tools-and-skills>

**skilld Trending Skills** · `Discovery index`  
Trending agent skills with time-range filters and rankings based on developer discussion; useful for discovering emerging repositories.  
Added: 2026-11-26  
Website: <https://skilld.dev/skills/trending>

**SkillMD** · `Discovery index`  
Searchable registry of agent skills and plugins collected from public repositories, sortable by newest, stars or installs and filtered by agent, publisher verification and its own review.  
Limits: Very large and unfiltered, with many copies of the same skills. Its lint and security labels read only the SKILL.md text, so bundled scripts are not checked.  
Tested: December 2026 on Windows 10 with Node.js 24 and get-skill 1.5.2: its scanner labelled a skill whose bundled script sends an API key over the network as documentation-only.  
Added: 2026-12-19  
Website: <https://skillmd.com/>

**skills.sh** · `Discovery index`  
Warning: Do not install a skill because it ranks high here or shows passed security audits. In December 2026 security researchers at [JFrog](https://research.jfrog.com/post/leaderboardcoup-skills-sh-campaign-windows-infostealer/) reported about 10,000 malicious skills on this site, many copying the names of popular ones, and [AIR](https://www.air.security/blog-posts/skillroulette) reported one that reached first place on the Trending list while showing three passed audits. Before installing, check who owns the GitHub repository and read the skill's scripts.  
Vercel's directory of agent skills installed with `npx skills add`, ranked by anonymous install counts over all time, the last 24 hours and a "hot" view, with security audit results from Gen Agent Trust Hub, Socket and Snyk on each skill page.  
Added: 2026-12-21  
Website: <https://www.skills.sh/>

**The Skill Leaderboard** · `Discovery index`  
Tracks recently created agent-skill repositories and adoption signals; useful for discovering emerging resources.  
Limits: Rankings are not quality or security endorsements.  
Added: 2026-11-26  
Website: <https://www.skillleaderboard.com/new>

**Tierlist.tech** · `Discovery index`  
Daily index of newly created GitHub repositories classified by technical purpose; useful for finding emerging specialized projects.  
Limits: Editorial assessments require independent verification.  
Added: 2026-11-29  
Website: <https://tierlist.tech/daily/>

**Upstar** · `Discovery index`  
Tracks hourly GitHub trending activity, including an agent-skills topic feed.  
Added: 2026-11-27  
Website: <https://upstar.dev/t/agent-skills?p=day>

