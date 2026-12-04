# Adopting the brand

Each repository's change list, for the session that maintains it. Each list is complete on its own: read the one for
your repository and work through it as one pull request.

| Repository | List | Status |
| --- | --- | --- |
| Ashlar | [ashlar.md](ashlar.md) | Public. First, since the others copy its docs components. |
| Rehearse | [rehearse.md](rehearse.md) | Public. |
| Cast | [cast.md](cast.md) | Private; adopt now, so its public step is only a switch. |
| Oriel | [oriel.md](oriel.md) | Private; adopt now. |
| Marquee | [marquee.md](marquee.md) | Private; adopt now. |
| The org page | [org-profile.md](org-profile.md) | Marks shown; rows added as projects go public. |
| Social previews | [social-previews.md](social-previews.md) | David uploads one image per repository. |

## What the theme does

`@kurvball/starlight-theme` is one Starlight plugin. Given the project's id and version, it sets:

- Kurvball's colours: paper and ink in light, the Kurvball app's evergreen in dark, Agreement Green as the only
  accent;
- the type: Geist to read, Geist Mono for code and record, Source Serif 4 for the page title, all from Fontsource
  under the SIL Open Font License 1.1;
- code blocks on Deep Forest in both colour schemes, without an `ec.config.mjs`, so Starlight's `<Code>` keeps working;
- the header: the project's mark, its name and the version the docs describe;
- a kurvball.ca link beside the social icons, and a Kurvball line under every page;
- links to `favicon.ico` and `apple-touch-icon.png` when the site's `public/` folder has them.

It installs from this repository's releases until npm publishing is on:

```txt title="The theme's address"
https://github.com/kurvball/brand/releases/download/starlight-theme-v0.1.1/kurvball-starlight-theme-0.1.1.tgz
```

## The same in every repository

1. Install the theme in the docs.
2. Put the plugin first in the Starlight config, and delete the project's own `SiteTitle` override and component.
3. Swap the favicons for the files in `favicons/<project>/`.
4. Open the README with its header from `readme/`.
5. Build once from a clean Astro cache, then look at the site in light and dark.
6. Add a changeset.
7. Ask David to upload `social/<project>.png` as the repository's social preview: [social-previews.md](social-previews.md)
   lists each image and where it goes.

## Report

When a list is done, its session reports to the lead with the pull request and what David can look at: the live
docs, the README and the social preview once uploaded.
