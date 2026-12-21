<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {
	getNavigationMenuContext,
	getNavigationMenuItemContext,
} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuItemIndicatorProps
	extends HtmlIngredientProps<'span', HTMLSpanElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: NavigationMenuItemIndicatorProps = $props();
let menu = getNavigationMenuContext();
const item = getNavigationMenuItemContext();
if (!item)
	throw new Error('NavigationMenu.ItemIndicator requires NavigationMenu.Item');
let mergedProps = $derived(
	mergeProps(menu().getItemIndicatorProps(item()), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<span bind:this={ref} {...mergedProps}>{@render children?.()}</span>
{/if}
