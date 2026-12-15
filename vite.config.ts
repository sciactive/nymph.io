import adapter from '@sveltejs/adapter-static';
import { vitePreprocess } from '@sveltejs/vite-plugin-svelte';
import { sveltekit } from '@sveltejs/kit/vite';
import { mdsvex } from 'mdsvex';
import { code_blocks } from '@mdsvex/plugin-code-blocks';
import { diagram } from '@mdsvex/plugin-diagram';
import { defineConfig } from 'vite';

export default defineConfig({
  plugins: [
    mdsvex({
      extensions: ['.svx', '.md'],
      plugins: [diagram({ theme: 'default' }), code_blocks({ css: false })],
      templates: {
        default: '#lib/templates/Guide.svelte'
      }
    }),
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
