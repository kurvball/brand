import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { changelogSection, distTagOf, publishArgs, publishesTrusted, tagOf } from '../scripts/release.ts';

test('the tag names the package and the version', () => {
  assert.equal(tagOf('0.1.0'), 'starlight-theme-v0.1.0');
});

test("the release notes are the version's changelog section", () => {
  const changelog = '# x\n\n## 0.2.0\n\n- Two.\n\n## 0.1.0\n\n- One.\n';
  assert.equal(changelogSection(changelog, '0.2.0'), '- Two.');
  assert.equal(changelogSection(changelog, '0.1.0'), '- One.');
  assert.equal(changelogSection(changelog, '0.3.0'), null);
});

test('the version in the package has its changelog section', () => {
  const pkg = JSON.parse(readFileSync(new URL('../packages/starlight-theme/package.json', import.meta.url), 'utf8'));
  const changelog = readFileSync(new URL('../packages/starlight-theme/CHANGELOG.md', import.meta.url), 'utf8');
  assert.ok(changelogSection(changelog, pkg.version), `CHANGELOG.md has a section for ${pkg.version}`);
});

test('main publishes as latest, a release line under its major', () => {
  assert.equal(distTagOf('main', '1.4.0', 'main'), 'latest');
  assert.equal(distTagOf('release/1.x', '1.4.1', 'main'), 'release-1.x');
});

test('npm publishes only through trusted publishing, with provenance', () => {
  assert.equal(publishesTrusted('11.5.1'), true);
  assert.equal(publishesTrusted('11.10.0'), true);
  assert.equal(publishesTrusted('10.9.2'), false);
  assert.ok(publishArgs('x.tgz', 'latest').includes('--provenance'));
});

test('the theme ships the same trademark terms as the repository', () => {
  const root = readFileSync(new URL('../TRADEMARKS.md', import.meta.url), 'utf8');
  const shipped = readFileSync(new URL('../packages/starlight-theme/TRADEMARKS.md', import.meta.url), 'utf8');
  assert.equal(shipped, root);
});
