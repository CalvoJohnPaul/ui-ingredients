<!--
@component
Provides a scrollable viewport and a custom scrollbar. Constrain the viewport height for vertical scrolling.

```svelte
<script lang="ts">
  import {ScrollArea} from 'ui-ingredients';
</script>

<ScrollArea.Root style="height: 10rem">
  <ScrollArea.Viewport style="height: 100%">
    <ScrollArea.Content>
      {#each Array.from({length: 40}) as _, index}
        <p>Line {index + 1}</p>
      {/each}
    </ScrollArea.Content>
  </ScrollArea.Viewport>
  <ScrollArea.Scrollbar orientation="vertical"><ScrollArea.Thumb /></ScrollArea.Scrollbar>
</ScrollArea.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateScrollAreaProps,
	type CreateScrollAreaReturn,
	createScrollArea,
} from './createScrollArea.svelte.js';
import {setScrollAreaContext} from './ScrollAreaContext.svelte.js';

export interface ScrollAreaRootProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateScrollAreaReturn>,
		SetOptional<CreateScrollAreaProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	children,
	asChild,
	...props
}: ScrollAreaRootProps = $props();

let createScrollAreaPropKeys = defineKeyset<CreateScrollAreaProps>()([
	'id',
	'ids',
]);

let [createScrollAreaProps, localProps] = $derived(
	splitProps(props, createScrollAreaPropKeys),
);

let id = $props.id();
let scrollArea = createScrollArea(() => ({id, ...createScrollAreaProps}));
let mergedProps = $derived(mergeProps(scrollArea().getRootProps(), localProps));

setScrollAreaContext(scrollArea);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, scrollArea)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(scrollArea)}</div>
{/if}
