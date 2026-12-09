// @ts-check
import { defineConfig, fontProviders } from 'astro/config';

import react from '@astrojs/react';
import mdx from '@astrojs/mdx';
import sitemap from '@astrojs/sitemap';

// https://astro.build/config
export default defineConfig({
  integrations: [react(), mdx(), sitemap()],
  site: 'https://www.oscarballesteros.dev',
  fonts: [
  {
    provider: fontProviders.fontsource(),
    name: 'Space Grotesk',
    cssVariable: '--font-display',
    weights: [600, 700],
    styles: ['normal'],
    subsets: ['latin'],
  },
  {
    provider: fontProviders.fontsource(),
    name: 'Inter',
    cssVariable: '--font-body',
    weights: [400, 600, 700],
    styles: ['normal'],
    subsets: ['latin'],
  },
  {
    provider: fontProviders.fontsource(),
    name: 'JetBrains Mono',
    cssVariable: '--font-mono',
    weights: [400, 500],
    styles: ['normal'],
    subsets: ['latin'],
  },
],
  i18n:{
    defaultLocale: 'en',
    locales: ['en', 'es'],
    routing: { prefixDefaultLocale: true }
  }
});
