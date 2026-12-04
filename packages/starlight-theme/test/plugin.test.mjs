import { test } from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, mkdirSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { pathToFileURL } from 'node:url';
import kurvballTheme from '../index.mjs';

function setUp(plugin, config = {}, publicFiles = []) {
  const root = mkdtempSync(join(process.env.TMPDIR ?? tmpdir(), 'kb-theme-'));
  mkdirSync(join(root, 'public'));
  for (const file of publicFiles) writeFileSync(join(root, 'public', file), '');
  const updates = [];
  const integrations = [];
  plugin.hooks['config:setup']({
    config,
    updateConfig: (u) => updates.push(u),
    addIntegration: (i) => integrations.push(i),
    astroConfig: { root: pathToFileURL(`${root}/`), publicDir: pathToFileURL(`${root}/public/`), base: '/' },
  });
  return { root, update: Object.assign({}, ...updates), integrations };
}

test('a known project gets its mark, the styles and the header', () => {
  const { update, integrations } = setUp(kurvballTheme({ project: 'ashlar', version: '1.2.1' }));
  assert.deepEqual(update.customCss.slice(0, 2), ['@kurvball/starlight-theme/styles/fonts.css', '@kurvball/starlight-theme/styles/theme.css']);
  assert.equal(update.components.SiteTitle, '@kurvball/starlight-theme/components/SiteTitle.astro');
  assert.equal(update.expressiveCode.themes[0].name, 'kurvball-forest');
  assert.equal(integrations.length, 1);
});

test("a project's own component overrides and styles still win", () => {
  const { update } = setUp(kurvballTheme({ project: 'cast' }), { components: { SiteTitle: './mine.astro' }, customCss: ['./mine.css'] });
  assert.equal(update.components.SiteTitle, './mine.astro');
  assert.equal(update.customCss.at(-1), './mine.css');
});

test("a project's code block options merge over the theme's", () => {
  const { update } = setUp(kurvballTheme({ project: 'oriel' }), { expressiveCode: { styleOverrides: { borderRadius: '4px' } } });
  assert.equal(update.expressiveCode.styleOverrides.borderRadius, '4px');
  assert.equal(update.expressiveCode.styleOverrides.codeBackground, '#00231F');
});

test('the .ico and touch icon are linked only when the site has them', () => {
  const none = setUp(kurvballTheme({ project: 'marquee' }));
  assert.equal(none.update.head.filter((t) => t.tag === 'link').length, 0);
  const both = setUp(kurvballTheme({ project: 'marquee' }), {}, ['favicon.ico', 'apple-touch-icon.png']);
  assert.deepEqual(both.update.head.filter((t) => t.tag === 'link').map((t) => t.attrs.href), ['/favicon.ico', '/apple-touch-icon.png']);
});

test('an unknown project needs its own mark', () => {
  assert.throws(() => kurvballTheme({ project: 'lantern' }), /Pass `mark`/);
  assert.throws(() => kurvballTheme({ project: 'Ashlar' }), /lowercase/);
});

test("a new project's mark is read from its path", () => {
  const root = mkdtempSync(join(process.env.TMPDIR ?? tmpdir(), 'kb-mark-'));
  writeFileSync(join(root, 'mark.svg'), '<svg xmlns="http://www.w3.org/2000/svg"/>');
  const plugin = kurvballTheme({ project: 'lantern', mark: 'mark.svg' });
  const integrations = [];
  plugin.hooks['config:setup']({
    config: {},
    updateConfig: () => {},
    addIntegration: (i) => integrations.push(i),
    astroConfig: { root: pathToFileURL(`${root}/`), publicDir: pathToFileURL(`${root}/public/`), base: '/' },
  });
  const vite = [];
  integrations[0].hooks['astro:config:setup']({ updateConfig: (u) => vite.push(...u.vite.plugins) });
  const id = vite[0].resolveId('virtual:kurvball-starlight-theme/config');
  assert.match(vite[0].load(id), /<svg xmlns/);
});

test("the code block options survive JSON, so Starlight's <Code> needs no ec.config.mjs", () => {
  const { update } = setUp(kurvballTheme({ project: 'ashlar' }));
  assert.deepEqual(JSON.parse(JSON.stringify(update.expressiveCode)), update.expressiveCode);
});
