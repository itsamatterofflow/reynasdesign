import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';
import copyEditor from './tools/copy-editor/index.js';

// The site lives at the root of its own domain. Set BASE_PATH only to build for a subfolder.
const base = process.env.BASE_PATH || '/';

export default defineConfig({
  site: 'https://reynasdesign.site',
  base,
  trailingSlash: 'ignore',
  // Old links to these pages go home. The pages are kept as src/pages/_about.astro and src/pages/work/_index.astro.
  redirects: { '/work': base, '/about': base },
  integrations: [mdx(), react(), copyEditor()],
});
