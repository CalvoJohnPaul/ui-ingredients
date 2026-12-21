<!--
@component
Lets users select one option from a group of radio buttons.

```svelte
<script lang="ts">
  import {RadioGroup} from 'ui-ingredients';
</script>

<RadioGroup.Root name="size" defaultValue="Small" orientation="horizontal">
  <RadioGroup.Label>Size</RadioGroup.Label>
  {#each ['Small', 'Medium', 'Large'] as value}
    <RadioGroup.Item {value}>
      <RadioGroup.ItemHiddenInput />
      <RadioGroup.ItemControl />
      <RadioGroup.ItemText>{value}</RadioGroup.ItemText>
    </RadioGroup.Item>
  {/each}
</RadioGroup.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateRadioGroupProps,
	type CreateRadioGroupReturn,
	createRadioGroup,
} from './createRadioGroup.svelte.js';
import {setRadioGroupContext} from './RadioGroupContext.svelte.js';

export interface RadioGroupProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateRadioGroupReturn>,
		SetOptional<CreateRadioGroupProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: RadioGroupProps = $props();

let createRadioGroupPropKeys = defineKeyset<CreateRadioGroupProps>()([
	'ids',
	'value',
	'defaultValue',
	'name',
	'form',
	'disabled',
	'invalid',
	'required',
	'readOnly',
	'onValueChange',
	'orientation',
	'id',
]);

let [createRadioGroupProps, localProps] = $derived(
	splitProps(props, createRadioGroupPropKeys),
);

let id = $props.id();
let radioGroup = createRadioGroup(() => ({id, ...createRadioGroupProps}));
let mergedProps = $derived(mergeProps(radioGroup().getRootProps(), localProps));

setRadioGroupContext(radioGroup);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, radioGroup)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(radioGroup)}</div>
{/if}
