import { defineConfig } from 'astro/config';

export default defineConfig({
  // Set by the GitHub Pages workflow; on your own computer the site runs at "/".
  site: process.env.SITE_URL || undefined,
  base: process.env.BASE_PATH || '/',
  devToolbar: { enabled: false },
});
