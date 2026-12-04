import type { StarlightPlugin } from '@astrojs/starlight/types';

export type KurvballProject = 'ashlar' | 'rehearse' | 'cast' | 'oriel' | 'marquee' | 'template';

export interface KurvballThemeOptions {
  project: KurvballProject | (string & {});
  mark?: string;
  version?: string;
}

export const PROJECTS: readonly KurvballProject[];

export default function kurvballTheme(options: KurvballThemeOptions): StarlightPlugin;
