<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {
	getNavigationMenuContext,
	getNavigationMenuItemContext,
} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuTriggerProps
	extends HtmlIngredientProps<'button', HTMLButtonElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: NavigationMenuTriggerProps = $props();
let menu = getNavigationMenuContext();
const item = getNavigationMenuItemContext();
if (!item)
	throw new Error('NavigationMenu.Trigger requires NavigationMenu.Item');
let mergedProps = $derived(mergeProps(menu().getTriggerProps(item()), props));
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<button type="button" bind:this={ref} {...mergedProps}>
		{@render children?.()}
	</button>
{/if}
{#if menu().isViewportRendered}
	<!-- The proxy is a tab stop that forwards focus to the shared viewport. -->
	<span {...menu().getTriggerProxyProps(item())} aria-hidden={undefined}></span>
	<span {...menu().getViewportProxyProps(item())}></span>
{/if}
