<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {
	getCascadeSelectContext,
	getCascadeSelectItemPropsContext,
} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectItemIndicatorProps
	extends HtmlIngredientProps<'span', HTMLSpanElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CascadeSelectItemIndicatorProps = $props();
let cascadeSelect = getCascadeSelectContext();
let itemProps = getCascadeSelectItemPropsContext();
let mergedProps = $derived(
	mergeProps(cascadeSelect().getItemIndicatorProps(itemProps()), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<span bind:this={ref} {...mergedProps}>{@render children?.()}</span>
{/if}
