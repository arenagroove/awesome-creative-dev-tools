# 3D & Technical Visualization

> 120 3D & technical visualization resources for creative developers, each checked against its source: 3D Printing Skills, 3Dviz Pro Max, agentcad, Ajian Motion, Anatomy, AnyMachine and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 526 resources, updated 2027-01-02. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/3d-technical-visualization/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## 3D Printing Skills

- Type: Skill collection + Python scripts
- GitHub: https://github.com/Yazkard/3d-printing-skills
- Tags: Python, CAD
- Added: 2027-01-02

Eleven skills that teach a coding agent to design parts for filament 3D printers: gaps between parts that slide, turn or press together, shapes that print without supports, strength, filament choice, magnets, threaded inserts, screws, clips and hinges, and finding why a print failed. Three scripts also work without an agent: one checks a model before printing and compares which side to put down, one makes small test pieces for choosing a fit or hole size, and one puts a logo on a model with a separate STL file per colour. The guidance marks which numbers were proven in print and which are only starting points.

**Limits:** Dimensions are for a 0.4 mm nozzle. The model check samples wall thickness at random points and does not replace the slicer preview; it ends without an error code even when it reports a STOP, so an automated step has to read its text. The logo script needs a flat face.

**Requires:** Python 3 with NumPy, trimesh, Shapely and a few other packages for the scripts.

**Status:** First published January 2027; single maintainer. MIT.

**Tested:** January 2027 on Windows 10 with Python 3.13: the model check judged five sample parts correctly, including an unsupported ledge, a wrong unit and an open mesh; the holes of a test piece measured within 0.01 mm of the requested size; and a two-colour logo came out as three watertight files. Nothing was printed.

## 3Dviz Pro Max

- Type: Skill + Three.js toolkit
- GitHub: https://github.com/viettranx/3dviz-pro-max
- Tags: Three.js, Blender
- Added: 2026-11-21

Agent-guided 3D visualization with 22 reusable scene kits, 37 runnable Three.js studies, Blender workflows, and captured verification examples.

## agentcad

- Type: CLI + MCP server + skill
- GitHub: https://github.com/jdilla1277/agentcad
- Tags: Python, Procedural Generation, CAD
- Added: 2026-12-01

Local parametric CAD workflow using Python and build123d, with editable modeling scripts, STEP and mesh exports, geometric measurements, version comparisons, validation, and browser previews.

**Limits:** Geometric validation does not establish structural strength or manufacturability. Published effectiveness results are limited to specific model and release configurations.

**Requires:** Python 3.12 recommended.

## Ajian Motion

- Type: Skill + Python motion engine + browser viewer
- GitHub: https://github.com/Ajian-Motion/ajian-motion
- Tags: Python, Animation, Procedural Generation
- Added: 2026-12-26

Generates human movement as editable data and exports it as BVH or JSON. Walking, running and sprinting are calculated from speed and duration; stairs, turns, vaults, pickups and everyday actions come from 200 presets whose settings and seed can be changed. Gestures and scenes are composed from timed events. A checker reports foot sliding, sudden jumps, joint limits and balance.

**Limits:** 15 of the original 18 motions are stored tracks. Generated motions can still slide a foot, and the checker counts only the floor as support, not stairs, and does not judge whether a movement looks natural. The optional AC02 preview character is non-commercial and may not be modified or redistributed.

**Requires:** Python 3.10 or 3.11, NumPy and SciPy; Node.js for pose reconstruction.

**Status:** Version 6.5.0, published January 2027 by a single maintainer. MIT for the engine, motion data and skeleton.

**Tested:** December 2026 on Windows 10: four new motions were exported as BVH and moved to another character. Walking and running transferred well; a composed reach looked awkward.

## Anatomy

- Type: Skill
- GitHub: https://github.com/wheresryan22/anatomy
- Tags: SVG, Illustration, Isometric, Explainers
- Added: 2026-11-20

Interactive isometric illustrations of machines and systems, with SVG, optional WebGL effects, and a beta 3D mode.

## AnyMachine

- Type: Experimental Blender Python toolkit + modelling and rigging reference
- GitHub: https://github.com/apekshik/anymachine
- Tags: Python, Blender, Animation, Procedural Generation, Reference Reconstruction
- Added: 2026-12-03

Reference workflows for constructing articulated mechanical assets in Blender from procedural geometry and generated meshes, with normalized joint controls, geometry overlap and motion checks, and GLB export/reimport comparisons.

**Limits:** Not an automatic machine generator, and checks do not establish physical accuracy.

**Requires:** Some workflows use external image-to-3D services.

## Arachne

- Type: Desktop application + Rust CLI + built-in agent
- GitHub: https://github.com/AvroraCL/arachne
- Tags: Three.js
- Added: 2026-12-16

Open-source 3D content-creation application in which a person and a coding agent edit the same project: mesh modelling and UV editing, layered PBR painting across texture sets and UDIM tiles, 2D vector and pixel drawing with text layers, keyframe and skeletal animation, and a native path tracer with Open Image Denoise. Agents work through a Rust CLI with offline self-describing schemas, revision-checked writes that refuse to overwrite concurrent edits, JSON receipts, previews and undo, while the workbench shows the changes live. A plugin declared once appears in the interface, the CLI, the built-in agent and MCP clients; an optional bridge runs Blender operators. Imports GLB and OBJ.

**Limits:** The maintainer's comparison with Blender MCP is a single run with one model. Most documentation is in Chinese; the README, the manual and part of the docs are in English. Four releases in four days, so it changes quickly.

**Requires:** Windows x64 (unsigned installer or portable zip) or macOS 14+ on Apple Silicon (not notarised); other systems run from source with Node.js 24 and Rust. The built-in agent is off by default and uses an OpenAI-compatible endpoint, which can be local.

**Status:** Early-stage (0.3.0, 15 December 2026), developed since November 2026 by one main author and five contributors. GPL-3.0-only.

## ArchLang

- Type: Floor-plan language + JavaScript library + CLI + MCP server + skills
- GitHub: https://github.com/ChanMeng666/archlang
- Tags: JavaScript, SVG, Procedural Generation, CAD
- Added: 2026-12-10

Text language and TypeScript compiler for 2D architectural floor plans: rooms, walls with joined junctions, doors, windows, stairs, furniture and dimensions, written with variables, loops and components and compiled to SVG, PNG, DXF (AutoCAD 2000 lines, arcs, text and hatches) or PDF. Reports room areas and door-based reachability, with advisory lint and a coarse grid-based circulation analysis. `impact` compares two versions of a plan, and `--lock` fails when named elements change, only for elements given explicit ids on the lowest storey. Ships an npm library, a CLI, an MCP server (local, or hosted by the maintainer), five agent skills, a VS Code extension and a browser playground that compiles in the page.

**Limits:** Not BIM or IFC, not for permit drawings, and no structural or building-regulation checks.

**Requires:** PNG and PDF need optional Node packages.

**Status:** Young project developed rapidly, largely with AI coding agents, by a single maintainer since June 2026.

## AuroraView

- Type: Python library + TypeScript SDK
- GitHub: https://github.com/try-auroraview/auroraview
- Tags: TypeScript, Python
- Added: 2026-12-11

Python library, built in Rust on wry and tao, for web-based tool interfaces in standalone desktop apps and in Maya, Houdini, Nuke, 3ds Max, Blender and Unreal, using the system WebView (WebView2, WKWebView or WebKitGTK). Provides Python–JavaScript calls, events and shared state, Qt widget embedding in Qt-based hosts (Blender gets floating windows only) and a TypeScript SDK with React and Vue adapters.

**Requires:** Windows is the main tested platform, and only Blender among the DCC hosts runs in CI. Its MCP server is a separate Rust crate built from source, whose page tools need WebView2's DevTools protocol.

**Status:** Alpha with APIs that may change before 1.0. MIT.

## Babylon.js MCP Servers

- Type: MCP server collection
- GitHub: https://github.com/BabylonJS/Babylon.js/tree/master/packages/tools
- Tags: Shaders, Procedural Generation, Visual Effects
- Added: 2026-12-13

Seven official MCP servers that let coding agents build Babylon.js editor documents through typed tools: node materials, node geometry, node particle systems, node render graphs, 2D GUI layouts, flow graphs and smart filters. Agents create graphs, add and connect blocks, set properties, run structural validation (not compilation) and import or export Babylon's own JSON formats; five also load and save Babylon snippets through Babylon's hosted snippet server. A local session server (127.0.0.1, no authentication) syncs a graph with the matching Babylon.js web editor: agent changes replace the editor's graph, and the editor's changes reach the agent only when the user pushes them, with the last writer winning.

**Limits:** Outputs are Babylon.js-specific.

**Requires:** Runs locally over stdio from the @babylonjs/mcp-servers npm package (first published June 2026) on Node.js 20.19+, 22.13+ or 24; no account needed.

**Status:** Apache-2.0.

## Blender Agent Skills

- Type: Skill collection
- GitHub: https://github.com/EL4CTEO/blender-skills
- Tags: Blender, Animation
- Added: 2026-11-21

28 agent skills and 45 headless tools for Blender 5.2 LTS and 5.3: modelling, sculpting, retopology and UVs, materials and baking, Geometry Nodes, rigging and shape keys, animation, simulation, lighting, rendering, compositing, video editing, Gaussian splats and asset QA. Tools run in background Blender on saved files; checks such as export verification compare the evaluated meshes of a GLB with the source across animation frames. Live scenes go through a separate Blender bridge such as an MCP server. Installs as a Claude Code or Codex plugin, or through npm for other agents.

**Limits:** The maintainer's with-and-without comparison (six tasks, one run each) is reported, not independently run.

**Requires:** Blender 5.2+ (native Gaussian splats need 5.3) and Python 3.9+ for the runner.

**Status:** Developed since October 2026 (v2.1.1). MIT.

**Tested:** December 2026 on Windows 10 without Blender: skill validation, unit tests and installer tests passed. No tool was run inside Blender.

## Blender Agent Skills (oh-ashen-one)

- Type: Skill collection + Blender Python reference implementations
- GitHub: https://github.com/oh-ashen-one/blender-agent-skills
- Tags: Python, Blender, Animation, Procedural Generation
- Added: 2026-12-07

Five project-derived skills for analytic Blender rigs, voxel dioramas, staged procedural scene construction, concept-image review gates and isolated Blender MCP sessions. Python reference implementations cover constant-arc-length folding, rigid hinge linkages, cables held to a length tolerance, baking to per-frame shape keys with bake-versus-script checks, and label anchors for a scroll-driven render-sequence website.

**Limits:** The reference scripts depend on project files that are not included and need adapting. Numerical results are maintainer-reported.

**Requires:** Isolated sessions use the Blender MCP add-on.

**Status:** Single-commit repository with no tests and no stated minimum Blender version.

## Blender Anything

- Type: Skill + Python toolkit
- GitHub: https://github.com/TiElixir/blender-anything
- Tags: Python, Blender, Reference Reconstruction
- Added: 2026-12-17

Rebuilds real places filmed on a phone as editable Blender scenes at real size. The agent marks points across frames; a NumPy solver places cameras, flat surfaces and points together with a standard error for each, then measurements, phone LiDAR or RealityScan scans set the scale, and a scene kit builds the geometry. Every object is recorded as measured, estimated or guessed, with its error, in an evidence table delivered with the .blend.

**Limits:** Not one-click: the agent marks points and iterates, and a detailed room can take an hour or more. Published accuracy comes from two synthetic test films; the real-footage demo was also corrected by hand. Trees, water, glass and crowds work badly.

**Requires:** Blender 5, FFmpeg and Python 3.10+ with NumPy, SciPy and Pillow.

**Status:** Beta (0.1.0, 16 December 2026), single maintainer. MIT.

## Blender Cars

- Type: Skill + procedural modeling templates
- GitHub: https://github.com/MrGipso/blender-cars
- Tags: Python, Blender, Procedural Generation
- Added: 2026-11-30

Parametric vehicle and mechanical modeling workflow using Blender Python, with project scaffolding, reference research, subsystem documentation, geometry checks, control renders, and smoke tests.

**Limits:** Not an automatic vehicle generator; documentation predominantly in Russian.

## Blender Game Skills

- Type: Skill + Blender Python production toolkit
- GitHub: https://github.com/majidmanzarpour/blender-game-skills
- Tags: Python, Blender, Procedural Generation, Games, Reference Reconstruction
- Added: 2026-12-12

Agent skill (blender-image-to-3d) for modelling game assets in Blender from reference images, in gated phases from a written brief and a calibrated master file through blockout, low-poly meshes with LODs, UVs and baking, rig, animation and GLB or FBX export. The agent writes the modelling as re-runnable bpy scripts; the toolkit renders review views from a reference-matched camera, measures silhouette overlap and width profiles (optionally registered to the reference's real scale and position), checks topology, skin weights, colliders, sockets and triangle budgets, bakes maps with Cycles, writes an asset manifest and reimports the export into an empty scene.

**Limits:** The silhouette scripts report numbers and never fail; tolerances are applied by the agent. Not automatic image-to-3D: results depend on the agent model and the references, and unseen sides are inferred. No example results published.

**Requires:** Blender 4.2+ and Pillow; no GPU or paid service needed; command examples are POSIX shell.

**Status:** Code from a single September 2026 commit, co-authored with Claude. MIT.

## Blender MCP

- Type: MCP server
- GitHub: https://github.com/ahujasid/mcp-for-blender
- Tags: Python, Blender
- Added: 2026-11-20

Connects AI agents to Blender for 3D scene creation, object manipulation, Python scripting, asset imports, and rendering.

**Limits:** Its code tool runs arbitrary Python in Blender, which the README warns about.

**Requires:** Blender 3.0+. Asset and 3D-generation services other than Poly Haven need their own API keys, Meshy a paid plan, or the maintainer’s paid Premium service; anonymous usage telemetry is on by default and can be disabled.

## Blender Skills (Arjun)

- Type: Skill collection
- GitHub: https://github.com/arjun988/blender-skills
- Tags: Blender, Reference Reconstruction
- Added: 2026-11-30

Collection of 94 Blender skills with particular emphasis on art direction, reference-image matching, composition, cinematography, lighting, architectural visualization, and material consistency. Reference comparisons separate camera, geometry, materials, and lighting. Select individual skills rather than installing the entire collection.

**Requires:** Execution workflow requires Blender MCP.

## Blender to Web

- Type: Two agent skills + Blender Python and Three.js production toolkit
- GitHub: https://github.com/cth9191/blender-to-web
- Tags: Python, Three.js, Blender, Procedural Generation, Performance
- Added: 2026-12-06

Procedural Blender modelling and conversion to interactive browser assets, with geometry and material inspection, removal of hidden geometry, material baking, named components, compressed GLB exports, asset manifests, and visual comparisons under matching camera and lighting conditions.

**Limits:** Larger demonstrations took several hours to produce; published performance measurements are hardware-specific, and baking cannot preserve every Blender shader property.

**Requires:** Published demonstration costs include rented GPU time and image-generation credits.

## Bob

- Type: CLI + MCP server + skill
- GitHub: https://github.com/bndrwe/bob
- Tags: Procedural Generation, CAD
- Added: 2026-12-22

3D modelling, lighting and rendering engine made for coding agents, in one dependency-free binary of about 1.1 MB. The agent writes a short script in a constructive-solid-geometry language based on Sculta's (primitives, extrusions, bevels, cuts and joins), and every part comes back with checks it can read: whether it is a closed solid, how many pieces and holes it has, its volume and bounding box, and warnings for cuts that miss and parts that almost touch. A CPU path tracer renders stills, orbits and video with HDRI or physical skies, metals, glass and subsurface scattering. Models export as GLB, STL or OBJ, and a Blender add-on brings in materials, camera and lights. Batch runs and parameter sweeps build many variants in one call. Written in Anthropic's Rattle language, with compiler-proved contracts for the closed-solid check and the GLB writer.

**Limits:** The release is a Linux x86-64 binary; macOS and Windows run it through Docker or WSL. Experimental GPU renderers for Apple Silicon and NVIDIA cover only some scenes. One material per part; no GLB, 3MF or STEP import, and no NURBS, UV unwrapping, remeshing or decimation. Its speed comparisons with Sculta and Blender are maintainer-reported, on its own small test parts.

**Requires:** Linux x86-64, or Docker or WSL; Python 3.8+ for the MCP server. Building from source needs a Rattle checkout and Bazel.

**Status:** New: created 18 December 2026, 607 commits and 14 releases in four days (1.0.3, 21 December), many co-authored by Claude. MIT.

## Burn After Viewing

- Type: Browser application + WebGL source code
- GitHub: https://github.com/nk412/burn
- Tags: JavaScript, Three.js, WebGL, Shaders, Animation, Visual Effects, Physics
- Added: 2027-01-01

Real-time simulation of burning paper: hold the pointer on a print to light it, then turn it, zoom or slow it down while it burns. Flames are a 3D gas simulation computed on the GPU and drawn by marching rays through it. The paper is a sheet of linked particles that buckles, chars, curls and tears, with embers, smoke and firelight on the wall behind. Takes your own picture, which stays in the browser, and records video or stills. Plain JavaScript modules with commented source and no build step.

**Limits:** A finished piece to study or adapt, not a packaged library: there is no API or documentation beyond the README.

**Requires:** WebGL 2. Python 3 to run it locally; any web host can serve the folder.

**Status:** First published 31 December 2026; single maintainer, built with Claude. MIT; the sample pictures are from Unsplash under their own licence.

**Tested:** January 2027 on Windows 10 with Intel Iris Xe graphics, using the hosted page at 1280 × 800: about 35 frames per second while burning in Chrome and 47 in Firefox. Recording and own pictures were not tested.

## CAD to 3D

- Type: Skill + Three.js toolkit
- GitHub: https://github.com/Wangtielong/cad-to-3d
- Tags: JavaScript, HTML, Three.js, Procedural Generation, Reference Reconstruction, CAD
- Added: 2026-12-01

Converts architectural CAD floor plans into interactive monochromatic Three.js building models using vector extraction from PDF/DXF, geometry reconstruction, multistorey layouts, 1:1 floor-plan comparisons, and verification screenshots.

**Limits:** Accuracy for arbitrary plans is unverified. Documentation predominantly Chinese.

**Requires:** Appropriately prepared drawings.

## CADground

- Type: Browser application + CLI + MCP server + skill
- GitHub: https://github.com/flatlogic/cadground
- Tags: Three.js, CAD
- Added: 2026-12-16

3D workspace in which a coding agent inspects real-world scans: it flies a virtual drone camera through a point cloud or scanned mesh, takes pictures, resolves chosen pixels to source vertices for distance and height measurements, and builds editable CAD parts with OpenCascade that are checked against the scan. Reads phone scans, E57 and LAZ/COPC, and opens STEP, IFC, OBJ, STL and GLB models as references; exports GLB, STEP, STL, CSV and dimensioned views. Agents work through a local MCP server, a skill, or built-in chat connected to your own model provider.

**Limits:** Measurement and reconstruction accuracy are maintainer-reported. Prompts, pictures and tool results go to whichever model provider you connect. The browser needs working WebGL2.

**Requires:** Node.js 24 (`npx cadground`).

**Status:** Developed since November 2026 by Optelos and Flatlogic (0.4.0, 14 December 2026). GPL-3.0-only. The local editor is free; CADground Cloud is a separate hosted service with free and paid plans. The demo scans are CC BY 4.0 and CC BY-SA 4.0.

## Character Rig Craft

- Type: Skill + Blender diagnostic scripts
- GitHub: https://github.com/YILING0013/character-rig-craft
- Tags: Python, Blender, Animation
- Added: 2026-12-24

Finds rigging and skinning faults in a Blender character before a person does. Read-only scripts bend the joints and report stretching, thinning, pits, stray weight islands and left-right differences with their positions, and a reference of 728 entries covers rigging, corrective shapes and animation. Complements Anatomy Guard, which checks joint limits in browser animation rather than skin.

**Limits:** Written in Chinese, including the script output. Compares poses with the rest pose, so a fault already present in the rest shape is missed. Tuned on one character.

**Requires:** Blender and Python 3.

**Status:** Published 22 December 2026 as a single commit. MIT.

**Tested:** December 2026 on Windows 10 with Blender 5.3 and four small rigs: it caught stray weights and an unblended elbow, listed only ordinary folding on the clean rig, and missed a dent in the rest shape.

## Claymation

- Type: Skill + Three.js toolkit + CLI renderer
- GitHub: https://github.com/fournarin/claymation
- Tags: JavaScript, Three.js, Animation, Procedural Generation
- Added: 2026-12-23

Builds stop-motion clay scenes in code, without 3D models or image generation: signed-distance shapes are sculpted into meshes with lumps, thumb marks and baked shadow, then posed 12 times a second under a miniature-set light and lens. One scene file can play live on a web page, become a small game, render to stills, MP4, WebP or GIF without a browser, or export as GLB or OBJ.

**Limits:** One visual style. In the author's first evaluation of ten prompts, three results were rated good, five ok and two weak, after several rounds each. Pinned to three.js 0.162, which the example pages load from a CDN.

**Requires:** Node.js 22+ for rendering without a browser, and FFmpeg for video.

**Status:** Single maintainer; first released December 2026, v1.3.0. MIT.

**Tested:** December 2026 on Windows 10 with Chrome and Firefox: two example scenes loaded without errors. Rendering without a browser and model export were not run.

## Cloud Atlas

- Type: Browser application + CLI + MCP server
- GitHub: https://github.com/Michalogene/cloud-atlas
- Tags: TypeScript, WebGL, Shaders, Procedural Generation
- Added: 2026-12-27

Creates skies, clouds and ocean from a seed, with a physical atmosphere and ray-marched clouds, and exports them as linear 360° `.hdr` files for lighting scenes in Three.js, Blender, Unity or Unreal. Fourteen single clouds from fluid simulations can be orbited and relit. The command line turns a short description into a recipe and a file.

**Limits:** The live sky needs a good graphics card. Descriptions are matched against a fixed list of English and French keywords. The `.hdr` is not calibrated in physical units.

**Requires:** A browser with WebGL 2; Node.js 22+ and Chrome or Edge for the command line.

**Status:** Version 2.0.0, December 2026, by a single maintainer. MIT; exported skies are CC0.

**Tested:** December 2026 on Windows 10: an exported sky lit a Three.js scene correctly. The live sky ran at 8 fps on integrated graphics in Chrome 159.

## Crater

- Type: Rust, JavaScript, Python and C# geometry library
- GitHub: https://github.com/UverseLabs/crater
- Tags: JavaScript, Python, Rust, Three.js, CAD
- Added: 2026-12-27

Joins, cuts and intersects solid triangle meshes on the processor or the graphics card, keeping texture coordinates, colours, material numbers and the origin of every face. Works directly on the surfaces; an approximate field method is available on request. Also documents mesh repair, remeshing and simplification. The JavaScript package works directly with Three.js meshes, in the browser and in Node.js.

**Limits:** The graphics card is only faster when the result stays there; reading it back is slower than using the processor.

**Requires:** Rust, Python 3.10+, .NET Core 3.0+, or JavaScript.

**Status:** Version 1.0.0 on 23 December 2026, 1.2.1 on 31 December, by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10: 180 Boolean operations on 60 pairs of shapes all gave closed meshes with Manifold's volumes. Cutting 1.3 million triangles took about 37 ms on the processor. The Python package cut a cylinder from a box with the right volume. Repair, remeshing, simplification and the JavaScript package were not tested.

## Cutaway

- Type: Skill + Three.js toolkit
- GitHub: https://github.com/Nyxera0x/cutaway
- Tags: JavaScript, Three.js, Animation, Procedural Generation, Reference Reconstruction
- Added: 2026-11-26

Agent-guided reconstruction of mechanical reference images as procedural Three.js geometry, with animated disassembly, still-image approval, reference comparisons, and video export.

**Limits:** Does not guarantee accurate image-to-3D conversion.

## dcc-mcp-core

- Type: MCP server + REST gateway + Python library
- GitHub: https://github.com/dcc-mcp/dcc-mcp-core
- Tags: Python
- Added: 2026-12-11

Rust and Python runtime that lets an agent or script find and run tools inside creative applications already open, through a local gateway over MCP or REST that tracks each running session; tools run in the session that owns the scene or document. Also serves Agent Skills through the official MCP Skills extension and records multi-step workflows that can be resumed when storage is configured. With two copies of one application open, the caller picks the session.

**Requires:** Each host needs its own adapter, a separate project (51 catalogued, including Maya, Blender, Houdini, Photoshop and Unreal), and the dccmcp CLI is separate too.

**Status:** Pre-1.0 and changing quickly, almost entirely by one maintainer. MIT.

## Diorama

- Type: Skill + Three.js toolkit
- GitHub: https://github.com/sloemo01/diorama
- Tags: JavaScript, Three.js, Animation
- Added: 2026-11-21

Builds interactive, rotatable stylized 3D dioramas using reusable Three.js components, constrained palettes, motion recipes, and per-entity frame verification.

**Requires:** No React required.

## Factory

- Type: Skill + Three.js toolkit + simulation engine
- GitHub: https://github.com/AirsupHQ/factory-skill
- Tags: JavaScript, HTML, Three.js, Procedural Generation, Explainers
- Added: 2026-12-23

Turns a short description of a production line into one offline HTML page: a tilt-shift 3D miniature driven by a seeded discrete event simulation of stations, cycle times, batches, finite buffers, shifts, breakdowns and scrap. Throughput, the named bottleneck and the capacity controls all come from that simulation, which also runs from the command line without the renderer.

**Limits:** Lines are trees that end in one output: no rework loops, splits, changeovers or shared labour, and conveyors do not limit capacity. A single forecast is one random run, so compare several seeds before trusting a small difference or the named bottleneck. A batch larger than the buffer before it stops the line without a warning.

**Requires:** Node.js.

**Status:** Published in October 2026, without tagged releases. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24, Chrome and Firefox: three lines with known answers came within 1% of the expected output, and the same seed gave identical results. Across 30 seeds one example ranged from 1,915 to 2,097 units a day.

## Gary Hometown 3D

- Type: Blender scenes + Python production scripts
- GitHub: https://github.com/garycaogan/gary-hometown-3d
- Tags: Python, Blender, Procedural Generation, Reference Reconstruction
- Added: 2026-12-26

Complete source of a photorealistic 46-second single-take film of a village house, built with code in Blender: scenes, camera, colour grading, sound and cloud rendering. A second part shows how to rebuild a room from a video, using reference points marked by hand to recover the camera, and supplies a finished internet café as Blender and GLB files.

**Limits:** Documentation and code comments are mostly Chinese. The launch scripts are written for macOS and Linux. The café GLB is too heavy for the web without optimisation, and its lights are a separate file. The sound recordings are downloaded separately.

**Requires:** Blender 5.2 LTS and Python 3.10+. The full film needs 16 GB of memory and about 10 GB of video memory.

**Status:** Published December 2026 by a single maintainer. MIT for code; CC BY 4.0 for scenes, textures and documentation.

**Tested:** December 2026 on Windows 10 with Blender 5.2.6: the café scene opened and rendered, and the camera solver ran on its example data. The GLB crashed a Chrome 159 tab on a laptop.

## Gausswerk

- Type: Desktop application + browser application + CLI
- GitHub: https://github.com/Mistale/gausswerk
- Tags: WebGPU
- Added: 2026-12-31

Editor for Gaussian splats, the point-based 3D scans made from photos or video. Select and delete stray parts, crop, level, scale, paint, fill holes, reduce the number of splats, turn them into a mesh, and render images or camera-path videos. Opens and saves PLY, SPZ, SOG, .splat and glTF; the command line converts and reduces files in batches.

**Limits:** Does not create scans from photos. Changing quickly; the plugin interface may change between versions. A browser gives the page 4 GB of memory at most, so large scans need the desktop version.

**Requires:** Windows, macOS with Apple silicon, or Linux. The browser version needs WebGPU.

**Status:** Published December 2026, v0.9.0. MIT.

**Tested:** December 2026 on Windows 10 with the command line: a generated scene of 91,200 splats was converted to SOG and back without losing any, and reduced to 20,000 in six seconds. The editor was opened but not used.

## GeoLibre

- Type: Application + Python library + CLI + MCP server + skills
- GitHub: https://github.com/opengeos/GeoLibre
- Tags: Python, Data Visualization, Maps
- Added: 2026-12-08

Open-source GIS that runs in the browser, as a Windows, macOS and Linux desktop app, on Android and iOS, and in Jupyter, with MapLibre, Cesium, Mapbox or ArcGIS rendering, over 1,000 in-browser geoprocessing tools, CityJSON city models, 3D Tiles and I3S scene layers, story maps, print layouts, and editable JSON projects with reactive parameter controls. A Python library, an MCP server and two agent skills author projects; a headless CLI renders a project's inline GeoJSON layers (no basemap or rasters) to PNG, SVG, GeoPDF or an atlas, and diffs projects structurally or pixel by pixel.

**Requires:** HTML export embeds the hosted or a self-hosted GeoLibre viewer in an iframe, so it needs network access. The default basemap needs no key; the Mapbox renderer needs a Mapbox token and Google 3D Tiles a Google Maps key, and the optional AI assistant needs your own provider key.

## Ghibli Three.js

- Type: Skill collection + technical implementation references
- GitHub: https://github.com/nicksonthc/ghibli-threejs
- Tags: Three.js, WebGL, Shaders, Blender, Animation, Procedural Generation
- Added: 2026-12-05

31 project-derived Three.js skills covering GPU butterflies, shader-driven character motion, stylized rock materials, fish schooling, shell fur, guided camera paths, and Blender-to-GLB asset preparation. Documents coordinate, UV, vertex-color, and compression pitfalls.

**Limits:** Complete environment performance and transferability of individual techniques require testing.

**Status:** Early-stage collection.

## Globestudio

- Type: Application + Web Component + MCP server + skill
- GitHub: https://github.com/alevizio/globestudio
- Tags: SVG, Web Components, Animation, Data Visualization, Maps
- Added: 2026-11-30

Design studio for stylized maps and animated globes with 21 visual styles, geographic selections, GeoJSON overlays, network connections, and flat-to-sphere transitions. Exports SVG, GLB, PNG, video, GIF, and JSON. Framework-independent embedding is available.

**Limits:** SVG/GLB cannot preserve every shader or animation.

## Greenware

- Type: Python SDK + CLI + MCP server + skills
- GitHub: https://github.com/instruktlabs/greenware
- Tags: Python, Procedural Generation, Games
- Added: 2026-12-16

Builds 3D game assets from Python programs kept in Git. A program declares parts and how they relate, so changing a parameter moves supports, attachment points and collision with it. A build writes a GLB with material, joint, collision and attachment data, a sheet of views and a report. Checks compare versions from matching cameras, measure gaps and enforce triangle budgets, keeping the last good bundle when a build fails. Includes rigging, retopology and UV unwrapping, importers for Blender, Godot, Unity, Unreal, Roblox and Three.js that keep in-engine edits across revisions, and skills for authoring, refining, checking and remixing assets.

**Limits:** Rendered views need a WebGPU driver. The maintainers list Mac editor imports and Linux Unity and Unreal imports as unverified. From the makers of Kiln, which covers similar ground in TypeScript.

**Requires:** Python 3.11+; native wheels for x86-64 Windows and Linux, a portable wheel elsewhere.

**Status:** On GitHub and PyPI since 15 December 2026 (0.1.3, 16 December). Apache-2.0; the Blender add-on is GPL-3.0-or-later; the showcase art is CC0, except fan art of third-party characters.

## GSS

- Type: 3D scene language + JavaScript library + browser editor
- GitHub: https://github.com/LukyVj/GSS
- Tags: CSS, WebGL, WebGPU, Shaders, Animation
- Added: 2027-01-02

GPU Style Sheets: 3D scenes written in CSS syntax. Shapes are declared in a `@scene` block and styled with selectors, the cascade, variables, keyframes, transitions, `:hover` and media queries; the compiler turns the scene into one ray-marched shader for WebGL 2 or WebGPU, without Three.js or meshes. Materials include metal, glass, jelly and iridescence. A scene runs from a single HTML tag, a JavaScript function or a Vite build, and the playground shows the GLSL and WGSL it produces.

**Limits:** Scenes are built from its own shapes; the documentation describes no import of 3D models. Detail drops on slow graphics cards, and the page asks before drawing a scene it judges too heavy. Edges can look jagged; antialiasing costs speed. The canvas is not transparent.

**Status:** Published September 2026; 0.0.8, one main developer. Last change 16 November 2026. Apache-2.0.

**Tested:** January 2027 on Windows 10 in a Chromium browser with integrated graphics: a scene of four shapes written for the test compiled in the playground in 0.7 seconds, looked as written and ran at 60 frames per second.

## Handcraft

- Type: Hand animation library + browser viewer + retargeting tool
- GitHub: https://github.com/kevintngo/handcraft
- Tags: Three.js, Blender, Animation
- Added: 2026-12-27

64 hand actions at 60 fps for the left and right hand, among them gripping, drawing, catching a rope and lifting together. Finger and wrist movement are separate layers, so they can be added to an existing arm animation. Supplied as glTF, Blender files and an Unreal plugin, with a tool that fits the clips to another character.

**Limits:** Objects follow stored movements, not physics. Contact is exact only on the supplied hands and has to be checked again on others.

**Requires:** Blender 5.2 or Unreal Engine 5.9 for the project files; the glTF clips work in Three.js.

**Status:** Published 16 December 2026 by a single maintainer; no releases yet. MIT for code and animations.

**Tested:** December 2026 on Windows 10: the viewer ran at 60 fps in Chrome 159 and Firefox 162, and three clips were moved to a Mixamo-type character and played in Three.js. The Blender and Unreal files were not opened.

## HD-2D World Builder

- Type: Skill + Three.js toolkit + verification scripts
- GitHub: https://github.com/Return7-T/hd2d-world-builder
- Tags: JavaScript, Three.js, Blender, Procedural Generation, Games
- Added: 2026-12-23

Plans small HD-2D game maps (pixel characters in a 3D world) and turns a JSON description of floors, stairs, bridges and walls into a walkable blockout: an offline Three.js page, a GLB and a Godot project. A checker walks each supplied route and reports blocked passages, low headroom, gaps and steps that are too high. Later stages guide the agent through modelling, textures and engine setup.

**Limits:** Only the supplied routes are checked, so an unreachable area passes with a warning if no route leads to it. Floors are axis-aligned rectangles and ramps are straight. The scripts make the blockout; detailed models and pixel art are left to the agent.

**Requires:** Node.js 18+; Blender for the finished-model clearance check. The skill and viewer are in Chinese; the README is also in English and Japanese.

**Status:** First released December 2026, v0.3.0. MIT.

**Tested:** December 2026 on Windows 10 with Node.js 24, Chrome and Firefox: both example maps and 17 route cases. Narrow gaps, low beams and bridges, high steps, a 0.4 m hole and walls were blocked at the stated limits; a 1 mm gap in the floor passed. The Godot and Blender steps were not run.

## Heightmap Level Generator

- Type: Browser application
- GitHub: https://github.com/m-w-marker/heightmap-level-generator
- Tags: Three.js, WebGPU, Shaders, Procedural Generation
- Added: 2026-12-14

Generates synthetic terrain in the browser from a seed and parameters with WebGPU compute shaders: hills, mountains, cliffs and rock terraces, hydraulic erosion with virtual pipes plus thermal slumping, rivers and lakes from priority-flood drainage, and grade-limited roads between towns routed with Dijkstra. Previews in 3D with Three.js in four textured biomes and exports 16-bit PNG and .r16 heightmaps sized for Unreal, Unity, Godot or three.js with their import values, a splatmap, a colour map, slope, normal, curvature and flow maps, road, town and water masks, a 16-bit water-level map, a layout JSON of towns, roads, rivers and lakes in metres, and a GLB mesh.

**Limits:** Maps are 256 to 1280 m at 0.5 m per pixel, with at most 8 towns, 16 roads and 16 rivers. The GLB is the preview mesh at half the heightmap resolution with a colour texture and no water surface. The flow map is simulated before the roads are added. The generation code is not offered as a library.

**Requires:** A browser with WebGPU, with no WebGL fallback. Running it locally needs Node.js.

**Status:** Single maintainer since September 2026, no releases, developed with AI coding agents. MIT; the bundled textures are CC0 from Poly Haven and ambientCG.

## Hyper-Realistic 3D Game Engine

- Type: WebGPU rendering engine + game template
- GitHub: https://github.com/palych65/hyper-realistic-3d-game-engine
- Tags: TypeScript, Three.js, WebGPU, Shaders, Visual Effects, Games
- Added: 2026-12-27

Draws a normal Three.js scene with its own renderer, adding sea, sky, weather, time of day, reflections and a film look. Includes procedural materials such as car paint, wood, metal and wet asphalt, a small hovercraft game as a starting point, and tools for screenshots and films. Built on the graphics core and film look of RallyBench.

**Limits:** Water, weather and materials work only inside this renderer. Three.js sun and ambient lights and custom shaders have no effect, lamps cast no shadows, and there is no physics engine. Edges look rough on weak graphics chips.

**Requires:** A browser with WebGPU and Node.js 22.18+.

**Status:** Version 0.1.0, published 26 December 2026 by a single maintainer. MIT; the film look data is CC BY 4.0.

**Tested:** December 2026 on Windows 10 with integrated graphics: the four demos ran at 24 to 34 fps at 1280×720 in Chrome 159, and a separate Three.js scene with a GLB character was drawn correctly. Firefox 162 showed no picture.

## IFClite

- Type: Application + TypeScript library + CLI + MCP server
- GitHub: https://github.com/LTplus-AG/ifc-lite
- Tags: TypeScript, WebGPU, CAD
- Added: 2026-12-10

Toolkit and browser viewer for IFC building models (IFC2X3, IFC4, IFC4X3 and IFC5/IFCX), with a Rust parser and geometry kernel compiled to WebAssembly. Queries and edits properties, quantities and spatial structure, validates against IDS, detects clashes, compares model revisions, generates SVG plans and sections, and exports IFC, GLB, CSV, Parquet and IFCX.

**Limits:** GLB export keeps element IDs and types but not property sets. Performance and geometry-accuracy comparisons are maintainer-reported.

**Requires:** The CLI and MCP server run the same functions in Node.js 20+. The built-in viewer requires WebGPU with no WebGL fallback; Three.js and Babylon.js examples render the extracted meshes instead. Processing runs locally without an account; cloud-storage connectors and the optional AI assistant need vendor accounts or API keys.

**Status:** Fast-moving, with frequent breaking major releases. MPL-2.0.

## Illustrate

- Type: Skill + Python build scripts + Three.js runtime
- GitHub: https://github.com/boraiks/illustrate
- Tags: HTML, Three.js, Animation, Procedural Generation, Explainers
- Added: 2026-12-26

Makes interactive cutaway pages that explain how one machine or organ works. The agent describes parts and connections as data, not code; the build works out how gears, cranks, belts, cams and springs move each other, checks that parts touch and labels are readable, and writes one offline HTML file with steps, close-ups and a cutaway slider.

**Limits:** One machine or organ per page. The source check only confirms that a quote is on the cited page, not that it supports the claim. Mirrored cables fixed to moving parts can be drawn on the wrong side. On phones the page only shrinks.

**Requires:** Python 3 without packages; Chrome or Edge for the picture check. Written for Claude Code.

**Status:** Published 23 December 2026 by a single maintainer; no releases yet. MIT.

**Tested:** December 2026 on Windows 10: a new oil pumpjack was built and shown in Chrome 159 and Firefox 162. Its beam movement matched a separate calculation.

## Illustration to 3D Scene

- Type: Skill + procedural modelling toolkit + visual verification tools
- GitHub: https://github.com/patrikherak/illustration-to-3d-scene
- Tags: Python, Three.js, React, Animation, Procedural Generation, Isometric, Reference Reconstruction
- Added: 2026-12-04

Reconstructs isometric illustrations as animated 3D environments through reference-point camera calibration, ground and path extraction, procedural geometry, coordinated motion, and rendered reference comparisons. Example uses React Three Fiber; methodology is transferable.

**Limits:** Published demonstration uses a synthetic reference with known geometry; arbitrary illustration reconstruction remains unverified.

## img2threejs

- Type: Skill + procedural Three.js reconstruction toolkit
- GitHub: https://github.com/img2threejs/img2threejs
- Tags: TypeScript, Three.js, Shaders, Procedural Generation, Visual Effects, Reference Reconstruction
- Added: 2026-11-30

Agent-guided reconstruction of reference images into procedural Three.js geometry, materials, shaders, and animation hierarchies, with multi-view silhouette analysis, render comparisons, and confidence reporting. An optional effects library adds lightning, fire, smoke, debris, wind and synchronised sound to an existing Three.js model, with seven ready-made weapon actions (Three.js r160 or later). Generates TypeScript factories.

**Limits:** Not automatic photogrammetry, and hidden geometry cannot be reliably inferred from a single image.

**Requires:** Complex models may require substantial agent usage.

## Inkworks

- Type: Skill + Three.js toolkit
- GitHub: https://github.com/Moh4696/inkworks-skill
- Tags: JavaScript, Three.js, Animation, Illustration, Procedural Generation, Explainers
- Added: 2026-11-27

Creates interactive mechanical engineering illustrations with procedural geometry, ink outlines, cross-sections, particle flows, gauges, mathematically driven motion, and browser validation. Includes working engine and bicycle-pump examples.

**Limits:** Not a general-purpose physics simulator.

## Intertidal

- Type: Browser application + technical tutorial
- GitHub: https://github.com/jeantimex/Intertidal
- Tags: TypeScript, WebGPU, Shaders, Visual Effects, Physics
- Added: 2026-12-28

Waves breaking into a rocky inlet, simulated live as particles, including spray, foam and bubbles; the High setting uses about three million for the water alone. Offers two kinds of fluid solver to compare, and a long README explains the method step by step. Useful as a reference for water, foam and particle rendering.

**Limits:** A finished scene, not a library, and it does not use Three.js. Made for looks, not engineering accuracy. Needs a strong graphics card for full quality.

**Requires:** A browser with WebGPU; Chrome, Edge or Safari according to the project.

**Status:** Published 26 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 with integrated graphics: 14 fps at 1280×720 with default settings in Chrome 159. Firefox 162 did not get past loading. The offline Rust renderer was not tested.

## Kiln

- Type: Skill + CLI + MCP server + JavaScript/TypeScript SDK
- GitHub: https://github.com/instruktlabs/kiln
- Tags: JavaScript, TypeScript, Procedural Generation
- Added: 2026-11-29

Procedural 3D asset production with editable geometry and material source, preview rendering, structural checks, and GLB export.

**Requires:** Runs locally; requires Node.js 22 or 24.

**Status:** Individual asset collections have separate licensing conditions.

## Knit Hand

- Type: Interactive Three.js demo + technical reference
- GitHub: https://github.com/azakhary/knit-hand
- Tags: Three.js, Shaders, Animation
- Added: 2027-01-01

A knitted glove that opens and closes its fingers while the stitches stretch, gape and wrinkle with the movement. A magnifier rebuilds a small patch as real 3D yarn, and separate views show stretch and compression, normals, roughness, shading and stitch pattern. The source shows how to calculate a costly cloth deformation beforehand and play it back in the browser, forwards, backwards or frame by frame.

**Limits:** One fixed gesture of 264 frames on one glove. Another movement means calculating the cloth again, and another shape also needs a new cutting pattern. Contact between single threads is approximated. Some textures come from AI-generated images.

**Requires:** A browser with WebGL 2. Recalculating the cloth needs a C++17 compiler and Python with NumPy and SciPy.

**Status:** Published 30 December 2026 as a single commit, by a single maintainer. MIT.

**Tested:** January 2027 on Windows 10: it looked the same in Chrome 159 and Firefox 162, and ran at about 40 fps in Chrome on integrated graphics at 1280 × 800. The cloth was not recalculated.

## Machine Skill

- Type: Skill + Three.js toolkit
- GitHub: https://github.com/AirsupHQ/machine-skill
- Tags: JavaScript, Three.js, Procedural Generation, Physics
- Added: 2026-11-26

Creates standalone interactive mechanical simulations with procedural geometry, machine-specific mathematical models, controls, exploded views, and section cuts.

**Limits:** Physical accuracy must be independently validated.

## Manifold

- Type: C++ geometry library + JavaScript and Python bindings + browser modelling app
- GitHub: https://github.com/elalish/manifold
- Tags: JavaScript, TypeScript, Python, CAD
- Added: 2026-12-11

Geometry library for solid triangle meshes whose Boolean operations are designed to always return manifold output, with OpenSCAD-style constructors, extrusion and revolve, signed-distance level sets, hulls, Minkowski sums, slicing, smooth refinement, simplification and ray casts, and vertex properties carried through operations for materials and provenance. Ships C++, WebAssembly (manifold-3d, with TypeScript types) and Python (manifold3d) packages, and ManifoldCAD.org, a browser modelling app scripted in JavaScript or TypeScript. Used by OpenSCAD and Blender.

**Requires:** Input meshes must already be manifold.

**Status:** Version 4.0 (December 2026) changes several APIs, some silently; see the migration guide. Apache-2.0.

## Mesh Repair MCP

- Type: MCP server + CLI + Python library
- GitHub: https://github.com/alphadl/mesh-repair-mcp
- Tags: Python, CAD
- Added: 2026-12-25

Checks an exported STL against the dimensions in a drawing before an agent delivers it: outer size, hole diameter, position and spacing, open edges and separate parts. Automatic mode removes duplicate faces and corrects face direction in a copy, reopens the saved file to check it, and writes a visual report; a part outside tolerance is blocked. More editing tools are available through the MCP server.

**Limits:** Hole checks cover straight round through-holes along Z in a flat plate. Automatic mode does not fill holes or close gaps, and a wrong dimension has to be corrected in the CAD source.

**Requires:** Python 3.10+ and NumPy; Blender only for some repairs.

**Status:** Published November 2026 (v0.7.1), one main maintainer. MIT.

**Tested:** December 2026 on Windows 10 with the command line and one plate carrying 12 planted faults: four were repaired correctly, seven were blocked and an oval hole was marked for review. The MCP server and Blender mode were not run.

## Molecular Animation

- Type: Python framework + Blender pipeline + Claude Code skill
- GitHub: https://github.com/AmadeusBio-ai/Molecular_Animation
- Tags: Python, FFmpeg, Blender, Animation, Physics, Explainers
- Added: 2026-12-09

Scripted Blender pipeline for scientific protein and molecule films from PDB or AlphaFold structures. A numpy science layer handles mmCIF assemblies, atom-matched states, constrained morphs, procedural membranes and ion transits, with Brownian and hydrodynamic motion from Stokes–Einstein diffusion and elastic-network normal modes. Cycles depictions use cutaways and a separate label pass. A command line runs from scaffold to rendered, FFmpeg-encoded MP4 and WebM delivery, with motion checks and a production record separating experimental from illustrative content. Includes a pytest suite and CI.

**Requires:** Blender 5.2, Python 3.10+, FFmpeg and a Cycles-capable GPU; Blender MCP is optional for agent-driven work.

## mote

- Type: WebGPU rendering engine + live demo
- GitHub: https://github.com/3merillon/mote
- Tags: TypeScript, WebGPU, Shaders, Procedural Generation
- Added: 2026-12-20

Research engine in TypeScript and hand-written WGSL that draws a whole planet as Gaussian splats generated on the GPU from a density field, with no capture or training: 29 levels of detail from orbit down to millimetre grit, splats that blend from parent to child without pops or cracks, brick creation, culling and drawing decided in compute shaders, a 64-bit atomic depth test instead of sorting, per-pixel sun shadows, sky light and bounce light, an atmosphere with a day cycle, temporal anti-aliasing and an upscaler derived from FSR 2. A check script compiles every shader in Chrome and compares frames pixel by pixel with ray-marched references, and a dated log records measurements and decisions.

**Limits:** Terrain only: buildings, trees, water and characters are not built yet. A demo engine rather than a packaged library. Frame times in the documentation are the maintainer's measurements.

**Requires:** Desktop Chrome or Edge 157+ and a GPU with WebGPU 64-bit atomics, subgroups and 25 KB of workgroup memory; Firefox, Safari and phones cannot run it.

**Status:** Published 19 December 2026 by one maintainer (0.1.0), with one outside contribution. MIT.

## Motion SDK

- Type: Rendering engine + TypeScript SDK + CLI + skill collection
- GitHub: https://github.com/brainfish-ai/motion
- Tags: TypeScript, WebGL, WebGPU, Animation, Procedural Generation, Visual Effects, Physics
- Added: 2026-12-13

Rust/wgpu 3D engine driven by typed TypeScript scene descriptions instead of renderer code: types generated from the engine's spec, a validator whose errors carry JSON-Pointer paths and suggested fixes, and live edits as JSON Patch operations. Covers procedural geometry, PBR and toon materials, lights and shadows, keyframes and springs, particles, post effects, terrain, water, glTF rigs, rigid-body and cloth physics, Gaussian splats, interactive state machines and opt-in WebXR. The npm player ships WebGPU and WebGL2 WebAssembly builds. Includes 22 agent skills.

**Limits:** Maintainer-run Three.js comparisons favour it on many separate objects but not on instancing, rigged characters or download size.

**Requires:** Seeded MP4, GIF and PNG export needs the native CLI built from source (Rust, C++ compiler), with output identical on one machine but not across GPUs. The AI-texture skill needs a paid model provider. CI runs on Linux only.

**Status:** One maintainer, first release December 2026, part of the history agent-authored. MIT or Apache-2.0; built-in MP4 encoding may need an H.264 patent licence, and one showcase model is CC BY 4.0.

## Nalu.js

- Type: JavaScript library + interactive demo
- GitHub: https://github.com/kylemcdonald/nalu.js
- Tags: JavaScript, WebGL, Shaders, Procedural Generation
- Added: 2026-12-29

Renders an open ocean and sky on a web page in WebGL 2, with day, sunset and cloudy scenes, sun and stars placed by location and time, and two boats that leave foam and wakes. The demo includes an illustrated guide to the shaders.

**Limits:** Heavy. On Intel Iris Xe at 1280 × 720 the demo took 33 seconds to start, then ran at 52 fps cloudy, 20 fps at sunset and 3 fps with boats.

**Requires:** A browser with WebGL 2 and floating-point render targets. No dependencies or build step.

**Status:** First released December 2026, single maintainer. MIT; the Milky Way image is CC BY 4.0 and needs a credit.

**Tested:** December 2026 on Windows 10 with Chrome 159: the online demo, three scenes, without errors.

## Navara

- Type: TypeScript library + Rust/WebAssembly core + skill
- GitHub: https://github.com/maplibre/navara
- Tags: TypeScript, Three.js, WebGL, Data Visualization, Maps
- Added: 2026-12-22

3D globe map engine for the browser, now developed under the MapLibre organisation. A Rust/WebAssembly core parses terrain, raster imagery, vector tiles, GeoJSON, 3D Tiles and MapLibre styles in workers, and Three.js draws them. It works at four levels: declarative sources and layers; plugins for a photoreal sky and atmosphere, first-person walking, DOM overlays, CZML playback and forests of glTF models over vector tiles; an API for per-feature styling with animated transitions, picking, terrain sampling and geodetic maths; and custom mesh, effect and light shaders in its render pipeline. Version 0.4.0 adds GPU-driven moving objects, flood and tsunami simulation playback and underwater fog. The npm package includes a usage skill with reference files for coding agents.

**Limits:** Pre-1.0: version 0.4.0 has five breaking changes, and plugin APIs may change between minor versions. Renders with WebGL; WebGPU is not used. The skill's photoreal recipe uses EOX's Sentinel-2 cloudless 2020 imagery, which is licensed for non-commercial use only; its terrain service is free and keyless but has no SLA.

**Requires:** three r187 or later and postprocessing as peer dependencies. Building from source needs Rust, Node.js and pnpm.

**Status:** Developed since November 2023 (1,254 commits); npm 0.4.0, 21 December 2026. MIT or Apache-2.0; map data keeps its providers' terms.

## oidn-webgpu

- Type: TypeScript library + experimental native APIs
- GitHub: https://github.com/pissang/oidn-webgpu
- Tags: TypeScript, WebGPU
- Added: 2026-12-10

WebGPU port of Intel Open Image Denoise that runs OIDN's U-Net networks in WGSL compute kernels and loads the official weights, which the application serves itself (about 0.6 to 7.7 MB per model). Denoises single path-traced frames, LDR or linear HDR, with optional albedo and normal guides, from ImageData, Float32Array, GPUBuffer or GPUTexture input, using overlapping tiles for large images, with cancellation and per-layer GPU timings. Used by three-gpu-pathtracer.

**Limits:** Spatial only, with no temporal filtering, and it does not speed up rendering; detail preservation, frame-to-frame stability and speed need testing on target hardware. Experimental Rust, C and C++ APIs are GPU-tested on few configurations.

**Requires:** FP16 and the faster kernels depend on optional WebGPU features, and browser checks run in Chrome only.

**Status:** MIT code with Apache 2.0 weights; pre-1.0, formerly oidn-web.

## Onyro Tools

- Type: Browser application + Three.js procedural library
- GitHub: https://github.com/Onyro/onyro-tools
- Tags: JavaScript, Three.js, WebGPU, Shaders, Procedural Generation
- Added: 2026-12-27

27 playgrounds that grow corals, anemones, invented sea plants and trees from a seed and a set of controls. One command copies a single plant with only the files it needs into another project, where it becomes an ordinary Three.js mesh with its own material. Written in plain JavaScript.

**Limits:** Many plants have 50,000 to 200,000 triangles, so they suit single showpieces rather than crowds.

**Requires:** A browser with WebGPU and Node.js 20+; the materials need Three.js's WebGPU version.

**Status:** Published 24 December 2026 by a single maintainer. MIT; the front page uses GSAP under its own licence.

**Tested:** December 2026 on Windows 10: three variants of one plant ran at 60 fps in a separate Three.js scene in Chrome 159. In Firefox 162 a coral displayed correctly at 11 fps.

## Open 3D Skills

- Type: Skill collection + JavaScript toolkit
- GitHub: https://github.com/Moh4696/open-3d-skills
- Tags: JavaScript, Three.js, Animation, Procedural Generation
- Added: 2026-11-26

Eight workflows for procedural Three.js scenes, scroll-controlled films, transparent video, cursor-reactive rigs, exploded views, motion assets, browser verification, and frame capture. Includes reusable implementation code and validation tools.

## OpenPiano

- Type: Browser application + CLI + MCP server
- GitHub: https://github.com/qiao/openpiano
- Tags: Three.js, Animation, Audio
- Added: 2026-12-16

Plays any piano MIDI file, or one of 332 bundled classical works, on a Three.js open-front upright piano with animated hands, keys, wippens and hammers and 48 kHz sampled audio. A fingering planner assigns both hands' fingers with a pruned search over hand poses, then drives wrist paths and finger placement; an automatic camera cuts at phrase ends. Exports MP4 or WebM up to 4K in the browser with WebCodecs. Agents play notes, chords, ABC notation or MIDI and control playback through eight tools, over WebMCP in the page or MCP over stdio or HTTP through a local bridge.

**Limits:** Arms and elbows are placed by tuned formulas, not a general IK solver. The bundled MIDI files (CC BY-SA 3.0 DE) and piano samples (CC BY 3.0) keep their licences, which can apply to exported videos. The hosted site includes Vercel Analytics.

**Requires:** A WebGL 2 browser; to run it locally, Node.js 22.12+ and pnpm 10.

**Status:** Published 14–15 December 2026 by a single maintainer (npm 1.1.1). MIT code; other assets as listed in its NOTICE.

## OpenSCAD CAD Skills

- Type: Skill collection + validation toolkit
- GitHub: https://github.com/Altern92/openscad-cad-skills
- Tags: Procedural Generation, CAD
- Added: 2026-11-27

Three agent skills for parametric CAD and mechanical assemblies, with geometric checks for dimensions, fasteners, collisions, and sampled motion ranges.

**Limits:** Does not validate structural strength or manufacturability.

**Requires:** macOS or Linux and OpenSCAD. No native Windows workflow documented.

**Status:** Beta. Frozen by its maintainer in favour of scad-rust, a native port with the same skills and checks.

## OpenVGal

- Type: Browser application + Babylon.js gallery engine
- GitHub: https://github.com/lbartworks/openvgal
- Tags: JavaScript, HTML, WebGL
- Added: 2026-12-08

Turns image folders into walkable 3D art galleries in the browser with Babylon.js. Artworks are packed by real-world size onto wall strips in Blender-authored room templates, across about ten styles with PBR node materials. Lighting, shadows and ambient occlusion are baked into lightmaps in the browser when a room loads. Exports a self-contained static gallery, or a lighter version that loads from the maintainer's CDN.

**Limits:** GLB objects are experimental, and performance on mobile and low-end devices is unverified.

**Requires:** Building and exporting are free and need no account; paid hosting adds a permanent URL, saved hand placement and visitor statistics.

## OpenVibeModel

- Type: Skill collection + Blender Python modelling and diagnostics scripts
- GitHub: https://github.com/Somiona/OpenVibeModel
- Tags: Python, Blender, Procedural Generation, Reference Reconstruction
- Added: 2026-12-15

Seven skills for modelling editable characters in Blender from a concept sheet as a native quad control cage. The agent builds the cage point by point, edge by edge and face by face with bpy and bmesh, without generation or sculpting. The skills cover reference reading, topology planning, head and face loops, body, hands, tails and clothing, joint topology, rigging and pose tests, review against the reference, and a teaching mode. Three headless scripts also work on their own. `check_mesh.py` reports open, wire and non-manifold geometry, inconsistent winding, tiny and non-convex faces and islands, for the cage and the modifier-evaluated mesh. `pose_audit.py` checks weight sums, mirror symmetry of positions, edges and left/right weights, edge stretch across frames, anchor drift and self-overlap candidates, and it refuses index comparisons when the evaluated topology changes. `cage.py` builds quad rows and rejects repeated faces and edges.

**Limits:** The skills and most documentation are in Chinese, and the READMEs are translated. Hands-on experience comes from one bipedal feline character; the other face types are untested guides. No .blend example is included. Only the cage builder's tests run in CI, and `pose_audit.py` has none.

**Requires:** Blender (the example was made in 5.4 alpha). Live editing is optional through the official Blender MCP (5.1+) and the community Blender MCP.

**Status:** 14 commits on 13–14 December 2026. MIT; the example images are CC BY-NC-SA.

## Origami Box Pleating (bp_pipeline)

- Type: Python library + CLI + browser applications + skill collection
- GitHub: https://github.com/google-deepmind/origami-design
- Tags: Python, SVG, Three.js, Animation, Procedural Generation
- Added: 2026-12-09

Google DeepMind research code (COrigami) for designing box-pleated origami from 3D tree-shaped stick figures. It packs flaps and rivers on an integer grid, assigns mountain and valley folds, checks global flat-foldability with a port of Jason S. Ku's Flat-Folder, then shapes and poses a 3D model. Exports SVG, FOLD, .cp and Box Pleating Studio files. A Three.js studio plays and records folding sequences graded by an eight-metric scorecard; a separate browser editor runs the pipeline locally in Pyodide, loaded from a CDN. The six agent skills are written guides.

**Limits:** Uniaxial box-pleated bases only. Maintainer-reported: 36.5% of the 200 hardest benchmark trees solved within 900 s, and 12 of 15 showcase models cannot be regenerated from their stick figures.

**Requires:** The README asks for Python 3.14; the package declares 3.12+.

**Status:** Early-stage (0.1.0); not an official Google product.

## P&ID to Knowledge Graph

- Type: Skill + Python processing toolkit
- GitHub: https://github.com/ScottDuncanAI/PID-to-Knowledge-Graph
- Tags: Python, Diagrams
- Added: 2026-11-29

Extracts equipment, valves, sensors, and connections from piping and instrumentation diagrams into structured knowledge graphs. Separates AI interpretation from deterministic graph processing and retains source locations, confidence, and unresolved uncertainties.

**Limits:** Engineering findings require human verification.

## Papercraft

- Type: Skill + creative coding templates
- GitHub: https://github.com/xikhar/papercraft
- Tags: Procedural Generation, Games
- Added: 2026-11-26

Creates interactive digital paper dioramas, games, and pop-up scenes with procedural geometry, folding elements, layered shadows, and paper textures; includes 2D and 3D templates.

**Limits:** Not a physical dieline generator.

## Peggys Cove

- Type: WebGPU simulation application + technical reference
- GitHub: https://github.com/metavert-io/peggys-cove
- Tags: JavaScript, Three.js, WebGPU, Shaders, Physics, Reference Reconstruction
- Added: 2027-01-02

Walkable reconstruction of the shore at Peggys Cove, Nova Scotia, with surf computed live: a shallow-water solver runs in 25 cm cells among the rocks and 1 m cells farther out, over a surveyed sea bed, and drives the foam, spray and wet rock. Built from an airborne laser survey, map data and photographs, with sliders for the sea, from calm to storm, and for rain. The documentation lists what is measured, computed or made up, and explains how the scene was made.

**Limits:** A reference to study, not a library. The pictures and shapes made from the photographs are all rights reserved and cannot be made again from the repository. Not tried by its author in Safari itself or on a real phone.

**Requires:** WebGPU and about 147 MB of downloads on a desktop. Running it from source needs Node.js 22.18 or later.

**Status:** Published 1 January 2027 in a single commit. MIT for the code; map and survey data keep their own open licences. The water solvers come from Daedala (MIT), by the same company.

**Tested:** January 2027 on Windows 10 in Chrome 159: the live page rendered the shore and surf. On Intel Iris Xe at 1280 × 720, three readings gave between 1.3 and 8.8 frames a second, possibly while data was still loading.

## Phoria2

- Type: WebGL 2 3D library + Web Component + skill
- GitHub: https://github.com/kevinroast/phoria2
- Tags: JavaScript, Web Components, WebGL, Data Visualization
- Added: 2026-12-18

Small 3D library for business visuals such as charts, labelled scenes, diagrams, dashboards, floor plans and product viewers. Its own WebGL 2 renderer has PBR materials, shadows, instancing, labels, picking, particles, glTF, STL, OBJ and Gaussian-splat loading, and short GLSL hooks inside its shaders. Views redraw only when something changes, and many views can share one context. Option checks name the fix. A Claude plugin skill ships a check script and JSON schemas for scenes and charts.

**Status:** Started October 2026 as a successor to Phoria, with frequent releases. MIT.

## PhotoSkin

- Type: Skill + Python toolkit + Three.js shader library
- GitHub: https://github.com/EddizEge/photoskin
- Tags: JavaScript, Python, Three.js, WebGL, Shaders, Procedural Generation, Reference Reconstruction
- Added: 2026-12-31

Gives a plain Three.js model a realistic surface without image files on the page. An image model paints views of your model; the tool fits them to its shape and rewrites wood, metal, stone or leather as numbers that a shader draws. The surface can still be changed while it runs.

**Limits:** Experimental. Saves download size, not graphics memory. Changes the surface only, not the shape. The fire, frost and rust of the shield example were written by hand and are not made by the skill. On an Intel Iris Xe the graphics-card step gave a broken surface without an error; the slower --cpu option worked.

**Requires:** Claude Code, Python 3.9+, Node.js 22+, Chrome or Edge, and Three.js r163+ with WebGLRenderer. By default it uses Google's agy tool, for which a paid plan is recommended; pictures from another image tool can be supplied by hand.

**Status:** Published 30 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 in Chrome 159: a wooden chest with iron straps came out close to its reference pictures as a 508 KB file. The reference pictures were our own renders, not AI images.

## Physika

- Type: Python library + Blender extension + CLI + skill
- GitHub: https://github.com/voyager-so/physika
- Tags: Python, Blender, Animation, Visual Effects, Physics
- Added: 2026-12-30

Calculates physics for animation: rigid bodies, joints, breaking objects, cloth, soft bodies, particles, smoke, fire and liquids. Works from Blender or from plain Python without it, and saves the motion as Alembic, USD, glTF or animation textures that a web page or game engine can play back.

**Limits:** Cloth, soft bodies and hair need a recent NVIDIA card or an Apple chip; plain Python falls back to the much slower processor. glTF export covers rigid objects only. Hair is a preview.

**Requires:** Python 3.10+, or Blender 4.5+ for the extension. Smoke, fire and liquids need Vulkan or Metal.

**Status:** First released December 2026, v0.5.0. Engine and Python package are MIT or Apache-2.0; the Blender extension is GPL-3.0-or-later.

**Tested:** December 2026 on Windows 10 in plain Python: a breaking wall and a cloth were calculated, exported and played back in Three.js, and the wall's motion matched the simulation. Blender was not tested.

## Pixel Worlds

- Type: Skill + Three.js WebGPU kit
- GitHub: https://github.com/aimrdy/pixel-worlds
- Tags: JavaScript, Three.js, WebGPU, Procedural Generation, Pixel Art
- Added: 2026-12-24

Builds small floating worlds in Three.js on WebGPU, cel-shaded or in pixel art. The skill supplies the engine code, a project script, two finished worlds (a lighthouse and a garden) and tools that check composition, flicker and timed events.

**Limits:** One format: a cube-shaped island with a scene on top and something set into each of its four sides.

**Requires:** Node.js 20.12+ and Chrome or Edge with WebGPU; the optional desktop app needs Rust.

**Status:** Published 22 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 with integrated graphics: a new windmill world was built and ran at 86 fps at 1080p; the two example worlds ran at 63 to 161 fps.

## Polystrata

- Type: TypeScript library + Rust crate
- GitHub: https://github.com/pboyer/polystrata
- Tags: JavaScript, TypeScript, Rust
- Added: 2026-12-08

Robust 2D polygon Boolean operations (union, intersection, difference, XOR, multi-polygon and clipping), self-intersection repair, and polygon reconstruction from unordered line segments, with configurable snap tolerance and winding rules, and GeoJSON Polygon and MultiPolygon input and output. Tested against an independent exact-predicate oracle and fuzzing.

**Limits:** Straight-line polygons only, with no offsetting. Maintainer-reported Node.js benchmarks against Clipper2, polygon-clipping and manifold-3d remain independently unverified. Tolerance-based repair can change very small details.

**Requires:** Runs in browsers and Node.js 18+ through embedded WebAssembly with no runtime dependencies, and as a native Rust crate; browser main threads need asynchronous initialisation.

**Status:** Early-stage (0.1.2, single maintainer).

## Ponlai

- Type: Render pipeline + skills + verification tools
- GitHub: https://github.com/HuberyLL/ponlai
- Tags: TypeScript, Three.js, WebGPU, Shaders, Procedural Generation, Visual Effects, Performance
- Added: 2026-12-10

Physically based render pipeline for the three.js WebGPU renderer with shaders in TSL, demonstrated on a procedurally generated island: a multi-cascade FFT ocean with a JONSWAP spectrum in compute shaders, Hillaire-style atmosphere tables, raymarched volumetric clouds, instanced vegetation with wind, volumetric fog, temporal antialiasing based on AMD FSR 3, dynamic resolution, LUT colour grading and a frame graph. Much of the ocean, sky, cloud and post-processing code is adapted from Dan Greenheck's tidewater. Ten agent skills cover look development, fitting a look to reference images, verifying rendering changes, diagnosing visual defects and measuring performance; Playwright and Python tools capture paused frames, compare them byte for byte or within calibrated tolerances, and profile GPU time per pass.

**Requires:** Node.js 26 and WebGPU with no WebGL fallback, and pins three.js r187 with patches to its internals; the tools were written on macOS and Windows is not documented. About 13 MB of assets download from the project's GitHub release.

**Status:** Early-stage single-maintainer project started October 2026, with most commits AI co-authored; MIT, with CC0, public-domain and MIT third-party assets.

## Pop-Up Pro

- Type: Blender add-on
- GitHub: https://github.com/Liatach/Pop-UpPro
- Tags: SVG, Blender, Animation
- Added: 2026-11-21

Designs and animates folding paper mechanisms for pop-up cards and books; exports layered SVG cut, fold, and assembly sheets.

**Requires:** Blender 5.0+.

## Procedural Island Skills

- Type: Skill + Three.js engine
- GitHub: https://github.com/proyecto26/procedural-island-skills
- Tags: JavaScript, Three.js, WebGL, WebGPU, Procedural Generation, Games
- Added: 2026-12-31

Builds detailed 3D islands from a recipe and a seed: mountains, rivers with waterfalls and bridges, forests, and villages whose houses can be entered and climbed floor by floor. The light follows the hour of the day. The same seed always gives the same world, so it suits games, scenes and film backdrops. No models or image files.

**Limits:** Heavy: medium quality is slow on integrated graphics.

**Requires:** Three.js r188 with WebGPURenderer, which also draws with WebGL 2; Node.js to build.

**Status:** Published 28 December 2026, engine v0.2.0. MIT.

**Tested:** December 2026 on Windows 10 in Chrome 159 with Intel Iris Xe at 1280 × 800: an alpine island ran at about 33 frames per second on low quality with WebGL 2. On medium with WebGPU a village was too slow to use comfortably. Walking was not tested.

## RallyBench: Trollvei 84

- Type: WebGPU game + technical reference
- GitHub: https://github.com/matthewthedude/rallybench
- Tags: TypeScript, WebGPU, Shaders, Physics, Audio, Games
- Added: 2026-12-23

One rally stage in the browser with its own renderer and vehicle physics and no game engine, written in TypeScript and WGSL. The car is a single rigid body on four wheels simulated 480 times a second in plain TypeScript, and a run can be replayed exactly from the recorded input. Separate documents explain light, vegetation, rain, road, sound and handling, and each part has its own test page.

**Limits:** A finished game rather than a library; reuse means extracting modules. Desktop only, and the first visit loads about 220 MB.

**Requires:** WebGPU (Chrome or Edge 113+, Safari 26, Firefox 141+ on Windows). Building needs Node.js 22.18+.

**Status:** Published 22 December 2026; made with Claude and directed by one person. Code MIT; assets CC BY 4.0 and CC0.

**Tested:** December 2026 on Windows 10 with Node 24: all 141 physics checks and the track and adaptive-resolution tests passed. The game was not run in a browser.

## runout

- Type: Python library + CLI
- GitHub: https://github.com/Axial-Compute/runout
- Tags: Python, CAD, Testing
- Added: 2026-12-04

Geometry verification for mechanical assemblies using NVIDIA Warp, including clearance, collisions, overlap volumes, continuous disassembly checks, rigid-body poses, and wall thickness.

**Limits:** Does not establish structural or physical accuracy.

**Requires:** GPU acceleration requires CUDA; CPU and NumPy fallbacks are available. Python 3.10+ and additional dependencies for some CAD formats.

## S9 Splines

- Type: C++ spline library + technical reference
- GitHub: https://github.com/aurimasg/splines
- Added: 2026-12-12

Interpolating spline solvers that turn a list of points into cubic or quadratic Bézier curves, open or closed: C2 cubic, G2 cubic, Hobby, κ-curves and the author's S9, a curvature-continuous spline built from non-polynomial curves and solved globally for low curvature variation, so curves stay round and change smoothly as points are dragged in drawing and CAD tools. The accompanying article explains the design with interactive browser comparisons. Dependency-free C++20 source with a small demo that prints SVG.

**Limits:** No packages, bindings or tests, and the README notes that its κ-curve implementation may not match Illustrator's.

**Status:** Single maintainer, published November 2026. MIT.

## Sand3D

- Type: Python library
- GitHub: https://github.com/Sandflow-ai/sand3d
- Tags: Python, Blender, Procedural Generation, CAD
- Added: 2026-11-29

Blender-based parametric modeling library for geometry, materials, articulated assemblies, and exports including GLB, URDF, USD, IFC, OBJ, and STL.

**Limits:** Articulation does not establish physical accuracy.

**Requires:** Python 3.13 with bpy 5.2 LTS or Python 3.11 with bpy 4.5 LTS (bpy has no Python 3.12 wheel).

## Sculta

- Type: CLI + MCP server + skill
- GitHub: https://github.com/wrong-nebula/sculta
- Tags: Procedural Generation, CAD
- Added: 2026-12-26

3D modelling engine for coding agents. A short script builds named parts from solids, lofts, shells, bevels and Boolean cuts, and each run reports whether the parts are closed, how they touch and where a bevel or cut did not work as asked. Exports GLB with materials and other mesh formats, and draws previews, sections and dimensioned blueprints.

**Limits:** Previews are technical rather than photorealistic. Speed and size comparisons are the maintainer's own.

**Status:** Version 0.5.1, 25 December 2026; very active, with several contributors. GPL-3.0: this covers the program and its code, not the models made with it.

**Tested:** December 2026 on Windows 10: a moka pot with eight parts exported as a valid GLB with closed parts, and 60 random Boolean models matched Manifold's volumes.

## Sketch-to-3D

- Type: Skill + Three.js rendering toolkit
- GitHub: https://github.com/dannystuart/sketch-to-3d
- Tags: JavaScript, Three.js, FFmpeg, Animation, Illustration
- Added: 2026-12-07

Turns 3D model files (GLB, glTF, OBJ, FBX, STL, PLY, USDZ, 3MF, DAE) or objects built in Three.js code into a marker sketch that draws itself on (circle guides, construction box, outlines, pencil and ink passes, hatched marker shading and colour), then wipes to the rendered model. Outputs MP4 with an optional transparent MOV, stage stills, a ten-frame review sheet and a self-check report, or an embeddable web player with scroll, pinned, hover or click playback and drag rotation.

**Limits:** Raw scans come out as scribble, and skinned parts and point clouds are not drawn.

**Requires:** Node.js 18+, Playwright Chromium and FFmpeg; the compact transparent HEVC export is macOS-only. No external API required.

**Status:** Early-stage single-maintainer project.

## SmartImposter WebGPU

- Type: Graphics implementation + technical reference
- GitHub: https://github.com/SamG-Coder/SmartImposter-WebGPU
- Tags: WebGPU, Shaders, Performance
- Added: 2026-12-04

Large-scale forest rendering in WebGPU using Rust and WebAssembly, combining geometry, depth-based impostors, distance-dependent rendering, and GPU compute. Includes visual comparisons, performance measurements, and documented engineering trade-offs.

**Limits:** Not a drop-in Three.js library; demo downloads are substantial, and published benchmarks are hardware-specific.

## SolidCraft

- Type: CAD application + CLI + MCP server + Python library
- GitHub: https://github.com/tangency-labs/solidcraft
- Tags: Python, Rust, CAD
- Added: 2026-12-30

Parametric CAD program for the desktop and browser: constrained sketches, an editable timeline, surfaces, sheet metal, assemblies with joints and gears, and dimensioned drawings. Agents use the same commands through MCP, so a person can later change a dimension and the part rebuilds. Reads and writes STEP, IGES, STL, 3MF, glTF and OpenUSD.

**Limits:** Young and changing fast; before 0.77.0 some tangent sketches were off by up to 0.77 mm while shown as solved, so check critical dimensions. In 0.77.0, screenshots through MCP failed on Windows.

**Requires:** Windows, macOS or Linux, or a browser.

**Status:** Developed since October 2026, v0.77.0. MIT or Apache-2.0; name and logo are licensed separately. The app asks before sending anonymous usage statistics.

**Tested:** December 2026 on Windows 10 with the command-line version: a plate with holes was built through MCP and changed by parameter, and its volume and exported sizes were correct. The desktop app was not tested.

## Splat Walkthrough

- Type: Skill + cinematic rendering and verification toolkit
- GitHub: https://github.com/michaelrubloff/splat-walkthrough
- Tags: Three.js, WebGL, Animation, Visual Effects
- Added: 2026-12-05

Creates cinematic walkthrough videos from existing 3D Gaussian splat scans using Remotion, HyperFrames, or PlayCanvas, with camera choreography, focus, exposure, spatial graphics, and scan-quality inspection.

**Limits:** Does not generate the scans themselves.

**Requires:** Python 3.12, Node.js, FFmpeg, and adequate GPU memory; large scans can be resource-intensive. Windows and Apple silicon testing is documented; Linux remains untested. Remotion, the default engine, requires a paid company licence for for-profit organisations with more than three employees; HyperFrames and PlayCanvas are open-source alternatives.

## SplatTransform

- Type: CLI + TypeScript library
- GitHub: https://github.com/playcanvas/splat-transform
- Tags: JavaScript, TypeScript, WebGPU
- Added: 2026-12-08

PlayCanvas toolkit for converting, merging, filtering, decimating and compressing 3D Gaussian splats: reads and writes PLY, compressed PLY, SOG, SPZ, GLB and CSV, also reads LCC, KSPLAT and SPLAT, and writes streamed multi-LOD SOG, sparse voxel and collision data, and single-file HTML viewers. Renders WebP stills, panoramas and camera-track frame sequences with depth of field and motion blur; beta JavaScript generator scripts create splats from code.

**Limits:** GLB export uses the KHR_gaussian_splatting extension on point primitives, which viewers without it show as a point cloud.

**Requires:** Voxel and collision output, cluster and floater filtering, and image rendering need a WebGPU-capable GPU; SOG compression falls back to a much slower CPU path. Node.js 22+; CI runs only on Linux.

## stack-diagram

- Type: Skill
- GitHub: https://github.com/caru-ini/stack-diagram
- Tags: Diagrams
- Added: 2026-11-20

Turns a plain-language description of your stack into an architecture diagram with official logos.

## StepScribe CAD

- Type: CLI + MCP server + skills + local web app
- GitHub: https://github.com/idris-botics/stepscribe-cad
- Tags: Python, CAD, Context Engineering
- Added: 2026-12-14

Reads STEP files locally with OpenCASCADE and writes a context pack for language models: Markdown at three token budgets, a JSON report with a schema, and labelled VTK renders. Measured facts cover each part's volume, inertia and bounding boxes, holes with counterbores, countersinks and edge distances, cutouts and patterns, part positions from the assembly tree, contacts, interferences, minimum distances and planar sections. Fixed rules then add statements marked "Likely", each with a confidence and evidence IDs: standard screws, fastener joints, revolute and prismatic joints, mechanisms, manufacturing process, weak spots and part roles. For jointed models it also drafts URDF with per-link STL meshes. A 16-tool MCP server and a Claude Code plugin expose the same analysis.

**Limits:** The confidence values are hand-set per rule or derived from the deviation from a standard size, not calibrated probabilities. Holes are recognised from cylindrical and conical faces. Version comparison matches parts by name and reports changes in volume, size, holes and counts, not in position. Mass, inertia and holding torque are estimates from volume and an assumed density. The maintainer states the measurements have not yet been checked against a CAD system.

**Requires:** Python 3.11+ with OpenCASCADE (cadquery-ocp) and VTK; CI covers Windows, Linux and macOS. Runs offline; an optional command sends the pack to an OpenAI-compatible endpoint the user configures.

**Status:** Single maintainer, started October 2026; 2.1.0 on PyPI and a 2.2.0 release candidate; more than half the commits AI co-authored. AGPL-3.0, with a paid commercial licence for closed-source products or hosted services; the name is a trademark.

## Swash

- Type: WebGPU simulation application + lab benches
- GitHub: https://github.com/Zicore/swash
- Tags: TypeScript, Three.js, WebGPU, Shaders, Physics, Audio
- Added: 2026-12-19

Real-time beach in the browser, built on Three.js WebGPU with the simulation in WGSL compute shaders. A shallow-water solver on a staggered grid (Stelling and Duinmeijer, 2003) carries bores, run-up, backwash and drying over the sand. Swell comes from JONSWAP spectra and shorter wind waves from an inverse FFT of an Elfouhaily spectrum. Sand moves as Meyer-Peter–Müller bedload, slumps at its angle of repose and keeps its moisture; it can be dug, heaped and shaped. Stones are Rapier rigid bodies that interact with water and sand, and the surf sound is synthesised live from the simulation. Separate lab pages test each system with numeric checks, including a sea-field solver tested against an analytic solution around a conical island, and a GPU timing read-out drives adaptive render resolution.

**Limits:** In deep water, gravity is reduced where waves would exceed the solver's stability limit, so they run slower than they should; foam, spray and the breaking roller are rendering effects, not simulated. The sea-field solver is tested in the lab but not yet used by the app. Modules are written against the app's own interfaces, so reuse means extracting them. It is GPU-heavy.

**Requires:** WebGPU (Chrome or Edge 113 or later), with no WebGL fallback. Building from source needs Node 22 and Git LFS.

**Status:** Published 18 December 2026 by a single maintainer. MIT; stones and plants come from CC0 Poly Haven scans and TreeGen Studio (MIT).

**Tested:** December 2026 on Windows 10 in a Chromium-based browser: the beach, waves, run-up and wet sand rendered, and the app's timing read-out showed about 100 ms of GPU work per frame at 60 % resolution. Interaction was not tried.

## System Atlas

- Type: Skill
- GitHub: https://github.com/inkboard/system-atlas
- Tags: HTML, Isometric, Diagrams, Documentation
- Added: 2026-11-26

Generates an interactive isometric architecture map and SYSTEM.md from shared structured data, with inspectable data flows and progressive disclosure. Exports self-contained HTML.

**Limits:** Accuracy depends on the source architecture.

## taper

- Type: Rust CLI + WebAssembly library + agent skill
- GitHub: https://github.com/kaitoi-labs/taper
- Tags: Rust, Procedural Generation, CAD
- Added: 2026-12-22

Parametric solid modelling engine for coding agents, with its own Rust kernel and plain-text modelling language: named parameters and features, so one edited value resizes every part that depends on it. Exports STEP with analytic and spline surfaces and per-solid colour, GLB and STL from one script, and OBJ from the native CLI, without Open CASCADE. The same evaluator runs as a CLI, in WebAssembly and through a JavaScript binding. Its skill guides agents through reconstructing objects from photos by comparing each export with the reference, and it can make build-replay videos.

**Limits:** General Boolean operations between arbitrary solids are not supported; cuts and tools work in specific combinations. The language and APIs are still changing. Photo reconstruction is documented with a specific OpenAI model, which wrote the gallery scripts.

**Requires:** Node.js 20.11+ for the npm CLI, or Rust to build from source. Optional photo and CAD checks download a separate Python environment with OpenCV and Open CASCADE; replays need Python 3.11+ with Pillow and FFmpeg with libx264.

**Status:** Published 20 December 2026 by Kaitoi Labs (0.4.0 on npm). GPL-3.0-or-later.

## teardown

- Type: Skill
- GitHub: https://github.com/elvarofficial/teardown
- Tags: HTML, Explainers
- Added: 2026-11-20

Builds a standalone interactive 3D page where you can disassemble and inspect a machine.

## text-to-cad

- Type: Skill collection + CLI + MCP server + agent plugin
- GitHub: https://github.com/earthtojake/text-to-cad
- Tags: Python, Blender, Procedural Generation, CAD
- Added: 2026-12-14

Nine agent skills around a local cad command and live browser viewer: parametric parts and assemblies written as build123d Python on OpenCASCADE and exported as STEP, STL, 3MF, GLB or DXF flat patterns; manufacturability checks; dimensioned PDF drawings; stress checks with CalculiX; Blender renders and turntables; KiCad circuit boards with ERC and DRC; slicing with OrcaSlicer; a preflight against SendCutSend's ordering guide; and robot descriptions for ROS, MoveIt and MuJoCo. Implicit (signed-distance) models are drawn live with a slider per parameter.

**Limits:** Implicit models have no Windows build. Printing and ordering hand off to the user's own slicer, printer app or fabrication service.

**Requires:** uv and Python 3.11+. The installer adds cad to the PATH and turns on automatic updates; the mesher, solver and Blender's Python module download on first use. Usage statistics and crash reports are sent by default, without files, paths or prompts according to the maintainer; cad telemetry off or DO_NOT_TRACK=1 turns them off.

**Status:** Developed since April 2026 by Thompson Labs, mostly co-authored with Claude; cad 0.11.25 on PyPI (December 2026); its terms of service govern use. MIT; fetched tools such as KiCad and CalculiX keep their own licences.

## Three Waterworks

- Type: TypeScript library + skill
- GitHub: https://github.com/voyager-so/three-waterworks
- Tags: TypeScript, Three.js, WebGPU, Shaders, Physics
- Added: 2026-12-30

Real-time water for Three.js: a coast with breaking waves and wet sand, open ocean, rivers and floods, pools, loose water particles and a scripted surf barrel. The coast takes your own terrain as a mesh or height function, and your code can ask for water height, depth and speed, for example to float a boat. Works in plain Three.js or React Three Fiber.

**Limits:** The hollow wave is only visual; collisions follow the simpler simulated surface. The authors have not tested Firefox, desktop Safari or Android.

**Requires:** Three.js r188 and WebGPU. A simpler ocean is available for WebGL 2.

**Status:** First released December 2026, v0.4.1. MIT or Apache-2.0.

**Tested:** December 2026 on Windows 10 in a Chromium-based browser: a coast on our own terrain ran without errors. On Intel Iris Xe at 1280 × 720 a frame took 11 ms on low, 27 ms on medium and 41 ms on high.

## three-avbd

- Type: TypeScript library + demo gallery
- GitHub: https://github.com/sbobyn/three-avbd
- Tags: TypeScript, Three.js, WebGPU, Physics
- Added: 2026-12-09

GPU physics for Three.js written in TypeScript and WebGPU compute, using Augmented Vertex Block Descent; the solvers port Chris Giles's reference C++ demos and are tested against them. Supports boxes, spheres, capsules, convex hulls, compounds, static meshes and heightfields, with friction, joints, hinges and breakable structures, plus particles and cloth. Tetrahedral soft bodies are on the main branch, and non-convex SDF collisions are experimental. Includes a demo gallery with side-by-side Rapier comparisons, scene files, sensors, save and restore, CPU and GPU test suites and dated measurement records.

**Limits:** Restitution is not supported, measurements come from one Apple M4 Max, and cross-device determinism is not promised.

**Requires:** A hardware WebGPU adapter (no WebGL fallback) and Three.js r186+.

**Status:** Version 0.4 is a release candidate. Single maintainer, very active since September 2026.

## three-cinematic-dof

- Type: Three.js library
- GitHub: https://github.com/kajukabla/three-cinematic-dof
- Tags: JavaScript, Three.js, WebGPU, Shaders, Visual Effects
- Added: 2026-12-24

Depth of field for Three.js with photographic controls: focus distance, focal length, aperture, blade count and curvature, and anamorphic squeeze. Highlights take the shape of the aperture, and focus can be pulled without rebuilding the pipeline. A separate module lowers the resolution to hold a target frame rate.

**Limits:** Needs opaque colour and depth, so transparent layers are composited separately. Small bright sources can shimmer.

**Requires:** Three.js r187, a perspective camera and `WebGPURenderer` (WebGPU or its WebGL 2 fallback).

**Status:** Version 0.1, published 18 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 in Chrome on Windows 10 with integrated graphics: in a new scene at 720p it gave cleaner edges and truer highlights than Three.js's own depth of field, at 24 fps in full resolution and 60 in half.

## three-gpu-pathtracer

- Type: JavaScript library + React Three Fiber components
- GitHub: https://github.com/gkjohnson/three-gpu-pathtracer
- Tags: JavaScript, Three.js, WebGPU
- Added: 2026-12-11

Progressive physically based path tracer for three.js scenes, rebuilt in December 2026 on WebGPU compute with three-mesh-bvh: megakernel and wavefront modes, multiple importance sampling for environment and analytic lights, emissive geometry sampled through a light tree, MeshPhysicalMaterial features including transmission with dispersion, subsurface, clearcoat, sheen, iridescence and anisotropy, TSL node materials, depth of field and equirectangular cameras. Denoising through oidn-webgpu and FSR upscaling are optional.

**Requires:** WebGPU.

**Status:** Version 0.0.29 removed the WebGL path tracer, and the README warns that the WebGPU version is not yet stable and depends on three-mesh-bvh APIs that may change. Pre-1.0; most recent commits are co-authored with Claude. MIT.

## Three.js Architecture Effects

- Type: Skill + interactive 3D starter
- GitHub: https://github.com/lhlGitHub/threejs-architecture-effects
- Tags: Three.js, React, Animation, Procedural Generation
- Added: 2026-11-29

Creates interactive architectural miniatures with deterministic construction timelines, procedural materials, animated structural components, and camera controls. Starter uses Vite, React, and Three.js.

**Limits:** No video export.

## Three.js Cinematic Skill for Agents

- Type: Skill + Three.js example production + headless test tools
- GitHub: https://github.com/michaelheina/threejs-cinematic-skill-for-agents
- Tags: JavaScript, Three.js, WebGL, Shaders, Animation, Procedural Generation, Visual Effects, Reference Reconstruction
- Added: 2026-12-09

Cinematic look-development guidance for real-time Three.js scenes built from reference images, with the full source of a 64-second, 12-shot WebGL2 trailer (r187). Implements a film-style post-processing chain (shadowed volumetric in-scattering, depth-aware camera motion blur, oval bokeh, grain), raymarched clouds, procedural terrain and shot-based camera moves. Includes Playwright scripts for stills, stepped frame sequences and flicker maps, and an in-browser 4K renderer using sub-frame accumulation and WebCodecs.

**Limits:** Bird motion is not deterministic. The licensed sound effects are not included.

**Requires:** Chromium is required, and FFmpeg finishing is documented, not scripted. Image-model art direction and ElevenLabs music are optional paid workflows.

**Status:** First published December 2026, from a single production.

## Three.js Game Skills

- Type: Skill collection + TypeScript graphics toolkit
- GitHub: https://github.com/majidmanzarpour/threejs-game-skills
- Tags: TypeScript, Three.js, Shaders, Animation, Procedural Generation, Visual Effects, Games, Performance
- Added: 2026-11-30

Ten browser-game skills including reusable procedural textures, lightning, trails, debris, shader effects, post-processing, deterministic animation timelines, and GPU diagnostics. Visual-effects toolkit uses preallocated geometry buffers and explicit time inputs.

**Requires:** Optional asset-generation workflows require external APIs.

## Three.js Skills (Emilio Domínguez)

- Type: Skill collection + diagnostics toolkit
- GitHub: https://github.com/emiliodominguez/threejs-skills
- Tags: Three.js, Performance, Debugging
- Added: 2026-11-30

Inspects, profiles, renders, and optimizes Three.js scenes and models using executable Node.js tools, including Scene Doctor, model inspection, visual comparisons, and asset licensing records. Supports vanilla Three.js and React Three Fiber.

**Requires:** References target r186, and optional model generation requires external services.

## Three.js Skills (Wolffe)

- Type: Skill collection + JavaScript toolkit
- GitHub: https://github.com/wolffe/three.js-skills
- Tags: JavaScript, Three.js, WebGPU, Shaders, Procedural Generation, Physics
- Added: 2026-11-30

29 skills targeting Three.js r187, WebGPU, and TSL, with procedural geometry, environments, lighting, character controls, materials, and Jolt WASM physics. Includes reusable JavaScript implementations.

**Requires:** No WebGL fallback is documented.

## threejs-devtools-mcp

- Type: MCP server + skills + Playwright helpers
- GitHub: https://github.com/DmitriyGolub/threejs-devtools-mcp
- Tags: Three.js, Performance, Testing, Debugging
- Added: 2026-12-09

Inspects and live-edits running Three.js scenes (vanilla or React Three Fiber, WebGLRenderer or WebGPURenderer) through a bridge injected into a Chrome, Edge or Chromium page, with no changes to the project: scene tree, materials, shaders, textures, animation, performance and memory. Live-preview tweaks are recorded and returned as before-and-after code to apply. Includes a web audit (pixel ratio, idle rendering, oversized or non-KTX2 textures, shadows, colour space, draw calls), frame capture with virtualised time for smooth video sequences (FFmpeg commands supplied, not run), an in-page overlay, and Playwright and Puppeteer helpers for tests.

**Requires:** Node.js 22.18+ with the browser tab kept open.

**Status:** Version 0.5.0, mainly one maintainer.

## Tiny-NeDO

- Type: WebGPU physics engine + Three.js adapter + native backends
- GitHub: https://github.com/wrong-nebula/tinyNeDO
- Tags: JavaScript, Three.js, WebGPU, Physics
- Added: 2026-12-14

Cloth and soft-body simulation in WebGPU compute shaders based on NeDO (Neural Deformable Optimizer). Each implicit time step minimises an energy made of inertia, stable Neo-Hookean membranes and tetrahedra, hinge bending, wind and penalty contact, and a 13,384-weight graph network with a three-level coarse hierarchy turns the gradient and its history into the update direction and step size for a fixed number of iterations, with distance-aware truncation for contact. A Three.js WebGPU adapter builds cloth from an indexed BufferGeometry, with sphere, capsule and box colliders, and copies positions and normals into StorageBufferAttributes without CPU readback. The repository also holds the PyTorch trainers and weights, Vulkan, Metal and CUDA ports, Unity, Godot and Unreal integrations, and a conformance suite that compares backends against recorded results.

**Limits:** The iteration count is fixed with no convergence check; convergence and frame-rate figures are maintainer-reported. Rods, tearing, two-way rigid coupling, mesh-to-SDF colliders and the folding policy exist only in the demo, not in the engine or the adapter. The demo's 64³ SDF baker keeps at most about 1,536 triangles of a mesh. The adapter uses internals of the Three.js WebGPU backend, and its example pins three.js r174. The v1 checkpoint the trainers start from is not in the repository.

**Requires:** WebGPU, with no WebGL fallback.

**Status:** Published December 2026, one main maintainer, about half the commits AI co-authored. Tagged v0.3.0; the adapter is loaded from jsDelivr and is not on npm. Apache-2.0, like the original NeDO.

## TreeGen Studio (ProcThreeTree)

- Type: Browser application + engine plugins
- GitHub: https://github.com/SamG-Coder/ProcThreeTree
- Tags: Three.js, WebGL, Procedural Generation
- Added: 2026-12-15

Generates trees and other plants in the browser from 1,365 presets, with branch drawing, a material and shader graph (realistic and anime styles), LODs, impostors, wind data, seasons and damage effects, rocks and ground tiles. Exports GLB, OBJ and its own format for the included Unity, Unreal, Godot and Blender plugins, and sprite sheets for 2D engines. A 655 KB model fine-tuned from BERT-Tiny runs in the browser and turns an English description into tree settings, with no network inference.

**Limits:** The engine plugins and exports were not tested in the engines. The description model is evaluated on synthetic descriptions only.

**Requires:** A browser with WebGL2; an offline ZIP is available.

**Status:** Built from 12 to 15 December 2026 with 34 tagged releases (v2.15.0), so it changes quickly. MIT.

## TSL Textures

- Type: Procedural shader library + online texture generators
- GitHub: https://github.com/boytchev/tsl-textures
- Tags: JavaScript, Three.js, WebGPU, Shaders, Procedural Generation
- Added: 2026-12-12

About 50 procedural 3D textures written in Three.js Shading Language (TSL) as parameterised, seedable node functions (marble, wood, bricks, concrete, rust, camouflage, animal furs and spots, clouds, caustics, planets, stars, halftone, Voronoi cells and others), with noise and normal-map utilities and four vertex deformers. Each texture has a documentation page and an online generator for tuning its parameters.

**Limits:** The README warns that some demos can take over 30 seconds to start without WebGPU.

**Requires:** Three.js WebGPURenderer (r187 as of 3.0.6), which falls back to WebGL2.

**Status:** Maintained since June 2024. MIT.

## TypeGPU Kit

- Type: TypeScript library + example scenes + skill
- GitHub: https://github.com/software-mansion/typegpu-kit
- Tags: TypeScript, WebGPU, Shaders, Visual Effects
- Added: 2026-12-10

Composable WebGPU modules from Software Mansion, built on TypeGPU for the web and React Native: frame loops and render targets, GPU tables, sorting and readback, skinned glTF models, instancing, lines, sky, shadows and physically based materials, bloom, auto exposure, TAA and depth of field, particles and MSDF text. Modules record into the application's own command encoder, leaving it in control of the loop and pass order. Includes over 30 example scenes, tutorials, a GPU debug panel, a recording mode for tests without a GPU, and an agent skill.

**Requires:** Core WebGPU with no WebGL fallback; Safari and Firefox need documented workarounds.

**Status:** Early-stage (0.1.x, December 2026); example models and textures are CC0.

## ultra-text

- Type: TypeScript library + agent skill
- GitHub: https://github.com/Makio64/ultra-text
- Tags: TypeScript, Three.js, WebGPU, Typography
- Added: 2026-12-14

Renders live HTML, or strings styled with CSS, as text in Three.js WebGPU scenes. The browser lays out the text, so web fonts, CSS layout, colour emoji, right-to-left and CJK scripts keep working and the HTML stays accessible, while the glyphs are drawn as instanced geometry, in one draw call for a plain paragraph. Glyphs come from a single-channel SDF atlas built at runtime with WebGPU compute or on CPU workers, or from analytic Slug curves that stay sharp at any zoom. TSL hooks take custom fill and vertex shaders, and outlines and shadows can be captured from CSS. Also renders batched billboard labels, has entry points for raw WebGPU without Three.js, and ships an agent skill with guides by renderer.

**Limits:** Rebuilds text only, not general HTML: CSS gradients, filters, blend modes, masks, borders and CSS transforms are left out, form controls and selectable text stay in the DOM, and arbitrary OpenType features are unsupported. Matching of font weight is calibrated on Chrome for macOS only. Comparisons with other 3D text libraries are the maintainer's own. Some CPU paths run embedded WebAssembly whose source is not in the repository.

**Requires:** Three.js r187 with WebGPURenderer; WebGLRenderer is unsupported. Slug needs WebGPU; on WebGL2 it falls back to SDF.

**Status:** Single maintainer; on npm since November 2026 (1.6.0, 14 December 2026), with a public commit history from 10 December 2026. MIT; the parts adapted from Windfoil are Apache-2.0, and the showcase site's scenes are all rights reserved.

## Unrender

- Type: Skill + Blender Python reconstruction toolkit
- GitHub: https://github.com/chingswy/unrender
- Tags: Python, Blender, Procedural Generation, Reference Reconstruction
- Added: 2026-12-09

Agent-guided reconstruction of reference photographs as procedural Blender Python scenes rendered in Cycles, in stages: camera and layout, geometry, materials and lighting, and camera effects. The toolkit includes line-based camera-orientation fitting, tone and noise fitting, and scripts for extra views, wireframe, contact and turntable checks. Generated images stand in for unseen sides; reconstruction networks and imported models are excluded. Three complete example scenes (a suspension bridge, a gull on a lakeside railing and a road tunnel) build on the shared library.

**Limits:** Original photos and renders are not published, and fidelity figures are the maintainer's.

**Requires:** The documented workflow runs Codex CLI sessions through tmux. Blender 5.1, Python 3.12 and FFmpeg; GPU rendering selects only Apple Metal, otherwise CPU.

## vgpu

- Type: TypeScript library + CLI + MCP server + skill
- GitHub: https://github.com/vercel-labs/vgpu
- Tags: TypeScript, WebGPU, Shaders
- Added: 2026-12-08

WebGPU rendering and compute library with typed WGSL module imports, its own binding reflection, a WGSL standard library (noise, hashing, colour), bundler loaders and optional Three.js integration, running in the browser or headless in Node.js through Dawn for server renders and pixel readback. A CLI checks WGSL against a real Dawn device and prints reflection data; the skill and a read-only MCP server serve versioned docs and examples to agents.

**Limits:** The mock adapter tests API usage without executing shaders, so it cannot establish rendering correctness or performance.

**Requires:** No WebGL fallback; headless rendering requires Node.js 22, and Windows rendering is not covered by CI.

**Status:** Pre-1.0, first released May 2026.

## Video to Blender

- Type: Skill + Blender Python node-group library
- GitHub: https://github.com/gokayfem/video-to-blender
- Tags: Python, Blender, Animation, Procedural Generation, Reference Reconstruction
- Added: 2026-12-13

Agent skill for building procedural Blender systems as native Geometry Nodes, Shader Nodes and compositor graphs written from Python, with framed, documented groups, artist controls and presets instead of meshes or baked keyframes. Ships a graph builder, inspector and linter, 39 node groups for curve placement, shapes, scattering, analytic motion (damped springs, planted-foot gait, wind, pendulum sway, time remaps) and materials, five templates, and a validator that reopens saved files; 59 numerical property tests run headless in Blender in CI. Rebuilding a video is one optional prompt with one worked example, a 20-second AI-generated village clip remade as a street generator on a path curve and shown on three other curves.

**Limits:** Comparison figures are the maintainer's and the clip is not included.

**Requires:** Comparison tools need FFmpeg; the optional eval suite makes paid Claude API calls. Blender 5.2+; commands are POSIX and CI runs on Linux only.

**Status:** Single maintainer; all commits were pushed on 21 October 2026, co-authored with Claude. MIT.

## Visualize

- Type: Skill + Three.js toolkit + simulation verification scripts
- GitHub: https://github.com/Aaryan1524/Visualize
- Tags: JavaScript, HTML, Three.js, WebGL, Procedural Generation, Explainers
- Added: 2026-12-05

Creates interactive narrated technical explainers as standalone offline HTML, with procedural mechanical cutaways, interactive 2D instruments, separate simulation logic, and browser-based runtime, telemetry, and layout checks.

**Limits:** Automated checks and agent reviews do not establish scientific accuracy.

**Requires:** The multi-agent review workflow may be resource-intensive.

## Vitrine

- Type: Skill collection + scene gallery + verification scripts
- GitHub: https://github.com/felixpy/vitrine
- Tags: TypeScript, Three.js, WebGPU, Shaders, Blender, Visual Effects, Audio
- Added: 2026-12-28

Five skills for directing, building and checking real-time 3D scenes: art direction, Blender, Three.js with WebGPU, sound, and visual checks. Eight finished scenes, among them a lighthouse lamp room and living paintings, show the techniques in full source code. The scene code is plain Three.js, so parts such as water and surface relief can be used without React.

**Limits:** The scenes are heavy; some need a strong graphics card. The gallery's page around them is built with React.

**Requires:** A browser with WebGPU for the scenes; Python for some checking scripts and Blender for the Blender skill.

**Status:** Published 7 December 2026 by a single maintainer. MIT.

**Tested:** December 2026 on Windows 10 with integrated graphics: two scenes ran in Chrome 159, at 29 fps and under 10 fps, and the water and relief code worked in a separate page without React. The Blender and sound skills were not tested.

## Vortex FX

- Type: Browser application + procedural 3D engine
- GitHub: https://github.com/wieslawsoltes/VortexFX
- Tags: WebGL, WebGPU, Animation, Procedural Generation
- Added: 2026-12-04

Houdini-inspired procedural modelling editor implemented in native HTML, CSS, and JavaScript with WebGPU and WebGL2 fallback. Includes 25 operator types, node graphs, geometry generation and deformation, keyframes, particles, editable JSON projects, and OBJ and GLB exports. Self-contained HTML distribution.

**Limits:** Not a full Houdini replacement, and rendering and geometry-processing performance require testing.

**Status:** The repository has no licence file.

## WebGPU Inspector

- Type: Browser extension + MCP server + Claude Code plugin
- GitHub: https://github.com/brendan-duncan/webgpu_inspector
- Tags: WebGPU, Performance, Debugging
- Added: 2026-12-12

Browser extension for inspecting and debugging WebGPU on any page, whatever engine drew it: a live view of every GPU object with frame times, CPU- or GPU-bound detection, texture views and live shader editing; frame capture of every command with each pass's render targets, buffers and state, a render graph and a frame-issues report; and recording of frames to a self-contained file for playback or bug reports. A Claude Code plugin with a bundled MCP server (Node.js 18+) launches or attaches to Chrome or Edge, injects the inspector into every page while bypassing its Content Security Policy, and gives agents capture analysis, pixel history, overdraw, shader cost and pass ablation.

**Limits:** The WGSL shader debugger is an experimental CPU interpreter, so results can differ from the GPU.

**Requires:** Store builds for Chrome and Firefox; Safari Technology Preview only from source.

**Status:** Mainly one maintainer. MIT.

## WebGPU storm clouds

- Type: WebGPU renderer + WGSL source viewer
- GitHub: https://github.com/anriku-ventures/webgpu-storm-clouds
- Tags: TypeScript, WebGPU, Shaders, Procedural Generation
- Added: 2026-12-22

Volumetric clouds and lightning from the anriku.com homepage, in TypeScript and WGSL. The GPU builds 3D density textures for white clouds and a storm, marches rays through them, redraws one of six vertical strips per frame and blends it with earlier frames, and draws lightning separately on every frame. A start-up speed check keeps a static image when frames take longer than 15 ms. The demo's shader viewer shows each assembled shader with links to its source files, and works without WebGPU.

**Limits:** The sky is a fixed preset; the public options control behaviour, not the shape, colour or timing of the clouds. The canvas is hidden for visitors who prefer reduced motion. The animation contains lightning flashes.

**Requires:** A browser with WebGPU; building from source uses Bun.

**Status:** Published 15 December 2026 by Anriku Ventures, its maker (1.0.3 on npm). MIT.

## WebGPU Three.js TSL

- Type: Skill
- GitHub: https://github.com/dgreenheck/webgpu-claude-skill
- Tags: Three.js, WebGPU, Shaders, Visual Effects
- Added: 2026-11-26

Guidance and examples for Three.js WebGPU and TSL, including GPU compute, particles, node materials, post-processing, and GPU-based simulations.

**Requires:** Check compatibility with the current Three.js version.

## webgpu-virtual-mesh

- Type: WebGPU rendering engine + geometry processing toolkit
- GitHub: https://github.com/ericflo/webgpu-virtual-mesh
- Tags: TypeScript, WebGPU, Shaders, Performance
- Added: 2026-12-08

Experimental WebGPU engine that streams very detailed meshes from static hosting: an offline C++ compiler splits meshes into clusters of about 128 triangles with its own partitioner and simplifier, and the renderer selects levels of detail and culls on the GPU (frustum, backface cone, two-phase Hi-Z occlusion and per-triangle) into a visibility buffer, loading clusters through HTTP Range requests into a bounded GPU memory arena.

**Limits:** Not a drop-in Three.js extension and not published on npm. Performance and fidelity figures are maintainer-reported on one AMD GPU, and headline triangle counts include instanced copies.

**Requires:** Preprocessing needs g++ with C++20 and OpenMP, Node.js 20+ and Python 3 with Pillow AVIF support; build scripts assume a POSIX shell, custom meshes are imported as OBJ, and the host must support Range requests.

**Status:** First published December 2026 by a single maintainer.

## wobble FX

- Type: Interactive Three.js demos + technical reference
- GitHub: https://github.com/dxu/wobble-fx
- Tags: JavaScript, Three.js, WebGL, Shaders, Visual Effects, Explainers
- Added: 2026-12-25

Interactive breakdowns of game effects in the browser, one folder per effect. "Realistic water" builds a forest pond from a flat surface in eleven steps, including absorption, reflections, refraction, caustics, foam and spray. "Stylized water" turns the same shader into nine looks, from woodblock print and cel shading to lava and ice, by changing settings only. Written in plain JavaScript and GLSL with no build step.

**Limits:** Worked examples to study, not a packaged library. The assets are close to 100 MB.

**Requires:** A browser with WebGL 2 and floating-point render targets.

**Status:** Published December 2026 by a single maintainer, first as Water Shader Lab. MIT; the scenes use Poly Haven assets.

**Tested:** December 2026 on Windows 10 with integrated graphics. Realistic water: 44 fps at 1080p in Chrome 159 and 48 fps at 720p in Firefox 162. Stylized water: four looks checked in Chrome; 16 fps in Firefox.

## world-taste

- Type: Skill + Three.js kit
- GitHub: https://github.com/StarKnightt/world-taste
- Tags: JavaScript, Three.js, WebGPU, Procedural Generation
- Added: 2026-12-21

Art direction for browser 3D worlds in Three.js, react-three-fiber or WebGPU: the agent picks one of twenty art directions with set values for sun angle and colour, fog, exposure and palette, collects free-licence reference photos from Wikimedia Commons for every planned camera, then builds one system at a time. After each one it screenshots the world from fixed cameras in a real browser, measures the frames, and compares them with the references. Includes a WebGPU kit (sky and time of day, terrain, grass, trees, water, camera director) and a valley template.

**Limits:** Quality depends on the agent's judgement of the screenshots; the "twenty-plus shipped worlds" behind its rules are the author's own.

**Requires:** Node.js; Playwright or an installed Chrome for the browser check.

**Status:** Developed since November 2026. MIT.
