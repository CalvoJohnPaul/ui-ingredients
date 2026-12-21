<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getTableOfContentsContext} from './TableOfContentsContext.svelte.js';
export interface TableOfContentsTitleProps
	extends HtmlIngredientProps<'h2', HTMLHeadingElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: TableOfContentsTitleProps = $props();
let tableOfContents = getTableOfContentsContext();
let mergedProps = $derived(
	mergeProps(tableOfContents().getTitleProps(), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<h2 bind:this={ref} {...mergedProps}>{@render children?.()}</h2>
{/if}
