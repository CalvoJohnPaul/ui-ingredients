<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import {
	createPresence,
	type PresenceStrategyProps,
} from '../Presence/createPresence.svelte.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	getNavigationMenuContext,
	getNavigationMenuItemContext,
	getViewportValue,
	setNavigationMenuItemContext,
} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuContentProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement>,
		{value?: string} & PresenceStrategyProps
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	value,
	lazyMount,
	keepMounted,
	animateOnMount,
	onExitComplete,
	...props
}: NavigationMenuContentProps = $props();
let menu = getNavigationMenuContext();
const item = getNavigationMenuItemContext();
const itemValue = $derived.by(() => {
	const key = value ?? item?.().value;
	if (key == null)
		throw new Error(
			'NavigationMenu.Content requires a value outside NavigationMenu.Item',
		);
	return key;
});
setNavigationMenuItemContext(() => ({value: itemValue}));
const contentProps = $derived(menu().getContentProps({value: itemValue}));
const viewportValue = getViewportValue();
const presence = createPresence(() => ({
	present: viewportValue ? viewportValue() === itemValue : !contentProps.hidden,
	lazyMount,
	keepMounted,
	animateOnMount,
	onExitComplete,
}));
let mergedProps = $derived(
	mergeProps(contentProps, presence().getPresenceProps(), props),
);
</script>

{#if presence().mounted}
	{#if asChild}
		{@render asChild(() => mergedProps)}
	{:else}
		<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
	{/if}
{/if}
