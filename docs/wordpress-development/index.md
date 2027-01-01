# WordPress Development

> 33 WordPress development resources for creative developers, each checked against its source: blueprint, orphanwp, Plugin Check, Presence API, Query Monitor, Reprint and more.

Part of [Development & Creative Resources](https://arenagroove.github.io/awesome-creative-dev-tools/), curated by Luis Alberto Martinez Riancho: 518 resources, updated 2027-01-01. Web page: https://arenagroove.github.io/awesome-creative-dev-tools/wordpress-development/

Descriptions are based on each project's published documentation and source. They are not execution tests unless an entry has a Tested line, and inclusion is not a security endorsement.

## blueprint

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/blueprint/SKILL.md
- Tags: WordPress
- Added: 2026-12-02

Official WordPress skill for creating and validating declarative JSON blueprints for reproducible WordPress Playground environments, including plugin and theme installation, PHP and SQL execution, configuration, and file preparation. Complements wp-playground by defining the environment rather than operating it.

**Requires:** Targets WordPress 7.0+.

## orphanwp

- Type: Plugin database reference + JSON API
- GitHub: https://github.com/hamza-mairaj/orphanwp
- Tags: WordPress
- Added: 2027-01-01

Shows what 6,747 WordPress plugins write to the database and what stays there after they are uninstalled: options, tables, metadata, scheduled tasks, transients, roles and more. Search by plugin, or enter an unknown option or table name to see which plugins create it. Each item says whether it was found in the code, seen in a real installation or left behind, with the file and line. Use the website or the JSON files, without an account or key.

**Limits:** Covers plugins on WordPress.org with at least 1,000 active installations, so no paid versions such as ACF PRO. Nearly always one version per plugin. The same name can belong to several plugins, and names assembled in the code can be listed too generously. Use it to investigate, never to delete automatically. The scanner itself is not published.

**Status:** Published 31 December 2026 by a single maintainer, who also offers other WordPress products; no update schedule is given. CC BY 4.0, commercial use included.

**Tested:** January 2027 on Windows 10 with WordPress 7.2 and PHP 8.2: Polylang, Yoast Duplicate Post, ACF and WP Super Cache were installed and uninstalled. All 37 database items they created were listed, and 35 had the same result after uninstalling; the other two belong to a short-lived redirect.

## Plugin Check

- Type: WordPress plugin + WP-CLI command
- GitHub: https://github.com/WordPress/plugin-check
- Tags: PHP, WordPress, Performance, Security, Code Quality
- Added: 2026-12-11

Official WordPress.org tool that runs most of the automated checks used to review new plugin submissions, from the admin screen or wp plugin check: directory requirements (readme and headers, prefixing, obfuscation, direct file access, updaters, trademarks, minimum WordPress function versions), security sniffs for late escaping, nonces, database queries and redirects, internationalization, and runtime checks of enqueued scripts and styles.

**Limits:** Not a replacement for manual review or a security audit.

**Requires:** Optional AI review of likely false positives and an AI plugin-name checker need WordPress AI connectors and a model provider. WordPress 6.3+ and PHP 7.4+.

**Status:** GPLv2 or later.

## Presence API

- Type: WordPress plugin
- GitHub: https://github.com/WordPress/presence-api
- Tags: PHP, WordPress
- Added: 2026-12-25

Shows who is online in the WordPress admin and who is editing what: faces in the admin bar, an Editors column on post lists, a dashboard widget, and a notice when someone else saves the screen you have open. It keeps this in its own table with entries that expire, and moves post locks there too, so that frequent updates do not clear cached post queries. Other plugins can use its PHP functions, REST routes and WP-CLI commands.

**Limits:** A feature plugin still in development. It does not detect AI agents: they are labelled only when another plugin marks the user as one. Its documentation does not mention ACF.

**Requires:** WordPress 7.0+ and PHP 7.4+.

**Status:** Developed in the WordPress organisation on GitHub since March 2026 (v0.22.0). GPL-2.0-or-later.

**Tested:** December 2026 in the project's WordPress Playground demo with simulated users: locks, the Editors column and the online count appeared on the classic Posts list. Not tested with several real users.

## Query Monitor

- Type: WordPress plugin
- GitHub: https://github.com/johnbillion/query-monitor
- Tags: PHP, WordPress, Performance, Debugging
- Added: 2026-12-11

Developer tools panel for WordPress and WooCommerce showing, for each request, database queries with slow, duplicate and failed-query notices and per-plugin totals, PHP errors and Doing It Wrong notices with call stacks, hooks and actions, block editor blocks, enqueued scripts and styles with dependency checks, HTTP API calls, transients, capability checks and redirects, plus REST and Ajax debugging headers, logging and assertions. Version 4 (April 2026) adds a timeline of queries, HTTP calls, errors and logs and exposes the collected data on the page as a JSON object.

**Limits:** No AI features.

**Requires:** Full query details need its db.php drop-in; output is shown only to administrators or through an authentication cookie.

**Status:** GPL-2.0-or-later; maintained since 2013.

## Reprint

- Type: WordPress plugin + CLI
- GitHub: https://github.com/WordPress/reprint
- Tags: WordPress
- Added: 2026-12-11

Official WordPress.org tool that copies a live WordPress site's files and database over HTTP to a local machine or another server. A plugin on the source answers an authorised command-line client (a PHP archive needing no Git or Composer) that streams data without building an archive on the source host, resumes interrupted transfers from saved state, rewrites the site address in the database and stylesheets, imports into MySQL or SQLite and can generate a PHP built-in server, nginx or Playground CLI runtime.

**Limits:** Copies run one way and are not a coordinated snapshot: repeating a database pull replaces local changes, and the copy keeps live mail, payment and scheduled-job connections until changed. Whole multisite networks are not supported, and Cloudflare browser challenges stop a transfer.

**Requires:** Native Windows PHP runs only the step-by-step pull commands; push and the Playground runtime need WSL, macOS or Linux.

**Status:** Pre-1.0, first released in 2026. GPL-2.0-or-later.

## WordPress Agent Guide

- Type: Agent reference + site blueprints
- GitHub: https://github.com/WordPress/agent-guide
- Tags: PHP, WordPress
- Added: 2026-12-31

WordPress.org's own guide for AI agents: short files on choosing WordPress, plugins, blocks and themes, security, performance, testing and launch, plus apps for phones and computers. Includes 26 site types, from restaurant to online course, each with questions to ask and a starter that opens in WordPress Playground.

**Limits:** General guidance rather than a replacement for the developer handbooks. The starters are plain skeletons, not finished designs. They add a line to the page header naming the guide; the guide says to remove it unless the owner agrees.

**Requires:** Node.js 20.18+ for WordPress Playground.

**Status:** Published December 2026 for WordPress 7.2; its planned address on wordpress.org is not live yet. GPL-2.0-or-later.

**Tested:** December 2026 on Windows 10: the restaurant starter opened in Playground with its pages and menu. The other starters were not opened.

## WordPress DevKit

- Type: Skill collection + agent plugins + Python tooling
- GitHub: https://github.com/ehsanenaloo/wordpress-devkit
- Tags: PHP, WordPress, Performance, Accessibility, Security, Code Quality
- Added: 2026-12-02

Evidence-based WordPress engineering workflows covering ACF, administration interfaces, migrations, inherited websites, PHP analysis, performance, security, and accessibility. Separates confirmed findings from suspected problems and unexecuted checks, with approval boundaries for implementation and deployment.

**Limits:** Published installation and runtime tests do not establish universal reliability; diagnostic tools are separate dependencies and review restrictions are procedural.

## WordPress MCP Adapter

- Type: WordPress plugin + PHP library
- GitHub: https://github.com/WordPress/mcp-adapter
- Tags: PHP, WordPress
- Added: 2026-11-30

Official implementation bridging the WordPress Abilities API with MCP tools, resources, and prompts, using HTTP or STDIO via WP-CLI, with authentication, permission checks, logging, and extensible transports. Abilities require explicit exposure.

**Limits:** Production integrations need a separate security review.

## WordPress Playground MCP

- Type: MCP server
- GitHub: https://github.com/WordPress/wordpress-playground/tree/trunk/packages/playground/mcp
- Tags: PHP, WordPress
- Added: 2026-12-10

Official MCP server connecting coding agents to WordPress Playground running in a browser tab, with tools to execute PHP, send HTTP requests to the site, read and write files, navigate, and save, list and export sites, plus WebMCP tools that plugins register inside the site.

**Limits:** Playground uses SQLite, so MySQL-specific queries may behave differently, and site content can attempt prompt injection.

**Requires:** Needs Node.js and an open Playground tab.

## WordPress Studio

- Type: Desktop application + CLI + MCP server
- GitHub: https://github.com/Automattic/studio
- Tags: WordPress
- Added: 2026-12-10

Automattic's local WordPress environment with a bundled PHP runtime and SQLite, Blueprints, WP-CLI, and site import and export, plus an MCP server (CLI 2.6, December 2026) that lets coding agents create and run local sites, run WP-CLI, validate block markup in the site's real block editor with automatic serialisation fixes, take screenshots, inspect rendered elements and computed styles, and run page performance and SEO audits.

**Limits:** SQLite can behave differently from a production MySQL database.

**Requires:** Shareable previews and publishing need a WordPress.com account; the built-in agent and image generation use WordPress.com credits or the user's own provider keys. Sends usage analytics by default, which can be turned off.

**Status:** GPL-2.0.

## WP Security Audit

- Type: Skill + Claude plugin
- GitHub: https://github.com/mwstech/wp-security-audit-skill
- Tags: WordPress, Security
- Added: 2026-12-02

WordPress security auditing workflow with remote HTTP inspection and deeper SSH/WP-CLI checks for security headers, public file exposure, core checksums, plugin and theme vulnerabilities, file permissions, and suspicious files or accounts. Use restricted credentials.

**Limits:** Read-only instructions are not sandbox enforcement, and version-based findings require verification.

**Status:** Early-stage.

## wp-abilities-api

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-abilities-api/SKILL.md
- Tags: PHP, WordPress
- Added: 2026-11-26

Official WordPress skill for registering machine-readable abilities, defining input schemas and permissions, and exposing capabilities through REST endpoints.

**Requires:** Targets WordPress 7.0+.

## wp-abilities-audit

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-abilities-audit/SKILL.md
- Tags: PHP, WordPress, Code Quality
- Added: 2026-12-01

Official WordPress skill for auditing existing plugin REST controllers, routes, callbacks, and permissions before proposing Abilities API exposure, with source references and structured Markdown planning output.

**Requires:** Preliminary wp-project-triage and an existing plugin with REST controllers; targets WordPress 7.0+.

## wp-abilities-verify

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-abilities-verify/SKILL.md
- Tags: PHP, WordPress, Security, Testing, Code Quality
- Added: 2026-12-01

Official WordPress skill for static and runtime verification of ability annotations, schemas, permissions, side effects, and repeated invocation behavior.

**Limits:** Static checks alone cannot establish absence of side effects; execute runtime checks only in isolated development installations.

**Requires:** Targets WordPress 7.0+.

## wp-ability-development

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-ability-development/SKILL.md
- Tags: PHP, WordPress
- Added: 2026-12-02

Official WordPress skill for designing ability contracts, including input and output schemas, caller requirements, behavior, permissions, and compatibility with existing consumers. Complements ability registration, audit, and verification workflows.

**Requires:** Targets WordPress 7.0+.

## wp-agent-skills

- Type: Skill collection
- GitHub: https://github.com/Lonsdale201/wp-agent-skills
- Tags: PHP, WordPress
- Added: 2026-12-24

253 skills for WordPress plugin and theme development in 24 groups. Beyond core topics such as security, blocks, REST and classic themes, it covers extending or staying compatible with ACF, Polylang, WPML, WooCommerce, Elementor, WP Rocket, Rank Math, LearnDash and Fluent plugins. Skills state the versions they were checked against, up to WordPress 7.2. Install only the groups a project uses.

**Limits:** Documentation for an agent, with no test runner. Some core topics overlap with the official WordPress skills, and several groups cover the author's own or Hungarian plugins. The repository is MIT, but some skills declare GPL in their headers.

**Status:** Developed since April 2026 by one main maintainer.

**Tested:** December 2026: function names in the PHP examples of the core, scaffolding, theme and Polylang groups were compared with WordPress and Polylang source, and nearly all were found. The advice itself was not run.

## wp-block-development

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-block-development
- Tags: JavaScript, PHP, WordPress
- Added: 2026-11-20

Official WordPress skill that builds or updates Gutenberg blocks, including block.json, rendering, and deprecations.

**Requires:** Targets WordPress 7.0+.

## wp-block-themes

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-block-themes
- Tags: PHP, WordPress
- Added: 2026-12-09

Official WordPress skill for block theme development: theme.json settings and styles, templates and template parts, filesystem patterns, style variations and Site Editor troubleshooting, with a Node.js script that locates block theme roots. Covers the style hierarchy (user customisations override theme defaults), WordPress 6.9 form-element and border-radius presets, and the slug normalisation that silently breaks hand-written preset variable references. Short guidance that links to the Theme and Block Editor Handbooks.

**Requires:** Targets WordPress 7.0+.

## wp-browser

- Type: PHP testing framework + Codeception modules
- GitHub: https://github.com/lucatume/wp-browser
- Tags: PHP, WordPress, Testing
- Added: 2026-12-13

Codeception and PHPUnit extension for unit, integration and end-to-end tests of WordPress sites, plugins and themes with one tool. Its setup command installs WordPress for the tests, uses SQLite, serves the site with PHP's built-in server and drives local Chrome through Chromedriver, symlinking the plugin or theme under test; modules load WordPress, manage the database and files, run WP-CLI and drive the browser, with controllers for MySQL and Docker Compose.

**Requires:** Windows support is not documented.

**Status:** Developed since 2014, mainly by one maintainer; version 4 is current and 3.x still gets releases (4.7.3 and 3.8.3 in November 2026). MIT.

## wp-env

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-env/SKILL.md
- Tags: WordPress, Testing
- Added: 2026-12-09

Official WordPress skill for setting up and troubleshooting @wordpress/env, the Docker-based local WordPress environment: .wp-env.json configuration, WP-CLI, PHPUnit and MySQL through wp-env run, Xdebug, multisite and automatic port selection. Recommends the wp-playground skill unless a real database, shell commands or an existing wp-env configuration are needed.

**Requires:** Docker; the skill states Node.js 18.12+, but @wordpress/env 12.3.0 requires Node.js 22.13+. Targets WordPress 7.0+.

## wp-interactivity-api

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-interactivity-api
- Tags: JavaScript, PHP, WordPress, Debugging
- Added: 2026-12-09

Official WordPress skill for building and debugging Interactivity API features: data-wp-* directives, @wordpress/interactivity stores, viewScriptModule integration and server-side rendering with wp_interactivity_state() and wp_interactivity_data_wp_context(), including derived state replicated in PHP to avoid hydration mismatches and layout shift. Covers WordPress 6.9 changes (data-wp-ignore deprecation, unique directive IDs, state resets during client-side navigation) and diagnostics for directives that do nothing.

**Requires:** Targets WordPress 7.0+.

## wp-patterns

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-patterns
- Tags: PHP, WordPress, Accessibility
- Added: 2026-12-09

Official WordPress skill for writing and reviewing block patterns, including starter pages, template patterns, template parts and Query Loop layouts. Restricts patterns to block markup with theme.json presets (no inline CSS or JavaScript), covers registration-time PHP, escaping and internationalisation, and adds design-quality and technical checklists, including accessibility checks for alt text, heading order and contrast. Verification uses WordPress Playground or the Code Editor.

**Limits:** Content already inserted does not update when a pattern changes.

**Requires:** Targets WordPress 7.0+.

## wp-performance

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-performance
- Tags: WordPress, Performance, Debugging
- Added: 2026-11-21

Official backend-focused WordPress performance workflow for WP-CLI profiling, query analysis, autoloaded options, object caching, cron, and before/after verification.

**Requires:** Targets WordPress 7.0+.

## wp-phpstan

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-phpstan
- Tags: PHP, WordPress, Code Quality
- Added: 2026-11-20

Official WordPress skill that guides WordPress-aware PHP static analysis. Useful for reviewing a legacy plugin in a working copy.

**Requires:** Targets WordPress 7.0+ and requires Composer-based PHPStan.

## wp-playground

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-playground
- Tags: WordPress, Testing
- Added: 2026-11-20

Official WordPress skill that runs WordPress in isolation so you can test one plugin behavior end to end.

**Requires:** Targets WordPress 7.0+.

## wp-plugin-development

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-plugin-development
- Tags: PHP, WordPress, Security
- Added: 2026-11-20

Official WordPress skill that guides PHP plugin development, including architecture, hooks, settings, and security checks.

**Requires:** Targets WordPress 7.0+.

## wp-plugin-directory-guidelines

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-plugin-directory-guidelines/SKILL.md
- Tags: PHP, WordPress, Code Quality
- Added: 2026-12-01

Official WordPress skill for reviewing plugins against WordPress.org directory guidelines, including GPL compatibility, bundled libraries, plugin naming, trademarks, freemium restrictions, and evidence-based Plugin Check validation.

**Limits:** Directory compliance does not establish application security.

**Requires:** Targets WordPress 7.0+; automated checks require a local WordPress environment, WP-CLI, and Plugin Check.

## wp-project-triage

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-project-triage/SKILL.md
- Tags: WordPress
- Added: 2026-11-26

Official WordPress skill for inspecting project architecture, tooling, test infrastructure, and version requirements; generates a structured JSON report before development.

**Requires:** Targets WordPress 7.0+.

## wp-rest-api

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/tree/trunk/skills/wp-rest-api
- Tags: PHP, WordPress
- Added: 2026-11-20

Official WordPress skill that guides custom WordPress REST endpoints, including schemas, authentication, and permissions.

**Requires:** Targets WordPress 7.0+.

## wp-shakedown

- Type: CLI + MCP server + local web interface
- GitHub: https://github.com/alexposlushnyak/wp-shakedown
- Tags: PHP, WordPress, Security, Code Quality
- Added: 2026-12-13

Runs the usual WordPress checks on a theme, a plugin or a whole WordPress folder in one command and merges them into one report, keeping past runs for comparison. Theme and plugin folders get PHP linting, Theme Check, PHP_CodeSniffer with the WordPress Coding Standards and Plugin Check sniffs, PHPCompatibilityWP, PHPStan with the WordPress extension, theme.json and block.json validation, ESLint and Stylelint, and its own directory-review rules; a WordPress folder gets checksum comparison, outdated and abandoned software, known vulnerabilities, risky settings, web-shell patterns and Site Health through WP-CLI. Checks that need code reading (escaping, nonces and capabilities, prepared queries, uninstall cleanup) are listed as prompts for the connected agent over MCP. Also runs as a GitHub Action and Docker image.

**Requires:** Node.js 22.18+ and PHP with Composer; the first run downloads pinned PHP and JavaScript tools (about 240 MB). Site checks query WordPress.org and wpvulnerability.net; Wordfence Intelligence needs a key.

**Status:** Created November 2026, version 0.4.0, one maintainer, mostly written with AI agents. GPL-2.0-or-later.

## wp-static-clone

- Type: Skill + website archiving scripts
- GitHub: https://github.com/jdevalk/skills/tree/main/wp-static-clone
- Tags: HTML, WordPress
- Added: 2026-12-03

Archives rendered WordPress websites as deployable static HTML using sitemap discovery, asset downloads, link rewriting, and WordPress-specific cleanup, including metadata, comment forms, and Gravatar images.

**Limits:** Dynamic search, authentication, forms, and server-side behavior are not preserved automatically. Not a complete WordPress backup or migration tool.

**Requires:** wget and Python 3.

## wp-wpcli-and-ops

- Type: Skill
- GitHub: https://github.com/WordPress/agent-skills/blob/trunk/skills/wp-wpcli-and-ops/SKILL.md
- Tags: WordPress
- Added: 2026-11-26

Official WordPress operational workflows for WP-CLI migrations, database inspection, search-and-replace, cron, cache management, multisite, and plugin maintenance, with environment checks and dry-run safeguards.

**Requires:** Targets WordPress 7.0+.
