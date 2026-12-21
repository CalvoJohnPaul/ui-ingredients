import {TreeCollection, type TreeCollectionOptions} from '@zag-js/collection';
import {reflect} from '@zag-js/svelte';
import {isFunction} from 'es-toolkit';
import type {Accessor} from './types.js';

export interface CreateTreeCollectionOptions<T> extends TreeCollectionOptions<T> {}

/**
 * Create a hierarchy for `TreeView` or `CascadeSelect` from a root node.
 * Index paths start at the root's children and use zero-based positions.
 * Pass an accessor when the tree changes reactively.
 *
 * @example
 * ```ts
 * import {createTreeCollection} from 'ui-ingredients';
 *
 * const places = createTreeCollection({
 *   rootNode: {
 *     value: 'World',
 *     children: [{value: 'Japan', children: [{value: 'Tokyo'}, {value: 'Osaka'}]}],
 *   },
 * });
 *
 * places.getIndexPath(['Japan', 'Osaka']); // [0, 1]
 * places.at([0, 1])?.value; // 'Osaka'
 * ```
 */
export function createTreeCollection<T>(
  options: CreateTreeCollectionOptions<T> | Accessor<CreateTreeCollectionOptions<T>>,
): TreeCollection<T> {
  const collection = $derived(new TreeCollection(isFunction(options) ? options() : options));
  return reflect(() => collection);
}

export type {TreeCollection};
