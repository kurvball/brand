# Agents

This repository holds the brand of Kurvball's open-source projects: the marks, the files built from them and the
Starlight theme every project's docs use. Read [GUIDELINES.md](GUIDELINES.md) before you change a mark.

## Private names

Some of Kurvball's projects are private, so no tracked file names them, their framework, their products or their
people. `scripts/private-names.ts` fails CI when a word in a tracked file or path is one of those names, which it
holds only as hashes. Kurvball (https://www.kurvball.ca) is the project to point to.

## Working here

- `marks/glyph/` and `projects.json` are the sources. Every other file in `marks/`, `lockups/`, `favicons/`,
  `social/`, `readme/` and `packages/starlight-theme/marks/` is built by `pnpm assets`; change the source and rebuild,
  never the built file.
- Run `pnpm --filter @kurvball/starlight-theme test` and `pnpm example:build` after changing the theme, and look at
  the example in a browser in light and dark.
- After the theme's code block options change, delete `examples/starlight/node_modules/.astro` before building:
  Astro keeps Markdown it has rendered, with the old stylesheet's name.
- The repository passes `ashlar check` with no baseline file: no comments in code; a name or a test says it.
- Rasters come from a mark drawn for each size, with an edge exactly 1px wide there, because `rsvg-convert` ignores
  `vector-effect`. The touch icon fills its square, since iOS rounds it itself.
- `packages/starlight-theme/TRADEMARKS.md` is a copy of `TRADEMARKS.md`, shipped in the package; a test keeps them the
  same.
- Never name a branch `release/…`: the Release workflow runs on release lines.
- Never open an issue or a pull request on your own.
