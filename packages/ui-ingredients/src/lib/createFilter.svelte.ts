import {
  type FilterOptions,
  type FilterReturn,
  createFilter as zagCreateFilter,
} from '@zag-js/i18n-utils';
import {reflect} from '@zag-js/svelte';
import {isFunction} from 'es-toolkit';
import {getLocaleContext} from './LocaleProvider/LocaleProviderContext.svelte.js';
import type {Accessor} from './types.js';

export interface CreateFilterOptions extends FilterOptions {}
export interface CreateFilterReturn extends FilterReturn {}

/**
 * Create a locale-aware text matcher using the nearest `LocaleProvider`.
 * By default, matching ignores case and accents. Pass an accessor to update
 * the locale or comparison options reactively.
 *
 * @example
 * ```svelte
 * <script lang="ts">
 *   import {createFilter} from 'ui-ingredients';
 *
 *   const filter = createFilter();
 *   const cities = ['Málaga', 'Paris', 'Tokyo'];
 *   let query = $state('');
 *   let matches = $derived(cities.filter((city) => filter.contains(city, query)));
 * </script>
 *
 * <input bind:value={query} aria-label="Filter cities" />
 * {#each matches as city}
 *   <p>{city}</p>
 * {/each}
 * ```
 */
export function createFilter(
  options?: CreateFilterOptions | Accessor<CreateFilterOptions>,
): CreateFilterReturn {
  const locale = getLocaleContext();

  const filter = $derived(
    zagCreateFilter({
      locale: locale?.().locale,
      sensitivity: 'base',
      ...(isFunction(options) ? options() : options),
    }),
  );

  return reflect(() => filter);
}
