# Publishing checklist

Maintainer notes for the first public release. Nothing here has been done yet.

## Decisions to make first

- [x] **Account.** Personal account `arenagroove`.
- [x] **Branding.** Personal project. Less Rain GmbH appears only as the curator's affiliation (byline, citation, structured data).
- [x] **Licence.** CC BY 4.0 for the editorial content, MIT for the code. See `LICENSE`.
- [ ] **Public contact.** None set. Add `contact: "…"` to the front matter to show an email on the website, README and JSON dataset.
- [x] **Review note.** Confirmed accurate.

## Release

1. Run `python scripts/validate.py --release --expect 147 11` and `python scripts/build.py`.
2. `git init`, commit, create the public repository, push to `main`.
3. Settings → Pages → Deploy from a branch → `main` / `/docs`.
4. Set the repository description and website, and these topics (GitHub allows 20):

   `awesome` `awesome-list` `agent-skills` `claude-code` `codex` `mcp` `creative-coding` `developer-tools` `javascript` `css` `wordpress` `php` `threejs` `webgl` `webgpu` `motion-design` `ai-agents` `generative-art` `web-development` `technical-visualization`

5. Upload a social preview image (Settings → General).
6. Submit `sitemap.xml` in Google Search Console and Bing Webmaster Tools.
7. Add a notice to the old Gist linking to the repository.

## After launch

- Entries added after the first commit get a real `listed` date from git history and appear under "Recently added" and in the feed. Entries present at launch have the launch date. A new entry is dated the day it is built, so build and commit on the same day; otherwise the CI check finds the generated files out of date, and `python scripts/build.py` before a new commit fixes it.
- Run a link check before each release. GitHub returns 404 for deleted or private repositories and redirects for renamed ones.
