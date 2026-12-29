import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

// The site lives at the root of its own domain. Set BASE_PATH only to build for a subfolder.
export default defineConfig({
  site: 'https://reynasdesign.site',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [mdx(), react()],
});
