import {fileURLToPath} from 'node:url';
import adapter from '@sveltejs/adapter-vercel';
import {sveltekit} from '@sveltejs/kit/vite';
import {vitePreprocess} from '@sveltejs/vite-plugin-svelte';
import tailwindcss from '@tailwindcss/vite';
import {defineConfig} from 'vite';
import devtoolsJson from 'vite-plugin-devtools-json';

export default defineConfig(({command}) => ({
  resolve: {
    alias: [
      // Rewriting dist during development can give a context provider and its
      // consumers different HMR timestamps, creating two Svelte context keys.
      ...(command === 'serve'
        ? [
            {
              find: /^ui-ingredients$/,
              replacement: fileURLToPath(
                new URL('../packages/ui-ingredients/src/lib/index.ts', import.meta.url),
              ),
            },
          ]
        : []),
      {
        find: '@components',
        replacement: fileURLToPath(new URL('./src/components', import.meta.url)),
      },
      {find: '@config', replacement: fileURLToPath(new URL('./src/config', import.meta.url))},
      {find: '@stores', replacement: fileURLToPath(new URL('./src/stores', import.meta.url))},
      {find: '@templates', replacement: fileURLToPath(new URL('./src/templates', import.meta.url))},
      {
        find: '@types',
        replacement: fileURLToPath(new URL('./src/types/index.ts', import.meta.url)),
      },
      {
        find: '@velite',
        replacement: fileURLToPath(new URL('./src/.velite/index.js', import.meta.url)),
      },
    ],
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
}));
