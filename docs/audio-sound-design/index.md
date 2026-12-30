# Audio & Sound Design

> 11 audio & sound design resources for creative developers, each checked against its source: audio (audiojs), Audio as Code, Audio Creator Skill, Earshot, Firing Order, music-skill and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 498 resources, updated 2026-12-30. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/audio-sound-design/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## audio (audiojs)

- Type: JavaScript library + CLI + MCP server + skill
- GitHub: https://github.com/audiojs/audio
- Tags: JavaScript, Audio
- Added: 2026-12-25

Loads, edits, cleans up, analyses and plays sound in browsers and Node.js without FFmpeg. Edits are non-destructive and can be undone, and cover trimming, fades, equalisation, noise and hum removal, time stretching and pitch shifting. It also sets loudness for podcast, Spotify, broadcast or audiobook delivery and checks a file against those specifications.

**Limits:** In version 2.20.0 the command line, and with it the MCP server and the skill, does not start on Windows: it exits without a message. The library itself works there. Key detection and `clip()` can fail unless the file has finished loading first.

**Requires:** Node.js 18+ or a current browser.

**Status:** On GitHub since 2016 and in active development, mainly by one maintainer. The library is MIT, but installing it also brings in GPL decoders for AAC/M4A, AC-3 and DTS, and key and chord detection need further GPL packages; check this before use in closed-source products.

**Tested:** December 2026 on Windows 10 with version 2.20.0 and Node.js 24: podcast loudness, time stretching and pitch shifting were accurate when measured separately, and hiss was reduced by about 15 dB. Loudness, pitch and M4A decoding also worked in Chrome 159 and Firefox 162. The AI-based plugins, recording and live playback were not tested.

## Audio as Code

- Type: Python framework + CLI + skill
- GitHub: https://github.com/joaoCarvalho1000/audio-as-code
- Tags: Python, Procedural Generation, Audio
- Added: 2026-11-30

Local programmable music synthesis with structured scores, 70 instrument entries, and WAV, MIDI, and JSON exports.

**Limits:** Procedural instrument models do not establish realistic acoustic reproduction.

**Requires:** Supports project-local Python environments on Windows.

## Audio Creator Skill

- Type: Skill + JavaScript synthesizer
- GitHub: https://github.com/hec-ovi/audio-creator-skill
- Tags: JavaScript, Procedural Generation, Audio
- Added: 2026-11-27

Produces instrumental music from structured JSON scores and editable synthesizer patches, with 24 instruments, eight musical styles, track effects, deterministic WAV rendering, and a local browser studio.

**Limits:** Musical quality requires listening tests.

**Requires:** No runtime npm dependencies.

## Earshot

- Type: CLI + agent skills + Claude plugin
- GitHub: https://github.com/Leonxlnx/earshot
- Tags: Procedural Generation, Audio
- Added: 2026-12-01

Local sound-design and audio-analysis toolkit combining procedural synthesis with sound designs derived from public-domain recordings, including acoustic measurements, classification, texture synthesis, soundtrack assembly, and mastering.

**Limits:** Finite sound catalogue; does not generate speech, singing, or complete melodies. Complex mixes and subjective quality require listening tests.

## Firing Order

- Type: C++ sound simulator + CLI
- GitHub: https://github.com/Meenic/firing-order
- Tags: Procedural Generation, Physics, Audio
- Added: 2026-12-30

Simulates the sound of 34 combustion engines, from a V8 to a radial aircraft engine, by calculating cylinder pressure, valves, crankshaft and pressure waves in the exhaust. Drive the engines live in the terminal, render them to WAV from outside, the engine bay or the cabin, or include the single source file in a C++ program. New engines are defined with numbers such as firing order and pipe length.

**Limits:** Simplified physics that aims for believable sound, not engineering accuracy. No browser version.

**Requires:** Windows, macOS or Linux; ready-made programs are provided.

**Status:** First released December 2026, v1.5.0, single maintainer; written with Claude. MIT.

**Tested:** December 2026 on Windows 10: all 34 engines passed the built-in test, and four were rendered to WAV with clearly different spectra. The sound was measured, not judged by ear.

## music-skill

- Type: Skill + Python music-production toolkit + CLI + agent plugins
- GitHub: https://github.com/owoevan-dev/music-skill
- Tags: Python, Procedural Generation, Audio
- Added: 2026-12-09

Agent skill and Python toolkit in which the agent writes every note of an instrumental piece as an editable JSON project, often from a Python composition script, and renders it locally with no generation model or paid API. Parts play from 31 optional SoundFont banks through FluidSynth, built-in NumPy synthesizers and Surge XT; since 0.14, also SFZ instruments via sfizz and your own VST3 plugins hosted with pedalboard. Mixing runs through FFmpeg buses, generated reverbs and a true-peak limiter to a loudness target, with MIDI, stems, game loops with loop points, per-part re-rendering, score review, audio measurements, version comparison and sound auditioning.

**Limits:** Measurements do not replace listening.

**Requires:** Python 3.10+, NumPy, FluidSynth and FFmpeg; all banks are about 3.6 GB to download and 8 GB installed (a lite tier is smaller). VST3 is tested on Windows only.

**Status:** MIT, with GPL-3.0-or-later plugin hosts. Early single-maintainer project.

## plinkfx

- Type: Skill + JavaScript library + CLI + MCP server
- GitHub: https://github.com/maximilianfeix/plinkfx
- Tags: JavaScript, Procedural Generation, Audio
- Added: 2026-11-27

Procedural sound-effects engine with 180 CC0 sound recipes, a lightweight Web Audio player, offline WAV/OGG rendering, and audio-analysis utilities for loudness, clipping, duration, and frequency characteristics.

**Requires:** No external generation API required.

## ruido

- Type: TypeScript library
- GitHub: https://github.com/AnaArsonist/ruido
- Tags: JavaScript, TypeScript, Procedural Generation, Audio
- Added: 2026-12-20

Interaction sounds for websites, synthesised live with Web Audio instead of audio files: eleven cues (tap, type, select, toggle, open, close, success, warning, error, notify, loading) in three themes (glass, wood and FM synth), each a stack of tones, FM voices, filtered noise and struck modal objects with its own envelope, filter and pan. Emphasis rearranges a cue rather than only changing its volume, a cue can be held while work runs, and elements can be bound through data attributes. Layers, effects and themes use the same open API as the built-ins, any cue renders offline to an AudioBuffer, and small adapters cover React, Vue and Svelte.

**Limits:** Matching themes by measured loudness is the maintainer's claim.

**Requires:** A browser with Web Audio; no runtime dependencies.

**Status:** Published 18 December 2026 by one maintainer (0.2.0 on npm). MIT.

**Tested:** December 2026 on Windows 10 in Chromium: the npm release rendered all 33 cue and theme combinations offline without silence or clipping, and subtle, normal and strong emphasis came out progressively louder.

## Undertone

- Type: TypeScript library
- GitHub: https://github.com/liminal-hq/undertone
- Tags: JavaScript, TypeScript, Procedural Generation, Audio
- Added: 2026-12-08

Programmable sound and music for games and apps in TypeScript: patterns with exact rational timing, mini-notation and euclidean rhythms, scales, chords and seeded random signals drive polyphonic oscillator, noise and FM synthesis with envelopes, filters, effects and bring-your-own samples. Plays through Web Audio with stereo panning and up to 7.1 speaker placement, and renders offline to WAV (through an OfflineAudioContext, or a supplied context outside the browser).

**Limits:** Automated tests compare node graphs and renders, which the maintainer reports were not listened to.

**Status:** The published npm release (0.3.0) is pure TypeScript; an unreleased 0.4 rebuilds it over a Rust core compiled to WebAssembly. Early-stage single-maintainer project.

## Walzer

- Type: JavaScript music library + browser editor + Rust engine
- GitHub: https://github.com/DominikScholz/walzer
- Tags: JavaScript, Rust, Audio
- Added: 2026-12-13

Songs written as short JavaScript modules, with mini-notation strings for notes and plain method calls for scales, chord voicings, sampled and synthesised instruments, filters, reverb and sidechain ducking, compiled to a portable JSON score that one Rust engine plays, as WebAssembly in an AudioWorklet or natively as a Rust crate, C library or CLI that renders WAV. Bundles CC0, Unlicense and MIT samples, including a grand piano, orchestral percussion and a drum kit; opt-in community packs without a verified licence are never bundled and trigger warnings on export. Songs loop seamlessly, with an intensity control that fades layers in for games and apps; the browser editor applies edits at the next bar.

**Status:** Created December 2026 and developed with AI coding agents; the language and notation may still change. MIT.

## Web Audio Studio

- Type: Browser application
- Website: https://webaudio.studio/
- Tags: JavaScript, Audio, Debugging
- Added: 2026-12-16

Browser playground for native Web Audio API code: write JavaScript, with AudioWorklet processors in their own tabs, and it draws the audio graph the code builds. Every AudioParam becomes a live knob, modulation shows as dashed connections, nodes can be bypassed, and an analyser can be inserted on any connection to show its waveform or spectrum. About 25 templates cover synthesis, effects, 3D panning, microphone input and worklets; patches can be shared by link.

**Limits:** Closed source and hosted only, with no published terms or licence. Shared patches are stored on its server. The app loads PostHog analytics, including its session-recording script, which its privacy policy does not mention.

**Status:** By Alex Griss; public since at least March 2026. Free, without an account.
