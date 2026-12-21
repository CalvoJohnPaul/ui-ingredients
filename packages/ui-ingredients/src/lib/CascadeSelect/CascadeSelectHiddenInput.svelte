<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getCascadeSelectContext} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectHiddenInputProps
	extends HtmlIngredientProps<'input', HTMLInputElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	...props
}: CascadeSelectHiddenInputProps = $props();
let cascadeSelect = getCascadeSelectContext();
let mergedProps = $derived(
	mergeProps(cascadeSelect().getHiddenInputProps(), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<input bind:this={ref} {...mergedProps}>
{/if}
