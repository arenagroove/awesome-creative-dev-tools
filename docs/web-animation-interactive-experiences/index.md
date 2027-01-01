# Web Animation & Interactive Experiences

> 54 web animation & interactive experiences resources for creative developers, each checked against its source: Agentic Gamedev Skills, Animation Handbook, Animation Principles, Animaxxing Skills, Aura Clash UI, Awesome Gamedev Agent Skills and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 519 resources, updated 2027-01-01. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/web-animation-interactive-experiences/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## Agentic Gamedev Skills

- Type: Skill collection + game development and verification resources
- GitHub: https://github.com/abagames/agentic-gamedev-skills
- Tags: Animation, Audio, Games, Testing
- Added: 2026-12-05

37 skills covering game concepts, procedural audio, visual feedback, interaction quality, and gameplay verification. Game-feel guidance separates visual deformation from collision geometry and preserves input responsiveness; balance workflows combine reproducible telemetry with human playtesting.

**Limits:** Effectiveness remains independently unverified.

**Requires:** Some skills target Godot or crisp-game-lib.

## Animation Handbook

- Type: Interactive reference library + reusable source code
- GitHub: https://github.com/matinmonshizadeh/animation-handbook
- Tags: JavaScript, CSS, HTML, Animation, Typography, Visual Effects
- Added: 2026-12-05

Collection of 176 interactive animation techniques implemented in native HTML, CSS, and JavaScript, with adjustable parameters, implementation explanations, and reusable examples. Covers scroll effects, typography, transitions, micro-interactions, backgrounds, and 3D effects.

**Limits:** Browser compatibility, accessibility, and performance require individual checks.

**Requires:** No mandatory framework or build process.

## Animation Principles

- Type: Skill collection
- GitHub: https://github.com/dylantarre/animation-principles
- Tags: Animation
- Added: 2026-11-29

Applies the twelve classical animation principles to code-driven motion, including anticipation, arcs, timing, weight, follow-through, and overlapping action. Version 2 adds six skills for web, mobile, video and game motion. One of them, `motion-audit`, plays a web animation frame by frame and reports how far, how long and how evenly things move, and whether reduced motion is respected.

**Limits:** Guidance and checking rather than a rendering engine.

**Requires:** Node.js 22+ and Chrome or Chromium for `motion-audit`.

**Status:** Version 2.0.0, 31 December 2026; the 144 earlier skills are still included. MIT.

**Tested:** December 2026 on Windows 10: `motion-audit` measured a sliding menu correctly, and reported its constant speed and that it ignored reduced motion. The other skills were not run.

## Animaxxing Skills

- Type: Skill collection
- GitHub: https://github.com/johnpolacek/animaxxing-skills
- Tags: TypeScript, WebGL, GSAP, Animation
- Added: 2026-12-23

GSAP skills for the parts of page animation that tend to break: the state before first paint, exits and page transitions, back and forward navigation, a script that fails to load, reduced motion and cleanup. There are versions for plain HTML sites, Next.js, Astro, SvelteKit, Nuxt, React Router and TanStack Router, alongside framework-free TypeScript recipes for text, scroll, layout and hover effects, and WebGL image effects built on OGL.

**Limits:** Meant to sit on top of the official GSAP Skills, which cover the GSAP API. The style skill carries the author's own art direction.

**Status:** Single maintainer; last updated October 2026. MIT. Browser tests are kept in a separate repository.

## Aura Clash UI

- Type: JavaScript library + Web Components
- GitHub: https://github.com/finktheartist/aura-clash-ui
- Tags: JavaScript, Web Components, WebGL, Shaders, Animation, Visual Effects
- Added: 2026-11-30

Twelve native Web Components with real-time WebGL2 shader and particle effects inspired by fighting games, distributed as individual ES modules without runtime dependencies or a mandatory build process.

**Limits:** GPU performance and accessibility require testing.

## Awesome Gamedev Agent Skills

- Type: Skill collection
- GitHub: https://github.com/gamedev-skills/awesome-gamedev-agent-skills
- Tags: Three.js, Procedural Generation, Physics, Games, Performance
- Added: 2026-11-26

79 engine-specific and general game-development skills with a router, for Godot, Unity, Unreal, Roblox, Three.js, Phaser, and other engines, covering procedural generation, physics, collisions, asset pipelines, and performance; select relevant skills rather than installing the entire collection.

## Bloub

- Type: JavaScript library + framework components
- GitHub: https://github.com/meowsora/bloub
- Tags: JavaScript, SVG, Animation
- Added: 2026-12-25

Animated SVG characters for chat assistants and interface states, in a flat style and a furry "plush" style. Fourteen shapes take any colour and an expression, follow the pointer, and change state for thinking, alerts or notifications. Works from plain HTML attributes or JavaScript, with packages for React, Vue, Solid and Svelte, and can render on the server.

**Limits:** Version 3 is a release candidate. Plush characters use bundled image textures that have to be served with the page.

**Status:** Published December 2026 (3.0.0-rc.2). MIT.

**Tested:** December 2026 in Chrome 159 and Firefox 162 on Windows 10, with the plain JavaScript package on an HTML page. The framework packages were not tested.

## Canvas UI

- Type: Component collection + MCP server
- GitHub: https://github.com/DavidHDev/canvas-ui
- Tags: JavaScript, TypeScript, Three.js, WebGL, WebGPU, Shaders, React, Animation, Visual Effects
- Added: 2026-12-30

About 40 visual effects for websites, such as rain, liquid, cloth, glass and chrome objects. Many run over live HTML, so text and links under the effect keep working. Each comes as source code for React, Vue, Svelte, Solid, Preact or plain JavaScript, in WebGL and WebGPU versions.

**Limits:** Effects over live HTML need HTML-in-canvas, on by default from Chrome 157. Other browsers show a simpler overlay or plain HTML.

**Requires:** Installed with the shadcn CLI or copied by hand. Object effects need Three.js.

**Status:** Developed since July 2026. MIT with Commons Clause: free in commercial projects, but the components may not be sold or redistributed.

**Tested:** December 2026 on Windows 10: the plain JavaScript rain and liquid effects ran over a test page in Chrome 159. In an older Chromium the rain was only flat grey shapes.

## CharAI

- Type: JavaScript animation engine + Web Component + skill
- GitHub: https://github.com/riponcm/CharAI
- Tags: JavaScript, SVG, Web Components, Animation, Illustration
- Added: 2026-12-15

2D character animation engine in which a person or animal is a small data file on a skeletal rig and a `.char` script directs it: walks and runs with moods, gestures, speech with lip sync, hugs and other two-character actions, props, and hair and cloth that settle after movement. New actions are short key-pose files. Seeking is deterministic, and checkers catch script, skin and action errors. Renders in a page through the `<char-stage>` Web Component, or to MP4, transparent WebM, ProRes, PNG frames or animated SVG. On Windows, a tool makes a voice track with system speech.

**Limits:** Side view only, characters only (no scenery or 3D). The Remotion, HyperFrames and GSAP snippets are untested. Token and time savings are single runs reported by the maintainer, including one comparison it lost.

**Requires:** Node.js 18+. Chrome or Edge to render frames, and FFmpeg for MP4.

**Status:** Single maintainer since 25 November 2026 (v1.1.0, 14 December). Apache-2.0.

## COBE

- Type: JavaScript library
- GitHub: https://github.com/shuding/cobe
- Tags: JavaScript, CSS, WebGL, Animation, Data Visualization, Maps
- Added: 2026-12-12

Dependency-free WebGL globe with a dotted world map, markers and arcs between coordinates, and a flatten value that unrolls it into a flat map. Each marker and arc can expose a CSS anchor and a visibility variable, so HTML labels follow it and hide behind the globe; this needs CSS Anchor Positioning (Chrome and Edge 125+, Firefox 147+, Safari 26+), with no built-in fallback. Motion comes from your own animation loop updating rotation, arc progress or flatten. About 7 KB gzipped.

**Limits:** The README's quick start still shows the onRender callback removed in version 2. The land map is a fixed low-resolution texture, with no country shapes or GeoJSON.

**Requires:** WebGL 2 with a WebGL 1 fallback.

**Status:** Single main maintainer since 2021. MIT, with the land texture credited to a CC BY-SA/GFDL Wikimedia Commons map.

## Dolly

- Type: CSS library
- GitHub: https://github.com/eakbulut/dolly
- Tags: CSS, Animation
- Added: 2026-12-24

Scroll animations in plain CSS, without JavaScript: 34 camera-style moves and 13 exits, each set with one `data-dolly` attribute and tuned with custom properties. Runs on native scroll and view timelines. Content is hidden only inside keyframes, so a browser without scroll timelines, or a visitor who prefers reduced motion, sees the whole page.

**Requires:** By its documentation, Chrome or Edge 115+, Safari 26+ or Firefox 159+ for the motion.

**Status:** Version 0.4.1; last updated in October 2026. MIT.

**Tested:** December 2026 in Chrome 159: the moves page ran on native view and scroll timelines. Firefox and Safari were not tested.

## Dragology

- Type: TypeScript library + interactive demo gallery
- GitHub: https://github.com/declarative-dragging/dragology
- Tags: TypeScript, SVG, React, Interface Design
- Added: 2026-12-10

Research library for declarative drag-and-drop in SVG: an interface is a React function from state to SVG, and each draggable element declares the states it can move between; the library interpolates the rendering during the drag, snaps on drop and animates transitions, with operators for discrete choices, continuous parameters solved by numerical optimisation, snapping, drop targets and chaining. Over 100 demos range from sliders and reorderable lists to knots, permutations and diagrams that prove by dragging. Accompanies the UIST 2026 paper "Declarative Dragging".

**Limits:** Documentation is limited to the paper, the demos and a guide the maintainers say is LLM-written.

**Requires:** React 18 or 19.

**Status:** Pre-1.0.

## Effect Atlas

- Type: Interactive reference library + reusable source code
- Website: https://effectatlas.com/
- Tags: JavaScript, CSS, HTML, Animation, Visual Effects
- Added: 2026-12-02

Library of interactive web motion examples with implementation code and agent-oriented reproduction instructions, covering cursor interactions, scroll transitions, image distortion, typography, masking, and galleries.

**Status:** Source-available rather than open source; commercial client use is permitted subject to license conditions, including copyright notices and restrictions on standalone resale or substantial mirroring.

## Emil Kowalski Design Engineering Skills

- Type: Skill collection
- GitHub: https://github.com/emilkowalski/skills
- Tags: Animation, Interface Design, Performance
- Added: 2026-11-29

Focused design-engineering guidance for reviewing, improving, removing, and choreographing animations, diagnosing animation performance, and handling gestures. Select framework-independent guidance where appropriate.

## Eteru ThreeJS VFX

- Type: Browser editor + Three.js effects library + MCP server
- GitHub: https://github.com/SunneV/Eteru-ThreeJS-VFX
- Tags: JavaScript, Three.js, WebGL, Shaders, Animation, Visual Effects, Games
- Added: 2026-12-25

Browser studio with several thousand procedural effect presets for Three.js: fire, water, magic, impacts and weather. Seeds, colours, timing and camera can be changed, and an effect exports as a live Three.js module, a GIF, WebM or sprite sheet, or a pre-rendered flipbook for Godot, Unity, Unreal or Bevy. A local MCP server lets an agent find, edit and export effects.

**Limits:** Many presets are variations of the same effect. An exported Three.js module is about 1.2 MB. Heavier effects can be slow on integrated graphics. The game-engine exports are baked pictures, not live 3D. The hosted studio counts visits.

**Requires:** WebGL 2; Three.js r187 for exported modules; Node.js 20+ for the MCP server.

**Status:** Published 17 December 2026 by a single maintainer. Apache-2.0; some sounds in the bundled game come from Stable Audio models under the Stability Community License.

**Tested:** December 2026 on Windows 10: three effects exported through the MCP server ran in Chrome 159 and Firefox 162. The game-engine exports were not tested.

## Explanatory Animations

- Type: Skill + Claude plugin
- GitHub: https://github.com/NightZpy/explanatory-animations-skill
- Tags: HTML, SVG, Animation, Explainers
- Added: 2026-11-21

Creates standalone interactive HTML explainers using Anime.js and SVG, with playback and export workflows; documents 16 animation patterns, six with runnable reference implementations.

## Fibril Motion

- Type: TypeScript library + browser studio + skill
- GitHub: https://github.com/pradeepxkapoor/fibril-motion
- Tags: TypeScript, SVG, WebGL, Animation, Visual Effects
- Added: 2026-12-27

Draws glowing threads that move like liquid: waves, ribbons and sculptures, or any SVG path as a logo, loader or progress ring. Eighteen presets can be tuned in the browser studio and copied as code, and the threads react to the pointer or to a value such as progress or sound level.

**Limits:** Made for dark backgrounds; threads look pale on light ones. The Canvas 2D fallback lacks some lighting.

**Requires:** A browser with WebGL 2 for the full effect.

**Status:** Version 0.1.0, published 20 December 2026 by a single maintainer, without updates since. MIT, no runtime dependencies.

**Tested:** December 2026 on Windows 10: a custom monogram, a progress ring and a wave ran together at 60 fps in Chrome 159 and Firefox 162.

## GameFactory-3A

- Type: Skill collection + asset-generation framework + engine adapters
- GitHub: https://github.com/OpenDCAI/GameFactory-3A
- Tags: Three.js, Blender, Animation, Games
- Added: 2026-12-03

Research-oriented game production framework covering asset generation, rigging, animation, audio, cinematics, mechanics, and quality assessment, with guidance for Unity, Unreal, Godot, and Three.js.

**Limits:** Best evaluated as a reference for individual production techniques.

**Requires:** Full workflows may require multiple models, GPU resources, external APIs, and substantial agent usage.

## Gesture Lab

- Type: Browser application + technical implementation references
- GitHub: https://github.com/0xrichardlu/gesture-lab
- Tags: TypeScript, Three.js, WebGL, Shaders, Animation, Procedural Generation, Visual Effects, Physics
- Added: 2026-12-13

Seven webcam experiments that react to the hands and body in the browser: water, fireflies, a growing garden, ink, sand, shadow puppets and an orbiting particle field. MediaPipe hand landmarks and person segmentation run locally in Web Workers, smoothed with a One-Euro filter and short velocity extrapolation, and classified into a few gestures. Effects are Three.js WebGL passes with GLSL shaders and physically inspired approximations: a height-field wave equation refracting the video with stylised caustics, boids with Kuramoto flash synchronisation, spring-skeleton vines in a wind field, stable fluids with Beer–Lambert pigment mixing and a gravity step. Each effect is one TypeScript file written against the app's own stage and hand interface, with a template for new ones. A no-camera mode uses the mouse or touch.

**Limits:** Moving an effect to another project needs adaptation. Recorded clips carry a watermark link.

**Requires:** The camera feed is not uploaded. Best in desktop Chrome or Edge.

**Status:** The Apache-2.0 models are served with the app. Single maintainer since December 2026, no releases. MIT.

## GSAP Skills

- Type: Skill collection
- GitHub: https://github.com/greensock/gsap-skills
- Tags: JavaScript, GSAP, Animation
- Added: 2026-11-20

Official guidance for building JavaScript animations with GSAP, including timelines, easing, ScrollTrigger, and plugins.

## img-auto-parallax

- Type: Web Component + TypeScript library
- GitHub: https://github.com/made-in-common/img-auto-parallax
- Tags: TypeScript, Web Components, WebGPU, Animation, Visual Effects
- Added: 2026-12-02

Framework-independent image-depth parallax component using local depth estimation, pointer and gyroscope interaction, configurable focus blur and motion, and cached or precomputed depth maps.

**Limits:** Estimated depth is not reconstructed 3D geometry, and device performance requires testing.

**Requires:** Model downloads range from 5 to 67 MB; advanced browser capabilities require a secure context.

## Isometric Game Agent Skills

- Type: Skill collection + Canvas2D toolkit
- GitHub: https://github.com/0xheycat/isometric-game-skills
- Tags: Canvas, Procedural Generation, Isometric, Games
- Added: 2026-11-26

Creates isometric interactive environments with procedural terrain, tilemaps, sprite atlases, depth sorting, occlusion, pathfinding, and camera controls; includes a dependency-free renderer and tested grid utilities.

## Line Art Animation

- Type: Skill + TypeScript library
- GitHub: https://github.com/JDhruv14/line-art-animation
- Tags: TypeScript, SVG, Animation, Illustration, Procedural Generation
- Added: 2026-11-21

Creates interactive SVG line-art scenes with procedural walking, pointer reactions, and day/night transitions; uses framework-independent TypeScript modules and includes deterministic frame capture.

**Requires:** Example tooling requires Node.js 22.18+.

## liquidfun3-wasm

- Type: JavaScript library (WebAssembly)
- GitHub: https://github.com/Birch-san/box2d3-wasm/tree/liquidfun/box2d3-wasm
- Tags: JavaScript, Physics, Games
- Added: 2026-12-13

Box2D v3 compiled to WebAssembly for browsers and Node.js, with a particle system that re-implements Google's LiquidFun for Box2D v3: water, viscous, elastic, powder, tensile and colour-mixing particles, rigid and solid particle groups, and two additions of its own, gum (bonds that stretch, snap and re-form) and adhesive mud. Particle positions, colours and contacts are zero-copy typed arrays for WebGL or Canvas drawing, and the particle step is deterministic across thread counts.

**Requires:** The threaded SIMD build needs cross-origin isolation headers; a compatibility build does not.

**Status:** Built on the maintainer's established box2d3-wasm; the particle version was first published in December 2026 (0.1.x), developed largely with Claude, and its author does not vouch for production readiness. MIT.

## Maneki VFX

- Type: Godot add-on + agent skill + procedural graphics engine
- GitHub: https://github.com/francosae/maneki-vfx
- Tags: Shaders, Animation, Procedural Generation, Visual Effects, Games
- Added: 2026-12-01

Procedural visual-effects toolkit for Godot with JSON-defined effect layers, timelines, and material nodes compiled into shaders. Includes 63 examples and 12 visual styles for particles, smoke, fire, lightning, and environmental effects.

**Limits:** Effects are not directly portable to Three.js.

**Requires:** Godot 4.7+, a GPU, and a POSIX-compatible shell.

## microinteractions.dev

- Type: Interactive reference + component registry + skill
- GitHub: https://github.com/juandinella/microinteractions.dev
- Tags: JavaScript, CSS, Web Components, React, Animation, Interface Design
- Added: 2026-12-23

Fourteen studies of small interface interactions, among them hold to confirm, tab indicator, edge-aware tooltip, drag to reorder and resize handle. Each has a live demo with an inspector, its timing, an article, and a written specification of behaviour, accessibility and what to avoid. The source comes as plain CSS and JavaScript custom elements, as a Tailwind version, and as a React component installed through the shadcn CLI. The skill helps an agent copy, adapt or only consult a study.

**Limits:** The plain version is copied from each study's page; only the React version has an installer. The skill reads the studies from the website.

**Requires:** React, Tailwind CSS 4 and shadcn for the installer; nothing for the plain version.

**Status:** First published in October 2026; one maintainer, last commit 12 December 2026. MIT.

**Tested:** December 2026 on Windows 10 in Chrome 159 and Firefox 162: hold to confirm on the live site fired once after a full hold by mouse or Space, and not after an early release or sliding off. The other studies were not tested.

## motiscope

- Type: Skill collection + Claude plugin + Python CLI
- GitHub: https://github.com/KumarSashank/motiscope
- Tags: Python, CSS, GSAP, FFmpeg, Animation, Reference Reconstruction
- Added: 2026-12-23

Measures the timing of an animation in a screen recording and hands it to an agent to rebuild in GSAP, CSS, Framer Motion or Lottie. FFmpeg and standard-library Python turn the change between frames into a motion curve, from which it reads holds, move lengths, easing, stagger and loops, and picks the frames worth looking at. The agent identifies what moves; the script supplies when and how fast.

**Limits:** Easing is the nearest of seven standard curves, plus spring and back, so custom curves are approximated. Strong ease-outs read shorter than they are, and very brief jumps are not reported. On Windows the FFmpeg pass for scene cuts and freezes fails without a message.

**Requires:** Python 3 and FFmpeg. A Gemini key is optional, for generated images.

**Status:** Published in July 2026; no commits since 28 July. One maintainer. MIT.

**Tested:** December 2026 on Windows 10 with eight generated clips: linear, ease-out and ease-in-out were identified exactly, custom curves approximately, and move lengths came out 2 to 21 % short. Rebuilding code was not tested.

## OpenGame

- Type: Application + skill collection + MCP server
- GitHub: https://github.com/nexu-io/opengame
- Tags: HTML, Three.js, Games, Testing
- Added: 2026-11-29

Local agent-assisted browser-game creation and testing environment with editable HTML5/Three.js templates, development handbooks, automated playtesting, and playable HTML exports.

**Requires:** Node.js 22.18+, Git, and Git LFS; some generative asset workflows require external API keys.

## Papermorph

- Type: Skill
- GitHub: https://github.com/DozenTwelve/Papermorph
- Tags: Animation, Explainers
- Added: 2026-11-20

Adapts books or textbook material into animated, narrated, interactive web experiences, paper-puppet films, documentaries, and short vertical videos.

**Limits:** The maintainer reports about $10–18 of model usage for an illustrated physics chapter.

**Requires:** Narration uses free Edge TTS (online) or local Kokoro; ElevenLabs voices and AI-generated clips and sets are optional paid API steps. uv, FFmpeg, and Playwright browsers.

## Pixelcore

- Type: Skill + JavaScript graphics engine + rendering toolkit
- GitHub: https://github.com/xikhar/pixelcore
- Tags: JavaScript, WebGL, Animation, Procedural Generation, Pixel Art, Visual Effects, Games
- Added: 2026-12-05

Procedural pixel-art engine for animated environments and games using native JavaScript, WebGL2, and Web Audio, with computed lighting, material-aware surfaces, layered depth, parallax, atmosphere, deterministic frame capture, and standalone HTML exports.

**Limits:** Some gallery illustrations are AI-generated rather than engine renders; the complete agent workflow can be time-intensive.

**Requires:** Supporting scripts require Node.js 22+ and Chromium.

## PixiJS Skills

- Type: Skill collection
- GitHub: https://github.com/pixijs/pixijs-skills
- Tags: JavaScript, WebGL, WebGPU
- Added: 2026-12-14

Official agent skills for PixiJS v8, its 3D extension PixiJS 3D and PixiJS Sound, synced from each library's repository at release. The main skill routes the agent to topic files on application setup, the scene graph, sprites, graphics, text, assets, events, filters, custom rendering, performance and migration from v7, and lists mistakes that run without errors but draw the wrong thing. The 3D skill maps Three.js names to their PixiJS 3D equivalents.

**Limits:** Reference guidance only, without scripts or checks; for options it does not cover, the agent fetches the online API pages. PixiJS 3D is at 0.1.0 (November 2026).

**Status:** Maintained by the PixiJS team since April 2026; the sound skill was added in December 2026. MIT.

## PlayCanvas Web Components

- Type: Web Components library
- GitHub: https://github.com/playcanvas/web-components
- Tags: HTML, Web Components, WebGL, WebGPU
- Added: 2026-12-08

Declarative 3D for the browser: 33 custom HTML elements over the PlayCanvas engine for scenes, entities, cameras, lights, assets, materials, animation, sound, particles, 2D and 3D UI, physics and Gaussian splats, with WebXR support. Renders with WebGPU by default and falls back to WebGL2. Ships a Custom Elements Manifest with editor data and about 50 examples.

**Requires:** Works without a framework or build step through a CDN import map. The MIT PlayCanvas engine; physics needs the Ammo WebAssembly module, and more complex behaviour needs scripts.

**Status:** Pre-1.0; example models carry their own Creative Commons licences.

## PortalGL

- Type: TypeScript library + Three.js integration
- GitHub: https://github.com/joyco-studio/portalgl
- Tags: TypeScript, Three.js, WebGL, WebGPU
- Added: 2026-12-15

Keeps Three.js content aligned with elements in an ordinary HTML layout as the page scrolls. It tracks element boxes, positions a shared canvas, projects 3D objects and image planes onto their elements, clips them, and suspends views that are off screen. Your code keeps its own scenes, renderer and render loop. Views render on WebGPU with one canvas each, or on a shared WebGL2 canvas that composites overlapping views from per-view render targets. Fixed and sticky hosts and per-view post-processing are supported, and the core import tracks elements without Three.js. It is framework-independent and needs no React.

**Limits:** Each view on the WebGL2 path costs a render target's memory. Tracked objects must sit directly under an untransformed scene root. Its browser tests run in Chromium only.

**Requires:** Three.js r184+ as a peer for the Three.js integration.

**Status:** Six npm releases since 30 September 2026 (0.2.1, 7 December), from JOYCO Studio. ISC; it bundles JOYCO's Metri measurement library (ISC).

## Posy

- Type: TypeScript library + protocol specification
- GitHub: https://github.com/Ron81/posy
- Tags: TypeScript, Animation
- Added: 2026-12-26

Sends the live pose of a humanoid character over a network in very small packets: 115 bytes for an upper body with fingers and face. Every packet stands alone, so a lost one never damages the next. The example receiver smooths playback, continues the movement through short gaps and blends back in.

**Limits:** Transport only: no motion capture, animation or retargeting. The npm package only packs and unpacks; the smoothing receiver is example code to copy. Fast movement jumps visibly on poor connections.

**Requires:** Characters mapped to the VRM humanoid bones, and your own WebRTC or WebSocket connection.

**Status:** Version 1.5.0, November 2026, by a single maintainer. Apache-2.0.

**Tested:** December 2026 on Windows 10 with Node.js 24: all 73 tests passed and two motions were sent through simulated loss. Smooth at 1 % loss with 25 ms jitter; visible jumps in a run at 6 % with 90 ms.

## REA Games

- Type: Skill + behavioral verification toolkit
- GitHub: https://github.com/erkamyaman/rea-games
- Tags: JavaScript, Games, Reference Reconstruction, Testing
- Added: 2026-11-27

Reverse-engineers game rules and recorded behavior into specifications and reimplementations in JavaScript, Rust, or Godot, then compares internal state to identify mismatches.

**Limits:** Demonstrated on relatively simple games.

## reanimate

- Type: Skill
- GitHub: https://github.com/NiazMorshed2007/reanimate
- Tags: Animation, Reference Reconstruction
- Added: 2026-11-20

Records a browser animation, recreates its motion in code, and compares the result frame by frame.

## Reference to Game

- Type: Skill + Python toolkit + Three.js examples
- GitHub: https://github.com/gokayfem/reference-to-game
- Tags: Three.js, Games, Reference Reconstruction
- Added: 2026-11-29

Guides development of playable games from visual references, with four runnable Three.js examples, source assets, and visual comparisons.

**Limits:** Not automatic image-to-game conversion.

**Requires:** Existing examples do not require generation credentials; new asset generation may require paid fal.ai services.

## Rigby2D

- Type: Application + JavaScript runtime + CLI + MCP server
- GitHub: https://github.com/jaisurya-dev-art/rigby2d
- Tags: JavaScript, Animation, Illustration, Games
- Added: 2026-12-19

Open-source 2D skeletal animation editor for games and film, in the browser or as a desktop app for Windows, macOS and Linux. AutoRig turns a layered PSD, SVG or set of PNG layers into an editable rig with bones, a weighted body mesh and IK on arms and legs; animation adds meshes, skins, clipping, IK, transform, path and physics constraints and a graph editor. A Film workspace adds a camera, audio tracks and lip-sync from your own recording, and renders PNG sequences, WebM with alpha and MP4. Exports skeleton JSON or binary with texture atlases for its own runtimes for Godot, Unity, Defold, Cocos Creator, Phaser, PixiJS, Ren'Py and Rust, and a dependency-free JavaScript core with a WebGL renderer. Python scripting, a `rigby` command line, and a separate optional MCP server with 70 tools that edits project files only inside the folders it is given.

**Limits:** AutoRig needs the body parts as separate layers. Lip-sync transcription downloads a Whisper model from Hugging Face on first use. The web editor on the project's site counts usage with GoatCounter; the desktop app and local builds do not.

**Status:** Developed since October 2026 by one main maintainer (v0.6.2, 30 November 2026). MIT or Apache-2.0; the name, logos, interface icons and mascot are trademarks, and contributions need a contributor licence agreement.

**Tested:** December 2026 on Windows 10 with Node.js 24: 657 of 668 tests in its own suite passed; the other 11 needed npm packages that were not installed.

## Sakuga VFX

- Type: Web Components library + skill
- GitHub: https://github.com/finktheartist/sakuga-vfx
- Tags: JavaScript, Canvas, Web Components, Animation, Visual Effects, Interface Design
- Added: 2026-12-27

Thirty-one interface controls that look plain at rest and react like hand-drawn anime when used, with squash and stretch, smoke, impact bursts, flying debris and Japanese sound-effect lettering. Includes buttons, toggles, sliders, tabs, dialogs, selects and sortable lists. Each control is one plain script without dependencies or a build step, coloured through CSS variables; the skill explains how to make new ones.

**Limits:** Each file is roughly 150 KB before compression. Effects are drawn above the whole page, and reduced-motion settings turn them off.

**Status:** Published November 2026 and expanded to version 2 in December 2026. MIT.

**Tested:** December 2026 on Windows 10: button, toggle, checkbox and dial in a custom form, at 60 fps in Chrome 159 and Firefox 162, with correct form values.

## Samnang Aing Agent Skills

- Type: Skill collection + working demos
- GitHub: https://github.com/Sam1983Aing/agent-skills
- Tags: JavaScript, Three.js, Animation, Typography
- Added: 2026-12-11

26 skills for Claude Code and Codex, each extracted from one technique of the author's own landing pages and grouped by the part of the page it changes: kinetic headlines, 3D product scenes, scroll pacing, small interface details, a Web Audio scroll soundtrack and loaders. Examples include a luxury watch built entirely in Three.js code with no model file, a scroll-driven flight through an exploded view, a page-turning 3D book, held scroll rests between chapters and a loader that hands over to the 3D hero. Every skill has a single-file demo styled like its source page, minimal, recreate and remix prompts, and a check script that measures the mechanism in headless Chrome. Layout follows Meng To Skills.

**Limits:** A source file records how each was built and judged, including the author's blind-review scores below his own target. Most source pages are not yet published.

**Requires:** Skills need nothing installed; the 3D demos load three.js r180 from unpkg, and the checks need Node.js 22+ and Chrome.

**Status:** Single author since December 2026, with every commit co-authored by Claude. MIT.

## Scroll Craft

- Type: Skill + Claude plugin
- GitHub: https://github.com/nateherkai/scroll-craft
- Tags: JavaScript, CSS, Animation
- Added: 2026-11-21

Creates scroll-driven web experiences with reusable vanilla JS/CSS techniques for pinned scenes, transitions, video scrubbing, and browser-based visual checks.

## Scroll Views

- Type: Skill + Claude plugin
- GitHub: https://github.com/0x0pharaoh/scroll-view-skill
- Tags: JavaScript, FFmpeg, Animation
- Added: 2026-11-21

Converts video or image sequences into scroll-controlled web presentations with FFmpeg frame preparation, frame-count checks, and a vanilla JavaScript scrub engine.

## Snow D3

- Type: Skill
- GitHub: https://github.com/jiannanya/snow-d3
- Tags: JavaScript, HTML, Data Visualization
- Added: 2026-11-21

D3.js visualization skill with 30 standalone HTML examples for interactive charts, force graphs, Sankey diagrams, Voronoi, and transitions.

**Status:** Early-stage repository.

## Solid Bits

- Type: Component library
- GitHub: https://github.com/DavidHDev/solid-bits
- Tags: TypeScript, WebGL, Shaders, Animation, Visual Effects, Interface Design
- Added: 2026-12-30

Official SolidJS version of React Bits: 217 animated components to copy into a project and change. Covers text animations, cursor and hover effects, menus, galleries, small controls such as toggles and sliders, and 64 shader or canvas backgrounds.

**Limits:** For SolidJS 2 only; React, Vue and Svelte have their own versions. Some components load example pictures from other sites until you set your own.

**Requires:** SolidJS 2. Installed with the shadcn or jsrepo CLI, or copied by hand. Some components need GSAP, Motion, OGL or Three.js.

**Status:** First released November 2026. MIT with Commons Clause: free in commercial projects, but the components may not be sold or redistributed.

**Tested:** December 2026 on Windows 10 with Chrome 159: a page with eight components ran at 60 fps on Intel Iris Xe. All 217 were built and mounted; 214 gave no errors, and the other three needed data that the test did not supply.

## Steerkit

- Type: TypeScript library
- GitHub: https://github.com/thibautlfr/steerkit
- Tags: JavaScript, TypeScript, Three.js, Animation, Games
- Added: 2026-12-31

Ready-made movement behaviours for animated characters and objects: seek, arrive, flee, wander, follow a path, keep a distance, avoid obstacles and move as a flock. Each is a small function that works on any object with x, y and z, so it fits Three.js, Canvas or plain JavaScript without conversion.

**Limits:** Movement only: no drawing, collision physics or route finding.

**Requires:** A project that uses JavaScript modules. No dependencies; the Three.js helpers are optional.

**Status:** Developed since October 2026, v0.4.0, by a single maintainer. MIT.

**Tested:** December 2026 with Node.js 24: 200 characters over 600 steps gave identical results with plain objects and Three.js vectors, and on a second run. No memory was allocated per step.

## Stick Scene

- Type: Skill + JavaScript runtime
- GitHub: https://github.com/nilbuild/stick-scene
- Tags: JavaScript, Canvas, Web Components, Animation, Illustration, Explainers
- Added: 2026-11-26

Creates animated stick-figure illustrations for explaining processes and product features, using a lightweight Canvas and Web Components runtime with visibility-triggered playback and reduced-motion support.

## Stillglide

- Type: JavaScript library + WordPress plugin
- GitHub: https://github.com/dan-zakirov/stillglide
- Tags: JavaScript, TypeScript, CSS, WordPress
- Added: 2026-12-31

Photo lightbox, touch carousel and zoomable image for websites, usable separately. The lightbox has thumbnails, zoom, a slideshow, captions and full keyboard control. The plugin adds it as a style of the WordPress Gallery block. Includes a guide for moving from Fancybox.

**Limits:** The plugin works only with Gallery blocks whose images link to the media file, not with classic galleries; those need the JavaScript library.

**Requires:** No dependencies. WordPress 6.5+ for the plugin.

**Status:** Published December 2026, v0.1.6, by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10: the lightbox opened, moved, kept the focus inside and closed by keyboard in Chrome 159, on a plain page and in WordPress 7.2. In Firefox only opening was checked.

## Tegaki

- Type: JavaScript library
- GitHub: https://github.com/gkurt/tegaki
- Tags: JavaScript, Web Components, Animation, Typography
- Added: 2026-11-26

Animates typography as handwritten strokes while retaining selectable text; supports custom fonts, Web Components, and a framework-independent JavaScript core.

## Text Character Animations

- Type: Interactive reference collection + reusable source code
- GitHub: https://github.com/codrops/TextCharacterAnimations
- Tags: JavaScript, CSS, WebGL, GSAP, Animation, Typography
- Added: 2026-12-14

Codrops demo of nineteen character-by-character text reveals, most modelled on writing and reading interfaces (typing with corrections, autocomplete, swipe and T9 keyboards, multiple cursors, live captions, voice-note transcription, speed reading, a screen-reader focus box), and four drawn by WebGL2 shaders (filament glow, photocopy, sensor noise, caustics) that hand back to the real page text when they end. Each effect is one JavaScript class and one scoped CSS file with play, reset, show and refresh methods and commented timings, and an AGENTS.md explains how to take one out.

**Limits:** Effects leave the text split into spans and have no destroy method. Reduced motion and the screen-reader copy of the text are handled by the demo page, so extracted effects need the same handling added. The WebGL effects show plain text without WebGL2. Browser support is not documented.

**Requires:** GSAP 3.15 with SplitText, plus Flip for one effect, loaded as globals.

**Status:** Published in November 2026 as two commits, with no releases. MIT; the bundled GSAP files are under GSAP's no-charge Standard License, which allows commercial use but not in no-code visual animation builders that compete with Webflow; bundled fonts under SIL OFL 1.1.

## textglide

- Type: TypeScript library for PDF.js
- GitHub: https://github.com/exezbcz/textglide
- Tags: TypeScript, Interface Design
- Added: 2026-12-28

Replaces text selection in PDF.js with one clean outline that stays in its column and survives zooming. Copied text comes as whole paragraphs, without the line breaks and hyphens of the printed page. Works with the standard PDF.js viewer or with custom page components.

**Limits:** Fractions can copy in the wrong order and some real hyphens at line ends are lost. Landscape pages with two columns are a known gap, and touch has not been tested on devices.

**Requires:** PDF.js; the project advises version 6.2.108 or newer for security.

**Status:** Version 0.1.1, 23 December 2026, by a single maintainer. MIT, no dependencies.

**Tested:** December 2026 on Windows 10 with PDF.js 6.5.438: selection, copied text and zoom were correct on a two-column PDF in Chrome 159 and Firefox 162.

## UX Instinct

- Type: Skill + interaction check library + live demos
- GitHub: https://github.com/Seddik-Turki/ux-instinct
- Tags: Interface Design, Testing
- Added: 2027-01-01

Checks what people try out of habit in an interface and nobody writes in the brief: undoing a bulk delete without losing newer work, keeping a draft or a search through a reload, Esc closing a drawer and returning focus, a shortcut that stays quiet while you type. The agent keeps the existing design, picks up to three relevant checks from a local library of 108, patches the smallest part and tests the flow. Live before-and-after versions of open-source apps show the difference.

**Limits:** The demos show behaviour; they do not measure how often an agent gets it right. Automatic activation is documented mainly for Codex.

**Requires:** Python for the check picker; without it the agent reads the library directly.

**Status:** First published December 2026; single maintainer. MIT.

**Tested:** January 2027 on Windows 10 in Chrome: in the to-do, table and shopping-cart demos, undo, search after a reload and focus after Esc worked in the "after" version and not in the "before" version. The skill was not run on a project.

## UXE Skills

- Type: Claude plugins + skill collection + snippet library + Node.js checkers
- GitHub: https://github.com/sidhanshumonga/uxe-skills
- Tags: JavaScript, CSS, HTML, Animation, Interface Design, Performance, Accessibility
- Added: 2026-12-22

Eight plugins for how an interface feels: motion, loading and empty states, forms, interaction accessibility, optimistic UI, microcopy, haptics and sound, and an audit across them. The motion plugin has 113 framework-free CSS and HTML snippets, 48 with JavaScript. It adds a dependency-free linter, run as an edit hook, that flags layout-triggering animation, `transition: all`, long transitions and missing reduced-motion handling. A measurement script loads a page in headless Chrome with and without motion and reports the difference in layout shift, hidden content, paint timing, dropped frames and layout work.

**Limits:** The linter reads CSS and `element.animate()` only, so layout animated with requestAnimationFrame or GSAP is not flagged. The measurement disables only CSS and Web Animations, so script-driven motion runs in both passes and is not reported. A single run measures the first page load cold and can misreport paint timing; several runs give a median. The README says every snippet shipped in a real product; 84 of 113 credit this repository and the rest name other projects without links.

**Requires:** Node.js 22+ and Chrome for measurement.

**Status:** Single maintainer; first release December 2026. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24 and Google Chrome: the linter on six files and the measurement on four pages. Layout animated with requestAnimationFrame or a GSAP call went unreported, and a transform-only animation failed on paint timing in single runs and passed with three.

## VFX-JS

- Type: JavaScript library + framework bindings + skill
- GitHub: https://github.com/fand/vfx-js
- Tags: JavaScript, WebGL, Shaders, Animation, Visual Effects
- Added: 2026-12-10

Applies WebGL shader effects to images, videos, text and other page elements, with 38 ready-made effects (glitch, bloom, halftone, dither, datamosh, fluid, particles and others), custom GLSL and multipass shaders, and page transitions that run the live page through a shader, including an adapter for GL Transitions shaders. Provides React, Vue, Svelte and Astro bindings, leaves plain HTML without WebGL, and renders nothing when reduced motion is requested.

**Limits:** Exact capture of text and arbitrary HTML needs the experimental HTML-in-Canvas API (Chrome behind a flag). Elsewhere a cloned SVG image omits web fonts, pseudo-elements and canvas content.

**Status:** The transitions package is new (0.1.x, November 2026).

## Virtual Plotter

- Type: Interactive browser application + creative coding reference
- GitHub: https://github.com/KilledByAPixel/VirtualPlotter
- Tags: Three.js, Animation, Generative Art
- Added: 2026-12-04

Virtual 3D pen plotter that draws imported SVG artwork on simulated paper with different pen types, ink depletion, layered drawings, mechanical movements, and machine sounds.

**Limits:** A creative reference for simulating physical artistic processes, not physical plotter-control software.

**Status:** GPL-3.0 licensing applies to code reuse.
