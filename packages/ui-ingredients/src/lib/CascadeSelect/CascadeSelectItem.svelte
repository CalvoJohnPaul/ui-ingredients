<script lang="ts" module>
import type {IndexPath, ItemState} from '@zag-js/cascade-select';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {
	getCascadeSelectContext,
	setCascadeSelectItemPropsContext,
} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectItemProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, ItemState>,
		{indexPath: IndexPath}
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	indexPath,
	...props
}: CascadeSelectItemProps = $props();
let cascadeSelect = getCascadeSelectContext();
let collection = $derived(cascadeSelect().collection);
let itemProps = $derived({
	item: collection.at(indexPath),
	indexPath,
	value: collection.getValuePath(indexPath),
});
setCascadeSelectItemPropsContext(() => itemProps);
let itemState = () => cascadeSelect().getItemState(itemProps);
let mergedProps = $derived(
	mergeProps(cascadeSelect().getItemProps(itemProps), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, itemState)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(itemState)}</div>
{/if}
