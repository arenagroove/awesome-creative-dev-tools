# Contributing

Suggestions and corrections are welcome. This is a curated archive, so not every suggestion will be included. Entries are chosen for technical substance, not popularity.

## Suggest a resource

Open an issue with:

- the repository or website URL,
- what it does, in one or two sentences,
- why it is useful for creative development, AI-assisted development or digital production,
- whether its main feature needs an account, payment or a hosted service,
- whether you are affiliated with it (that's fine, but say so),
- any limitations you know of: platform support, paid APIs, licence conditions, maturity.

Please say whether you have run the project yourself or are going only by its documentation. Commercial services are included only when they add substantial technical or creative value beyond access to the service itself ([How resources are chosen](ABOUT.md#how-resources-are-chosen)).

## Report a correction

Open an issue or a pull request that names the entry and the source showing the correction: a README, release note or licence file. Broken links, outdated capability claims and missing caveats are all worth reporting.

## Editing the archive

Edit only `Development-Creative-Resources.md`. Everything else (README, website, JSON dataset, feed, sitemap, llms.txt files, citation file) is generated from it.

Each entry is three to ten lines followed by a blank line. Every line but the last ends with two spaces:

```markdown
**Name** · `Type + Type`  
One or two sentences describing what it does and how.  
Limits: What it does not do, approximations, claims that rest on the maintainer's word.  
Requires: Platforms, runtimes, dependencies, accounts, keys, paid services or network access it needs.  
Status: Maturity (first release, maintainers, maintenance) and licence, with any exceptions.  
Tested: December 2026 on Windows 10 with Node.js 24: what was run and what it showed.  
Tags: JavaScript, SVG, Animation  
Added: 2026-12-03  
GitHub: <https://github.com/owner/repository>
```

The `Limits:`, `Requires:`, `Status:` and `Tested:` lines are optional. Use them when an entry has more to say than fits in a short description, each at most once and in that order, after the description. Each holds whole sentences that belong under its label; anything else stays in the description. A short entry can keep its caveats in the description.

`Warning:` is only for a safety risk the reader must know before using an entry, such as reported malware. It goes just under the name, before the description, and the website shows it in a box above everything else. Link the source of the claim as `[name](https://address)`. Ordinary drawbacks belong in `Limits:`.

`Tested:` records a run of the project for this archive, and only one that took place: the month, the operating system and the runtime, browser or application versions that matter, what was run and what it showed. Limits found in the run are stated in `Limits:` as facts about the project; `Tested:` says how they were established. An entry with no `Tested:` line has not been run for the archive, so it needs no "not tested" note.

The `Tags:` line is optional and goes before the `Added:` line, or before the link when there is none. See [Tags](#tags).

`Added:` is the day the entry joined the archive, written YYYY-MM-DD, just before the link. A new entry gets the day it is added. The date stays as first written when the entry is edited later. Leave the line out where the day cannot be established, rather than guessing one. `validate.py` rejects a date that is not real or is in the future, warns when a new entry has none or a committed date changes, and lists entries without one.

Keep entries in alphabetical order within their section. Then run:

```sh
python scripts/validate.py
python scripts/build.py
```

Both use the Python standard library only (Python 3.10 or later). Commit the regenerated files with your change; CI fails if they are out of date.

## Tags

Tags say what a resource works with, makes or is for, so readers can find it by more than its category and type. They come from a fixed list; `validate.py` rejects any other tag, a tag listed twice, and tags on a discovery source, and lists resources without tags.

- Tag what the entry's documentation shows is a main part of the resource. Not plain requirements, optional extras, or things it says it does not do.
- Write tags in the order of the list below.
- Discovery sources are not tagged.
- To add a tag, add it to `TAG_GROUPS` in `scripts/catalogue.py` and here, with its rule. A new tag should apply to several resources.

**Languages**

- **JavaScript**: You write, read or get JavaScript with it (libraries, browser code, generated code). Not when Node.js is only needed to run its tooling.
- **TypeScript**: You write, read or get TypeScript with it.
- **Python**: You write or script in Python with it (including Blender Python), or it is a Python toolkit you call. Not when Python only runs a helper.
- **Rust**: You use it as a Rust crate or library. Not when Rust is only the language it is written in.
- **PHP**: PHP code is what it works on.
- **CSS**: CSS is a main part of what it uses, teaches or produces.
- **HTML**: Standalone HTML is a defining output or the material it works from. Not for an HTML report beside the main output.

**Web graphics**

- **SVG**: Creates, animates or edits SVG as a main output.
- **Canvas**: Renders with the 2D Canvas API.
- **Web Components**: Ships or produces Web Components.
- **Three.js**: Built on Three.js, or produces Three.js scenes or code.
- **WebGL**: Renders with WebGL as a main technique. Not for optional or missing WebGL.
- **WebGPU**: Renders or computes with WebGPU.
- **Shaders**: Writes, generates or teaches shaders (GLSL, TSL, WGSL) as a main technique.

**Motion and video tools**

- **GSAP**: Animates with GSAP.
- **Remotion**: Built on Remotion or produces Remotion compositions.
- **HyperFrames**: Built on HyperFrames or produces HyperFrames projects.
- **FFmpeg**: Processes or renders video through FFmpeg as part of what it does. Not when FFmpeg is only listed as a requirement.

**Applications and platforms**

- **Blender**: Works in or with Blender.
- **WordPress**: Made for WordPress development or operations.
- **React**: Built on React or produces React code. Not for optional React.

**Creative techniques**

- **Animation**: Makes things move: animating graphics, illustration, interfaces, type or 3D. Its main output moves.
- **Illustration**: Creates or animates illustrations, drawings or icons-as-artwork.
- **Typography**: Works with type as a subject: kinetic type, type extraction, type in design critique.
- **Procedural Generation**: Generates geometry, textures, scenes, motion or sound from rules or parameters (includes parametric modelling).
- **Generative Art**: Creative coding as an art practice: visual pieces produced by code-driven systems.
- **Pixel Art**: Creates pixel-art graphics or effects.
- **Visual Effects**: Creates graphical effects: particles, distortion, lighting, compositing, post-processing, shader effects.
- **Image Processing**: Edits, converts or repairs existing photographs or raster images, producing raster images, as a main purpose: resizing, colour correction, retouching, format conversion. Not for tracing images into vectors.
- **Isometric**: Creates or works with isometric visuals.
- **Physics**: Simulates physical behaviour (bodies, collisions, cloth, mechanisms). Not when the entry says it is not a physics simulator.
- **Audio**: Generates, synchronises to or analyses sound or music. Not for narration recorded by another tool.

**What it makes**

- **Games**: Builds games or game systems.
- **Diagrams**: Creates or reads technical, architecture or process diagrams.
- **Data Visualization**: Charts, maps or other graphics of data.
- **Maps**: Draws or works with geographic maps or globes as a main output. Such entries keep Data Visualization where they show data.
- **Explainers**: Explains a topic, system or document to a reader or viewer (explainer videos, explanatory pages, illustrated systems).
- **Interface Design**: Designs, reviews or improves user interfaces.
- **Design Systems**: Builds, extracts or keeps a design system: tokens, components, consistency.
- **Reference Reconstruction**: Rebuilds something from a reference: an image, video, animation, app, slides or game recreated and compared.
- **CAD**: Creates, processes or validates computer-aided design geometry and technical drawings.

**Development**

- **Performance**: Measures or improves performance as one of its purposes.
- **Accessibility**: Checks or improves accessibility as one of its purposes.
- **Security**: Finds or prevents security problems as one of its purposes.
- **Testing**: Writes, runs, selects or assesses tests, or verifies an app's behaviour. Not a tool checking its own output.
- **Debugging**: Helps investigate why something fails or is slow: inspectors, diagnostics, traces.
- **Code Quality**: Reviews or statically analyses code: linting, structural search, architecture and dependency analysis, review of diffs.
- **Documentation**: Writes, maintains or reviews documentation.

**Agent workflows**

- **Context Engineering**: Shapes what an agent knows or is told: instruction files, project context, context size and rules for agents.
- **Skill Evaluation**: Measures whether agent skills work or improve results.
- **Agent Efficiency**: Measures or reduces agent overhead: tokens, cost, latency, repeated operations.

## Editorial standards

- Describe what a project does, based on its documentation and source. Do not copy marketing copy.
- State limitations plainly: platform restrictions, external API requirements, early-stage status, unverified claims.
- Do not describe a project as tested unless it has actually been run, and say so.
- Linked projects keep their own licences. Inclusion is not a security review or an endorsement.
