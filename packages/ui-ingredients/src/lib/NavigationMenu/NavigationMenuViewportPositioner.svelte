<script lang="ts" module>
import type {ViewportProps} from '@zag-js/navigation-menu';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getNavigationMenuContext} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuViewportPositionerProps
	extends Merge<HtmlIngredientProps<'div', HTMLDivElement>, ViewportProps> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	align,
	...props
}: NavigationMenuViewportPositionerProps = $props();
let menu = getNavigationMenuContext();
let mergedProps = $derived(
	mergeProps(menu().getViewportPositionerProps({align}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
