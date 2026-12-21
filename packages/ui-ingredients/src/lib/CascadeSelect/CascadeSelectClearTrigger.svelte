<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getCascadeSelectContext} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectClearTriggerProps
	extends HtmlIngredientProps<'button', HTMLButtonElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CascadeSelectClearTriggerProps = $props();
let cascadeSelect = getCascadeSelectContext();
let mergedProps = $derived(
	mergeProps(cascadeSelect().getClearTriggerProps(), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<button type="button" bind:this={ref} {...mergedProps}>
		{@render children?.()}
	</button>
{/if}
