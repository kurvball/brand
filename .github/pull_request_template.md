## Linked issue

<!-- Fixes #123 for a bug, or the accepted issue it implements. A docs fix or a typo needs none. -->

## What changed

<!-- In plain words: what a docs site, a README or a reader sees now that it didn't, or sees differently. -->

## Why

<!-- The problem or the issue it answers. Link the issue if there is one. -->

## How it was checked

- [ ] `pnpm lint` (private names, and Ashlar with no baseline)
- [ ] `pnpm test`
- [ ] `pnpm example:build`, and the example looked at in light and in dark, if the theme changed
- [ ] `pnpm assets` run, and every file it changed looked at, if a glyph or `projects.json` changed
- [ ] No built file edited by hand: the marks, lockups, favicons, previews and headers come from `pnpm assets`

## What a person tries

<!-- The steps a reviewer follows to see the change, and what they should see. -->

```sh

```

## AI use

<!-- The tools you used and how much of the work they did, or "None". See AI_POLICY.md: you understand every line, and this description is yours. -->

## Changeset

- [ ] A changeset says what a docs site will notice (`pnpm changeset`), if the theme changed. `CHANGELOG.md` and the version are left alone: the release writes them.
