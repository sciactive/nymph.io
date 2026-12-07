import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    sveltekit({
      // Consult https://github.com/sveltejs/svelte-preprocess
      // for more information about preprocessors
      preprocess: vitePreprocess(),
      adapter: adapter({ pages: 'docs', assets: 'docs' })
    })
  ],
  optimizeDeps: { include: ['highlight.js/lib/core'] },
  build: { target: 'baseline-widely-available' }
});
