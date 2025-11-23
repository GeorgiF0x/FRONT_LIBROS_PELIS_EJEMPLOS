// @ts-check
import { defineConfig } from 'astro/config';
import tailwind from '@astrojs/tailwind';
import node from '@astrojs/node';

// https://astro.build/config
// Modo servidor con prerender para paginas estaticas
export default defineConfig({
  output: 'server',
  adapter: node({ mode: 'standalone' }),
  integrations: [tailwind()],
  prefetch: {
    prefetchAll: true,
    defaultStrategy: 'hover',
  },
});
