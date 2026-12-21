<!--
@component
Collects a fixed number of digits and submits them as one value.

```svelte
<script lang="ts">
  import {PinInput} from 'ui-ingredients';
</script>

<PinInput.Root count={4} type="numeric" name="code">
  <PinInput.Label>Verification code</PinInput.Label>
  <PinInput.HiddenInput />
  <PinInput.Control>
    {#each [0, 1, 2, 3] as index}
      <PinInput.Input {index} />
    {/each}
  </PinInput.Control>
</PinInput.Root>
```
-->
<script lang="ts" module>
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import type {HtmlIngredientProps} from '../types.js';
import type {
	CreatePinInputProps,
	CreatePinInputReturn,
} from './createPinInput.svelte.js';
import {createPinInputContext} from './createPinInput.svelte.js';
import {setPinInputContext} from './PinInputContext.svelte.js';

export interface PinInputProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreatePinInputReturn>,
		SetOptional<CreatePinInputProps, 'id'>
	> {}
</script>

<script lang="ts">
import {mergeProps} from '@zag-js/svelte';
import {splitProps} from '../splitProps.js';

let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: PinInputProps = $props();

let createPinInputPropKeys = defineKeyset<CreatePinInputProps>()([
	'autoFocus',
	'autoSubmit',
	'blurOnComplete',
	'count',
	'defaultValue',
	'disabled',
	'form',
	'id',
	'ids',
	'invalid',
	'mask',
	'name',
	'onValueChange',
	'onValueComplete',
	'onValueInvalid',
	'otp',
	'pattern',
	'placeholder',
	'readOnly',
	'required',
	'sanitizeValue',
	'selectOnFocus',
	'translations',
	'type',
	'value',
]);

let [createPinInputProps, localProps] = $derived(
	splitProps(props, createPinInputPropKeys),
);

let id = $props.id();
let pinInput = createPinInputContext(() => ({id, ...createPinInputProps}));
let mergedProps = $derived(mergeProps(pinInput().getRootProps(), localProps));

setPinInputContext(pinInput);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, pinInput)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(pinInput)}</div>
{/if}
