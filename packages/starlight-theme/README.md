<h1>
  <img src="https://raw.githubusercontent.com/kurvball/brand/main/marks/kurvball.svg" width="32" height="32" alt="" align="top">
  @kurvball/starlight-theme
</h1>

Kurvball's brand for the [Starlight](https://starlight.astro.build) docs of its open-source projects, in one plugin:

- the colours: paper and ink in light, the Kurvball app's evergreen in dark, Agreement Green as the only accent;
- the type: Geist to read, Geist Mono for code and record, Source Serif 4 for the page title;
- code blocks on Deep Forest in both colour schemes;
- the project's mark and name in the header, with the version the docs describe;
- a kurvball.ca link beside the social icons, and a Kurvball line under every page.

## Install

Kurvball's packages install from their GitHub releases. Take the newest `starlight-theme-v…` release from
[the releases page](https://github.com/kurvball/brand/releases), and add its tarball:

```sh title="Terminal"
pnpm add -D https://github.com/kurvball/brand/releases/download/starlight-theme-vX.Y.Z/kurvball-starlight-theme-X.Y.Z.tgz
```

It needs `@astrojs/starlight` 0.43 or later.

## Use it

Add the plugin to the Starlight config, with the project's id and its version:

```js title="docs/astro.config.mjs"
import starlight from '@astrojs/starlight';
import kurvballTheme from '@kurvball/starlight-theme';
import { defineConfig } from 'astro/config';
import manifest from '../package.json' with { type: 'json' };

export default defineConfig({
  integrations: [
    starlight({
      title: 'Ashlar',
      plugins: [kurvballTheme({ project: 'ashlar', version: manifest.version })],
    }),
  ],
});
```

Then copy the project's favicons from the brand repository's `favicons/<project>/` into `docs/public/`:
`favicon.svg`, `favicon.ico` and `apple-touch-icon.png`. Starlight links the SVG; the theme links the other two when
it finds them.

The first build after adding the theme should start without Astro's cache: delete `docs/node_modules/.astro`, or
Markdown pages may keep the old code block stylesheet.

## Options

| Option | Required | What it does |
| --- | --- | --- |
| `project` | Yes | The project's id: `ashlar`, `rehearse`, `cast`, `oriel`, `marquee` or `template`. |
| `version` | No | The version the docs describe, shown in mono beside the name. |
| `mark` | For a new project | The path to the project's mark from the site's root, for an id the theme has no mark for yet. |

## What a site keeps

The theme sets `SiteTitle`, `SocialIcons` and `Footer`, its stylesheets and the Expressive Code options. A site's own
`components`, `customCss` and `expressiveCode` still win, so remove an old `SiteTitle` override to get the theme's.

## Licence

MIT. The marks in `marks/` are Kurvball's trademarks and are not covered by the MIT licence; see
[TRADEMARKS.md](https://github.com/kurvball/brand/blob/main/TRADEMARKS.md). The fonts come from Fontsource under the
SIL Open Font License 1.1.
