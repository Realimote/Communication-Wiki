import { defineConfig } from 'astro/config';
import { markdownWithMath } from './src/lib/markdown-math.mjs';

export default defineConfig({
  markdown: { processor: markdownWithMath() },
  trailingSlash: 'always',
  devToolbar: { enabled: false },
  vite: { cacheDir: '.astro/vite' },
});
