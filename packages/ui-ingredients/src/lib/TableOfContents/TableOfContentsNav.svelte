<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getTableOfContentsContext} from './TableOfContentsContext.svelte.js';
export interface TableOfContentsNavProps
	extends HtmlIngredientProps<'nav', HTMLElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: TableOfContentsNavProps = $props();
let tableOfContents = getTableOfContentsContext();
let mergedProps = $derived(mergeProps(tableOfContents().getNavProps(), props));
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<nav bind:this={ref} {...mergedProps}>{@render children?.()}</nav>
{/if}
