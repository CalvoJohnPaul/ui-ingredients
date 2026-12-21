<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getTableOfContentsContext} from './TableOfContentsContext.svelte.js';
export interface TableOfContentsListProps
	extends HtmlIngredientProps<'ol', HTMLOListElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: TableOfContentsListProps = $props();
let tableOfContents = getTableOfContentsContext();
let mergedProps = $derived(mergeProps(tableOfContents().getListProps(), props));
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<ol bind:this={ref} {...mergedProps}>
		{@render children?.()}
	</ol>
{/if}
