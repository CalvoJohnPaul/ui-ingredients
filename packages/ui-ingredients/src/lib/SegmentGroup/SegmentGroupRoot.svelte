<!--
@component
Presents mutually exclusive choices as adjacent segments.

```svelte
<script lang="ts">
  import {SegmentGroup} from 'ui-ingredients';
</script>

<SegmentGroup.Root name="size" defaultValue="Small" orientation="horizontal">
  <SegmentGroup.Label>Size</SegmentGroup.Label>
  {#each ['Small', 'Medium', 'Large'] as value}
    <SegmentGroup.Item {value}>
      <SegmentGroup.ItemHiddenInput />
      <SegmentGroup.ItemControl />
      <SegmentGroup.ItemText>{value}</SegmentGroup.ItemText>
    </SegmentGroup.Item>
  {/each}
</SegmentGroup.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateSegmentGroupProps,
	type CreateSegmentGroupReturn,
	createSegmentGroup,
} from './createSegmentGroup.svelte.js';
import {setSegmentGroupContext} from './SegmentGroupContext.svelte.js';

export interface SegmentGroupProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateSegmentGroupReturn>,
		SetOptional<CreateSegmentGroupProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: SegmentGroupProps = $props();

let createSegmentGroupPropKeys = defineKeyset<CreateSegmentGroupProps>()([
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

let [createSegmentGroupProps, localProps] = $derived(
	splitProps(props, createSegmentGroupPropKeys),
);

let id = $props.id();
let segmentGroup = createSegmentGroup(() => ({id, ...createSegmentGroupProps}));
let mergedProps = $derived(
	mergeProps(segmentGroup().getRootProps(), localProps),
);

setSegmentGroupContext(segmentGroup);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, segmentGroup)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(segmentGroup)}</div>
{/if}
