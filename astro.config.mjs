import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://ribosome-node.github.io',
  base: '/motoinstruktorzy',
  output: 'static',
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
});
