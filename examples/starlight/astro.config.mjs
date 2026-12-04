import starlight from '@astrojs/starlight';
import kurvballTheme from '@kurvball/starlight-theme';
import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://example.kurvball.ca',
  integrations: [
    starlight({
      title: 'Ashlar',
      description: 'An example of the Kurvball docs theme, dressed as Ashlar.',
      social: [{ icon: 'github', label: 'GitHub', href: 'https://github.com/kurvball/ashlar' }],
      editLink: { baseUrl: 'https://github.com/kurvball/brand/edit/main/examples/starlight/' },
      favicon: '/favicon.svg',
      plugins: [kurvballTheme({ project: 'ashlar', version: '1.2.1' })],
      sidebar: [
        { label: 'Start', items: [{ label: 'Overview', link: '/' }] },
        { label: 'Learn', items: [{ label: 'Concepts', items: [{ label: 'The ratchet', link: '/concepts/ratchet/' }] }] },
        { label: 'Look up', items: [{ label: 'Reference', items: [{ label: 'CLI', link: '/reference/cli/' }] }] },
      ],
    }),
  ],
});
