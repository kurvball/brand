# Releasing the docs theme

`@kurvball/starlight-theme` releases with [Changesets](https://github.com/changesets/changesets), the way Ashlar
does. Nobody edits its version or its `CHANGELOG.md` by hand.

## What a release is

- **A version** that follows [semantic versioning](https://semver.org/spec/v2.0.0.html). A change a docs site has to
  act on (a new required option, a removed one) is a major.
- **A tag** `starlight-theme-vX.Y.Z` on the commit that holds that version.
- **A GitHub Release** for the tag, its notes the version's section of `packages/starlight-theme/CHANGELOG.md`, with
  the package's tarball attached as `kurvball-starlight-theme-X.Y.Z.tgz`. Docs sites install from its address:
  `https://github.com/kurvball/brand/releases/download/starlight-theme-vX.Y.Z/kurvball-starlight-theme-X.Y.Z.tgz`.
- **npm:** written, switched off; see [Switches](#switches).

The marks, favicons, previews and docs outside the package are not versioned: they change on `main`.

## How a change becomes a release

1. A pull request that changes the theme adds a changeset (`pnpm changeset`). CI fails one that changes the package
   without one. `.changeset/config.json` lists the files that count.
2. When it merges, the Release workflow opens or updates a **Version Packages** pull request that bumps the version
   and writes the changelog. It starts that pull request's CI itself, since a pull request opened by the workflow's
   token starts none.
3. Merging the Version Packages pull request runs the workflow again. With no changesets left, it runs
   `scripts/release.ts`, which tags the version, creates the GitHub Release with the tarball and, when switched on,
   publishes to npm. It skips any step already done, so a failed run can be run again.

Check a release before it happens with `node scripts/release.ts --dry-run`.

The workflow runs on `main` and on release lines named `release/<major>.x`, such as `release/1.x`. Name no other
branch `release/…`.

## Switches

- **`NPM_PUBLISH`** (a repository variable): `true` publishes to npm as well, through
  [trusted publishing](https://docs.npmjs.com/trusted-publishers) with provenance and no stored token. Turn it on
  only after the package is linked on npmjs.com to this repository and `release.yml`. The workflow runs on Node 24,
  whose npm is new enough.
- **`NPM_TOKEN`** (an org secret): only for the first publish, which npm needs before it can link a package to
  trusted publishing. It is a one-time token, deleted right after; once the package is linked, publishing uses none.
