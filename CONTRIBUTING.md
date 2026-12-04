# Contributing to the brand

Thank you for helping. This repository holds the marks of Kurvball's open-source projects, the files built from
them and `@kurvball/starlight-theme`, the theme their docs use. This file says what is likely to be accepted, where
each kind of request goes, how to set up, the house rules, and how a change gets merged. By taking part, you agree to
the [Code of Conduct](CODE_OF_CONDUCT.md) and the [AI policy](AI_POLICY.md). For a security problem, don't open an
issue: see [SECURITY.md](SECURITY.md).

## What is likely to be accepted

- A fix to the theme for a bug that has an issue, with a test that fails without the fix, or a page of the example
  site that shows it.
- A fix to a built file that comes out wrong: a favicon that blurs, a lockup that clips, a preview that cuts text.
- A docs fix: a wrong step in a change list, a broken link, a typo. It needs no issue.

These need an issue labelled `accepted` before any work, because every project's docs or identity changes with them:

- a new theme option, or a change to what the theme overrides in Starlight;
- a change to the palette, the type or the construction of the marks;
- a new mark, which only a new Kurvball project gets.

Not accepted: a redesign of a mark, a mark for a project outside Kurvball, the theme for another docs framework, and a
large generated change its author can't explain. The marks are Kurvball's trademarks: [TRADEMARKS.md](TRADEMARKS.md)
says what anyone may do with them.

## Where each request goes

- **A question:** [Discussions › Q&A](https://github.com/kurvball/brand/discussions/categories/q-a).
- **An idea:** [Discussions › Ideas](https://github.com/kurvball/brand/discussions/categories/ideas). When the
  maintainer agrees, they open an issue labelled `accepted`.
- **A bug:** the [bug form](https://github.com/kurvball/brand/issues/new?template=bug_report.yml). It is labelled
  `needs-triage` until the maintainer looks at it.
- **A security problem:** privately, as [SECURITY.md](SECURITY.md) says. Never in a public thread.
- **A pull request:** it links the bug's issue, or an `accepted` issue. A docs fix or a typo links nothing.

To take an `accepted` issue, say so in a comment on it. If no pull request follows within 14 days, anyone may take it.

## Reply times

One maintainer keeps these:

- an issue or a pull request gets a first reply within 7 days;
- an issue labelled `needs-info` closes after 14 days without an answer, and you can reopen it at any time;
- a pull request closes after 30 days without an answer to a review;
- no bot closes an accepted issue for its age;
- a security report is acknowledged within 3 business days.

## Set up

You need Node 22.18 or later, Git, and pnpm (the version `packageManager` names in `package.json`). Building the
assets also needs `rsvg-convert`, ImageMagick (`magick`) and Chromium on the `PATH`.

```sh title="Terminal"
git clone https://github.com/kurvball/brand.git
cd brand
pnpm install
```

| Command | What it does |
| --- | --- |
| `pnpm lint` | Checks no file uses a reserved private name, then runs `ashlar check` with no baseline. |
| `pnpm test` | Runs the release script's tests and the theme's. |
| `pnpm example:build` | Builds the example docs site through the theme. |
| `pnpm example:dev` | Serves the example, to look at it in light and in dark. |
| `pnpm assets` | Builds every mark, lockup, favicon, preview and header from `marks/glyph/` and `projects.json`. |

CI runs the first three on every pull request.

## House rules

- **Ashlar at zero.** The repository passes `ashlar check` with no baseline file, so no file holds a break of any
  rule. In particular, no comments in code: give a line a better name, or write a test that shows what it does.
- **Sources, not built files.** `marks/glyph/` and `projects.json` are the sources; change them and run
  `pnpm assets`, never the built files by hand.
- **The usage rules hold.** A mark follows [GUIDELINES.md](GUIDELINES.md): the grid, the stroke, the colours.
- **No private names.** `scripts/private-names.ts` fails CI on a reserved name; [AGENTS.md](AGENTS.md) says why.

### Commit messages

Say what changed, in plain words, as one sentence. No prefixes such as `feat:`, and no ticket numbers. If the title
can't say why, the body does.

### Versions and the changelog

A pull request that changes the theme adds a changeset (`pnpm changeset`) that says what a docs site will notice. CI
fails one that changes the theme's files without one. Never edit the theme's version or `CHANGELOG.md` by hand: the
release does both. [RELEASING.md](RELEASING.md) says how a release goes.

## Branches and pull requests

- Everything goes through a pull request, the maintainer's own changes included. A ruleset on `main` requires a pull
  request with every review thread resolved and the **Theme and example** check passing, and blocks force-pushes and
  deleting `main`.
- One pull request per change, from its own branch off `main`. Never name a branch `release/…`: the Release workflow
  runs on release lines.
- Fill in the pull request template: the linked issue, what changed and why, how it was checked, what a person tries,
  how AI was used, and the changeset.
- A pull request is merged with a merge commit: squash and rebase are off. Its branch is deleted on merge.
