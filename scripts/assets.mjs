// Builds every asset from the glyphs in marks/glyph/ and the projects in projects.json:
// the marks, the lockups, the favicons, the social previews and the README header art.
// Vector files are written here; rasters need rsvg-convert, ImageMagick (magick) and Chromium on the PATH.
// Pass project ids to build only those: `pnpm assets ashlar oriel`.
import { readFile, writeFile, mkdir } from 'node:fs/promises';
import { execFileSync } from 'node:child_process';
import { fileURLToPath, pathToFileURL } from 'node:url';
import path from 'node:path';
import opentype from 'opentype.js';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const at = (...parts) => path.join(root, ...parts);
const build = at('build');

const GREEN = '#006F62';
const INK = '#1A1D1B';
const LIGHT = '#F4FAF7';
const HAIRLINE = '#DCDFD9';
// The glyph sits on Kurvball's 24-unit icon grid, set 6 units into the 32-unit tile.
const GROUP = 'fill="none" stroke-linecap="round" stroke-linejoin="round" stroke-width="1.75" transform="translate(6 6) scale(.8333333333)"';

const { projects: all } = JSON.parse(await readFile(at('projects.json'), 'utf8'));
const only = process.argv.slice(2);
const projects = only.length ? all.filter((p) => only.includes(p.id)) : all;

const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').trim();
const glyphOf = async (id) => inner(await readFile(at('marks/glyph', `${id}.svg`), 'utf8'));

// The mark: a white tile with a 1px hairline edge at every size, and the glyph in Agreement Green.
const mark = (glyph) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">\n` +
  `  <rect x=".5" y=".5" width="31" height="31" rx="7.5" fill="#FFFFFF" stroke="${HAIRLINE}" vector-effect="non-scaling-stroke"/>\n` +
  `  <g ${GROUP} stroke="${GREEN}">${glyph}</g>\n</svg>\n`;

// The same mark for one raster size: its edge drawn exactly 1px wide there, since not every renderer honours
// vector-effect.
const markAt = (glyph, px) => {
  const half = 16 / px;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32">` +
    `<rect x="${half}" y="${half}" width="${32 - 2 * half}" height="${32 - 2 * half}" rx="${8 - half}" fill="#FFFFFF" stroke="${HAIRLINE}" stroke-width="${2 * half}"/>` +
    `<g ${GROUP} stroke="${GREEN}">${glyph}</g></svg>\n`
  );
};

// iOS rounds the touch icon itself, so it fills the square.
const touch = (glyph) =>
  `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 32 32"><rect width="32" height="32" fill="#FFFFFF"/><g ${GROUP} stroke="${GREEN}">${glyph}</g></svg>\n`;

// The wordmark, Geist SemiBold at -0.02em, drawn as outlines so it needs no font.
const semibold = opentype.loadSync(at('node_modules/geist/dist/fonts/geist-sans/Geist-SemiBold.ttf'));
function word(text, size) {
  const scale = size / semibold.unitsPerEm;
  const tracking = -0.02 * size;
  const glyphs = semibold.stringToGlyphs(text);
  const capHeight = semibold.tables.os2.sCapHeight * scale;
  let x = 0;
  const paths = [];
  glyphs.forEach((g, i) => {
    paths.push({ g, x });
    x += g.advanceWidth * scale + tracking;
    if (i < glyphs.length - 1) x += semibold.getKerningValue(g, glyphs[i + 1]) * scale;
  });
  return { width: x - tracking, capHeight, draw: (dx, baseline) => paths.map(({ g, x: gx }) => g.getPath(dx + gx, baseline, size).toPathData(2)).join('') };
}

// The lockup, as on kurvball.ca: a 28px mark, 10px of space, the name at 17px. Here the mark is 32 units tall.
function lockup(glyph, name, color) {
  const size = (32 * 17) / 28;
  const gap = (32 * 10) / 28;
  const w = word(name, size);
  const width = Math.ceil((32 + gap + w.width) * 100) / 100;
  const baseline = 16 + w.capHeight / 2;
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} 32">\n` +
    `  <title>${name}</title>\n` +
    `  <rect x=".5" y=".5" width="31" height="31" rx="7.5" fill="#FFFFFF" stroke="${HAIRLINE}" vector-effect="non-scaling-stroke"/>\n` +
    `  <g ${GROUP} stroke="${GREEN}">${glyph}</g>\n` +
    `  <path fill="${color}" d="${w.draw(32 + gap, baseline)}"/>\n</svg>\n`
  );
}

async function put(file, text) {
  await mkdir(path.dirname(file), { recursive: true });
  await writeFile(file, text);
}

const raster = [];
for (const p of projects) {
  const glyph = await glyphOf(p.id);
  await put(at('marks', `${p.id}.svg`), mark(glyph));
  await put(at('packages/starlight-theme/marks', `${p.id}.svg`), mark(glyph));
  await put(at('lockups', `${p.id}.svg`), lockup(glyph, p.name, INK));
  await put(at('lockups', `${p.id}-on-dark.svg`), lockup(glyph, p.name, LIGHT));
  await put(at('favicons', p.id, 'favicon.svg'), mark(glyph));
  await put(at('build', `${p.id}-touch.svg`), touch(glyph));
  for (const n of [16, 32, 48, 192, 512]) await put(at('build', `${p.id}-at-${n}.svg`), markAt(glyph, n));
  raster.push(p);
}

// Rasters: the favicon sizes, the touch icon and the manifest icons.
const sh = (cmd, args) => execFileSync(cmd, args, { stdio: ['ignore', 'ignore', 'inherit'] });
const render = (id, n, out) => sh('rsvg-convert', ['-w', `${n}`, '-h', `${n}`, path.join(build, `${id}-at-${n}.svg`), '-o', out]);
for (const p of raster) {
  const dir = at('favicons', p.id);
  for (const n of [16, 32, 48]) render(p.id, n, path.join(build, `${p.id}-${n}.png`));
  sh('magick', [16, 32, 48].map((n) => path.join(build, `${p.id}-${n}.png`)).concat(path.join(dir, 'favicon.ico')));
  sh('rsvg-convert', ['-w', '180', '-h', '180', path.join(build, `${p.id}-touch.svg`), '-o', path.join(dir, 'apple-touch-icon.png')]);
  for (const n of [192, 512]) render(p.id, n, path.join(dir, `icon-${n}.png`));
}

// Social previews (1280 x 640) and README header art (light and dark), drawn in HTML and photographed by Chromium.
const font = (p) => pathToFileURL(at('node_modules', p)).href;
const fonts = `
  @font-face { font-family: Geist; src: url('${font('geist/dist/fonts/geist-sans/Geist-Regular.ttf')}'); font-weight: 400; }
  @font-face { font-family: Geist; src: url('${font('geist/dist/fonts/geist-sans/Geist-SemiBold.ttf')}'); font-weight: 600; }
  @font-face { font-family: 'Source Serif 4'; src: url('${font('@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-normal.woff2')}'); font-weight: 200 900; }
  @font-face { font-family: 'Source Serif 4'; src: url('${font('@fontsource-variable/source-serif-4/files/source-serif-4-latin-opsz-italic.woff2')}'); font-weight: 200 900; font-style: italic; }
  @font-face { font-family: 'Geist Mono'; src: url('${font('@fontsource-variable/geist-mono/files/geist-mono-latin-wght-normal.woff2')}'); font-weight: 100 900; }`;
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const kurvballMark = await readFile(at('marks/kurvball.svg'), 'utf8');

function codeLine([kind, text]) {
  const body = esc(text).replace(/('[^']*')/g, '<span class="s">$1</span>');
  if (kind === '$') return `<span class="pr">$</span> <span class="cmd">${esc(text)}</span>`;
  if (kind === '!') return `<span class="err">${esc(text)}</span>`;
  return `<span class="out">${body}</span>`;
}

const socialHtml = (p, glyph) => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1280px; height: 640px; overflow: hidden; background: #F7F6F2; color: #1A1D1B; -webkit-font-smoothing: antialiased; }
  .col { position: absolute; left: 76px; top: 68px; bottom: 60px; width: 540px; display: flex; flex-direction: column; }
  .lockup { display: flex; align-items: center; gap: 18px; font: 600 40px/1 Geist; letter-spacing: -.02em; }
  .lockup svg { width: 64px; height: 64px; }
  h1 { margin-block: auto; font: 400 54px/1.12 'Source Serif 4', Georgia, serif; letter-spacing: -.024em; text-wrap: balance; }
  h1 em { color: #006F62; font-style: italic; }
  .foot { display: flex; align-items: center; gap: 12px; color: #5F6D65; font: 400 21px/1 Geist; }
  .foot svg { width: 24px; height: 24px; }
  .term { position: absolute; left: 676px; right: 56px; top: 132px; bottom: 0; overflow: hidden; border-radius: 14px 14px 0 0; background: #00231F;
    box-shadow: 0 0 0 1px rgba(0, 35, 31, .08); }
  .bar { padding: 15px 22px; background: #07352F; color: #A9C3B9; font: 400 15px/1 'Geist Mono'; letter-spacing: .02em; }
  pre { margin: 0; padding: 22px 22px; white-space: pre-wrap; font: 400 17px/1.7 'Geist Mono'; color: #C6D9D3; }
  .pr { color: #70B9AC; } .cmd { color: #F4FAF7; } .err { color: #F1ADA3; } .s { color: #F1CD86; }
</style></head><body>
  <div class="col">
    <div class="lockup">${mark(glyph)}<span>${esc(p.name)}</span></div>
    <h1>${esc(p.statement[0])} <em>${esc(p.statement[1])}</em></h1>
    <p class="foot">${kurvballMark}<span>Kurvball open source</span><span>·</span><span>github.com/kurvball/${p.id}</span></p>
  </div>
  <div class="term"><div class="bar">${esc(p.card.title)}</div><pre>${p.card.lines.map(codeLine).join('\n')}</pre></div>
</body></html>`;

const readmeHtml = (p, glyph, dark) => `<!doctype html><html><head><meta charset="utf-8"><style>${fonts}
  * { box-sizing: border-box; margin: 0; }
  html, body { width: 1280px; height: 320px; overflow: hidden; background: transparent; -webkit-font-smoothing: antialiased; }
  .row { position: absolute; left: 8px; top: 0; bottom: 0; display: flex; align-items: center; gap: 36px; }
  .row svg { width: 128px; height: 128px; flex: none; }
  h1 { color: ${dark ? '#F4FAF7' : '#1A1D1B'}; font: 600 72px/1 Geist; letter-spacing: -.02em; }
  p { margin-top: 18px; color: ${dark ? '#A9C3B9' : '#5F6D65'}; font: 400 30px/1.3 Geist; }
</style></head><body>
  <div class="row">${mark(glyph)}<div><h1>${esc(p.name)}</h1><p>${esc(p.tagline)}</p></div></div>
</body></html>`;

const pages = [];
for (const p of projects) {
  if (p.id === 'template') continue;
  const glyph = await glyphOf(p.id);
  const social = path.join(build, `${p.id}-social.html`);
  await put(social, socialHtml(p, glyph));
  pages.push({ html: social, out: at('social', `${p.id}.png`), size: '1280,640', scale: 1, transparent: false });
  for (const dark of [false, true]) {
    const html = path.join(build, `${p.id}-readme-${dark ? 'dark' : 'light'}.html`);
    await put(html, readmeHtml(p, glyph, dark));
    pages.push({ html, out: at('readme', `${p.id}-${dark ? 'dark' : 'light'}.png`), size: '1280,320', scale: 2, transparent: true });
  }
}
await mkdir(at('social'), { recursive: true });
await mkdir(at('readme'), { recursive: true });
const profile = path.join(process.env.HOME, '.cache', 'kurvball-brand-chromium');
for (const pg of pages) {
  const args = ['--headless=new', '--no-sandbox', '--disable-gpu', '--hide-scrollbars', `--user-data-dir=${profile}`, '--allow-file-access-from-files',
    '--virtual-time-budget=4000', `--window-size=${pg.size}`, `--force-device-scale-factor=${pg.scale}`, `--screenshot=${pg.out}`];
  if (pg.transparent) args.push('--default-background-color=00000000');
  execFileSync('chromium', [...args, pathToFileURL(pg.html).href], { stdio: ['ignore', 'ignore', 'ignore'] });
}
console.log(`Built ${projects.length} projects: ${projects.map((p) => p.id).join(', ')}`);
