<!--
@component
Captures freehand strokes. Render completed paths alongside the active stroke.

```svelte
<script lang="ts">
  import {SignaturePad} from 'ui-ingredients';
</script>

<SignaturePad.Root>
  {#snippet children(api)}
    <SignaturePad.Label>Signature</SignaturePad.Label>
    <SignaturePad.Control style="width:320px;height:160px">
      <SignaturePad.Segment>
        {#each api().paths as path}
          <SignaturePad.SegmentPath {path} />
        {/each}
        <SignaturePad.CurrentSegmentPath />
      </SignaturePad.Segment>
      <SignaturePad.ClearTrigger>Clear</SignaturePad.ClearTrigger>
    </SignaturePad.Control>
  {/snippet}
</SignaturePad.Root>
```
-->
<script lang="ts" module>
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateSignaturePadProps,
	type CreateSignaturePadReturn,
	createSignaturePad,
} from './createSignaturePad.svelte.js';

export interface SignaturePadProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateSignaturePadReturn>,
		SetOptional<CreateSignaturePadProps, 'id'>
	> {}
</script>

<script lang="ts">
import {mergeProps} from '@zag-js/svelte';
import {splitProps} from '../splitProps.js';
import {setSignaturePadContext} from './SignaturePadContext.svelte.js';

let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: SignaturePadProps = $props();

let createSignaturePadPropKeys = defineKeyset<CreateSignaturePadProps>()([
	'ids',
	'translations',
	'onDraw',
	'onDrawEnd',
	'drawing',
	'disabled',
	'invalid',
	'required',
	'readOnly',
	'name',
	'defaultPaths',
	'paths',
	'id',
]);

let [createSignaturePadProps, localProps] = $derived(
	splitProps(props, createSignaturePadPropKeys),
);

let id = $props.id();
let signaturePad = createSignaturePad(() => ({id, ...createSignaturePadProps}));
let mergedProps = $derived(
	mergeProps(signaturePad().getRootProps(), localProps),
);

setSignaturePadContext(signaturePad);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, signaturePad)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(signaturePad)}</div>
{/if}
