<script lang="ts" module>
import type {SegmentProps} from '@zag-js/date-input';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getDateInputContext} from './DateInputContext.svelte.js';
export interface DateInputSegmentProps
	extends Merge<HtmlIngredientProps<'span', HTMLSpanElement>, SegmentProps> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	segment,
	index,
	...props
}: DateInputSegmentProps = $props();
let dateInput = getDateInputContext();
let mergedProps = $derived(
	mergeProps(dateInput().getSegmentProps({segment, index}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<span bind:this={ref} {...mergedProps}
		>{#if children}
			{@render children()}
		{:else}
			{segment.text}
		{/if}</span
	>
{/if}
