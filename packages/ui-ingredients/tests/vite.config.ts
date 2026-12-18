import {fileURLToPath} from 'node:url';
import {svelte} from '@sveltejs/vite-plugin-svelte';
import {defineConfig} from 'vite';

export default defineConfig({
  root: fileURLToPath(new URL('.', import.meta.url)),
  resolve: {
    alias: {
      '@lib': fileURLToPath(new URL('../src/lib', import.meta.url)),
    },
  },
  plugins: [svelte({configFile: false})],
});
