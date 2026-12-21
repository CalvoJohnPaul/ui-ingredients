<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {
	getCascadeSelectContext,
	getCascadeSelectItemPropsContext,
} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectItemTextProps
	extends HtmlIngredientProps<'span', HTMLSpanElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CascadeSelectItemTextProps = $props();
let cascadeSelect = getCascadeSelectContext();
let itemProps = getCascadeSelectItemPropsContext();
let mergedProps = $derived(
	mergeProps(cascadeSelect().getItemTextProps(itemProps()), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<span bind:this={ref} {...mergedProps}
		>{#if children}
			{@render children()}
		{:else}
			{cascadeSelect().collection.stringifyNode(itemProps().item)}
		{/if}</span
	>
{/if}
