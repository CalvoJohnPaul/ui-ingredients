<script lang="ts" module>
import type {ViewportProps} from '@zag-js/navigation-menu';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import {createPresence} from '../Presence/createPresence.svelte.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	getNavigationMenuContext,
	setViewportValue,
} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuViewportProps
	extends Merge<HtmlIngredientProps<'div', HTMLDivElement>, ViewportProps> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	align,
	...props
}: NavigationMenuViewportProps = $props();
let menu = getNavigationMenuContext();
// Clicking the active trigger clears Zag's value before the viewport finishes exiting.
let lastValue = $state<string | null>(null);
$effect.pre(() => {
	const {open, value} = menu();
	if (open) lastValue = value;
});
const presence = createPresence(() => ({
	present: menu().open,
	onExitComplete: () => {
		lastValue = null;
	},
}));
setViewportValue(() => menu().value || lastValue);
let mergedProps = $derived(
	mergeProps(
		menu().getViewportProps({align}),
		presence().getPresenceProps(),
		props,
	),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
