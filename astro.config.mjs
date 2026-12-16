import { defineConfig } from 'astro/config';

export default defineConfig({
  site: 'https://northfloridalacrosse.com',
  trailingSlash: 'never',
  build: {
    format: 'file',
  },
});
