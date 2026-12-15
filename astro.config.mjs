// @ts-check
import { defineConfig } from 'astro/config';
import solid from '@astrojs/solid-js';
import rehypeVimeo from './src/lib/rehype-vimeo.ts';

// `SITE` and `BASE_PATH` are provided by CI (see .github/workflows/deploy.yml),
// which computes them from the repository. Locally they fall back to a
// placeholder origin and the site root.
//   - User/org page  (repo `name.github.io`) -> base `/`
//   - Project page   (any other repo)        -> base `/name`
const site = process.env.SITE ?? 'https://example.com';
const base = process.env.BASE_PATH ?? '/';

// https://astro.build/config
export default defineConfig({
  site,
  base,
  integrations: [solid()],
  // Vimeo's paste snippet carries inline styles that keep embeds narrow;
  // rewrite them into a figure the stylesheet can size.
  markdown: { rehypePlugins: [rehypeVimeo] },
});
