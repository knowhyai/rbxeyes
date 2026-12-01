// @ts-check
import { copyFile } from 'node:fs/promises';
import { defineConfig } from 'astro/config';
import sitemap from '@astrojs/sitemap';
import { loadEnv } from 'vite';

const { SITE_URL } = loadEnv(process.env.NODE_ENV ?? 'production', process.cwd(), 'SITE_URL');
const site = new URL(SITE_URL?.trim() || 'https://rbxeyes.pages.dev');
if (site.protocol !== 'https:' || site.username || site.password || site.href !== site.origin + '/') {
  throw new Error('SITE_URL must be an HTTPS origin without credentials, path, query or fragment.');
}

export default defineConfig({
  site: site.origin,
  output: 'static',
  trailingSlash: 'always',
  build: { format: 'directory' },
  integrations: [
    sitemap({ filter: (url) => !/^\/404(?:\.html)?\/?$/.test(new URL(url).pathname) }),
    {
      name: 'sitemap-alias',
      hooks: {
        'astro:build:done': ({ dir }) =>
          copyFile(new URL('sitemap-index.xml', dir), new URL('sitemap.xml', dir)),
      },
    },
  ],
});
