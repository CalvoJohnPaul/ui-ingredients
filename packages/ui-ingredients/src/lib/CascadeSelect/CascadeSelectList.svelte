<script lang="ts" module>
import type {IndexPath} from '@zag-js/cascade-select';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getCascadeSelectContext} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectListProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement>,
		{indexPath?: IndexPath}
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	indexPath = [],
	...props
}: CascadeSelectListProps = $props();
let cascadeSelect = getCascadeSelectContext();
let collection = $derived(cascadeSelect().collection);
let itemProps = $derived({
	item: collection.at(indexPath),
	indexPath,
	value: collection.getValuePath(indexPath),
});
let mergedProps = $derived(
	mergeProps(cascadeSelect().getListProps(itemProps), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
