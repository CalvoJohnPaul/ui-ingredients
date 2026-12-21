<script lang="ts" module>
import type {LinkProps} from '@zag-js/navigation-menu';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {
	getNavigationMenuContext,
	getNavigationMenuItemContext,
} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuLinkProps
	extends Merge<
		HtmlIngredientProps<'a', HTMLAnchorElement>,
		Omit<LinkProps, 'value'> & {value?: string}
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	value,
	current,
	onSelect,
	closeOnClick,
	...props
}: NavigationMenuLinkProps = $props();
let menu = getNavigationMenuContext();
const item = getNavigationMenuItemContext();
const itemValue = $derived.by(() => {
	const key = value ?? item?.().value;
	if (key == null)
		throw new Error(
			'NavigationMenu.Link requires a value outside NavigationMenu.Item',
		);
	return key;
});
let mergedProps = $derived(
	mergeProps(
		menu().getLinkProps({value: itemValue, current, onSelect, closeOnClick}),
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
