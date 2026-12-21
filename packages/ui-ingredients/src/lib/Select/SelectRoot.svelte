<!--
@component
Opens a list of options and submits the selected value through a hidden select.

```svelte
<script lang="ts">
  import {Select, createListCollection} from 'ui-ingredients';
  const collection = createListCollection({items: ['Apple', 'Pear', 'Lime']});
</script>

<Select.Root {collection} name="fruit">
  <Select.Label>Fruit</Select.Label>
  <Select.Control>
    <Select.Trigger><Select.ValueText placeholder="Choose fruit" /></Select.Trigger>
  </Select.Control>
  <Select.HiddenSelect>
    {#each collection.items as item}
      <option value={item}>{item}</option>
    {/each}
  </Select.HiddenSelect>
  <Select.Positioner>
    <Select.Content>
      {#each collection.items as item}
        <Select.Item {item}><Select.ItemText>{item}</Select.ItemText></Select.Item>
      {/each}
    </Select.Content>
  </Select.Positioner>
</Select.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {
	createPresence,
	type PresenceStrategyProps,
} from '../Presence/createPresence.svelte.js';
import {setPresenceContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateSelectProps,
	type CreateSelectReturn,
	createSelect,
} from './createSelect.svelte.js';
import {setSelectContext} from './SelectContext.svelte.js';

export interface SelectProps
	extends Merge<
			HtmlIngredientProps<'div', HTMLDivElement, CreateSelectReturn>,
			SetOptional<CreateSelectProps, 'id'>
		>,
		PresenceStrategyProps {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: SelectProps = $props();

let createSelectPropKeys = defineKeyset<CreateSelectProps>()([
	'collection',
	'ids',
	'name',
	'form',
	'autoComplete',
	'disabled',
	'invalid',
	'readOnly',
	'required',
	'closeOnSelect',
	'onSelect',
	'onHighlightChange',
	'onValueChange',
	'onOpenChange',
	'positioning',
	'value',
	'defaultValue',
	'highlightedValue',
	'defaultHighlightedValue',
	'loopFocus',
	'multiple',
	'open',
	'defaultOpen',
	'scrollToIndexFn',
	'composite',
	'deselectable',
	'id',
	'onPointerDownOutside',
	'onFocusOutside',
	'onInteractOutside',
	'translations',
]);

let [createSelectProps, selectProps] = $derived(
	splitProps(props, createSelectPropKeys),
);

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, localProps] = $derived(
	splitProps(selectProps, presenceStrategyPropKeys),
);

let id = $props.id();
let select = createSelect(() => ({id, ...createSelectProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: select().open,
}));

let mergedProps = $derived(mergeProps(select().getRootProps(), localProps));

setSelectContext(select);
setPresenceContext(presence);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, select)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(select)}</div>
{/if}
