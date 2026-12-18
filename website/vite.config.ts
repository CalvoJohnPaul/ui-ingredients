import adapter from '@sveltejs/adapter-vercel';
import {sveltekit} from '@sveltejs/kit/vite';
import {vitePreprocess} from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';
import devtoolsJson from 'vite-plugin-devtools-json';

export default defineConfig({
  resolve: {
    alias: {
      '@components': fileURLToPath(new URL('./src/components', import.meta.url)),
      '@stores': fileURLToPath(new URL('./src/stores', import.meta.url)),
      '@templates': fileURLToPath(new URL('./src/templates', import.meta.url)),
      '@types': fileURLToPath(new URL('./src/types/index.ts', import.meta.url)),
      '@velite': fileURLToPath(new URL('./src/.velite/index.js', import.meta.url)),
    },
  },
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
