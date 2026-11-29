# Contributing

Suggestions and corrections are welcome. This is a curated archive, so not every suggestion will be included. Entries are chosen for technical substance, not popularity.

## Suggest a resource

Open an issue with:

- the repository or website URL,
- what it does, in one or two sentences,
- why it is useful for creative development, AI-assisted development or digital production,
- any limitations you know of: platform support, paid APIs, licence conditions, maturity.

Please say whether you have run the project yourself or are going only by its documentation.

## Report a correction

Open an issue or a pull request that names the entry and the source showing the correction: a README, release note or licence file. Broken links, outdated capability claims and missing caveats are all worth reporting.

## Editing the archive

Edit only `Development-Creative-Resources.md`. Everything else (README, website, JSON dataset, feed, sitemap, citation file) is generated from it.

Each entry is three lines followed by a blank line. The first two lines end with two spaces:

```markdown
**Name** · `Type + Type`  
One or two sentences describing what it does, followed by any caveats.  
GitHub: <https://github.com/owner/repository>
```

Keep entries in alphabetical order within their section. Then run:

```sh
python scripts/validate.py
python scripts/build.py
```

Both use the Python standard library only (Python 3.10 or later). Commit the regenerated files with your change; CI fails if they are out of date.

## Editorial standards

- Describe what a project does, based on its documentation and source. Do not copy marketing copy.
- State limitations plainly: platform restrictions, external API requirements, early-stage status, unverified claims.
- Do not describe a project as tested unless it has actually been run, and say so.
- Linked projects keep their own licences. Inclusion is not a security review or an endorsement.
