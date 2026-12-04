import type { StarlightPlugin } from '@astrojs/starlight/types';

export type KurvballProject = 'ashlar' | 'rehearse' | 'cast' | 'oriel' | 'marquee' | 'template';

export interface KurvballThemeOptions {
  /** The project's id. The theme carries the marks of the projects in `PROJECTS`. */
  project: KurvballProject | (string & {});
  /** For a project the theme has no mark for yet: the path to its mark's SVG, from the site's root. */
  mark?: string;
  /** The version these docs describe, shown in mono beside the name. Pass the package's version. */
  version?: string;
}

export const PROJECTS: readonly KurvballProject[];

/** Kurvball's brand for a Starlight docs site: colours, type, code blocks, the project's lockup and version. */
export default function kurvballTheme(options: KurvballThemeOptions): StarlightPlugin;
