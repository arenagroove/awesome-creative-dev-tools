# Video & Motion Production

> 65 video & motion production resources for creative developers, each checked against its source: Anatomy Guard, Animate, Animated Diagrams, Animated Shorts, Animation Styles, Awesome Video Skills and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 518 resources, updated 2027-01-01. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/video-motion-production/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## Anatomy Guard

- Type: Skill + Node.js checker
- GitHub: https://github.com/abdouldotdev/anatomy-guard
- Tags: JavaScript, Animation
- Added: 2026-12-19

Keeps animated human bodies within real joint limits. A JavaScript module gives ranges of motion with sources and arm and leg solvers that place the elbow and knee from where the hand or foot has to go. The checker opens the animation page in Chromium, samples the joints the page exposes 60 times a second, and reports wrists, elbows and knees bent past their limits or the wrong way, implausible speed, acceleration and jerk, sliding feet and frozen bodies, with times and values. It exits with an error on any fault, so a render script can refuse to export. Includes 2D and three.js examples.

**Limits:** Export blocking is a snippet the agent adds to the render script, not enforced by the tool. Judges joints and motion only, not cloth, hair, props or taste; in flat drawings, twists hidden by depth are not judged. The page must expose its joints through `window.bodyJoints(t)`. Only one of the cited range-of-motion sources was re-read by the maintainer.

**Requires:** Node.js with Playwright and Chromium.

**Status:** Published 18 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24: the shipped examples and a separately written figure. The valid pose passed, and an elbow and a knee bent the wrong way were each reported.

## Animate

- Type: Skill + Canvas rendering toolkit
- GitHub: https://github.com/cth9191/animate
- Tags: Canvas, FFmpeg, Animation, Audio
- Added: 2026-11-26

Creates deterministic Canvas-based animated videos with visual style presets, storyboard approval, music synchronization, and local FFmpeg rendering without React or Remotion.

## Animated Diagrams

- Type: Skill
- GitHub: https://github.com/omkamal/animated-diagrams-skill
- Tags: HTML, SVG, Animation, Diagrams, Explainers
- Added: 2026-11-21

Animates existing SVG, Mermaid, and other diagram material into explanatory sequences; exports MP4, GIF, SVG, and interactive HTML with timeline scrubbing. Includes rendering scripts and worked examples.

## Animated Shorts

- Type: Skill
- GitHub: https://github.com/mromidev/claude-animated-shorts
- Tags: Three.js, Remotion, React, Animation, Audio
- Added: 2026-11-20

Makes 55–70-second vertical videos with 2D characters in 3D scenes, rendered locally with Three.js and Remotion, with synthesized music and sound effects under your own recorded or generated voice-over.

**Status:** Remotion requires a paid company licence for for-profit organisations with more than three employees.

## Animation Styles

- Type: Skill + Remotion toolkit
- GitHub: https://github.com/deenukhan/animation-styles
- Tags: SVG, Canvas, Remotion, React, Animation, Procedural Generation
- Added: 2026-11-29

Comparative library of 39 procedural animation styles with editable SVG and Canvas implementations in Remotion of the same short scene, including printmaking, painting, paper, and generative techniques.

**Limits:** Demonstrated examples are short and silent; complex storytelling remains unverified.

**Status:** Remotion requires a paid company licence for for-profit organisations with more than three employees.

## Awesome Video Skills

- Type: Skill + Claude plugin + HTML rendering toolkit
- GitHub: https://github.com/awesome-video-skills/awesome-video-skills
- Tags: JavaScript, HTML, FFmpeg, Animation, Audio, Explainers
- Added: 2026-12-28

Makes finished films with sound from HTML pages. The agent plans the story, draws the scenes, animates them on a dependency-free JavaScript timeline and renders each frame with a Chromium browser and FFmpeg. Music and effects are synthesised from marks on the timeline, and narration is optional. A checker flags small or overlapping text, low contrast, short reading time, frozen moments and wrong loudness. It can also cut, reframe and grade existing footage, and comes with the full source of six films.

**Limits:** Text drawn on a canvas is invisible to the checker, and word times for captions are estimated. The maintainer reports about six minutes to render a 32-second film at 60 fps with motion blur.

**Requires:** Node.js 20+, a current FFmpeg (with a March 2022 build the sound step failed and colours faded) and Chrome, Edge, Brave or Chromium. Narration needs uv and downloads a voice model of about 340 MB once.

**Status:** First published 26 December 2026 by a single maintainer, who tested it on macOS and Linux but not on Windows. Built for Claude Code; use in Codex and Cursor is documented. MIT; the bundled fonts use the SIL Open Font License.

**Tested:** December 2026 on Windows 10 with Node.js 24 and FFmpeg 9.1: version 1.2.0 made a new 11-second film with music and effects, rendered as a half-size draft, and the checker caught six faults planted in a test page. Narration, footage editing and the final render with motion blur were not tested.

## Bang Motion

- Type: Skill + Claude plugin + HTML rendering toolkit
- GitHub: https://github.com/bangtutorial/bang-motion
- Tags: CSS, HTML, SVG, GSAP, Animation, Illustration, Typography, Explainers
- Added: 2026-12-04

Browser-based motion graphics workflow with 19 opening concepts, six explainer styles, editable HTML output, and frame-by-frame MP4 rendering. Emphasizes art direction, composition, narrative, rhythm, and brand-specific motion.

**Limits:** Creative quality depends on the agent and source material.

**Requires:** Some styles require supplied or externally generated assets.

## Blender Procedural Animation Skill

- Type: Skill collection + Python production toolkit
- GitHub: https://github.com/remi-kailli/blender-procedural-animation-skill
- Tags: Python, Blender, Animation, Procedural Generation
- Added: 2026-12-05

Nine production-derived Blender skills for character animation with quaternion pose targets, numerical pose solving, contact and penetration checks, rotation continuity, secondary motion, and low-resolution preview rendering. Includes production scripts and pose/contact utilities.

**Limits:** The maintainer reports around 90 minutes of agent processing and rendering for a five-second sequence; evaluate individual techniques rather than adopting the full workflow.

**Requires:** The maintainer reports testing with Blender 5.3 and documents no minimum version.

**Status:** Example assets have separate licensing restrictions.

## C++ 3D Styles

- Type: Skill + C++ animation style library
- GitHub: https://github.com/petergpt/cpp-3d-styles
- Tags: FFmpeg, Animation, Procedural Generation, Visual Effects, Audio
- Added: 2026-12-13

Library of 630 six-second animated style studies (painting, printmaking, cinematography, world traditions and others), each with a written recipe (form, surface, optics, timing, what to check) and complete C++20 source that draws every frame on the CPU with the standard library only and encodes it through FFmpeg, plus source for 15 longer films, among them Night Shift (13 shorts, 291 shots, about 24 minutes, scores synthesised in C++). The Code to Video skill searches a local SQLite index, extracts a single study, names the functions to keep or change, and guides adapting, rendering and reviewing a new scene.

**Limits:** Techniques are per-pixel C++ functions, not web code.

**Requires:** Its final review step names a specific OpenAI model and plugin, and optional narration uses OpenAI's paid speech API. Builds use bash with clang++ or g++ on macOS or Linux, with no native Windows workflow; most films need macOS graphics frameworks and one needs Apple Silicon. Film clips and the 1.1 GB offline library are release downloads.

**Status:** First published December 2026 by a single maintainer; the licence changed twice in its first two days. MIT, excluding Apple footage in one comparison and system fonts.

## Cadra

- Type: 3D animation framework + visual studio + CLI + MCP server
- GitHub: https://github.com/YASSERRMD/Cadra
- Tags: TypeScript, Three.js, WebGL, WebGPU, Animation, Audio
- Added: 2026-12-04

Three.js and WebGPU animation framework with shared editable scene descriptions for programmatic, agent-assisted, and visual timeline editing. Documents deterministic frame rendering, WebGL2 fallback, keyframes, audio synchronization, parallel rendering, and resumable render jobs.

**Limits:** Complex monorepo. Preview and headless rendering parity remains unverified.

**Requires:** External media generation requires provider access.

## Cinetic

- Type: Two agent skills + Claude and Codex plugins + Python review tools
- GitHub: https://github.com/Leonxlnx/cinetic
- Tags: Python, FFmpeg, Animation, Typography, Visual Effects, Audio
- Added: 2026-12-19

Motion-design skills for launch films, product updates and explainers made in code. The Studio skill (v3) works with any renderer: it guides script, timing, type, compositing and sound, and ships local Python tools for timed script rehearsal, lettering shaped and measured with HarfBuzz and Skia, compositing effects with masks, motion study of a reference clip with optional OpenCV tracking, comparing music at equal EBU R128 loudness, and export review (frame cadence, decoded audio, Rec.709 colour tags, picture sheets, reading time per line). The plugins also include the earlier Remotion kit with a motion library and frame checks.

**Limits:** The tools point to frames and passages to inspect; they do not judge artistic quality. Music and sound-effect listings link to third-party sources whose terms must be checked before publishing. No minimum FFmpeg version is documented, and the export review uses an option that FFmpeg 5.0 lacks.

**Requires:** Python 3.10 or later and FFmpeg with libx264 and ffprobe; NumPy, SciPy, skia-python, uharfbuzz and OpenCV for the full tool set. The optional Remotion kit needs Node 22, and Remotion requires a paid company licence for for-profit organisations with more than three employees.

**Status:** Developed since September 2026 by one main maintainer; v3.0.0 released 16 December 2026. MIT.

**Tested:** December 2026 on Windows 10 with FFmpeg 5.0 (March 2022 build): the export review of a three-second clip stopped with "Unrecognized option 'fps_mode'".

## Code Animation

- Type: Skill + browser film examples
- GitHub: https://github.com/krisuuu2/code-animation-skill
- Tags: JavaScript, Python, Canvas, Three.js, WebGL, Blender, Animation, Illustration, Procedural Generation
- Added: 2026-12-25

Makes short films in which code draws every frame, with no AI image or video model. Ten style recipes cover folk art, oil paint, woodblock, light painting, claymation and others, and the agent has to look at its own frames and fix the weakest points. Four finished browser films come with full source.

**Limits:** The six Blender styles have recipes and a starter scene, but no finished source.

**Requires:** Node.js 20+, Chrome and FFmpeg; Blender and a graphics card for the Blender styles.

**Status:** Published 22 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10: frames of the Folk Art film rendered in Chrome 159 and Firefox 162, and of the Living Oil Paint film in Chrome. No new film was made with the skill.

## CozyClay

- Type: Browser application + CLI + MCP server + skills
- GitHub: https://github.com/HaD0Yun/CozyClay
- Tags: Three.js, Animation, Physics
- Added: 2026-12-16

Local browser studio for previsualizing shots before AI video generation: build a set from blocks, props and lights, add rigged cube-figure actors, describe an action, then place shots, camera rails and cuts on a timeline. Motion is compiled, not generated: a spec of skills, poses and goals becomes deterministic keyframes on the rig, and a QA pass measures foot sliding, feet passing into scene geometry, balance over the support, hands leaving held objects, finger and wrist limits and ballistic phases. Exports MP4, a depth video, keyframe packs with depth and normal stills, a storyboard sheet, an OTIO cut list and an AI-video reference (a masked reference video and a per-shot prompt). An agent drives the open studio through 27 MCP tools, a JSON CLI or the built-in agent panel. Other humanoid rigs (UE5, VRM, Rigify, CC4, Daz, Unity) can be mapped onto its Mixamo-style skeleton.

**Limits:** MCP and the CLI use the original motion compiler; the agent panel's newer motion workflow has a second model write the motion and needs a model sign-in or API key. The npm studio sends anonymous usage telemetry by default (`cclay telemetry off` disables it). The local studio page also loads Cloudflare Web Analytics, which that setting does not turn off.

**Requires:** Node.js 22.19+ and a Chromium browser; no GPU or model download. Desktop builds for macOS and Windows (unsigned).

**Status:** Developed since July 2026 (3.3.10, 14 December 2026); the motion engine last changed in early December. AGPL-3.0-or-later, with a contributor licence agreement.

## CutVoke

- Type: Application + CLI + MCP server + skill
- GitHub: https://github.com/frankShan001/CutVoke
- Tags: FFmpeg, Animation, Visual Effects, Audio
- Added: 2026-12-04

Local-first, non-destructive multitrack video editor whose MCP server, CLI and HTTP API edit the same timeline as its desktop interface, with transcript-based cuts, editable captions, keyframes, masks and compositing, reusable effect recipes, audio mixing and ducking, and FFmpeg export. Agent edits are checked against the current project revision, and the editor can take over from an agent at any time.

**Limits:** Intermittent playback timeouts and keyframe misalignment after some trims remain, macOS packages are not notarized, and real MCP-client installation is not yet validated.

**Requires:** Preview desktop packages for Windows, macOS and Linux bundle FFmpeg.

## DESIGN:OS SVG Animation

- Type: Skill + CLI + vector animation engine
- GitHub: https://github.com/jangtrinh/design-os-svg-animation
- Tags: HTML, SVG, Animation, Explainers
- Added: 2026-12-04

Deterministic vector animation pipeline with a structured motion representation, virtual clock, interactive HTML playback, and 60 fps video exports. Includes timeline, frame-timing, cursor-alignment, and output validation for animated tutorials and technical illustrations.

**Status:** Early-stage; PolyForm Shield 1.0.0 permits client work subject to restrictions on competing products.

## Drawn by Code

- Type: Skill collection + animation engine + style libraries
- GitHub: https://github.com/illodev/drawn-by-code
- Tags: JavaScript, Canvas, WebGL, FFmpeg, Animation, Illustration, Procedural Generation
- Added: 2026-12-16

Animation lab for short films written in JavaScript with Claude: each frame is a function of time, drawn in Canvas 2D or WebGL2 in headless Chromium and encoded with FFmpeg. Its 22 styles are reusable renderers with a template scene and a skill of rules and checks each, among them WebGL2 raymarchers for needle-felted wool, plasticine and tabletop figures over a transparent background, goldwork embroidery, copper engraving, sumi-e, risograph, paper cut-out and pixel art. A review script makes contact sheets and checks errors, frame determinism, motion, flashes, transparent holes and cuts against the beat; legibility and style are judged by looking. 24 dated example films keep their briefs, scenes and review notes.

**Limits:** Six styles are marked as in testing. The engine and skills assume this repository's layout. Two studies recreate another artist's films and are not original designs.

**Requires:** Node.js 20+ with Playwright, Chrome or Chromium, and FFmpeg. Opening the repository in Claude Code runs a hook that installs its npm packages.

**Status:** Built from September to December 2026, most commits authored by Claude. MIT code; OFL fonts; the bundled ElevenLabs sound effects need a paid ElevenLabs plan for commercial use, and the rendered films are for viewing only.

## Editly

- Type: JavaScript library + CLI + video editing framework
- GitHub: https://github.com/mifi/editly
- Tags: JavaScript, Canvas, Shaders, FFmpeg, Animation, Audio
- Added: 2026-12-04

Declarative video editing with editable JSON or JavaScript compositions, layered footage, images and titles, custom Canvas graphics, GLSL transitions, audio mixing and ducking, and low-resolution previews.

**Requires:** Node.js, FFmpeg, FFprobe, and native graphics dependencies; Windows support is documented, but the project's CI runs only on Linux and macOS.

**Status:** Latest reviewed release is a release candidate following a period of inactivity.

## EffectCraft

- Type: Application + CLI + MCP server
- GitHub: https://github.com/storytold/effectcraft
- Tags: Animation, Visual Effects
- Added: 2026-11-26

Open-source Rust motion-graphics and compositing application with editable JSON projects, scriptable effects and keyframes, headless rendering, and agent access to project structure and frames.

**Limits:** After Effects project files are not supported.

**Requires:** Windows support is less mature.

**Status:** Experimental.

## FableCut

- Type: Browser video editor + MCP server + REST API
- GitHub: https://github.com/ronak-create/FableCut
- Tags: FFmpeg, Animation, Visual Effects, Audio
- Added: 2026-12-29

Local multitrack video editor whose whole timeline is one readable JSON file, so a person in the browser and an agent through MCP, REST or the file itself can edit the same film at once. Includes keyframes, transitions, titles, colour, audio mixing, captions, silence removal and reframing, with saved versions and separate undo for agent changes.

**Limits:** As of v1.25.0, export fails with FFmpeg 9.1, which no longer accepts one of the options it uses; an older FFmpeg is needed.

**Requires:** Node.js 22+, a Chromium browser, and FFmpeg for export. Transcription downloads a Whisper model once.

**Status:** v1.25.0, actively developed since July 2026. MIT.

**Tested:** December 2026 on Windows 10: two clips were imported, cut, titled and exported through the MCP server. Export worked with a 2022 FFmpeg build and failed with 9.1.

## FFmate

- Type: Media processing server + REST API + MCP server + web UI
- GitHub: https://github.com/welovemedia/ffmate
- Tags: FFmpeg
- Added: 2026-12-18

Automation layer on FFmpeg. A REST API, web UI and MCP server queue transcoding tasks by priority with retries, presets, wildcards in paths and commands, watchfolders, webhooks and pre- and post-processing commands. Tasks persist in SQLite. Several instances can share PostgreSQL as a cluster, with labels deciding which machine takes which task.

**Limits:** The server listens on all interfaces without authentication unless basic auth or API keys are set up, and pre- and post-processing run arbitrary commands, so it should not be reachable from untrusted networks. Anonymous telemetry is on by default (`--send-telemetry=false` turns it off).

**Requires:** FFmpeg. Builds for Windows, macOS and Linux, plus Docker.

**Status:** AGPL-3.0.

## FFmpeg Cheatsheet for Video Automation

- Type: Technical reference
- GitHub: https://github.com/rendi-api/ffmpeg-cheatsheet
- Tags: FFmpeg
- Added: 2026-12-04

Categorized FFmpeg command examples and explanations for media processing and automated video workflows, with links to official documentation.

**Limits:** Commands are described as manually tested by the maintainer; individual examples have not been independently verified.

## FFmpeg Skill

- Type: Skill + CLI + MCP server
- GitHub: https://github.com/kajisho5/ffmpeg-skill
- Tags: FFmpeg
- Added: 2026-11-20

Local video and audio editing for agents, in one program without Python. A single `edit` command takes any number of changes (cuts, joining, reframing, titles, captions, music, loudness, size limits) and makes them in one encode, then measures the finished file. `make short` turns a talk into a vertical clip, `review` opens a browser editor, and 41 single-purpose tools remain for detailed work. Every command has a dry run and JSON output, and an MCP server offers four tools.

**Limits:** Version 5 removed the Python scripts and refuses several options of version 4, naming the replacement. Its speed and quality benchmarks are the maintainer's own.

**Requires:** FFmpeg 6.1+. Ready-made programs for Windows and Linux on x64, Linux on ARM and macOS; not for Windows on ARM. Captions from speech need a separate model download (250 MB).

**Status:** Very active; version 5.1.0, 25 December 2026. Rewritten in Rust for version 5. MIT.

**Tested:** December 2026 on Windows 10 with FFmpeg 9.1: a cut, vertical reframe, title, fades and loudness change in one command, confirmed with ffprobe. FFmpeg 5.0 was refused with upgrade instructions. Speech was not tested.

## Film Director

- Type: Skill + Claude plugin
- GitHub: https://github.com/memoryoffish/film-director-skill-plugin
- Tags: Blender, Audio
- Added: 2026-11-27

Filmmaking workflow for AI video models covering Blender spatial previsualization, shot planning, transitions, continuity, color matching, and layered sound design with Freesound recordings. An optional plugin adds a web shot viewer and replay-only ComfyUI workflows.

**Requires:** Generation uses your own paid API keys (Wan 3.0 on Alibaba Cloud, OpenAI for keyframe images). Python 3.10+ and FFmpeg, plus Blender 5.3 for previsualization.

## FilmCraft

- Type: Application + CLI + MCP server
- GitHub: https://github.com/storytold/filmcraft
- Tags: Animation, Visual Effects, Audio
- Added: 2026-12-23

Open-source non-linear video editor in Rust with multitrack editing, colour grading, keyframed effects, audio mixing, titles and captions, using its own codecs instead of FFmpeg. Exchanges timelines as FCP 7 XML, FCPXML, OpenTimelineIO, EDL and AAF. The interface, CLI and MCP server share one set of commands, so an agent can edit, grade and export.

**Limits:** Premiere Pro project files cannot be opened, and there is no VST, Audio Units or OpenFX support. The headless MCP server is not confined to folders: it can read and write wherever the user can.

**Requires:** Installers for Windows, macOS and Linux, plus a WebAssembly build. Windows and Linux are tested far less than macOS.

**Status:** Alpha. MIT or Apache-2.0.

## Higgsfield Video Engineer

- Type: Skill + WebGPU path tracer + example film
- GitHub: https://github.com/higgsfield-ai/higgsfield-video-engineer
- Tags: JavaScript, WebGPU, FFmpeg, Animation, Procedural Generation, Visual Effects, Audio
- Added: 2026-12-11

Agent skill for short films written as code: models, rigs, animation, cameras and lights are JavaScript modules, each frame a deterministic function of its number, rendered by the project's own offline WGSL path tracer in headless Chrome. The renderer has SAH BVHs, Sobol sampling with next-event estimation and multiple importance sampling, glass, fabric-sheen and translucent materials, fog and smoke volumes, depth of field, motion blur, an à-trous denoiser and AgX tone mapping; Three.js is not used. Includes a music beat-map analyser, synthesised sound effects, FFmpeg encoding and a complete 20-second example film; finished frames are kept as files, so renders resume and single frames can be redone.

**Limits:** The workflow uses generated concept images and music as references; the example's are not included, and it encodes with sound effects only. About 43 s per 1440×1080 frame on an M4 Max is maintainer-reported; the craft materials are approximations and the denoiser is spatial only.

**Requires:** Runs locally without an account; optional Runpod GPU rental needs a Runpod account. Node.js 22.12+, Chrome with a hardware WebGPU adapter and Bash.

**Status:** Four commits in October 2026, none since. MIT; example font under the SIL Open Font License.

## HyperFrames

- Type: Framework + skill collection
- GitHub: https://github.com/heygen-com/hyperframes
- Tags: CSS, HTML, HyperFrames, Animation, Reference Reconstruction
- Added: 2026-11-20

Creates editable videos from HTML, CSS, and media with deterministic rendering and an AI-assisted studio. Includes nine published agent skills, a registry of approximately 450 editable motion components, and a reference-video reconstruction workflow with frame-by-frame comparison.

**Requires:** The studio’s built-in agent requires a paid Pro plan, or your own Claude Code or Codex.

## iart Motion Skills

- Type: Skill collection
- GitHub: https://github.com/iart-ai/motion-skills
- Tags: WebGL, Animation, Typography, Procedural Generation, Data Visualization, Explainers
- Added: 2026-11-26

Collection of 56 motion-design skills covering typography, data visualization, explainers, procedural graphics, WebGL, and video workflows. Evaluate individual skills rather than installing the complete collection.

## Kilnframe

- Type: Video editor plugin + CLI + local motion graphics toolkit
- GitHub: https://github.com/erhanmeydan/kilnframe
- Tags: CSS, HTML, GSAP, HyperFrames, Animation, Audio
- Added: 2026-12-14

Panel for Premiere Pro (UXP), DaVinci Resolve Studio (Workflow Integration) and the open-source editor FilmCraft that transcribes the speech in a marked in/out range locally, has an AI model plan and write scenes as HTML, CSS and GSAP compositions in one of eleven styles or a described one, shows a still per scene to approve or redo with a note, renders them locally through HyperFrames, and places the video with synthesized sound effects on new tracks above the range. Also makes captions, pause cuts and music, and the pipeline runs as a command-line tool without an editor.

**Limits:** Inserts land as rendered video clips, not editable graphics; the HyperFrames project stays in the job folder. Music uses Google Lyria (about $0.08 a section, by the maintainer's figure) or ElevenLabs on your own key, as do narration and voice cloning. The panel shows a card, which can be turned off, for the maintainer's paid Kilnframe Desktop editor.

**Requires:** Premiere Pro 26.2+, DaVinci Resolve Studio 21.1+ (the free Resolve does not load plugins) or FilmCraft 0.14.0+, a GPU, and Windows 10/11 or an Apple-silicon Mac. Scenes are written by Claude Code, Codex or Grok Build on your own plan, by an API key, or by a local vision model in LM Studio or Ollama. The installer adds a tray app that starts at login and updates itself; the Windows installer is not code-signed.

**Status:** Version 0.7.1 (23 November 2026), one maintainer, most commits co-authored with Claude. Apache-2.0, with bundled FFmpeg under GPL and GSAP under its no-charge licence.

## Kinmotion

- Type: Skill + Canvas film renderer + CLI
- GitHub: https://github.com/chriskinmadelab/kinmotion
- Tags: JavaScript, Canvas, FFmpeg, Animation
- Added: 2026-12-28

Renders short films from a plain JavaScript function that draws each frame on a 2D canvas, on the local computer. Previews any interval, makes contact sheets and checks the finished MP4. A comparison page plays two versions side by side, steps through them frame by frame and loops the part that changed.

**Limits:** 2D Canvas only, whole-number frame rates and one mixed soundtrack per language.

**Requires:** Node.js 22.18+. FFmpeg is installed through npm on Windows x64 and separately elsewhere.

**Status:** Version 0.1.0, published 26 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10: after a change to one interval of a five-second film, sampled frames outside it were identical, and the comparison page worked in Chrome 159 and Firefox 162. A custom soundtrack was not tested.

## Lemo-Opuscar

- Type: Skill + procedural filmmaking toolkit
- GitHub: https://github.com/lemomo-ai/lemo-opuscar
- Tags: Canvas, Three.js, WebGL, Blender, Animation, Procedural Generation
- Added: 2026-11-29

Library of 99 code-driven film styles across 15 categories, with demonstration films and style-specific instructions for procedural animation, Three.js, Canvas, WebGL, and Blender.

**Limits:** Installer creates a shared directory outside individual projects.

**Requires:** Rendering can be computationally demanding.

## lottie-render

- Type: JavaScript library + CLI + self-hosted HTTP service
- GitHub: https://github.com/steven-panxd/lottie-render
- Tags: JavaScript, FFmpeg, Animation
- Added: 2026-12-04

Converts existing Lottie animations to MP4 through frame-by-frame Chromium rendering and FFmpeg encoding, with batch processing and configurable resolution and frame rate.

**Limits:** No audio or transparency in output, external asset requests are blocked, and frame-rate changes may alter duration unless resampling is selected.

**Requires:** Node.js 20+, Playwright Chromium, and FFmpeg.

## Make the Film

- Type: Skill
- GitHub: https://github.com/JamesDimachkie/make-the-film
- Tags: FFmpeg, Animation, Audio
- Added: 2026-12-01

Renderer-independent filmmaking workflow emphasizing early tests of uncertain visual effects, a complete low-resolution workprint with synchronized sound, motion and continuity inspection, and final video checks for decoding, duration, audio synchronization, and loudness.

**Limits:** Provides production guidance rather than a rendering engine.

**Requires:** FFmpeg and FFprobe.

## MakeMyClip Editor

- Type: Application + skill + CLI + MCP server
- GitHub: https://github.com/MakeMyClip/editor
- Tags: FFmpeg
- Added: 2026-11-27

Local non-destructive video editor with transcript-based editing, captions, silence and retake removal, reframing, and editable timeline exports for DaVinci Resolve, Premiere Pro, and Final Cut Pro.

**Limits:** Export fidelity not independently tested.

**Requires:** Uses FFmpeg and local Whisper.cpp transcription; requires Node.js 24+.

**Status:** Pre-1.0.

## Marble Drop MV

- Type: Skill + procedural video rendering toolkit
- GitHub: https://github.com/GordenSun/marble-drop-mv
- Tags: FFmpeg, Animation, Procedural Generation, Audio
- Added: 2026-12-04

Creates music-synchronized 3D marble-drop animations with procedural objects, editable JSON scene plans, browser previews, contact sheets, and local FFmpeg rendering. Optional Demucs processing supports vocal isolation.

**Limits:** Vocal timing is approximate. Documentation is predominantly Chinese.

**Requires:** Windows setup is documented.

## MatchCut Studio

- Type: Skill + HTML video studio + CLI renderer
- GitHub: https://github.com/vedantdhande04/matchcut-studio
- Tags: HTML, Canvas, Animation, Typography
- Added: 2026-12-29

Makes short vertical collage films with cut-out objects, large headlines and timed transitions, delivered as one offline HTML file that holds both the film and its editing desk. The desk shows layers, motion curves, script, audio mixer and timeline, and exports MP4 in the browser or from the command line.

**Limits:** Vertical 1080 × 1920 only, up to 90 seconds. Headlines, new scenes and scene timing are changed in the JSON project, followed by a rebuild. With a two-line headline, the small line above it can touch it.

**Requires:** Python 3.9+ to build. MP4 export needs desktop Chrome or Edge with H.264 and AAC, and Node.js 20+ from the command line.

**Status:** First released December 2026, v1.0.1. MIT; bundled fonts are OFL.

**Tested:** December 2026 on Windows 10 with Chrome 159: both samples and a small project of our own were built, and the 12-second sample exported with sound.

## Motion Director

- Type: Skill + rendering engine
- GitHub: https://github.com/hideewsj-maker/motion-skills
- Tags: CSS, HTML, GSAP, Animation, Audio
- Added: 2026-11-26

Generates 10–20-second animated videos with music from your own material, written as one HTML page with CSS and GSAP and rendered locally to MP4 without Remotion or a video-generation API.

**Requires:** Node.js 22+, Chrome, and FFmpeg. Longer full-film skills are sold separately, and the engine sends anonymous render telemetry unless disabled.

**Status:** Experimental alternative to existing motion-production workflows. The skill's licence forbids redistributing its files.

## Motion2Code

- Type: Skill collection
- GitHub: https://github.com/lovisdotio/motion2code
- Tags: SVG, GSAP, Animation, Reference Reconstruction
- Added: 2026-11-26

Reconstructs motion-design video as editable looping SVG and GSAP animation, with source-frame comparison and loop validation. Evaluate alongside reanimate and HyperFrames.

## Motionboard

- Type: Skill + Claude plugin + motion recipe library
- GitHub: https://github.com/krisyangdev/motionboard
- Tags: CSS, HTML, GSAP, HyperFrames, FFmpeg, Animation, Audio
- Added: 2026-12-12

Library of 120 launch-film shots (match cuts, logo and product reveals, kinetic type, transitions, retro effects), each recreated as an editable ten-second HyperFrames project in HTML, CSS and GSAP with a spec of beat times and easings, and linked to the commercial film moments it is modelled on. The agent swaps in the user's brand and interface while keeping the motion, renders MP4, ports the timeline to a website, or joins several shots into a launch film cut to the beat of bundled music.

**Limits:** Side-by-side comparisons with the original films are on the website only.

**Requires:** Node.js 22+, FFmpeg and network access at use time, since recipe sources, GSAP and fonts are downloaded.

**Status:** Single maintainer, refocused as Motionboard at the end of October 2026, with most commits co-authored by Claude. MIT, with CC BY 4.0 music that needs a credit line; five sample photographs carry no stated source or licence.

## motlab

- Type: Video rendering engine + CLI + skill collection + visual review studio
- GitHub: https://github.com/staryone/motlab
- Tags: JavaScript, Canvas, FFmpeg, Animation, Visual Effects, Audio
- Added: 2026-12-05

Deterministic Canvas-based video production with time-addressable scene rendering, frame-specific visual annotations, time-range feedback, project versions, WebCodecs encoding, and MP4 or transparent ProRes 4444 exports.

**Limits:** Published speed comparisons are maintainer-reported for a single composition, and rendering reliability remains untested.

**Requires:** Node.js 24+, Chromium, and FFmpeg; some workflows require Python or Blender.

## NaturalGaze

- Type: Python library + Blender integration + JSON CLI + skill
- GitHub: https://github.com/AdamPallus/NaturalGaze
- Tags: Python, Blender, Animation, Procedural Generation
- Added: 2026-12-19

Animates the eyes and head of a 3D character from where it should look: gaze stabilisation with VOR-like counter-rotation during head turns and movement, coordinated gaze shifts with saccades and a variable head contribution, head-free smooth pursuit with catch-up saccades, vergence between near and far targets, and optional strabismus. Can apply only the eye directions to keep an existing head performance. Bakes onto Blender rigs; other hosts pipe a JSON scene through the command line. The agent skill covers binding a rig and directing attention across cuts, and the model notes cite the eye-movement research behind each choice.

**Limits:** Vertical misalignment, ocular torsion, accommodation, lid rigging and microsaccades are outside the model, and it does not choose what to look at.

**Requires:** Python 3.10+ with no other dependencies; Blender for rig baking.

**Status:** Published 18 December 2026 as a single commit by one maintainer (v0.3.0). MIT.

**Tested:** December 2026 on Windows 10 with Python 3.13: the README example (481 poses, no problems reported) and all 56 unit tests passed. The Blender integration was not run.

## Nemo Kit

- Type: Blender add-on
- GitHub: https://github.com/mysteropodes/nemo-for-blender
- Tags: Blender, Animation
- Added: 2026-12-25

Turns Blender into a layer-based motion graphics tool in the manner of After Effects, with compositions, layers, text animated by letter, word or line, effects, JavaScript expressions and 2D drawing. Everything is stored as ordinary Blender objects and curves, so files also open and render without the add-on.

**Limits:** After Effects scripts (`.jsx`) are only partly supported. Code comments are in French.

**Requires:** Blender 5.2+ on Windows or Linux (64-bit Intel or AMD), or a Mac with Apple silicon.

**Status:** Version 0.8.1, published December 2026 by a single maintainer. GPL-3.0 or later.

**Tested:** December 2026 on Windows 10 with Blender 5.3.1: a scripted text animation rendered correctly, and one of its frames was rendered again with the add-on removed. The interface was not tested by hand.

## OpenFilm

- Type: Desktop application + video rendering framework + agent skills
- GitHub: https://github.com/openfilm/openfilm
- Tags: CSS, HTML, SVG, Canvas, Three.js, WebGL, Animation
- Added: 2026-12-03

Editable HTML-based film scenes with time-dependent frame rendering, native browser graphics, timeline editing, annotations, subtitles, colour grading, and manual adjustments stored separately from generated scene code.

**Limits:** Claude Max compatibility and editing round-trip reliability remain unverified.

**Requires:** Windows and macOS applications are documented. External media-generation services may incur costs.

## OpenMotion

- Type: Application + MCP server + skill collection
- GitHub: https://github.com/nexu-io/openmotion
- Tags: CSS, HTML, GSAP, HyperFrames, Animation, Reference Reconstruction
- Added: 2026-11-20

Open-source, agent-assisted motion-design studio for turning reference videos into editable motion graphics and exporting finished videos. Scenes are HTML, CSS, and GSAP compositions on a pinned HyperFrames engine, edited in the studio or by an agent through MCP (hosted or local), and HyperFrames projects can be imported.

**Requires:** Image, video, music, and voice generation is optional and billed to your own provider accounts; source installs need Node.js 22.18+, Chromium, and FFmpeg, and desktop apps are available for macOS and Windows.

## Opus Video Skills

- Type: Skill collection + procedural video rendering engines
- GitHub: https://github.com/tuzhechen2005/opus-video-skills
- Tags: Canvas, Three.js, FFmpeg, Animation, Typography, Procedural Generation, Generative Art, Audio
- Added: 2026-11-30

Two code-driven video workflows for painted watercolour and ink animation using p5.js and p5.brush, and kinetic typography, particles, Three.js scenes, and procedural audio. Includes reusable renderers, storyboards, examples, and frame checks.

**Requires:** Node.js, Chrome, and FFmpeg; painted rendering can be slow without GPU acceleration.

## OrenCut

- Type: Motion component library + skill
- GitHub: https://github.com/OrenFang/orencut
- Tags: Remotion, Animation
- Added: 2026-11-29

Collection of 33 silent motion-design clips built with Remotion, with a browser studio for adding titles, ZIP downloads, and in-browser MP4 export.

**Limits:** The original Remotion scenes open only with the maintainer's source assets. Predominantly Chinese documentation.

**Requires:** The studio and skill need no Remotion install.

**Status:** Third-party assets retain their own licensing conditions.

## OrkasVideoStudio

- Type: CLI + MCP server + skill collection + browser editor
- GitHub: https://github.com/Orkas-AI/Orkas-VideoStudio
- Tags: CSS, HTML, HyperFrames, FFmpeg, Animation, Audio
- Added: 2026-12-03

Agent-driven video production from existing footage and HTML/CSS motion graphics, with local transcription, editable scene timelines, captions, narration fitting, audio mixing and checked MP4 delivery, rendered through HyperFrames and FFmpeg; also built into the Orkas desktop app.

**Limits:** Every change re-renders the full video, and caption edits do not re-voice narration.

**Requires:** Editing, motion graphics, captions and transcription need no API keys; image, video and speech generation use your own provider accounts and ask before each paid request. Installs from source (Node.js 22+, pnpm, FFmpeg).

## Paper Vinyl

- Type: Skill + Three.js rendering toolkit
- GitHub: https://github.com/Rain-dust/paper-vinyl
- Tags: Three.js, Animation, Audio
- Added: 2026-11-29

Creates music-synchronized miniature worlds on rotating vinyl records with Three.js, unfolding terrain, buildings, and props as the record turns, with browser preview, frame sampling, and export of the film with sound.

**Limits:** Predominantly Chinese documentation.

**Requires:** Python 3.10+, Chromium with WebGL 2, and FFmpeg with FFprobe.

## raea

- Type: Rendering engine + CLI + MCP server + skill
- GitHub: https://github.com/shinyobjectz/raea
- Tags: TypeScript, Three.js, WebGPU, Animation, Games
- Added: 2026-11-29

Makes videos, motion graphics, 3D scenes and browser games from TypeScript code, written with Solid and Three.js and rendered on your own graphics card. One scene can be rendered in several versions and sizes at once, checked for faults, and reviewed in the browser. An optional ray-traced mode gives more realistic light and removes noise.

**Limits:** Version 0.3 is a complete rewrite: projects made for the earlier React version do not run, and the desktop application, Blender import and playable-ad export exist only in 0.2. Ray tracing is slow without a recent graphics card, and on Linux it does not yet use NVIDIA cards.

**Requires:** Windows 10 or 11, a Mac with Apple silicon, or 64-bit Linux. Cloud and paid AI models are optional and need your own keys.

**Status:** Developed since October 2026, v0.3.1. FSL-1.1: free to use, also commercially, but not to build a competing product; each version becomes Apache 2.0 after two years.

**Tested:** December 2026 on Windows 10 with an older NVIDIA MX450: a sample film of 96 frames took about four and a half seconds after the first start, and four versions of our own scene took twelve. Ray tracing worked at about five seconds per frame. The review page was not tested.

## reelreader

- Type: Skill + JavaScript CLI + agent plugins
- GitHub: https://github.com/jstevoh/reelreader
- Tags: FFmpeg, Audio
- Added: 2026-12-07

Local video analysis with contact sheets, slit-scan timelines, hard-cut and dissolve detection, camera-move, colour, palette and composition measurements, editing pace and cuts on the beat, frame-cadence faults, speech, music and loudness analysis, and comparison against a reference or an earlier version. Optional TransNet V2 cut detection runs in JavaScript and WebAssembly with 30 MB of MIT weights downloaded on first use. The agent describes content from the sheets.

**Limits:** The report card is calibrated on two liquid light shows and is not a quality score.

**Requires:** Small face-detection models download on the first run unless disabled. Node.js 20+ and FFmpeg; links need yt-dlp, YouTube refuses cloud and datacenter connections, and Vimeo is not supported. No paid API.

**Status:** Early-stage single-maintainer project.

## Remotion Skills

- Type: Skill collection
- GitHub: https://github.com/remotion-dev/skills
- Tags: Remotion, React, Animation, Audio
- Added: 2026-11-20

Official agent skills for React-based video production, including compositions, animation, captions, audio, previews, and rendering.

**Status:** Remotion requires a paid company licence for for-profit organisations with more than three employees.

## Riffsheet

- Type: Skill + local Python video-analysis toolkit
- GitHub: https://github.com/riffkit/riffsheet
- Tags: Python, Audio
- Added: 2026-11-30

Analyzes short videos through shot-boundary detection, editing rhythm, caption and speech timing, audio measurements, and visual and narrative interpretation.

**Limits:** Distinguish measured properties from subjective interpretation.

**Requires:** Python 3.9+ and FFmpeg 7+; optional local faster-whisper for transcription.

## riso-windowseat

- Type: Skill collection + procedural risograph films + rendering toolkit
- GitHub: https://github.com/sevenevesai/riso-windowseat
- Tags: JavaScript, HTML, Canvas, FFmpeg, Animation, Illustration, Procedural Generation, Generative Art, Audio
- Added: 2026-12-10

Nine procedural risograph films and three print series, each a single HTML file drawn in Canvas 2D with a Web Audio score and no libraries, fonts or network requests; sampled scores embed their recordings, so some files run to several megabytes. Three Claude Code skills, craft notes and interactive studies cover simulated ink plates with halftone screens, misregistration and knockouts, procedural drawing, seekable deterministic animation and scoring synchronised to the picture. A Node.js toolkit drives Chromium and Firefox through Playwright to check frame determinism, measure loudness and encode MP4s with FFmpeg.

**Limits:** The skills and tools assume this repository's layout.

**Status:** MIT, except Window Seat's CC BY 3.0 piano recordings and Eclosion's CC BY-SA 4.0 wing geometry. Single-maintainer project completed in October 2026.

## Shaderera

- Type: TypeScript video toolkit + CLI + MCP server
- GitHub: https://github.com/shaderera/shaderera
- Tags: TypeScript, Canvas, Three.js, WebGPU, FFmpeg, Animation
- Added: 2026-12-24

Makes video from code in which a film is a function from time to a frame, drawn with Canvas 2D, Three.js, raw WebGPU, a DOM page or footage. Before rendering it draws the same moments in two orders and compares pixels, naming the time at which a film depends on earlier frames or on chance. Renders H.264 or ProRes through FFmpeg, produces stills and contact sheets for an agent to inspect, reviews text fit, blank frames and safe areas, and prepares delivery versions per placement.

**Limits:** Large install, about 700 MB of packages. The local studio page sends usage counts unless telemetry is turned off. Sharing uses the maintainers' hosted service and is optional.

**Requires:** Node.js 24+ and FFmpeg; Chrome for DOM pages and in-page WebGPU.

**Status:** Developed since October 2026, version 0.6. MIT; the name and logo are trademarks.

**Tested:** December 2026 on Windows 10 with a Canvas 2D film: the check passed a deterministic version and failed two broken ones, and two renders were byte-identical. Three.js, DOM and delivery were not run.

## ShotDepth

- Type: 3D application + Python CLI + MCP server
- GitHub: https://github.com/MlTt-Z/ShotDepth
- Added: 2026-11-29

Local 3D cinematic previsualization for scene composition and camera placement; exports depth maps, object masks, camera geometry, and animated control sequences for ComfyUI.

**Limits:** Early experiments demonstrate composition adherence, not general video-quality improvements; does not generate video itself.

**Requires:** Portable Windows x64 build available.

## Stageshow

- Type: Skill
- GitHub: https://github.com/benjitaylor/skills
- Tags: React, Animation, Illustration
- Added: 2026-11-26

Creates stylized product-interface illustrations and animated feature demonstrations with reusable React-based compositions, cursor animation, examples, and recording tools.

## Stickman Video Director

- Type: Skill + rendering toolkit
- GitHub: https://github.com/doorlessai/stickman-video-director
- Tags: Animation, Illustration, Explainers
- Added: 2026-11-27

Produces illustrated narrative and explanatory videos with storyboard approval, local code rendering, per-shot caching, targeted revisions, narration, and captions.

**Requires:** Demonstrated workflows depend on image-generation and voice tools.

## TiXL

- Type: Desktop application + realtime motion graphics toolkit
- GitHub: https://github.com/tixl3d/tixl
- Tags: Shaders, Animation, Procedural Generation, Visual Effects, Audio
- Added: 2026-12-11

Open-source node-based tool, formerly Tooll3, for realtime motion graphics and audio-reactive visuals, combining procedural operator graphs, keyframe timelines, HLSL fragment and compute shaders, physically based rendering, MIDI, OSC and video input, and C# operators, with export as standalone executables.

**Requires:** Version 4.4 (December 2026) renders through Vulkan and runs natively on Linux (x86-64, preview) and Apple Silicon macOS 14+ (early preview); Windows 10/11 remains the main platform, and geometry shaders, Spout, screen capture, H.264 export and executable export are missing or partial elsewhere.

**Status:** MIT; one bundled example font is free for personal use only, NDI needs a separately installed runtime, and the Ableton Link extension is GPL-2.0.

## True Story Video

- Type: Skill + Python media checkers
- GitHub: https://github.com/EH-bitcoin/true-story-video
- Tags: FFmpeg, Explainers
- Added: 2026-12-11

Agent workflow for short factual films built on primary sources: open on a question the picture answers, record the locator, reuse terms and credit for each pivotal shot, write a timed treatment pairing narration with its source, label reconstructions when they first appear, and deliver the MP4 beside an editable ZIP with a clean picture, mix and stems, SRT captions, shot list, sources, credits and an assembly guide. Two Python scripts use FFmpeg to fully decode a film, check size, duration, frame cadence, audio timestamp gaps and SRT timing, extract marked review frames, and test an edit ZIP against its master (the master's SHA-256, ZIP integrity, required files, matching picture timing and the length and non-silence of each audio layer).

**Limits:** Sourcing, labelling and rights are instructions, not checks, and the scripts do not judge facts or whether stems match the mix. Includes no renderer or voice; the showcase films use ElevenLabs narration and one AI-generated close-up.

**Requires:** Python 3.8+ and FFmpeg; tests run on Windows, macOS and Linux.

**Status:** MIT; example films include CC BY and NASA images credited in their source notes. Single-maintainer project first released December 2026.

## UI Perspective Shots

- Type: Skill + JavaScript rendering toolkit
- GitHub: https://github.com/pritamux/ui-perspective-shots
- Tags: CSS, HTML, Animation, Visual Effects
- Added: 2026-11-30

Creates cinematic stills and videos from existing web interfaces using their HTML, CSS, and fonts, with perspective transforms, camera motion, lighting, depth of field, and deterministic rendering. Includes reference-motion measurement and H.264 export. Avoid capturing sensitive client data.

**Requires:** Node.js 18+, Chrome, Playwright, Python, and FFmpeg.

## ultrafast

- Type: GPU rendering engine + CLI + MCP server + skill
- GitHub: https://github.com/ultrafastmov/ultrafast
- Tags: Shaders, Animation, Typography, Visual Effects
- Added: 2026-12-01

Local code-driven video engine compiling editable JSON scene documents into Metal or Vulkan GPU operations without a browser renderer. Supports shaders, 3D geometry, animated typography, footage, compositing, and frame inspection.

**Limits:** Published rendering benchmarks are hardware-specific.

**Requires:** A compatible GPU. Native installation is documented for Apple silicon and Linux.

## v2

- Type: CLI + local video review interface
- GitHub: https://github.com/agentnativeinc/v2
- Added: 2026-11-29

Version management for agent-produced videos, preserving prompts, source, assets, and rendered outputs with side-by-side comparisons and timestamped feedback.

**Requires:** Git and FFmpeg; native Windows support is not established. Online sharing is optional.

## Video Explainer

- Type: Skill + rendering pipeline
- GitHub: https://github.com/petergyang/video-explainer
- Tags: Three.js, HyperFrames, Animation, Illustration, Audio, Explainers
- Added: 2026-11-27

Creates narrated explainer videos from documents, websites, and codebases using HyperFrames, motion, illustration, and Three.js rendering engines, frame-level review, and automated quality checks. Voice-over is optional: local Kokoro, Gemini TTS with a billed API key, your own recording, or none; music and sound effects are synthesized locally or made with Gemini Lyria.

**Requires:** Node.js 22+, Python 3.10+, and FFmpeg; multi-agent review may be resource-intensive.

## Video Shotcraft

- Type: Skill
- GitHub: https://github.com/Vincentwei1021/video-shotcraft
- Tags: Remotion, React, Animation, Audio
- Added: 2026-11-20

Guides creation of cinematic, editable Remotion product videos using shot recipes, motion previews, beat synchronization, and sound design.

**Status:** Remotion requires a paid company licence for for-profit organisations with more than three employees.

## Video Talkcraft

- Type: Skill + Remotion toolkit + timeline editor
- GitHub: https://github.com/Vincentwei1021/video-talkcraft
- Tags: Remotion, React, Animation, Audio, Explainers
- Added: 2026-11-30

Narration-driven explanatory video production with motion recipes, word-level audio synchronization, camera choreography, selective shot rendering, frozen-frame detection, and contact sheets. Works from a finished voice-over (any TTS or recording), with optional Fish Audio generation through an API key.

**Requires:** Node.js, Python, FFmpeg, and speech-alignment dependencies.

**Status:** PolyForm Noncommercial licence: commercial use of the tool needs the author's permission. Remotion requires a paid company licence for for-profit organisations with more than three employees.

## Vork

- Type: GPU rendering engine + CLI + skill
- GitHub: https://github.com/voyager-so/vork
- Tags: Shaders, Animation, Visual Effects
- Added: 2026-12-04

Rust-based Vulkan and Metal rendering engine for editable JSON scenes, particles, path tracing, typography, footage compositing, and GPU previews.

**Limits:** Published performance comparisons use differing rendering settings and remain independently unverified.

**Requires:** Native Windows support is documented for compatible NVIDIA GPUs.

**Status:** Source-available and free during the research preview.
