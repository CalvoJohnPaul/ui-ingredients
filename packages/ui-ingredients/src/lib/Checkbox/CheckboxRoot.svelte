<!--
@component
Lets users opt in to a form value. Include `HiddenInput` for keyboard interaction and form submission.

```svelte
<script lang="ts">
  import {Checkbox} from 'ui-ingredients';
</script>

<Checkbox.Root name="updates">
  <Checkbox.Control>
    <Checkbox.Indicator>✓</Checkbox.Indicator>
  </Checkbox.Control>
  <Checkbox.Label>Email me updates</Checkbox.Label>
  <Checkbox.HiddenInput />
</Checkbox.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {setCheckboxContext} from './CheckboxContext.svelte.js';
import type {
	CreateCheckboxProps,
	CreateCheckboxReturn,
} from './createCheckbox.svelte.js';
import {createCheckbox} from './createCheckbox.svelte.js';

export interface CheckboxProps
	extends Merge<
		HtmlIngredientProps<'label', HTMLLabelElement, CreateCheckboxReturn>,
		SetOptional<CreateCheckboxProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CheckboxProps = $props();

let createCheckboxPropKeys = defineKeyset<CreateCheckboxProps>()([
	'form',
	'id',
	'ids',
	'disabled',
	'invalid',
	'required',
	'checked',
	'defaultChecked',
	'readOnly',
	'onCheckedChange',
	'name',
	'value',
]);

let [createCheckboxProps, localProps] = $derived(
	splitProps(props, createCheckboxPropKeys),
);

let id = $props.id();
let checkbox = createCheckbox(() => ({id, ...createCheckboxProps}));
let mergedProps = $derived(mergeProps(checkbox().getRootProps(), localProps));

setCheckboxContext(checkbox);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, checkbox)}
{:else}
	<label bind:this={ref} {...mergedProps}>
		{@render children?.(checkbox)}
	</label>
{/if}
