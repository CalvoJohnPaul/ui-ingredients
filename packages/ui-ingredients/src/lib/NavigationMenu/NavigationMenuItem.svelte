<script lang="ts" module>
import type {ItemProps, ItemState} from '@zag-js/navigation-menu';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {
	getNavigationMenuContext,
	setNavigationMenuItemContext,
} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuItemProps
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
	value,
	disabled,
	...props
}: NavigationMenuItemProps = $props();
let menu = getNavigationMenuContext();
const item = () => ({value, disabled});
setNavigationMenuItemContext(item);
const state = () => menu().getItemState(item());
let mergedProps = $derived(mergeProps(menu().getItemProps(item()), props));
</script>

{#if asChild}
	{@render asChild(() => mergedProps, state)}
{:else}
	<li bind:this={ref} {...mergedProps}>{@render children?.(state)}</li>
{/if}
