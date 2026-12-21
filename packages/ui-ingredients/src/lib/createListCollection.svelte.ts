import {type CollectionOptions, ListCollection} from '@zag-js/collection';
import {reflect} from '@zag-js/svelte';
import {isFunction} from 'es-toolkit';
import type {Accessor} from './types.js';

export interface CreateListCollectionOptions<T> extends CollectionOptions<T> {}

/**
 * Create a collection for `Select`, `Combobox`, or `Listbox`.
 * Pass an accessor when the items change so the collection stays in sync.
 * Use `itemToValue` for unique identifiers and `itemToString` for display labels.
 *
 * @example
 * ```ts
 * import {createListCollection} from 'ui-ingredients';
 *
 * const cities = createListCollection({
 *   items: [{id: 'tyo', name: 'Tokyo'}, {id: 'par', name: 'Paris'}],
 *   itemToValue: (city) => city.id,
 *   itemToString: (city) => city.name,
 * });
 *
 * cities.find('tyo')?.name; // 'Tokyo'
 * ```
 */
export function createListCollection<T>(
  options: CreateListCollectionOptions<T> | Accessor<CreateListCollectionOptions<T>>,
): ListCollection<T> {
  const collection = $derived(new ListCollection(isFunction(options) ? options() : options));
  return reflect(() => collection);
}

export type {ListCollection};
