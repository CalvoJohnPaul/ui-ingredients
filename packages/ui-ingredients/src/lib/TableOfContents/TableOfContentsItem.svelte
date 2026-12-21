<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {ItemProps, ItemState} from '@zag-js/toc';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {
	getTableOfContentsContext,
	setTableOfContentsItemPropsContext,
} from './TableOfContentsContext.svelte.js';
export interface TableOfContentsItemProps
	extends Merge<
		HtmlIngredientProps<'li', HTMLLIElement, ItemState>,
		ItemProps
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	item,
	...props
}: TableOfContentsItemProps = $props();
let tableOfContents = getTableOfContentsContext();
setTableOfContentsItemPropsContext(() => ({item}));
let itemState = () => tableOfContents().getItemState({item});
let mergedProps = $derived(
	mergeProps(tableOfContents().getItemProps({item}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, itemState)}
{:else}
	<li bind:this={ref} {...mergedProps}>{@render children?.(itemState)}</li>
{/if}
