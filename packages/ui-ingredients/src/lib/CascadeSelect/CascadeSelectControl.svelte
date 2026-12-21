<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getCascadeSelectContext} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectControlProps
	extends HtmlIngredientProps<'div', HTMLDivElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CascadeSelectControlProps = $props();
let cascadeSelect = getCascadeSelectContext();
let mergedProps = $derived(
	mergeProps(cascadeSelect().getControlProps(), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
