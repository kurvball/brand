# Kurvball brand

<p>
  <img src="marks/kurvball.svg" width="40" height="40" alt="Kurvball">
  <img src="marks/ashlar.svg" width="40" height="40" alt="Ashlar">
  <img src="marks/rehearse.svg" width="40" height="40" alt="Rehearse">
  <img src="marks/cast.svg" width="40" height="40" alt="Cast">
  <img src="marks/oriel.svg" width="40" height="40" alt="Oriel">
  <img src="marks/marquee.svg" width="40" height="40" alt="Marquee">
</p>

The marks, favicons, social previews and shared docs theme of [Kurvball](https://www.kurvball.ca)'s open-source
projects. Kurvball keeps its green tile; each project draws its own mark in Kurvball's green on a white tile, on the
same grid, so the family reads as one.

[Usage rules](GUIDELINES.md) · [Adopting the brand](docs/adopt/README.md) · [Docs theme](packages/starlight-theme/README.md) ·
[Contributing](CONTRIBUTING.md) · [Security](SECURITY.md) · [Changelog](packages/starlight-theme/CHANGELOG.md) ·
[Trademarks](TRADEMARKS.md)

## What's here

| Folder | What it holds |
| --- | --- |
| `marks/` | Each mark as SVG. `marks/glyph/` holds the drawings every other file is built from. |
| `lockups/` | Each mark with its name, for light grounds and, as `-on-dark`, for dark ones. |
| `favicons/<project>/` | `favicon.svg`, `favicon.ico` (16, 32 and 48px), `apple-touch-icon.png`, `icon-192.png` and `icon-512.png`. |
| `social/` | Each repository's social preview, 1280 × 640. |
| `readme/` | README header art, light and dark, at twice its display size. |
| `packages/starlight-theme/` | `@kurvball/starlight-theme`, the theme every project's Starlight docs use. |
| `examples/starlight/` | A docs site dressed by the theme, to see and test it. |

## Use the brand in a project

Each repository has its own change list in [docs/adopt](docs/adopt/README.md). In short:

1. **Docs.** Add `@kurvball/starlight-theme` and its one plugin call. Its [README](packages/starlight-theme/README.md)
   has the steps.
2. **Favicons.** Copy `favicon.svg`, `favicon.ico` and `apple-touch-icon.png` from `favicons/<project>/` into the
   docs' `public/` folder. The theme links the last two when it finds them.
3. **README header.** Copy `readme/<project>-light.png` and `readme/<project>-dark.png` into the repository's
   `.github/brand/` folder, and open the README with them:

   ```html title="README.md"
   <picture>
     <source media="(prefers-color-scheme: dark)" srcset=".github/brand/readme-dark.png">
     <img alt="Ashlar" src=".github/brand/readme-light.png" width="640">
   </picture>
   ```

4. **Social preview.** In the repository's Settings, under Social preview, upload `social/<project>.png`.

## Add a project

1. Draw its glyph as `marks/glyph/<project>.svg`, following the [usage rules](GUIDELINES.md#a-new-mark). Until it
   has one, a project uses the template's corner marks.
2. Add the project to `projects.json`: its name, a one-line tagline, the sentence for its social preview (the
   second part is set in green italics) and the lines on its terminal.
3. Run `pnpm assets <project>`. It needs `rsvg-convert`, ImageMagick (`magick`) and Chromium on the `PATH`.
4. Add the id to `PROJECTS` in `packages/starlight-theme/index.mjs` and release the theme. Until then, the project
   passes its mark to the theme with the `mark` option.

## Build and check

```sh title="Terminal"
pnpm install
pnpm assets          # every mark, lockup, favicon, preview and header
pnpm lint            # private names, and Ashlar with no baseline
pnpm test            # the release script and the theme
pnpm example:build   # the example site, through the theme
```

## Licence

The code (the docs theme and the scripts) is under the [MIT licence](LICENSE). The names Kurvball, Ashlar,
Rehearse, Cast, Oriel and Marquee, their marks and the artwork in `marks/`, `lockups/`, `favicons/`, `social/` and
`readme/` are Kurvball's trademarks and are not covered by the MIT licence. [TRADEMARKS.md](TRADEMARKS.md) says how
you may use them.

The fonts are not in this repository. The theme installs Geist, Geist Mono and Source Serif 4 from Fontsource, under
the SIL Open Font License 1.1.
