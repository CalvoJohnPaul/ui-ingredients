<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getCascadeSelectContext} from './CascadeSelectContext.svelte.js';

export interface CascadeSelectValueTextProps
	extends HtmlIngredientProps<'span', HTMLSpanElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	placeholder,
	...props
}: CascadeSelectValueTextProps = $props();

let cascadeSelect = getCascadeSelectContext();
let mergedProps = $derived(
	mergeProps(cascadeSelect().getValueTextProps(), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<span bind:this={ref} {...mergedProps}>
		{#if children}
			{@render children?.()}
		{:else if cascadeSelect().value.length}
			{cascadeSelect().valueAsString}
		{:else}
			{placeholder}
		{/if}
	</span>
{/if}
