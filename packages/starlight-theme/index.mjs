// @kurvball/starlight-theme: Kurvball's brand for the Starlight docs of its open-source projects.
// One plugin call sets the colours, the type, the code blocks, the project's mark and version in the header,
// a link to kurvball.ca beside the social icons and a Kurvball line under every page.
import { existsSync, readFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';

export const PROJECTS = ['ashlar', 'rehearse', 'cast', 'oriel', 'marquee', 'template'];

const VIRTUAL = 'virtual:kurvball-starlight-theme/config';
const PKG = '@kurvball/starlight-theme';

// Code blocks sit on Deep Forest in both colour schemes, coloured from Kurvball's greens with amber for strings
// and rust only for what was removed or is invalid. The theme is plain data, so the config stays serializable and
// Starlight's <Code> component keeps working without an ec.config.mjs.
const forest = {
  name: 'kurvball-forest',
  type: 'dark',
  colors: {
    'editor.background': '#00231F',
    'editor.foreground': '#F4FAF7',
    'editor.selectionBackground': '#0A4A41',
    'editorLineNumber.foreground': '#6F8F86',
  },
  tokenColors: [
    { settings: { foreground: '#F4FAF7' } },
    { scope: ['comment', 'punctuation.definition.comment'], settings: { foreground: '#93B3A9', fontStyle: 'italic' } },
    { scope: ['string', 'punctuation.definition.string', 'string.template'], settings: { foreground: '#F1CD86' } },
    { scope: ['constant.numeric', 'constant.language', 'constant.character', 'constant.other', 'support.constant'], settings: { foreground: '#85D5C4' } },
    { scope: ['keyword', 'storage', 'storage.type', 'keyword.operator.new', 'keyword.control'], settings: { foreground: '#70B9AC' } },
    { scope: ['entity.name.function', 'support.function', 'meta.function-call', 'entity.name.command'], settings: { foreground: '#A3D2C9' } },
    { scope: ['entity.name.type', 'entity.name.class', 'support.type', 'support.class', 'entity.other.inherited-class'], settings: { foreground: '#D1E9E4' } },
    { scope: ['support.type.property-name', 'meta.object-literal.key', 'entity.name.tag', 'entity.other.attribute-name', 'variable.other.property'], settings: { foreground: '#A3D2C9' } },
    { scope: ['punctuation', 'meta.brace', 'keyword.operator'], settings: { foreground: '#A9C3B9' } },
    { scope: ['variable', 'variable.parameter', 'meta.definition.variable'], settings: { foreground: '#F4FAF7' } },
    { scope: ['meta.output', 'meta.output.shell-session'], settings: { foreground: '#C6D9D3' } },
    { scope: ['punctuation.definition.prompt', 'comment.line.prompt'], settings: { foreground: '#70B9AC' } },
    { scope: ['markup.inserted', 'meta.diff.header.to-file'], settings: { foreground: '#85D5C4' } },
    { scope: ['markup.deleted', 'invalid', 'meta.diff.header.from-file'], settings: { foreground: '#F1ADA3' } },
    { scope: ['markup.heading', 'markup.bold'], settings: { foreground: '#F4FAF7', fontStyle: 'bold' } },
    { scope: ['markup.italic'], settings: { fontStyle: 'italic' } },
  ],
};

const expressiveCode = {
  themes: [forest],
  useStarlightDarkModeSwitch: false,
  useStarlightUiThemeColors: false,
  styleOverrides: {
    borderRadius: '12px',
    borderColor: 'transparent',
    codeBackground: '#00231F',
    codeForeground: '#F4FAF7',
    codeSelectionBackground: '#0A4A41',
    focusBorder: '#70B9AC',
    scrollbarThumbColor: '#315E50',
    scrollbarThumbHoverColor: '#3C9D8E',
    frames: {
      editorBackground: '#00231F',
      terminalBackground: '#00231F',
      editorTabBarBackground: '#07352F',
      editorActiveTabBackground: '#07352F',
      editorActiveTabForeground: '#A9C3B9',
      editorActiveTabBorderColor: 'transparent',
      editorActiveTabIndicatorTopColor: 'transparent',
      editorActiveTabIndicatorBottomColor: 'transparent',
      editorTabBarBorderColor: 'transparent',
      editorTabBarBorderBottomColor: 'transparent',
      terminalTitlebarBackground: '#07352F',
      terminalTitlebarForeground: '#A9C3B9',
      terminalTitlebarBorderBottomColor: 'transparent',
      terminalTitlebarDotsForeground: '#315E50',
      terminalTitlebarDotsOpacity: '1',
      inlineButtonBackground: '#07352F',
      inlineButtonForeground: '#C6D9D3',
      inlineButtonBorder: '#315E50',
      tooltipSuccessBackground: '#006F62',
      tooltipSuccessForeground: '#F4FAF7',
      frameBoxShadowCssValue: 'none',
    },
  },
};

function merge(base, extra) {
  const out = { ...base };
  for (const [key, value] of Object.entries(extra ?? {})) {
    out[key] = value && typeof value === 'object' && !Array.isArray(value) && base[key] && typeof base[key] === 'object' ? merge(base[key], value) : value;
  }
  return out;
}

function virtualConfig(config) {
  const resolved = `\0${VIRTUAL}`;
  return {
    name: 'kurvball-starlight-theme-config',
    resolveId: (id) => (id === VIRTUAL ? resolved : undefined),
    load: (id) => (id === resolved ? `export default ${JSON.stringify(config)};` : undefined),
  };
}

/**
 * @param {{ project: string, version?: string, mark?: string }} options
 * @returns {import('@astrojs/starlight/types').StarlightPlugin}
 */
export default function kurvballTheme(options) {
  const project = options?.project;
  if (typeof project !== 'string' || !/^[a-z][a-z0-9-]*$/.test(project)) {
    throw new Error(`${PKG}: \`project\` must be the project's id in lowercase, such as 'ashlar'; it was ${JSON.stringify(project)}.`);
  }
  if (!PROJECTS.includes(project) && !options.mark) {
    throw new Error(`${PKG}: there is no mark for '${project}' in this theme. Pass \`mark\`, the path to the project's mark from the site's root, or use 'template' until it has one.`);
  }

  return {
    name: PKG,
    hooks: {
      'config:setup'({ config, updateConfig, addIntegration, astroConfig }) {
        const markFile = options.mark ? new URL(options.mark, astroConfig.root) : new URL(`./marks/${project}.svg`, import.meta.url);
        if (!existsSync(markFile)) throw new Error(`${PKG}: the mark ${fileURLToPath(markFile)} doesn't exist.`);
        const themeConfig = { project, version: options.version ?? null, mark: readFileSync(markFile, 'utf8').trim() };

        const base = astroConfig.base.replace(/\/$/, '');
        const has = (file) => existsSync(new URL(file, astroConfig.publicDir));
        const head = [...(config.head ?? [])];
        if (has('favicon.ico')) head.push({ tag: 'link', attrs: { rel: 'icon', href: `${base}/favicon.ico`, sizes: '32x32' } });
        if (has('apple-touch-icon.png')) head.push({ tag: 'link', attrs: { rel: 'apple-touch-icon', href: `${base}/apple-touch-icon.png` } });
        head.push(
          { tag: 'meta', attrs: { name: 'theme-color', content: '#F7F6F2', media: '(prefers-color-scheme: light)' } },
          { tag: 'meta', attrs: { name: 'theme-color', content: '#00231F', media: '(prefers-color-scheme: dark)' } },
        );

        const ec = config.expressiveCode;
        updateConfig({
          customCss: [`${PKG}/styles/fonts.css`, `${PKG}/styles/theme.css`, ...(config.customCss ?? [])],
          // A project's own overrides still win.
          components: {
            SiteTitle: `${PKG}/components/SiteTitle.astro`,
            SocialIcons: `${PKG}/components/SocialIcons.astro`,
            Footer: `${PKG}/components/Footer.astro`,
            ...(config.components ?? {}),
          },
          head,
          expressiveCode: ec === false ? false : merge(expressiveCode, typeof ec === 'object' ? ec : {}),
        });

        addIntegration({
          name: PKG,
          hooks: {
            'astro:config:setup'({ updateConfig: updateAstroConfig }) {
              updateAstroConfig({ vite: { plugins: [virtualConfig(themeConfig)] } });
            },
          },
        });
      },
    },
  };
}
