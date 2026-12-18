import adapter from '@sveltejs/adapter-vercel';
import {sveltekit} from '@sveltejs/kit/vite';
import {vitePreprocess} from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import {defineConfig} from 'vite';
import devtoolsJson from 'vite-plugin-devtools-json';

export default defineConfig({
  plugins: [
    devtoolsJson(),
    sveltekit({
      adapter: adapter({runtime: 'nodejs22.x'}),
      preprocess: vitePreprocess(),
      compilerOptions: {
        runes: true,
        css: 'injected',
      },
    }),
    tailwindcss(),
  ],
  server: {
    port: 3000,
  },
});
