import { defineConfig } from 'astro/config';
import mdx from '@astrojs/mdx';
import react from '@astrojs/react';

// BASE_PATH is set by the GitHub Pages build (/reynasdesign/). Locally it is "/".
export default defineConfig({
  site: 'https://itsamatterofflow.github.io',
  base: process.env.BASE_PATH || '/',
  trailingSlash: 'ignore',
  integrations: [mdx(), react()],
});
