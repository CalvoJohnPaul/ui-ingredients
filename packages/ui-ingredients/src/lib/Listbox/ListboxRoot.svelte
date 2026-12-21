<!--
@component
Displays a collection of options for keyboard or pointer selection.

```svelte
<script lang="ts">
  import {Listbox, createListCollection} from 'ui-ingredients';
  const collection = createListCollection({items: ['Apple', 'Pear', 'Lime']});
</script>

<Listbox.Root {collection}>
  <Listbox.Label>Fruit</Listbox.Label>
  <Listbox.Content>
    {#each collection.items as item}
      <Listbox.Item {item}>
        <Listbox.ItemText>{item}</Listbox.ItemText>
        <Listbox.ItemIndicator>✓</Listbox.ItemIndicator>
      </Listbox.Item>
    {/each}
  </Listbox.Content>
</Listbox.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateListboxProps,
	type CreateListboxReturn,
	createListbox,
} from './createListbox.svelte.js';
import {setListboxContext} from './ListboxContext.svelte.js';

export interface ListboxProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateListboxReturn>,
		SetOptional<CreateListboxProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: ListboxProps = $props();

let createListboxPropKeys = defineKeyset<CreateListboxProps>()([
	'orientation',
	'collection',
	'ids',
	'disabled',
	'disallowSelectAll',
	'onHighlightChange',
	'onValueChange',
	'value',
	'defaultValue',
	'highlightedValue',
	'defaultHighlightedValue',
	'loopFocus',
	'selectionMode',
	'scrollToIndexFn',
	'selectOnHighlight',
	'deselectable',
	'typeahead',
	'onSelect',
	'id',
]);

let [createListboxProps, localProps] = $derived(
	splitProps(props, createListboxPropKeys),
);

let id = $props.id();
let listbox = createListbox(() => ({id, ...createListboxProps}));
let mergedProps = $derived(mergeProps(listbox().getRootProps(), localProps));

setListboxContext(listbox);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, listbox)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(listbox)}</div>
{/if}
