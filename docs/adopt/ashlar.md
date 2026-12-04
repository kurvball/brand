# Ashlar: adopt the brand

Public, on `main`. Ashlar's docs set the pattern the other projects copy, so it goes first.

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
   plugins: [kurvballTheme({ project: 'ashlar', version: manifest.version }), /* the plugins already there */],
   ```

   The theme draws the mark, the name and `v<version>` in the header, so a `SiteTitle` override of the project's own
   would hide them: a project's own `components`, `customCss` and `expressiveCode` always win over the theme's.
3. **Delete `docs/src/components/SiteTitle.astro`.**
4. **Swap the favicons.** From this repository's `favicons/ashlar/`, copy `favicon.svg` over `docs/public/favicon.svg`,
   and add `favicon.ico` and `apple-touch-icon.png` beside it. The theme links those two only when it
   finds them, and puts them under `DOCS_BASE` itself, so the build's base-path rewrite leaves them alone.
5. **Open the README with its header.** Copy `readme/ashlar-light.png` and `readme/ashlar-dark.png` from this repository
   to `.github/brand/readme-light.png` and `.github/brand/readme-dark.png`, and replace the README's first line,
   `# Ashlar`, with:

   ```html title="README.md"
   <h1>
     <picture>
       <source media="(prefers-color-scheme: dark)" srcset=".github/brand/readme-dark.png">
       <img alt="Ashlar" src=".github/brand/readme-light.png" width="640">
     </picture>
   </h1>
   ```

6. **Build from a clean cache, then look.** Delete `docs/node_modules/.astro` once: Astro keeps Markdown it has
   already rendered, and those pages would link the old code block stylesheet, which no longer exists. Then build the
   docs with and without `DOCS_BASE`, and open a concept page and a reference page in light and in dark. Check the
   header (mark, name, version), a code block on Deep Forest, an aside, an Added in badge and the browser tab's icon.
7. **Add a changeset**, a patch: "The docs and README wear Kurvball's open-source brand: the project's mark,
   Kurvball's colours and type, and code on Deep Forest."
8. **Ask David to upload the social preview,** `social/ashlar.png`, in the repository's Settings, under Social preview.
   GitHub has no API for it.

## What is particular to Ashlar

- **Plugins:** `llmsTxt` comes first today, then the links validator when there is no base. Put the theme before
  both.
- **The component set's README:** `docs/src/components/README.md` tells the other projects which components to copy.
  Remove `SiteTitle` from it, and say the theme provides the header. Cast, Oriel and Marquee copy from this file.
- **The version:** today `SiteTitle.astro` imports the root `package.json`; the config's import in step 2 replaces it.
- **The old favicon** is the blue tile with four white blocks.

## Done when

- the docs build passes, with and without `DOCS_BASE`, and the header shows Ashlar's mark and version;
- the browser tab shows Ashlar's favicon, and the README opens on its header in light and dark;
- nothing in the docs or README still uses the old colours or icon.
