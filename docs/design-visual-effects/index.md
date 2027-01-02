# Design & Visual Effects

> 89 design & visual effects resources for creative developers, each checked against its source: 32 UI Design Styles, anidoodle, app-design-md, Asciify Engine, Awwwards MCP, Bleed and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 526 resources, updated 2027-01-02. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/design-visual-effects/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## 32 UI Design Styles

- Type: Skill + offline Python CLI
- GitHub: https://github.com/Spikesix/32-ui-design-styles
- Tags: CSS, HTML, Interface Design, Design Systems
- Added: 2026-11-27

Design reference with 32 visual styles, 64 palettes, runnable HTML examples, CSS variable and JSON token exports, and contrast checks.

**Limits:** Best used as a reference rather than a mandatory design system.

## anidoodle

- Type: Skill + procedural rendering engine
- GitHub: https://github.com/alexgreensh/anidoodle
- Tags: Animation, Illustration, Procedural Generation, Generative Art, Audio
- Added: 2026-11-26

Generates code-driven illustrations, drawing timelapses, interactive artwork, and animated films with 32 documented visual styles, reusable drawing functions, and procedural audio.

## app-design-md

- Type: Skill + Python CLI + Claude plugin
- GitHub: https://github.com/peredchicago/app-design-md
- Tags: Python, CSS, Design Systems, Reference Reconstruction
- Added: 2026-12-18

Measures a design system from screenshots or screen recordings without AI or network access. It reads flat colours, font sizes from cap height, weights, line heights, margins, gutters, paddings, radii, shadows and simple components (buttons, chips, fields). It writes CSS custom properties, Tailwind, SwiftUI, Compose and React Native themes, a DESIGN.md and an offline preview that shows the box each value was read from. Values it cannot read are marked "not measured".

**Limits:** Built for mobile screenshots. Desktop images need `--platform web --scale N`, or every value is wrong. It misses 1 px borders. Display headings outside the iOS type ladder are left out of the CSS tokens. Compressed JPEGs, 1x screenshots and resized images give wrong text colours and components. Font sizes assume one of five built-in fonts unless a cap-height ratio is given.

**Requires:** Python 3.10+, with OpenCV and RapidOCR (about 280 MB installed).

**Status:** First published 17 December 2026. MIT.

**Tested:** December 2026 on Windows 10 with Python 3.13, on screenshots of test pages with known CSS: 2x and 3x PNGs gave exact colours and sizes within about 1 px. The limits above were found in the same tests.

## Asciify Engine

- Type: JavaScript engine + CLI + skill
- GitHub: https://github.com/ayangabryl/asciify-engine
- Tags: JavaScript, Visual Effects
- Added: 2026-11-30

GPU-based ASCII rendering engine for images, video, interactive graphics, and interface elements, with configurable character sets, color modes, reduced-motion support, offscreen pausing, and screenshot regression tests. Core engine is framework-independent.

**Limits:** Performance claims are maintainer-reported.

## Awwwards MCP

- Type: MCP server + agent skills
- GitHub: https://github.com/INSANE0777/Awwwards-mcp
- Added: 2026-11-26

Researches award-winning websites from public awwwards.com pages, read at one request a second and cached locally, with no account. Records and analyses motion on any live site, rebuilds pages as Vite, Astro, or Next.js projects, and scores a build against its reference. Its agent skills are published in a separate repository.

**Status:** Not affiliated with Awwwards. Some data is restricted to personal, non-commercial inspiration; check source terms and creator rights before reuse.

## Bleed

- Type: Browser application + desktop application + CLI + MCP server + skill
- GitHub: https://github.com/anomalyco/bleed
- Tags: WebGPU, Shaders, Image Processing, Interface Design
- Added: 2027-01-02

Design editor that puts page layout, photo editing, live shaders and code on one canvas. It has auto layout and CSS Grid, components, variables, pen tools and prototypes; photo adjustments, masks and background removal; and 14 shader fills plus custom WGSL with sliders. Opens Figma, Photoshop, PDF, Illustrator, EPS, DXF and SVG files, exports most of them, and shows a layer as CSS, HTML, Tailwind, React or SwiftUI. An agent can work in the open file through MCP, with an access level and time limit set by the user.

**Limits:** The CSS shown for a shader fill is a single flat colour. If an agent connects through the hosted MCP address, that server can read its requests; the local `bleed mcp` command avoids this. The command line comes with the alpha desktop versions; the build scripts are written for macOS on Apple silicon, with Docker for Linux.

**Requires:** A browser with WebGPU, or WebGL 2 as a fallback. No account; files stay in the browser, a folder or a `.bleed` file unless shared.

**Status:** First published 29 December 2026 and changing daily; the desktop versions for Windows, macOS and Linux are alpha. One main developer; outside pull requests are not accepted. MIT.

**Tested:** January 2027 on Windows 10 in a Chromium browser with integrated graphics: drawing shapes, applying a shader fill and reading a layer's CSS ran at 60 frames per second. File import, photo tools and the MCP connection were not tried.

## burin-map

- Type: Rust library + CLI + Python and Node.js packages
- GitHub: https://github.com/piLeoni/burin-map
- Tags: JavaScript, Python, Rust, SVG, Generative Art, Data Visualization, Maps
- Added: 2026-12-12

Draws pen-and-ink terrain maps from real elevation data: evenly spaced streamlines (Jobard–Lefer) follow the contours of smoothed terrain and break into dashes whose density follows two-scale Lambert shading, so a map reads as hillshading from afar and as line drawing up close. Exports PNG and plotter-ready SVG sized in millimetres, grouped by pen width and ordered to shorten pen-up travel, with freehand and mechanical styles, presets and scriptable documents.

**Limits:** The roughly 30 m source data limits very small areas.

**Requires:** Elevation comes from the open AWS Terrain Tiles dataset and place names from OpenStreetMap's Nominatim, so normal use needs network access but no keys.

**Status:** Early-stage (0.1.1, single maintainer, started September 2026), with most commits AI co-authored. MIT.

## Craft

- Type: Skill collection
- GitHub: https://github.com/diego3g/craft
- Tags: Interface Design, Design Systems
- Added: 2026-11-30

Design workflow covering project-specific design direction, missing interface states, structural alternatives, design-system consistency, design-to-implementation synchronization, and rendered-interface critique. Supports HTML and design-tool workflows including Figma and Penpot.

**Limits:** The full process may be excessive for small changes.

## Creative Skills

- Type: Skill collection + native JavaScript creative coding engines
- GitHub: https://github.com/IshaanKalra2103/creative-skills
- Tags: JavaScript, SVG, Canvas, Three.js, Animation, Illustration, Procedural Generation, Generative Art
- Added: 2026-12-05

Creative coding skills with reusable engines, templates, and examples for risograph-style isometric rooms, hand-drawn Canvas animation, ink abstraction, geometric morphing, dithered dioramas, technical illustrations, and stylized 3D objects. Select individual techniques.

**Requires:** Some workflows require paid generation services.

**Status:** Imported code, assets, and artistic references may have separate rights conditions.

## css-doodle

- Type: Web Component + CSS pattern language
- GitHub: https://github.com/css-doodle/css-doodle
- Tags: JavaScript, CSS, SVG, Web Components, Shaders, Generative Art
- Added: 2026-12-23

Web component for generative patterns, backgrounds and decorations written as CSS: one set of rules is evaluated for every cell of a grid, with random values, maths, shapes, inline SVG and shader-based painting. A `seed` attribute repeats a pattern exactly. Works from a single script file, without a build step.

**Status:** Developed since 2017 and actively released. MPL-2.0: commercial use is allowed, and changes to its own files must stay under the same licence.

**Tested:** December 2026 on Windows 10 with Chrome and Firefox: grid and inline SVG patterns drew without network requests, and equal seeds gave equal patterns. Shader painting was not tested.

## Cute Icon

- Type: SVG library + skill
- GitHub: https://github.com/nilbuild/cute-icon
- Tags: CSS, SVG, Animation, Illustration
- Added: 2026-12-31

1,402 colourful animated icons, 373 of them with a small face, and a skill that draws more in the same style. Each icon is a single SVG that plays its own small movement on hover, with no JavaScript. The skill plans the scene, draws it and checks its own drawing frame by frame, in seven styles.

**Limits:** The SVG must be placed directly in the HTML; as an image file it shows but does not move.

**Requires:** A coding agent for new icons; the ready-made ones need nothing.

**Status:** Published 29 December 2026. MIT.

**Tested:** December 2026 on Windows 10 in Chrome 159: 40 icons picked at random all displayed correctly. The skill was not run.

## Delineate

- Type: Skill collection + creative coding examples
- GitHub: https://github.com/appautomaton/delineate
- Tags: SVG, WebGL, Animation, Illustration, Procedural Generation, Generative Art, Visual Effects
- Added: 2026-11-30

Interactive illustration and creative coding experiments with eleven reusable skills and source implementations, including layered SVG, procedural gardens, raymarched glass, WebGL2 optical effects, embroidery, and spring-driven micro-interactions.

## Design Extract (designlang)

- Type: CLI + MCP server + skill + Claude plugin
- GitHub: https://github.com/Manavarya09/design-extract
- Tags: Typography, Design Systems, Accessibility
- Added: 2026-11-20

Reads a live website's design system in headless Chromium: the computed styles of up to 5,000 elements are grouped into colours, typography, spacing, radii, shadows, gradients, breakpoints, layout grids, motion and reusable components, with WCAG contrast for every text and background pair. Writes DTCG-style tokens, CSS variables, Tailwind and shadcn themes, Figma variables, a DESIGN.md-style Markdown file, typed React component stubs and an HTML preview. Options add dark mode, hover and focus states, four breakpoints and animations recorded while the page runs; a whole-site mode merges several pages into one system, ranking each token by the share of pages that use it. Other commands check local tokens for drift against a live site, compare two sites, score a clone against the original and generate a Next.js starter. An MCP server, an agent skill and a Claude Code plugin run the same extraction.

**Limits:** Reads rendered pages, not screenshots. Dimension and duration tokens are CSS strings, not the typed values DTCG 2025.10 uses, as the README notes.

**Requires:** Node.js 20+ and Playwright's Chromium (about 150 MB) or an installed Chrome. Extraction needs no account or key; the optional `--smart` classification uses your own model API key, and the README promotes sponsored model providers for it. Checking a page against a brand stored on designlang.app sends measurements to the maintainer's service, whose fix suggestions need a paid plan.

**Status:** Single main maintainer since April 2026, with very frequent releases (npm 13.4.1, November 2026). MIT.

## Dotwright

- Type: Skill + Python pixel-art engine
- GitHub: https://github.com/zaffre001/dotwright
- Tags: Python, Animation, Pixel Art, Isometric, Games
- Added: 2027-01-01

Draws pixel art in code from a description, a photo, a sketch or a game screenshot, without an image model: characters, sprite sheets in four or eight directions, animated loops, side-view, top-down, isometric and perspective scenes, particles, interface parts and short sounds. Light, shadow and reflections are computed. The skill makes the agent choose what to keep, drop and exaggerate before drawing, and pick between rough candidates by silhouette. A character style can be measured, saved and reused so that later characters match. Exports PNG, animated PNG, GIF, MP4, sprite sheets and parallax layers with JSON.

**Limits:** The skill, guides, code comments and command output are in Korean; the README is also in English. The built-in pixel font covers Korean, digits and capital English letters. No physics engine.

**Requires:** Python 3.12+ and NumPy. FFmpeg for JPEG, GIF and video.

**Status:** First published December 2026; single maintainer. MIT.

**Tested:** January 2027 on Windows 10: two of the three demo games made with it opened in the browser. The engine and skill were not run.

## draw.land

- Type: Rust library + CLI + Python and Node.js packages + remote MCP server
- GitHub: https://github.com/piLeoni/drawland
- Tags: JavaScript, Python, Rust, SVG, Generative Art, Data Visualization, Maps
- Added: 2026-12-16

Draws maps of any place from OpenStreetMap data, vector tiles and elevation as plotter-ready SVG in paper millimetres, one group per pen: hatched buildings, stippled parks, waves on water, roads at their real width, contours, depth soundings and single-stroke labels that clear what they cross. A style is a short JavaScript or TypeScript profile, or the same library called from Python, Node or Rust, that builds a graph of data, areas, fills, masks and labels; the Rust engine runs it, so the same style draws the same map everywhere. Projections include web Mercator, UTM, any PROJ string and warps written in the script. Exports one SVG per pen and posters cut into sheets; an experimental mode paints 1-bit bitmaps and terminal text. A remote MCP server lets an agent look up the library, check a style in a sandbox and return a link that the draw.land web editor draws. Pen-and-ink terrain comes from burin-map.

**Limits:** Map data come from public services (OpenFreeMap, Overpass, Nominatim, AWS terrain tiles). Layers that need Overpass can take minutes or fail. The README does not mention the OpenStreetMap attribution maps need. The web editor is not in this repository. Run by Claude on Windows: a tiles-only profile drew a five-pen SVG in under a second; the built-in postcard style, which also queries Overpass, did not finish within five minutes.

**Requires:** Network access, no keys. Prebuilt Python wheels for Windows, macOS and Linux; also on crates.io and npm.

**Status:** Single maintainer since November 2026 (0.6.1, 11 December). MIT.

## Florilegium

- Type: LaTeX package + TikZ library + Lua SVG generator + browser playground
- GitHub: https://github.com/kevinraymond/florilegium
- Tags: Illustration, Typography, Procedural Generation, Generative Art
- Added: 2026-12-10

Procedurally grows watercolour-style page margins for LuaLaTeX documents: plants, insect and bird visitors, shells and Gothic tracery are sampled from trait "genomes" and drawn as computed curves, and a greedy space-filling loop fits them around each page's text, with decorated initials, section flowers and geometric, mathematical, chemistry and shell themes. The same Lua writes standalone SVG pages and runs in a WebAssembly browser playground.

**Requires:** The margin layout requires LuaLaTeX; the pure-TikZ species library works under pdfLaTeX but is slow and needs extra memory.

**Status:** Single maintainer, made with AI assistance; first released October 2026 and published on CTAN.

## Generate Icons

- Type: Skill + Python utilities
- GitHub: https://github.com/sergiobanhos/generate-icons
- Tags: SVG
- Added: 2026-11-29

Creates bespoke SVG icon families matching existing project design tokens and visual identity, with sample approval, batch validation, SVG sprite, individual icons, CSS, JSON manifest, and HTML catalogue.

**Requires:** Python 3.8+ without third-party Python dependencies.

## GL Transitions

- Type: Shader library + skill + interactive reference
- GitHub: https://github.com/gl-transitions/gl-transitions
- Tags: WebGL, WebGPU, Shaders, Animation, Visual Effects
- Added: 2026-12-04

Reusable image-transition shaders with configurable parameters, an interactive gallery and editor, WebGL and WebGPU implementations, shader translations, and agent guidance for integration and visual verification.

**Requires:** Backend compatibility varies; FFmpeg integration requires a custom filter build.

**Status:** Most shaders are MIT licensed, with exceptions under BSD licenses.

## GLSL Studies

- Type: Procedural shader library
- GitHub: https://github.com/gokayfem/glsl-studies
- Tags: WebGL, Shaders, Procedural Generation, Visual Effects
- Added: 2026-12-03

Collection of over 450 procedural shader studies with GLSL source and rendered previews, covering terrain, water, atmospheric optics, volumetric effects, textiles, minerals, vegetation, and materials. Complements Shader Skills as a source of reusable implementations.

**Limits:** Rendering performance and suitability for specific projects require testing.

## Good Rag

- Type: JavaScript library + browser panel + CLI
- GitHub: https://github.com/jeanxcrj/good-rag
- Tags: JavaScript, Typography
- Added: 2026-12-23

Sets left-aligned web paragraphs with even line ends. It chooses the breaks for the whole paragraph, avoids one-word last lines, and adjusts letter and word spacing slightly on each line. Runs from one script tag or as an ES module, without a framework; a local proxy adds a tuning panel to any development site, including WordPress.

**Limits:** Rebuilds the paragraph's nodes, so listeners attached directly to links or buttons inside it are lost, copied text contains line breaks, and `textContent` joins words at the breaks. Hyphenates English only and replaces the browser's own hyphenation, which gives evener German. Runs on the main thread again at each width change, so it suits selected text more than long pages.

**Status:** On npm since 17 December 2026; early 0.x with frequent releases. MIT.

**Tested:** December 2026 on Windows 10 in Chrome 159 and Firefox 162, with 15 English, German and Spanish paragraphs at six widths: line ends were evener than with the default, `text-wrap: pretty` or `balance`, wording was unchanged, and `restore` returned the original HTML. About 8 to 12 ms per paragraph.

## Google Fonts MCP

- Type: MCP server + skill + Python CLI
- GitHub: https://github.com/sliday/google-fonts-skill
- Tags: CSS, Typography, Design Systems
- Added: 2026-12-02

Typography research toolkit with categorized Google Fonts, font pairings, modular type scales, browsable examples, and CSS custom property generation.

**Limits:** Font classifications and pairings are editorial judgments; consider font licensing, privacy, and self-hosting for client websites.

## Graphite

- Type: Application + procedural graphics engine
- GitHub: https://github.com/GraphiteEditor/Graphite
- Tags: SVG, Illustration, Procedural Generation, Generative Art
- Added: 2026-12-05

Open-source non-destructive graphics editor combining layer-based design and node-based procedural graphics, with editable geometric operations, patterns, parameters, and compositing.

**Status:** In beta since version 0.9.0 (1 January 2027), as a web app and a desktop application for Windows, macOS and Linux. Mainly for procedural vector graphics; raster editing is limited and keyframe animation is still planned.

## Hairline

- Type: JavaScript library + skill collection
- GitHub: https://github.com/lucasmarkes/hairline
- Tags: JavaScript, SVG, Animation, Illustration, Isometric
- Added: 2026-11-30

Creates minimalist interactive isometric illustrations with consistent line weights, geometric shapes, pointer-responsive spring motion, and CSS customization. Two accompanying skills cover original figures and reinterpretation of existing SVG illustrations or logos.

**Requires:** Supports standalone HTML; React is optional.

## Halation

- Type: Browser application
- GitHub: https://github.com/AR13X3/halation
- Tags: WebGL, Animation, Visual Effects
- Added: 2027-01-02

Designs animated gradient backgrounds behind glass and screen effects: reeded, frosted and rain-covered glass, crystal, liquid chrome, iridescent film, threads of light, halftone and moiré. The moving colour can also be a fluid painted with the mouse or an image of your own, with glass objects floating in front. Exports PNG up to 16 bits, JPEG, WebP and seamless video loops up to 4K, or shares a look as a link. A separate page makes 3D flowers and bouquets.

**Limits:** Video is recorded in real time, so a slow computer can drop frames. The preview lowers its resolution to stay smooth. The official site counts visits and a few anonymous actions, without cookies.

**Requires:** A current browser with WebGL 2. No account; images are not uploaded.

**Status:** Published October 2026, version 2.0, one main developer. AGPL-3.0; pictures and videos made with it belong to the user, commercial work included, and use in a closed-source product needs the author's permission.

**Tested:** January 2027 on Windows 10 in a Chromium browser with integrated graphics: a look ran at 58 to 60 frames per second with the preview at 60% resolution, and painting into the fluid and random looks worked. Nothing was exported.

## HDRify

- Type: TypeScript library + CLI + VS Code extension
- GitHub: https://github.com/bhouston/hdrify
- Tags: TypeScript, Image Processing
- Added: 2026-12-18

Reads and writes EXR, Radiance HDR and Ultra HDR / Adobe gain-map JPEG images in pure TypeScript for Node.js, browsers and web workers, with all major EXR compressions and four tone mappers. The CLI converts, inspects and tone-maps to PNG, WebP or JPEG. A React package and a VS Code viewer are included.

**Status:** MIT.

## ibelick Skills

- Type: Skill collection
- GitHub: https://github.com/ibelick/skills
- Tags: Animation, Interface Design, Reference Reconstruction
- Added: 2026-12-06

Interface and creative-production skills for software photography, demonstration films, dimensionally consistent device frames, component exploration, and visual reference analysis. Includes camera and composition guidance.

**Limits:** Primarily implementation instructions rather than a rendering engine, with photographic realism dependent on the agent’s implementation.

## Icons8 Illustration Animator

- Type: Skill collection + local animation engine
- GitHub: https://github.com/icons8/agent-skills
- Tags: SVG, Animation, Illustration
- Added: 2026-11-27

Animates existing SVG artwork through simple and articulated animation workflows, with joint-based movement, masking, loop validation, and Lottie, GIF, and video exports.

**Limits:** Complex reconstruction quality requires testing.

**Requires:** Local engine requires Node.js and dependencies; no Icons8 account required for the animation engine.

## Impeccable

- Type: Skill collection
- GitHub: https://github.com/pbakaus/impeccable
- Tags: Interface Design
- Added: 2026-11-20

Provides design vocabulary and critique workflows for coding agents to review, audit, and improve interface quality.

## Kubai Icons

- Type: Skill + SVG library + Web Components
- GitHub: https://github.com/kubai087/kubai-icons
- Tags: JavaScript, SVG, Web Components, Animation, Illustration
- Added: 2026-11-27

Animated icon library and custom icon creation workflow with object-specific motion, three illustration styles, native JavaScript and Web Components, SVG/PNG exports, and geometric consistency checks.

## libvips-skill

- Type: Skill + Python image-processing toolkit + MCP server
- GitHub: https://github.com/nejdetkadir/libvips-skill
- Tags: Python, Image Processing, Performance
- Added: 2026-12-14

Seventeen agent tools over local libvips: probing, thumbnails, conversion with an optional target file size, smart crop, fit and pad, watermarks, avatars, animated GIF/WebP, PDF and SVG rasterising, metadata edits, upload validation and contact sheets; responsive AVIF/WebP/JPEG width sets with a <picture> snippet and JSON manifest; tile pyramids (DeepZoom, Zoomify, Google, IIIF 2/3, pyramidal TIFF); and before/after comparison with RMSE, PSNR and CIEDE2000. Every tool has a dry run and one JSON result shape, refuses to overwrite without a flag and re-opens its outputs before reporting success; the MCP server is generated from the same argument definitions. Reference notes cover writing pyvips, ruby-vips, C and vips CLI code.

**Limits:** Delivery outputs are 8-bit sRGB. The comparison converts both images to 8-bit sRGB and flattens transparency onto white, so it cannot show alpha or high-bit-depth differences. Target file size searches encoder quality from 30 to 95 and fails rather than shrinking the image.

**Requires:** libvips as a system library, Python 3.9+ and pyvips; AVIF output needs libheif with an AV1 encoder. When pyvips is missing and uv is installed, the tools download pyvips from PyPI through uv. Install instructions and CI cover macOS and Ubuntu only; no native Windows instructions.

**Status:** First released December 2026 (0.1.2); single maintainer. MIT; libvips is LGPL 2.1.

## Linjal

- Type: Browser application + pattern generator
- GitHub: https://github.com/leonlarsson/linjal
- Tags: SVG, Animation, Illustration
- Added: 2026-12-29

Draws and animates vector art in the browser: pen and shape tools, layers, masks, gradients, lights and keyframes on almost every setting. Opens SVG and PDF files, and exports SVG, self-playing animated SVG, PNG, GIF, video, sprite sheets and print PDF. A separate page makes 55 kinds of pattern. Documents stay in the browser unless shared by link.

**Limits:** Images cannot be imported, and text in an imported SVG is skipped.

**Status:** First published December 2026, single maintainer. Free to use, commercial work included; the source code is PolyForm Noncommercial.

**Tested:** December 2026 in Chrome 159 on Windows 10: an SVG import and an animated SVG export, which plays in an ordinary image tag.

## Logo Design Skill

- Type: Skill + Python toolkit + Claude plugin
- GitHub: https://github.com/kaankiziltug/logo-design-skill
- Tags: SVG, Typography
- Added: 2026-12-07

Logo design guidance and SVG production utilities covering geometry, optical corrections, typography, small-size and monochrome checks, presentation sheets, and favicon and app-icon exports. Bundles 1,432 third-party SVG logos as study references.

**Limits:** Automated checks do not establish originality, artistic quality, or trademark availability.

**Requires:** Python 3.8+ (standard library only); PNG and ICO output needs cairosvg, rsvg-convert, Inkscape, a Chromium browser or macOS Quick Look.

**Status:** MIT covers the skill, tools and catalogue data; the bundled logos are trademarks of their owners and the repository grants no rights to them.

## make-font (design.how)

- Type: Skill + Python font-fitting toolkit
- GitHub: https://github.com/arla6ka/design.how/tree/main/skills/make-font
- Tags: Python, Typography
- Added: 2026-12-09

Creates a new font family by fitting an openly licensed variable font to measurements of reference typefaces, taken from font files or screenshots, without copying their outlines. Uses FontTools to set the weight, width and optical-size axes, combine instances per character class and limit horizontal stretching to 3 percent, then adjusts sidebearings and kerning. Logs classes it cannot match, renames the family away from Reserved Font Names, and outputs static TTF and WOFF2 files with a specimen book.

**Limits:** Width fitting covers basic Latin only; the base must be a TrueType-flavoured variable font (not CFF2), and hinting is not handled.

**Requires:** Finding a base downloads from Google Fonts sources. Python 3.9+ with font libraries; the specimen PDF needs Node.js and Playwright.

**Status:** MIT-licensed skill; fonts it produces are distributed under the base font's OFL.

## Meng To Skills

- Type: Skill collection
- GitHub: https://github.com/MengTo/skills
- Tags: SVG, Shaders, Illustration, Generative Art, Visual Effects
- Added: 2026-11-26

Creative coding and design skills covering SVG illustration styles, reference artwork, palettes, visual verification, shader effects, and interactive graphics. Select relevant skills rather than adopting the entire frontend workflow.

## Mesh Avatar Studio

- Type: Skill + local rig editor + Web Component + JavaScript runtime
- GitHub: https://github.com/shinshin86/mesh-avatar-studio
- Tags: JavaScript, Web Components, WebGL, Animation, Illustration
- Added: 2026-12-14

Turns one character illustration into an animated 2D avatar. An agent places a rig (head and face areas, eye outlines, mouth line, hair-strand lines, body areas) by reading zoomed coordinate grids, a local Python builder cuts the image into hair, eye, lid, hand and accessory layers, and a WebGL2 runtime deforms grid meshes over them for head turns, blinking, gaze, expressions, breathing, lip sync from kana text or audio, and spring-driven hair and accessory sway. A local editor drags the rig points with a live preview and rebuilds the layers, drives webcam face tracking and microphone lip sync for OBS, and exports .mavatar files that a <mesh-avatar> Web Component or React wrapper plays.

**Limits:** Made for human characters in roughly front-facing head-and-shoulders images; three-quarter views, hands or objects over the face and heavy hair overlap reduce quality, and hats, glasses and held objects move rigidly. The layer builder isolates red accessories only. Without drawn closed-eye and mouth variants, eyes and mouth move by mesh deformation alone; the variants come from an image generator, which receives the illustration. The agent's coordinate-reading check is self-scored. Full-body tracking, arms, legs, cloth and the native Rust runtime are experimental.

**Requires:** A coding agent with strong vision for the guided workflow, or placing the rig by hand. Node.js 22.17+; Python 3.10+ with uv to build layers; Playwright Chromium for the pose review; WebGL2 in the browser. Windows setup is documented; CI runs on Linux and macOS.

**Status:** First commit October 2026; one main maintainer, with many commits co-authored by AI coding assistants; npm packages mesh-avatar 0.10.0 and mesh-avatar-element 0.6.0 at the time of review. MIT; the Miko sample character has its own usage guidelines (no standalone redistribution), and the bundled MediaPipe models are Apache 2.0.

## Paper Shaders

- Type: WebGL shader library + React components
- GitHub: https://github.com/paper-design/shaders
- Tags: TypeScript, WebGL, Shaders, React, Visual Effects
- Added: 2026-12-18

Thirty ready-made WebGL 2 shaders for backgrounds and image effects, including mesh gradients, grain, halftone, dithering, liquid metal, god rays, water, Voronoi and noise. They come as a zero-dependency vanilla package and as React components.

**Limits:** Breaking changes ship under 0.0.x versions, so versions should be pinned.

**Status:** Apache-2.0; commercial use without attribution.

## Paper Unfold Mesh

- Type: Skill + Canvas animation implementation
- GitHub: https://github.com/OpenRootdev/paper-unfold-mesh
- Tags: JavaScript, Canvas, HyperFrames, Animation, Procedural Generation, Visual Effects
- Added: 2026-12-09

Procedural paper that unfolds from crumpled balls, accordions, folded notes and scrolls, frame by frame, in Canvas 2D: triangulated sheets, crease fields, perspective projection, depth-sorted facets, affine per-triangle texture mapping, separate shading buffers, torn edges and seeded stop-motion jitter. The reference implementation is a nine-scene HyperFrames composition timed by a paused GSAP timeline; seven scenes are procedural, and two play frames from an image model. Production notes cover seams and shading.

**Limits:** Paper, desk, font, audio and generated-frame assets are not included, and without them the paper grain is not applied. A visual approximation, not physical simulation.

**Status:** Early-stage, single maintainer; MIT licensed.

## Peel

- Type: Browser application
- GitHub: https://github.com/cobanov/peel
- Tags: Image Processing
- Added: 2026-12-25

Cuts flat, repeating textures out of ordinary photos. It corrects the perspective, closes the seams, makes normal, roughness, ambient-occlusion and height maps, packs everything into an atlas and can paint the result onto a GLB, OBJ or FBX model. Photos stay on the device.

**Limits:** Strong stains or shadows in the photo remain visible when the texture repeats. The optional AI depth downloads a model from Hugging Face.

**Status:** Published December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 with Chrome 159: a patch of the sample brick wall was cut, stitched and given a normal map. Export was not tested.

## Phenomena

- Type: WebGPU effect library
- GitHub: https://github.com/pradeepxkapoor/phenomena
- Tags: JavaScript, WebGPU, Shaders, Animation, Procedural Generation, Visual Effects, Physics
- Added: 2026-12-26

24 visual effects written in plain JavaScript and WebGPU, among them zero-gravity water, soap bubbles, a silk rope, ferrofluid, lava, lightning and a fireball. Most run a real simulation, and each README says which parts are simulated and which are staged. Effects and the shared fluid, cloth, particle and rendering modules can be copied into other projects. Stills and video can be rendered from the command line.

**Limits:** Heavy effects need a good graphics card, up to several gigabytes of video memory and some time to load. The sand and snow module is unfinished.

**Requires:** A browser with WebGPU, and Node.js.

**Status:** Published 22 December 2026 by a single maintainer, without updates since. MIT.

**Tested:** December 2026 on Windows 10 with Chrome 159: five effects ran on a laptop, with loading times between 10 and 26 seconds for the three measured.

## photo-kit

- Type: Skill + Claude plugin + Python image-processing toolkit + browser application
- GitHub: https://github.com/R3app3r/photo-kit
- Tags: Python, Image Processing, Performance
- Added: 2026-12-09

Deterministic batch preparation of existing photographs for ads, social posts and websites: white balance, levels, automatic converging-vertical correction, detail-weighted crops to Google Ads, Business Profile and LinkedIn sizes, and optional branded cards. A web profile writes AVIF, WebP and JPEG width sets with srcset strings and flags files over a byte budget. Strips metadata and verifies exports; outputs are untagged 8-bit sRGB. JSON overrides allow per-photo reruns, and the agent views small review sheets. report.json records local source paths.

**Requires:** Python 3.10+, OpenCV and Pillow; HEIC needs the optional pillow-heif. The browser version runs locally on Pyodide loaded from a CDN, without AVIF.

**Status:** MIT; single maintainer, December 2026.

## photo-retouch

- Type: Skill + Claude plugin + local AI image-processing toolkit
- GitHub: https://github.com/jlange91/photo-retouch
- Added: 2026-12-07

Local photo retouching for Claude Code: segmentation masks, object and person removal, inpainting, and lossless restoration of colour profile, bit depth and metadata. Uses SAM and LaMa for removals and SDXL inpainting (default) or FLUX.2 [klein] 4B for generative fill. Fills masked areas inside the frame.

**Limits:** No outpainting.

**Requires:** Downloads are about 3 to 19 GB, plus 3.4 GB for optional SAM 3, which needs a Hugging Face account and acceptance of Meta's gated terms; FLUX.2 needs about 16 GB of free memory, Intel Macs are unsupported, and generative fill has been tested only on Apple Silicon. Inference is local and needs no paid API, but the agent views the photo, masks and crops, which sends them to its model provider.

**Status:** SAM, LaMa and FLUX.2 [klein] 4B are Apache 2.0; SDXL inpainting carries OpenRAIL++-M use restrictions. Early-stage.

## PhotoCraft

- Type: Application + CLI + MCP server
- GitHub: https://github.com/storytold/photocraft
- Tags: Image Processing
- Added: 2026-12-23

Open-source image editor in Rust with layers, masks, adjustment layers, smart objects, type, vector shapes and a brush engine, in RGB, CMYK, Lab and grayscale up to 32 bits per channel. Opens and saves layered PSD and PSB files, carrying over data it does not model. The interface, CLI and MCP server share one set of commands, so an agent can edit files or drive the open application.

**Limits:** No generative features or Photoshop plug-in support. The maintainers say it is not yet a replacement for daily professional work.

**Requires:** Installers for Windows, macOS, Linux and FreeBSD, plus a WebAssembly build. The headless MCP server must be given its read and write folders.

**Status:** Early alpha. MIT or Apache-2.0; the bundled German spelling list is CC BY-SA 4.0.

## Pivxel

- Type: Desktop application + CLI + MCP server
- GitHub: https://github.com/Pivxel/Pivxel
- Tags: Animation, Pixel Art, Games
- Added: 2026-12-15

A Rust and wgpu pixel-art editor in which a coding agent and the artist work on the same open document. The agent draws through MCP tools for pixel coordinates, shapes, mirroring, outlines, colour ramps, text maps, selections, palette remapping and directional shading. It checks its work with a `preview` image that has a grid and rulers, and with a `lint` tool for stray pixels, doubled corners and near-duplicate colours. The editor has layers, frames with their own durations, tags, onion skins, tilemaps, drawing symmetry, and 2.5D sprite stacking with turntable sheets. An audio track with a waveform helps time the frames. It imports Aseprite files and .gpl, .pal and .hex palettes, and exports PNG, sprite sheets, GIF and Windows cursors. A window-free CLI and sandboxed Luau mods use the same tools.

**Limits:** Aseprite group nesting and tilemap layers are not imported, and five blend modes become Normal.

**Requires:** The prebuilt installer and zip are for Windows x64 only; other systems build from source with Rust. The MCP server listens on 127.0.0.1 with a per-session token, and agents attach to the open window through a stdio bridge.

**Status:** Six tagged releases from 3 to 15 December 2026 (v0.7.0), two contributors. MIT.

## Pixel Brawl

- Type: Skill + CLI sprite generator
- GitHub: https://github.com/lasombraz/pixel-brawl
- Tags: Animation, Pixel Art, Games
- Added: 2026-12-29

Makes side-view pixel-art fighters from a small JSON file: ten moves, four weapons and effects on separate matching sheets, so a weapon can be swapped without redrawing the body. Characters are drawn by code, or painted by an image model over fixed pose cards and then cleaned to one grid and palette. Writes PNG sheets with timing, hit-frame and hand data, plus files for Phaser 3 and Godot 4.

**Limits:** Side view only, with one body build. The author has not opened the Godot files in Godot, and tried painting with one character.

**Requires:** Node.js 18+. Painting needs an image model, usually paid; drawing by code is free.

**Status:** First released December 2026, v0.1. MIT; example pictures are CC0.

**Tested:** December 2026 on Windows 10 with Node.js 24: six code-drawn characters were built, and three played in Phaser 3.90. Painting and Godot were not tested.

## Pixel Snapper

- Type: CLI + WebAssembly library
- GitHub: https://github.com/Hugo-Dz/spritefusion-pixel-snapper
- Tags: Pixel Art, Image Processing
- Added: 2026-12-14

Repairs pixel art made by image models, whose pixels vary in size and drift off the grid. It first reduces the image to a palette with seeded k-means, then finds the hidden pixel size from peaks in the horizontal and vertical gradient profiles, places the grid lines on both axes, and redraws each cell in its most common colour, optionally mapped to a fixed hex palette. A Rust command-line tool that also processes whole folders, with a WebAssembly build for the browser.

**Limits:** Uses one estimated pixel size for both axes, and falls back to a fixed number of segments when it finds no grid.

**Requires:** Rust (Cargo) or Homebrew for the CLI; wasm-pack to build the WebAssembly module.

**Status:** First published in November 2025; 1.0.0 on crates.io (July 2026). Main maintainer from Sprite Fusion, with three outside contributors. MIT; a paid desktop edition is optional.

## Pixel2Motion

- Type: Skill + Python verification toolkit
- GitHub: https://github.com/nolangz/pixel2motion
- Tags: CSS, HTML, SVG, Animation, Reference Reconstruction
- Added: 2026-12-01

Reconstructs raster logos as editable SVG and creates animated brand identities, separating static vector reconstruction from motion choreography. Includes geometric overlay comparisons, Bézier inspection, deterministic frame capture, and continuity checks; exports HTML, SVG, and CSS.

**Limits:** Complex logo fitting is agent-guided, not guaranteed automatic vectorization.

**Requires:** Python 3.10+, Pillow, NumPy, and Chromium with Playwright for verification.

## Pixelbolt

- Type: JavaScript toolkit + CLI + MCP server + skill + local studio
- GitHub: https://github.com/skulitom/Pixelbolt
- Tags: JavaScript, Animation, Procedural Generation, Pixel Art, Visual Effects, Games
- Added: 2026-12-03

Procedural pixel-art production from editable JSON recipes, with material simulations, terrain tiles, animated sprites, palette controls, frame inspection, and PNG sprite sheets, animated PNG, GIF, and texture atlas exports.

**Limits:** Visual quality depends on authored recipes, and material simulations are intended for visual effects rather than scientific accuracy.

**Requires:** CLI requires Node.js 20+; browser playground available.

## pixelfx

- Type: Toolkit + skill
- GitHub: https://github.com/patch-gg/pixelfx
- Tags: JavaScript, Pixel Art, Visual Effects, Games
- Added: 2026-11-20

244 code-driven pixel-art effects and a skill for creating custom effects and exporting sprite sheets.

## PixilUI Icons

- Type: Animated SVG icon library + framework components
- GitHub: https://github.com/pixilui/pixilui-icons
- Tags: CSS, SVG, React, Animation
- Added: 2026-12-28

1,490 line icons that move when their button is hovered or focused; 84 of them also show states such as working, done or failed. The movement is CSS inside each SVG, so no animation library is needed. Supplied as plain SVG and as React, Vue and Svelte components, each also in a still version.

**Limits:** Reduced-motion settings keep the icons still. The `brand-` files are company logos, which the MIT licence does not cover.

**Status:** Version 1.0.0, December 2026. MIT.

**Tested:** December 2026 on Windows 10: 45 icons in a plain HTML page moved correctly in Chrome 159 and Firefox 162. The framework components were not tested.

## Plotter

- Type: Skill + SVG illustration catalogue + Python tools
- GitHub: https://github.com/pasqualevitiello/plotter
- Tags: Python, SVG, Animation, Illustration, Diagrams
- Added: 2026-12-22

Draws flat monochrome blueprint illustrations as editable SVG for interfaces, agent systems, empty states and feature concepts. Each drawing explains one construction relationship on a fixed canvas, with one stroke weight in currentColor and opacity and dash patterns with set meanings. Includes 110 reference drawings, a visual grammar, an animation workflow, a standard-library checker for the drafting rules (stroke width, label size, weight and ink, gradients, skew, canvas size) and a browser renderer for visual review.

**Limits:** The checker tests the drafting rules, not whether a drawing explains its idea.

**Requires:** Python 3; Chrome or Edge for rendering.

**Status:** Single maintainer; extracted from the coss repository in autumn 2026. MIT; the bundled Cal Sans font is under the SIL Open Font License.

## powershot-threejs

- Type: JavaScript library + Three.js post-processing
- GitHub: https://github.com/cl0nazepamm/powershot-threejs
- Tags: JavaScript, Three.js, WebGPU, Shaders, Visual Effects
- Added: 2026-12-11

Camera and film emulation passes for the Three.js WebGPU renderer, written in TSL: mid-2000s digicam noise, sharpening and JPEG blocking; VHS and camcorder tape artefacts; a motion-picture negative-to-print chain with per-layer density curves, grain, halation, gate weave and four Kodak stock presets; night-vision, NightShot and near-infrared looks; and a sunlight lens-flare model traced from a lens prescription. Works on rendered scenes or on images and video used as textures.

**Limits:** Stock responses are the maintainer's models, not verified against film.

**Requires:** Film mode replaces tone mapping and needs scene-linear input; the full flare model needs WebGPU, with a reduced WebGL2 fallback. three r185+.

**Status:** Single maintainer since June 2026, and the npm release lags the repository.

## Procedural Art

- Type: Skill collection + Python rendering and painting engines
- GitHub: https://github.com/dogum/procedural-art
- Tags: Python, Animation, Illustration, Procedural Generation, Generative Art
- Added: 2026-12-01

Code-driven landscape and painting workflows with procedural terrain, spectral pigment mixing, bristle strokes, watercolor washes, paper texture, and temporally coherent animated paintings. Includes Python implementations and rendered examples without image-generation models.

**Limits:** Physical fidelity and rendering performance remain unverified.

## Projection Mapper

- Type: Browser application + skill collection
- GitHub: https://github.com/AlixzanderDC/projection-mapper
- Tags: WebGL, Visual Effects
- Added: 2026-12-07

Browser-based projection mapping in plain HTML and JavaScript with WebGL2: perspective-correct corner pinning, warp grids for curved surfaces, polygon masks, camera-assisted calibration, multi-projector edge blending, and 360° mapping onto spheres across several projectors. Exports shape mattes and SVG guides for content production and can bake a projector's output to MP4 for standalone players (Node.js, Playwright and FFmpeg). Four accompanying skills cover mapping geometry, blending, show workflow and Premiere/After Effects content.

**Limits:** No DMX, OSC or MIDI control, and one cue per show file. Calibration and sync are maintainer-reported.

**Requires:** Python 3 for the local server.

**Status:** Built for a single show in October 2026. Demo content is themed on Batman's Arkham Asylum; third-party trademarks apply.

## pscat

- Type: PostScript interpreter + CLI + MCP server + skills
- GitHub: https://github.com/PSCatLabs/pscat
- Tags: Rust, SVG, Illustration, Typography, Generative Art
- Added: 2026-12-20

PostScript and EPS renderer in Rust for exact vector work and generative art: renders to PNG, SVG and PDF from the command line, a Rust library, WebAssembly in the browser, or an MCP server. Libraries cover page templates, charts, QR codes, handwriting, watercolour and oil painting, printmaking and a LaTeX chalkboard, all as seeded programs that re-render identically. Can show a program drawing stroke by stroke. Output is tested against Ghostscript. Ships agent skills and plugins for Claude Code and Codex, and has a browser playground.

**Limits:** Programs are written in PostScript. The optional hosted MCP server receives the programs and images it renders.

**Requires:** A release binary for macOS, Linux or Windows, or Rust via `cargo install pscat`; the WebAssembly renderer is on npm.

**Status:** Pre-1.0 (0.8.0, 4 December 2026). MIT or Apache-2.0; embedded fonts are OFL-1.1 and LPPL-1.3c, and colour emoji CC BY 4.0, which needs attribution.

## PureJsImage

- Type: TypeScript image library
- GitHub: https://github.com/PureJsImage/PureJsImage
- Tags: TypeScript, Image Processing
- Added: 2026-12-18

Image processing for Node.js and browsers in TypeScript with no runtime dependencies. It opens, resizes, crops, converts and writes JPEG, PNG, WebP, AVIF, JPEG XL, GIF, TIFF and other formats, and reads over a hundred scientific and geographic raster formats. Some formats are processed by rows, strips or tiles to limit memory. Optional WebAssembly speeds up selected codecs and downscaling.

**Limits:** Per the project's own benchmark, Sharp is faster where native binaries work. Lossy JPEG XL animation writing is experimental. Low-memory processing applies only to some formats.

**Requires:** Node.js 22 or later, or a modern browser.

**Status:** Pre-1.0 (0.26), frequent releases. MIT.

## qoolr

- Type: Rust library + CLI + Python and JavaScript packages + web application
- GitHub: https://github.com/minimaxir/qoolr
- Tags: JavaScript, Python, Rust, SVG
- Added: 2026-12-31

Makes and reads colourful codes like QR codes that hold about ten times as much text, or a small file. Codes can use your own colours, take on a shape and be saved as SVG, and stay readable when tilted, blurred, shaded or partly covered.

**Limits:** Phone cameras and ordinary QR readers cannot read them; the reader needs qoolr too. The format may change before version 1.0.

**Requires:** Rust, Python 3.11+, Node.js 22+ or a current browser. No server: everything runs on the device.

**Status:** Published 30 December 2026, v0.1.0, by Max Woolf. MIT.

**Tested:** December 2026 with Node.js 24: a 1,066-byte text was read back exactly from nine altered pictures, including rotation, perspective, blur, shadow, greyscale and a covered area. Real photos were not tested.

## Reference Score

- Type: CLI + browser application + Blender scripts
- GitHub: https://github.com/paseriINU/reference-score
- Tags: Python, Blender, Reference Reconstruction
- Added: 2027-01-01

Scores a picture against a reference, for anyone rebuilding an image or a 3D character step by step. It divides the reference into areas by colour, gives each one a mark for shape and one for colour, and says what is off, for example "right edge 14 pixels too far right" or "too dark". The command line also compares each version with the best one so far, can restore the files behind it, and tells a coding agent when to stop and ask. The browser page needs no installation and sends no pictures anywhere.

**Limits:** Interface, messages and documentation are in Japanese only. Both pictures need the same view and framing. A high total can hide a visible fault: a circle moved by 14 pixels still passed, with 97 of 100 overall, so read the marks of the single areas. It measures likeness, not quality.

**Requires:** A current browser, or Python 3.10+ with NumPy and Pillow for the command line. The optional depth check needs PyTorch and a model download; the Blender scripts were made with Blender 5.3.

**Status:** Published 31 December 2026 by a single maintainer. MIT, with parts from Apache-2.0 and MIT projects; the Blender scripts are MIT or GPL-3.0-or-later.

**Tested:** January 2027 on Windows 10 with Python 3.13: shifted, recoloured and faded parts in our own pictures were found in the right place, also in Chrome 159 and Firefox 162. 39 of its 42 tests passed, two were skipped, and one failed only on how Windows paths are quoted in a message. One comparison took about 25 seconds on the command line. Depth check and Blender scripts were not run.

## rekix

- Type: MCP server + SVG animation engine
- GitHub: https://github.com/nadeeshafdo/rekix
- Tags: CSS, SVG, Animation
- Added: 2026-11-29

Local agent-operated 2D vector, animation, and procedural audio studio, formerly Pica, using standalone .rekix.svg files, CSS keyframes, the Web Animations API, animation presets, visual inspection with coordinate grids, live preview, and deterministic frame capture. Exports SVG, raster images, animated WebP, WAV, MP3, and MP4.

**Requires:** Bun, with Chromium and FFmpeg needed for animated, MP3, and video exports.

## Rustorizer

- Type: CLI + local browser application + HTTP API
- GitHub: https://github.com/dqev/rustorizer
- Tags: SVG, Reference Reconstruction
- Added: 2026-12-03

Deterministic raster-to-vector conversion of PNG, JPEG, WebP, BMP, and GIF images into editable SVG, with tracing algorithms, illustration and line-art presets, gradient handling, and background removal.

**Limits:** Complex-image reconstruction quality remains unverified.

**Requires:** Documented setup scripts target Unix-compatible shells, and native Windows installation is not established.

## Sakushi Lab

- Type: Application
- GitHub: https://github.com/piccoripico/sakushi-lab
- Tags: Generative Art
- Added: 2026-11-21

Interactive optical-illusion playground with adjustable parameters and PNG, SVG, WebM, and shareable-URL exports.

## Say Sans

- Type: Colour font + Python build scripts
- GitHub: https://github.com/adammiribyan/saysans
- Tags: Typography
- Added: 2026-12-26

A font that shows how English words are pronounced while you read. Small red hints above the letters give the sound, silent letters turn grey and the stressed part is bold. It works through ordinary font rules, without JavaScript, and a setting controls how many hints appear.

**Limits:** General American pronunciation only. Words with two pronunciations often stay without a hint. Needs a line height of about 1.8 and an application that supports colour fonts.

**Status:** Early version, published 25 December 2026 by a single maintainer. OFL-1.1 for the font, Apache-2.0 for the code.

**Tested:** December 2026 on Windows 10: displayed correctly in Chrome 159 and Firefox 162.

## Scanimation Studio

- Type: Application
- GitHub: https://github.com/Labiless/scanimation
- Tags: Animation
- Added: 2026-11-21

Creates barrier-grid animations from images, GIFs, or text, with live previews and print-sized PNG or paired A4 PDF exports.

## Shader Skills

- Type: Skill collection + GLSL library + verification toolkit
- GitHub: https://github.com/gokayfem/shader-skills
- Tags: WebGL, WebGPU, Shaders, Procedural Generation, Generative Art, Visual Effects
- Added: 2026-12-02

Reusable GLSL functions, interactive WebGL2 studies, WebGPU environments, shader bundling and compilation checks, and GPU-based mathematical verification for procedural terrain, oceans, clouds, optical materials, and other visual effects.

**Limits:** Published performance measurements are hardware-specific; analytical ocean waves do not constitute a full hydrodynamic simulation.

## Shadertoy Preflight

- Type: Browser application + CLI + GitHub Actions workflow
- GitHub: https://github.com/lmccandless/shadertoy-preflight
- Tags: WebGL, Shaders, Performance, Testing, Debugging
- Added: 2027-01-02

Checks Shadertoy-style shaders before they are published. Takes GLSL or a Shadertoy JSON export, compiles each pass, renders simulated frames with buffers and feedback, and reports errors by pass and line. Also compares a shader with an earlier version, pixel by pixel and in time per pass, and shows how the passes are connected. The browser version is a single HTML file that works offline; the command line writes JSON for agents and automated checks.

**Limits:** WebGL 2 only, so no WGSL or Three.js TSL. An independent checker: a pass does not guarantee that Shadertoy accepts the shader.

**Requires:** A browser with WebGL 2. The command line needs Node.js 22 or later and an installed Chrome or Edge, or a WebDriver session for Firefox and Safari.

**Status:** Release candidate 0.1.0-rc.8, published 2 January 2027 by a single maintainer. MIT.

**Tested:** January 2027 on Windows 10 with Node.js 24 and Chrome 159: its 24 tests passed. On Intel Iris Xe through Direct3D 11, our own two-pass shader with feedback passed, a deliberate mistake was reported with its pass and line, and a changed version was compared with the original.

## Shift

- Type: Desktop font editor + CLI + MCP server
- GitHub: https://github.com/shift-editor/shift
- Tags: Typography
- Added: 2026-12-27

Font editor for drawing glyphs and building variable fonts, with a command line that lets agents create glyphs, set kerning, check character coverage, render proofs and compile a TTF. The MCP server is meant for looking at an open font: it reads data, takes pictures and controls the view.

**Limits:** An alpha. Some documented commands, such as import and WOFF2 output, are not in version 0.2.0. Windows builds are unsigned and updated by hand. The MCP server is off by default.

**Status:** Version 0.2.0, 10 November 2026, mainly by one maintainer. MIT or Apache-2.0.

**Tested:** December 2026 on Windows 10: a new two-weight variable font with kerning was built from the command line and confirmed in HarfBuzz, and the app opened it. The MCP server and drawing by hand were not tested.

## sketch-svg-match

- Type: TypeScript library
- GitHub: https://github.com/made-in-common/sketch-svg-match
- Tags: JavaScript, TypeScript
- Added: 2026-12-11

Searches SVG icon collections by freehand sketch, by another SVG or by an already-indexed icon, using classical image descriptors rather than machine learning. A built-in TypeScript rasterizer renders a subset of SVG (paths with arcs, basic shapes, group transforms, fill rules, opacity and luminance masks; not `<use>`, clip paths or stylesheets) to 32×32 bitmaps, extracts outlines so filled and stroked icons compare alike, and scores them with HOG, distance-field, hybrid or dHash descriptors. Indexes build from SVG strings or Iconify JSON and save to a compact binary format; optional matching of horizontal mirrors and 90-degree rotations multiplies query time, and a Web Worker helper builds indexes off the main thread. Extracted from and used by the Icônes icon explorer.

**Limits:** Query times and accuracy (18 scripted test sketches) are maintainer-reported.

**Requires:** Runs in browsers and Node.js without runtime dependencies.

**Status:** First released December 2026 (0.1.0); single maintainer.

## Spotkit

- Type: Skill
- GitHub: https://github.com/Devesh-Shirsath/spotkit
- Tags: SVG, Illustration
- Added: 2026-11-21

Produces editable SVG spot illustrations from 12 defined layouts, with a design specification, examples, and validation scripts for consistent illustration sets.

## Sprite Stacking

- Type: Skill + Python toolkit
- GitHub: https://github.com/danielwh2/sprite-stacking
- Tags: Python, Pixel Art, Games, Reference Reconstruction
- Added: 2026-11-26

Reconstructs rotatable pseudo-3D pixel-art objects from four orthographic views using voxel carving and stacked layers; includes an HTML viewer, lighting, shadows, normal maps, and directional sprite-sheet export.

**Requires:** Python, Pillow, and NumPy.

## Sprite Studio

- Type: Application + CLI + MCP server + skill
- GitHub: https://github.com/lenhonbp/sprite-studio
- Tags: Animation, Visual Effects, Games
- Added: 2026-12-08

Local 2D game-asset studio for cutout bone rigs on PNG layers, with keyframe animation, IK solved with CCD and baked into keyframes, particle, trail and flipbook effects with size and alpha curves, a visual timeline, and a skill, CLI and local MCP server that edit the same project. Engine exports are baked PNG frames, atlases and JSON timing data.

**Limits:** Bones and keyframes stay editable only in its own project JSON. Effect adapters for Canvas, Phaser, Three.js, PixiJS, Unity, Cocos Creator and Godot are untested in those engines. The editor interface and most documentation are in Vietnamese.

**Requires:** Image generation relies on the host agent's tools. Node.js 22+, and Python with Pillow for the skill toolkit.

**Status:** Early-stage single-maintainer project; single commit and no releases at the time of review.

## SpriteCast

- Type: Skill + Claude plugin + Python asset-production toolkit
- GitHub: https://github.com/Sunghwan0112/spritecast
- Tags: Animation, Illustration, Pixel Art, Isometric, Games
- Added: 2026-12-02

Creates animated 2D game assets using deterministic 3D motion, proportions, perspective, and lighting as guides for image-generated styling. Supports multidirectional walking cycles, action sequences, isometric props, and pixel-art sprites.

**Requires:** Automated image generation requires external API access and may incur costs; a manual image-generation workflow is documented.

## Style Atlas

- Type: Skill + interactive visual reference library
- GitHub: https://github.com/wailii/style-atlas
- Tags: HTML, Illustration, Typography
- Added: 2026-11-30

Comparative visual design library with reusable rendering functions, HTML examples, design specifications, and screenshot comparisons covering printmaking, typography, illustration, photography, and other styles.

**Limits:** Documentation predominantly Chinese.

**Requires:** Screenshot validation requires Chrome and Node.js 22+.

## SVG Animation Studio

- Type: Skill collection + SVG toolkit + Claude plugin
- GitHub: https://github.com/ChanMeng666/chanmeng-svg-animation-studio
- Tags: SVG, Animation, Illustration
- Added: 2026-11-29

Composable SVG animation primitives and builders for logos, mascots, loaders, illustrations, and animated README demos, with snapshot tests and GitHub SVG compatibility checks.

## SVG Skills

- Type: Skill collection + Python utilities
- GitHub: https://github.com/syi0808/svg-skills
- Tags: SVG, Illustration, Reference Reconstruction
- Added: 2026-11-26

Three skills for illustration planning, editable vector illustration, and image-to-SVG reconstruction, with rendering and validation scripts.

**Limits:** Accurate reconstruction of complex photographs is not established.

**Requires:** Check the current installation layout.

## svg-techo

- Type: JavaScript library + skill
- GitHub: https://github.com/licher255/svg-techo
- Tags: JavaScript, SVG, WebGL, Animation, Procedural Generation, Visual Effects
- Added: 2026-12-04

Deterministic procedural graphics library with 19 SVG generators and additional WebGL effects for graphic textures, animated backgrounds, technical overlays, and decorative materials. Includes seeded randomness, time and parameter controls, reusable JavaScript, TypeScript declarations, and examples without runtime npm dependencies.

**Status:** Very early-stage; production readiness remains unverified.

## svg2lottie

- Type: Rust/WebAssembly compiler + npm package + CLI + skill
- GitHub: https://github.com/XueHua-s/svg2lottie
- Tags: CSS, SVG, Animation
- Added: 2026-12-22

Compiles SVG shapes animated with CSS @keyframes into Lottie v5 JSON for lottie-web, lottie-react-native and Expo. Motion stays in readable SVG and CSS that a developer or coding agent edits and reviews in Git, and a timing change recompiles exactly instead of hand-editing keyframe arrays. Handles paths and basic shapes, solid fills and strokes, transforms and transform origins, opacity, line drawing with stroke-dashoffset, standard and cubic-bezier easing and alternating loops, and reports elements it skipped. Runs locally in Node.js or in a browser worker; includes a browser converter with timeline scrubbing and ten example animations.

**Limits:** Covers a subset of SVG and CSS: gradients, filters, masks, images, text, `use` elements and stepped easing are skipped or rejected.

**Requires:** Node.js 22+ for the npm package and CLI.

**Status:** New (created 9 December 2026; npm 0.3.1, 20 December). MIT.

## Text-to-Lottie

- Type: Skill + animation framework + preview studio
- GitHub: https://github.com/diffusionstudio/lottie
- Tags: Animation
- Added: 2026-12-01

Creates editable Lottie JSON animations through coding agents, with a local live-preview studio, timeline scrubbing, SVG-based source material, customization controls, and HTML embedding.

**Limits:** Animation quality depends on the implementation and source material; complex effects are limited by Lottie rendering capabilities.

## textmode.js

- Type: JavaScript creative coding library
- GitHub: https://github.com/humanbydefinition/textmode.js
- Tags: JavaScript, WebGL, Animation, Generative Art, Visual Effects
- Added: 2026-12-11

Real-time text-mode graphics library for the browser with a p5.js-style sketch API: per-cell glyphs, character and background colours, rotation and 2D or 3D primitives drawn on a WebGL2 glyph grid, plus layers with 14 blend modes, TTF, OTF and WOFF fonts, bitmap tilesets, image and video conversion to glyphs, custom GLSL shaders, seeded randomness and noise, and mouse, touch and gamepad input.

**Requires:** WebGL2 with no fallback.

**Status:** The repository publishes only minified MIT-licensed bundles and 387 example sketches; the TypeScript source is kept private. Export (PNG, SVG, GIF, MP4, text) and filters are separate MIT add-ons, and the textmode.synth.js add-on is AGPL-3.0. Single maintainer; pre-1.0, first released July 2025.

## TextureCraft

- Type: Desktop application + CLI + MCP server
- GitHub: https://github.com/storytold/texturecraft
- Tags: Procedural Generation
- Added: 2026-12-05

Rust-based 3D texture-painting application with layered PBR materials, masks, procedural brushes, UV-seam painting, map baking, model imports, and texture or textured-model exports. Supports programmatic editing through a CLI, JSON commands, and MCP.

**Limits:** GPU performance, installation, and MCP interoperability remain independently untested.

**Requires:** Release packages are published for Windows, macOS, Linux, and FreeBSD, with a WebAssembly browser build.

## Typography Skills

- Type: Skill collection + technical references
- GitHub: https://github.com/jpoindexter/typography-skills
- Tags: CSS, Typography, Design Systems, Performance, Accessibility
- Added: 2026-12-06

Focused typography guidance derived from established typography books, covering microtypography, editorial composition, layout systems, variable fonts, multilingual typesetting, accessibility, design tokens, critique, and font-loading performance.

**Limits:** Framework-independent instructions rather than an executable validator; some recommendations are prescriptive, and agent effectiveness remains unverified.

## unphoto

- Type: Browser application + CLI + GitHub Action
- GitHub: https://github.com/Noamcelermajer/unphoto
- Tags: Image Processing
- Added: 2027-01-02

Turns a phone photo of a screen into a straight, clean picture and copies its text. Small neural networks find the screen, remove moiré and noise and even out the light; the perspective is then corrected. Photos are processed on the device. The GitHub Action answers issues that contain such photos with the cleaned picture and its text.

**Limits:** Text can contain wrong characters, so codes need checking against the picture. Reads Latin letters, Chinese and Japanese. By the maintainer's figures it finds the screen correctly in 75 % of 124 real photos; in the browser the corners can be moved by hand.

**Requires:** A browser, with about 45 MB downloaded on the first visit, or Node.js 20 or later for the command line.

**Status:** Version 1.1.0, published January 2027. MIT; the text reader is Apache-2.0.

**Tested:** January 2027 on Windows 10 with Node.js 24: the command line read all the text in a simulated photo of an error screen in 39 seconds, but left a border around the screen. A sample photo of a blue screen came out straight and readable, with a few wrong letters in the text.

## Unslop

- Type: Skill + Claude plugin
- GitHub: https://github.com/heydamir/unslop
- Tags: CSS, HTML, Typography, Interface Design
- Added: 2026-11-21

Audits generic AI-looking interfaces and guides targeted improvements to layout, typography, spacing, copy, and motion; supports plain HTML/CSS and can optionally use Playwright for visual capture.

## VectorRabbit

- Type: Browser application + C++ tracing engine in WebAssembly
- GitHub: https://github.com/off-by-some/VectorRabbit
- Tags: SVG, Illustration
- Added: 2027-01-01

Turns PNG, JPG and WebP pictures into editable SVG in the browser, without an account or upload. It rebuilds shapes, outlines and linear or radial gradients from the pixels, and the built-in editor groups and merges shapes, recolours them and adjusts gradients on the picture. Groups are exported as named SVG groups that can be styled with CSS. Also exports PNG, JPG and WebP at larger sizes.

**Limits:** Made for logos and illustrations; a photograph can need well over a thousand shapes and looks drawn. Small lettering is traced as shapes, not text.

**Requires:** A current browser. Node.js to build it from source.

**Status:** First published December 2026; single maintainer. MIT.

**Tested:** January 2027 on Windows 10 with the hosted page: a 400 × 300 test picture with lettering became 26 shapes in under 3 seconds in Chrome and, enlarged four times, was closer to the original than normal enlargement, with slightly uneven letter edges. A sample picture was also traced in Firefox. Photographs were not tested.

## Vibe Motion Skills

- Type: Skill collection + creative coding implementations
- GitHub: https://github.com/vibe-motion/skills
- Tags: SVG, Animation, Procedural Generation, Generative Art, Visual Effects, Physics
- Added: 2026-11-29

Specialized procedural visual experiments including woven curtain physics, swimming fish, perspective illusions, animated SVG logo reconstruction, 3D Chladni patterns, and optical distortion.

**Requires:** Some skills require separate repositories.

**Status:** Check individual licenses before commercial use.

## vpype

- Type: Python library + CLI + vector graphics processing toolkit
- GitHub: https://github.com/abey79/vpype
- Tags: Python, SVG, Generative Art
- Added: 2026-12-05

Line-based vector graphics processing for generative art and physical pen plotting, with precise page layouts, geometric transformations, multilayer SVG processing, path optimization, procedural artwork generation, and HPGL export. Plugins extend hatching, halftoning, and pixel-art plotting.

**Limits:** Not a general SVG renderer and does not preserve every SVG feature.

## wasm-vips

- Type: JavaScript library (WebAssembly)
- GitHub: https://github.com/kleisauke/wasm-vips
- Tags: JavaScript, Image Processing
- Added: 2026-12-11

libvips compiled to WebAssembly for browsers, Node.js and Deno: operations are chained into a pipeline that runs only when written out, streaming the image through in parallel sections instead of holding it whole in memory. Exposes libvips resizing, colour management, compositing, convolution and format conversion with TypeScript declarations; reads and writes JPEG, PNG, WebP, GIF, TIFF and Ultra HDR, with JPEG XL and AVIF/HEIF in separately loaded modules.

**Limits:** Memory is capped at 2 GiB.

**Requires:** In browsers it needs SharedArrayBuffer, so pages must be cross-origin isolated with COOP and COEP headers.

**Status:** Still described as early development; single maintainer. MIT, with bundled LGPL-3.0 libraries (libvips, GLib, libheif, libexif).

## Wet Pixels

- Type: Skill + Python toolkit
- GitHub: https://github.com/DeadInternetStudios/wet-pixels
- Tags: Python, Animation, Pixel Art, Games
- Added: 2026-12-31

Drawing and correction tools for pixel-art animation. Imports PNG, OpenRaster and sprite sheets with Aseprite timing, keeps layers editable, and exports sprite sheets with frame times and anchor points as JSON for any game engine. Hand corrections are stored separately and applied again after the drawing changes; where both changed the same pixel, it stops and asks.

**Limits:** The lighting, rain and snow need Godot 4.8 and a graphics card. Early version; expect changes.

**Requires:** Python with Pillow. No image model and no network connection.

**Status:** Published 30 December 2026 as an alpha (v0.2.0-alpha.1). Software MIT; the studio's films, pictures and brand art are not included.

**Tested:** December 2026 on Windows 10 without Godot: a six-frame walk with uneven timing was imported and exported with identical pixels and times, and conflicting corrections were refused as documented.

## xprite-phase

- Type: TypeScript library + WebGL2 renderer + Godot shaders
- GitHub: https://github.com/rhinoc/xprite-phase
- Tags: TypeScript, Procedural Generation, Pixel Art, Visual Effects
- Added: 2026-12-13

Procedural weathering and transformation for existing 2D pixel art: derives 2.5D geometry from a sprite or from scene layers (height, normals, distance fields, wind and canopy shelter, shorelines) and bakes phase-field maps for eight presets, among them snow, rain, desert sand, moss, petrification and ember dissolve, that progress in discrete pixel steps and keep colours to an Oklab-adapted palette instead of alpha fades, with particles that collide with the derived ledges. Runs in browsers and Node.js, with an optional WebGL2 renderer and Godot 4 canvas shaders that read the baked map.

**Status:** Early single-maintainer release (0.1.0, November 2026) from the Xprite pixel editor's libraries. MIT.

## Yanshi

- Type: Painting engine + MCP server + skills
- GitHub: https://github.com/gradetwo/yanshi
- Tags: WebGPU, Illustration
- Added: 2026-12-17

Headless painting engine in which an agent paints through MCP tools: brush strokes with pressure, layers, blending media and vector tracing, each edit an atom appended to a log so the picture is the fold of that log and a `.yanshi` package rebuilds it elsewhere. One Rust kernel renders natively and as WebAssembly in the browser viewer, with oil, watercolour, pencil, marker, pixel and ink media, 211 brushes, RAW photo development and timelapse output. Skills cover painting, photo styling, vector tracing and font identification.

**Limits:** Tool counts differ between its documents (151 core, 234 with every group). Most commits are automated. The gallery is a showcase, not acceptance evidence.

**Requires:** Prebuilt binaries for macOS, Linux and Windows (an MSI in the nightly); no paid service. An access key is needed only when serving beyond localhost.

**Status:** Developed since September 2026; stable 0.3.2 (31 October 2026) and a nightly build (17 December 2026). MIT; brushes and textures CC0, a lens-data subset CC BY-SA 3.0.

## ZigZag

- Type: Desktop application + CLI + MCP server
- GitHub: https://github.com/simpsoka/zigzag
- Tags: SVG
- Added: 2026-12-11

Open-source embroidery editor in Rust that turns SVG artwork or traced logo images into machine embroidery, with fill, satin, running, appliqué, cross-stitch and other stitch types, lettering, a stitch-out preview, worksheets, and export to PES, DST, EXP, JEF and VP3. Documents stay SVG with stitch settings stored inside. A built-in MCP server and an agent panel running Claude Code, Codex or Antigravity let agents create and edit designs. Sends to a Brother Skitch over Bluetooth through a reverse-engineered protocol.

**Limits:** Wi-Fi sending is maintainer-reported on one Brother model and USB sending is untried on real machines.

**Requires:** Windows, macOS and Linux; an optional zigzag.diy account adds sharing and sync.

**Status:** Apache-2.0 without trademark rights; Hershey fonts carry attribution conditions. Public since November 2026 and developed partly with AI coding agents.
