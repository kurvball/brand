# Rehearse: adopt the brand

Public, on `main`. Rehearse's docs differ from the shared component set in two places, noted below.

This list is complete on its own. [The adoption overview](README.md) says what the theme does and why the steps are
the same everywhere.

## Steps

Do them in this order, on one branch, as one pull request.

1. **Install the theme.** In `docs/package.json`, add to `devDependencies`:

   ```json title="docs/package.json"
   "@kurvball/starlight-theme": "https://github.com/kurvball/brand/releases/download/starlight-theme-v0.1.0/kurvball-starlight-theme-0.1.0.tgz"
   ```

2. **Use it in `docs/astro.config.mjs`.** Import the plugin and the root `package.json`, put the plugin first in
   `plugins`, and delete the `components: { SiteTitle: './src/components/SiteTitle.astro' }` line:

   ```js title="docs/astro.config.mjs"
   import kurvballTheme from '@kurvball/starlight-theme';
   import manifest from '../package.json' with { type: 'json' };

   // inside starlight({ ... })
   plugins: [kurvballTheme({ project: 'rehearse', version: manifest.version }), /* the plugins already there */],
   ```

   The theme draws the mark, the name and `v<version>` in the header, so a `SiteTitle` override of the project's own
   would hide them: a project's own `components`, `customCss` and `expressiveCode` always win over the theme's.
3. **Delete `docs/src/components/SiteTitle.astro`.**
4. **Swap the favicons.** From this repository's `favicons/rehearse/`, copy `favicon.svg` over `docs/public/favicon.svg`,
   and add `favicon.ico` and `apple-touch-icon.png` beside it. The theme links those two only when it
   finds them, and puts them under `DOCS_BASE` itself, so the build's base-path rewrite leaves them alone.
5. **Open the README with its header.** Copy `readme/rehearse-light.png` and `readme/rehearse-dark.png` from this repository
   to `.github/brand/readme-light.png` and `.github/brand/readme-dark.png`, and replace the README's first line,
   `# Rehearse`, with:

   ```html title="README.md"
   <h1>
     <picture>
       <source media="(prefers-color-scheme: dark)" srcset=".github/brand/readme-dark.png">
       <img alt="Rehearse" src=".github/brand/readme-light.png" width="640">
     </picture>
   </h1>
   ```

6. **Build from a clean cache, then look.** Delete `docs/node_modules/.astro` once: Astro keeps Markdown it has
   already rendered, and those pages would link the old code block stylesheet, which no longer exists. Then build the
   docs with and without `DOCS_BASE`, and open a concept page and a reference page in light and in dark. Check the
   header (mark, name, version), a code block on Deep Forest, an aside, an Added in badge and the browser tab's icon.
7. **Add a changeset**, a patch: "The docs and README wear Kurvball's open-source brand: the project's mark,
   Kurvball's colours and type, and code on Deep Forest."
8. **Ask David to upload the social preview,** `social/rehearse.png`, in the repository's Settings, under Social preview.
   GitHub has no API for it.

## What is particular to Rehearse

- **No `favicon` option:** the config relies on Starlight's default, `/favicon.svg`. Replace that file; there is
  no option to change.
- **Plugins:** `starlightLlmsTxt` is the only one. Put the theme before it.
- **Its own SiteTitle** shows a `Badge` with the version from `../release` (`src/release.ts`). Delete the component;
  keep `src/release.ts` if anything else imports it.
- **Its own `Since.astro`** stands in for the shared one. The theme styles its `Badge` either way, so leave it.
- **Outside this list:** the stage app's accent is still blue (`src/stage/client/stage.css`). It is product UI, not
  the docs, so changing it is a decision of its own for David.

## Done when

- the docs build passes, with and without `DOCS_BASE`, and the header shows Rehearse's mark and version;
- the browser tab shows Rehearse's favicon, and the README opens on its header in light and dark;
- nothing in the docs or README still uses the old colours or icon.
