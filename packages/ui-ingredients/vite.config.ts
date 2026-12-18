import adapter from '@sveltejs/adapter-vercel';
import {sveltekit} from '@sveltejs/kit/vite';
import {vitePreprocess} from '@sveltejs/vite-plugin-svelte';
import {fileURLToPath} from 'node:url';
import {defineConfig} from 'vite';

export default defineConfig({
  resolve: {
    alias: {'@lib': fileURLToPath(new URL('./src/lib', import.meta.url))},
  },
  plugins: [
    sveltekit({
      adapter: adapter(),
      preprocess: vitePreprocess(),
      compilerOptions: {runes: true},
    }),
  ],
  server: {
    port: 5000,
  },
});
