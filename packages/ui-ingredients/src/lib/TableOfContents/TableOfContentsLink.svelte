<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {
	getTableOfContentsContext,
	getTableOfContentsItemPropsContext,
} from './TableOfContentsContext.svelte.js';
export interface TableOfContentsLinkProps
	extends HtmlIngredientProps<'a', HTMLAnchorElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: TableOfContentsLinkProps = $props();
let tableOfContents = getTableOfContentsContext();
let itemProps = getTableOfContentsItemPropsContext();
let mergedProps = $derived(
	mergeProps(
		tableOfContents().getLinkProps(itemProps()),
		{href: `#${itemProps().item.value}`},
		props,
	),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<a href={mergedProps.href} bind:this={ref} {...mergedProps}
		>{@render children?.()}</a
	>
{/if}
