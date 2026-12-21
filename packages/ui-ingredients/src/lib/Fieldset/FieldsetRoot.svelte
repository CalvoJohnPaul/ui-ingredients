<!--
@component
Groups related controls under one legend. Disabling the group disables its controls.

```svelte
<script lang="ts">
  import {Fieldset} from 'ui-ingredients';
  let locked = $state(false);
</script>

<Fieldset.Root disabled={locked}>
  <Fieldset.Legend>Delivery address</Fieldset.Legend>
  <label>Street <input name="street" /></label>
  <label>City <input name="city" /></label>
  <Fieldset.HelperText>Enter a street address.</Fieldset.HelperText>
</Fieldset.Root>
<label><input type="checkbox" bind:checked={locked} /> Use saved address</label>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import type {
	CreateFieldsetProps,
	CreateFieldsetReturn,
} from './createFieldset.svelte.js';
import {createFieldset} from './createFieldset.svelte.js';
import {setFieldsetContext} from './FieldsetContext.svelte.js';

export interface FieldsetProps
	extends Merge<
		HtmlIngredientProps<'fieldset', HTMLFieldSetElement, CreateFieldsetReturn>,
		SetOptional<CreateFieldsetProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: FieldsetProps = $props();

let createFieldsetPropKeys = defineKeyset<CreateFieldsetProps>()([
	'id',
	'ids',
	'invalid',
	'disabled',
]);

let [createFieldsetProps, localProps] = $derived(
	splitProps(props, createFieldsetPropKeys),
);

let id = $props.id();
let fieldset = createFieldset(() => ({id, ...createFieldsetProps}));
let mergedProps = $derived(mergeProps(fieldset().getRootProps(), localProps));

setFieldsetContext(fieldset);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, fieldset)}
{:else}
	<fieldset bind:this={ref} {...mergedProps}>
		{@render children?.(fieldset)}
	</fieldset>
{/if}
