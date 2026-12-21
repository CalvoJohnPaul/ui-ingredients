<!--
@component
Divides a layout into resizable panels. Pair adjacent panel IDs in the resize trigger.

```svelte
<script lang="ts">
  import {Splitter} from 'ui-ingredients';
</script>

<Splitter.Root
  panels={[
    {id: 'left', minSize: 25},
    {id: 'right', minSize: 25},
  ]}
  defaultSize={[50, 50]}
  keyboardResizeBy={5}
>
  <Splitter.Panel id="left">List</Splitter.Panel>
  <Splitter.ResizeTrigger id="left:right" />
  <Splitter.Panel id="right">Details</Splitter.Panel>
</Splitter.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateSplitterProps,
	type CreateSplitterReturn,
	createSplitter,
} from './createSplitter.svelte.js';
import {setSplitterContext} from './SplitterContext.svelte.js';

export interface SplitterProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateSplitterReturn>,
		SetOptional<CreateSplitterProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: SplitterProps = $props();

let createSplitterPropKeys = defineKeyset<CreateSplitterProps>()([
	'id',
	'orientation',
	'size',
	'defaultSize',
	'panels',
	'registry',
	'onResize',
	'onResizeStart',
	'onResizeEnd',
	'ids',
	'keyboardResizeBy',
	'nonce',
	'onCollapse',
	'onExpand',
]);

let [createSplitterProps, localProps] = $derived(
	splitProps(props, createSplitterPropKeys),
);

let id = $props.id();
let splitter = createSplitter(() => ({id, ...createSplitterProps}));
let mergedProps = $derived(mergeProps(splitter().getRootProps(), localProps));

setSplitterContext(splitter);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, splitter)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(splitter)}</div>
{/if}
