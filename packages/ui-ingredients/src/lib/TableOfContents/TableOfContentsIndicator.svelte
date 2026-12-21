<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getTableOfContentsContext} from './TableOfContentsContext.svelte.js';
export interface TableOfContentsIndicatorProps
	extends HtmlIngredientProps<'span', HTMLSpanElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: TableOfContentsIndicatorProps = $props();
let tableOfContents = getTableOfContentsContext();
let mergedProps = $derived(
	mergeProps(tableOfContents().getIndicatorProps(), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<span bind:this={ref} {...mergedProps}>{@render children?.()}</span>
{/if}
