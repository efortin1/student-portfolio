import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';
import icon from 'astro-icon';
import { fileURLToPath } from 'node:url';
export default defineConfig({
  output: 'static',
  base: process.env.SITE_BASE || '/',
  site: process.env.SITE_URL || 'https://example.com',
  integrations: [icon()],
  vite: { plugins: [tailwindcss()], resolve: { alias: { '~': fileURLToPath(new URL('./src', import.meta.url)) } } }
});
