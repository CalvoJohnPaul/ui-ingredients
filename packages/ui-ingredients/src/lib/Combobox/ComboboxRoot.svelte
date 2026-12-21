<!--
@component
Filters suggestions as the user types and lets them choose a value.

```svelte
<script lang="ts">
  import {Combobox, createListCollection} from 'ui-ingredients';
  let query = $state('');
  const fruits = ['Apple', 'Pear', 'Lime'];
  const collection = createListCollection(() => ({
    items: fruits.filter(fruit => fruit.toLowerCase().includes(query.toLowerCase())),
  }));
</script>

<Combobox.Root {collection} onInputValueChange={({inputValue}) => query = inputValue}>
  <Combobox.Label>Fruit</Combobox.Label>
  <Combobox.Control>
    <Combobox.Input />
    <Combobox.Trigger>⌄</Combobox.Trigger>
  </Combobox.Control>
  <Combobox.Positioner>
    <Combobox.Content>
      {#each collection.items as item}
        <Combobox.Item {item}><Combobox.ItemText>{item}</Combobox.ItemText></Combobox.Item>
      {/each}
    </Combobox.Content>
  </Combobox.Positioner>
</Combobox.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import type {PresenceStrategyProps} from '../Presence/createPresence.svelte.js';
import {createPresence} from '../Presence/createPresence.svelte.js';
import {setPresenceContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {setComboboxContext} from './ComboboxContext.svelte.js';
import type {
	CreateComboboxProps,
	CreateComboboxReturn,
} from './createCombobox.svelte.js';
import {createCombobox} from './createCombobox.svelte.js';

export interface ComboboxProps
	extends Merge<
			HtmlIngredientProps<'div', HTMLDivElement, CreateComboboxReturn>,
			SetOptional<CreateComboboxProps, 'id'>
		>,
		PresenceStrategyProps {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: ComboboxProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, comboboxProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let createComboboxPropKeys = defineKeyset<CreateComboboxProps>()([
	'id',
	'placeholder',
	'open',
	'defaultOpen',
	'ids',
	'inputValue',
	'defaultInputValue',
	'name',
	'form',
	'disabled',
	'loading',
	'readOnly',
	'invalid',
	'required',
	'defaultHighlightedValue',
	'highlightedValue',
	'value',
	'defaultValue',
	'inputBehavior',
	'selectionBehavior',
	'autoFocus',
	'openOnClick',
	'openOnChange',
	'allowCustomValue',
	'alwaysSubmitOnEnter',
	'loopFocus',
	'positioning',
	'onInputValueChange',
	'onValueChange',
	'onHighlightChange',
	'onSelect',
	'onOpenChange',
	'translations',
	'collection',
	'multiple',
	'closeOnSelect',
	'openOnKeyPress',
	'scrollToIndexFn',
	'composite',
	'disableLayer',
	'navigate',
	'onPointerDownOutside',
	'onFocusOutside',
	'onInteractOutside',
]);

let [createComboboxProps, localProps] = $derived(
	splitProps(comboboxProps, createComboboxPropKeys),
);

let id = $props.id();
let combobox = createCombobox(() => ({id, ...createComboboxProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: combobox().open,
}));

let mergedProps = $derived(mergeProps(combobox().getRootProps(), localProps));

setComboboxContext(combobox);
setPresenceContext(presence);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, combobox)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(combobox)}</div>
{/if}
