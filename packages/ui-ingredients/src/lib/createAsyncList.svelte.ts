import * as asyncList from '@zag-js/async-list';
import {useMachine} from '@zag-js/svelte';
import {isFunction} from 'es-toolkit';
import type {Accessor} from './types.js';

export interface CreateAsyncListOptions<T, C = string> extends asyncList.Props<T, C> {}
export interface CreateAsyncListReturn<T, C = string> extends asyncList.Api<T, C> {}

/**
 * Manage asynchronous filtering, sorting and cursor pagination. Pass the signal
 * to fetch so superseded requests can be cancelled. Use `autoReload` to load on mount.
 *
 * @example
 * ```svelte
 * <script lang="ts">
 *   import {createAsyncList} from 'ui-ingredients';
 *
 *   const cities = createAsyncList<string>({
 *     autoReload: true,
 *     async load({signal, filterText}) {
 *       const response = await fetch(`/api/cities?q=${encodeURIComponent(filterText)}`, {signal});
 *       if (!response.ok) throw new Error('Could not load cities');
 *       return {items: await response.json()};
 *     },
 *   });
 * </script>
 *
 * <input aria-label="Search cities" oninput={(event) => cities().setFilterText(event.currentTarget.value)} />
 * {#each cities().items as city}
 *   <p>{city}</p>
 * {/each}
 * ```
 */
export function createAsyncList<T, C = string>(
  options: CreateAsyncListOptions<T, C> | Accessor<CreateAsyncListOptions<T, C>>,
): Accessor<CreateAsyncListReturn<T, C>> {
  const machine: asyncList.Machine<T, C> = asyncList.machine;
  const service = useMachine(machine, () => (isFunction(options) ? options() : options));
  return () => asyncList.connect(service);
}
