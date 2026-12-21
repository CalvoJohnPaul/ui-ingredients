<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getNavigationMenuContext} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuListProps
	extends HtmlIngredientProps<'ul', HTMLUListElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: NavigationMenuListProps = $props();
let menu = getNavigationMenuContext();
let mergedProps = $derived(mergeProps(menu().getListProps(), props));
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<ul bind:this={ref} {...mergedProps}>
		{@render children?.()}
	</ul>
{/if}
