<script lang="ts" module>
import type {SegmentGroupProps} from '@zag-js/date-input';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getDateInputContext} from './DateInputContext.svelte.js';
export interface DateInputSegmentGroupProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement>,
		SegmentGroupProps
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	index,
	...props
}: DateInputSegmentGroupProps = $props();
let dateInput = getDateInputContext();
let mergedProps = $derived(
	mergeProps(dateInput().getSegmentGroupProps({index}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
