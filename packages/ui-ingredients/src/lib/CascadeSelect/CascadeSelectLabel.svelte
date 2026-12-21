<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getCascadeSelectContext} from './CascadeSelectContext.svelte.js';
export interface CascadeSelectLabelProps
	extends HtmlIngredientProps<'label', HTMLLabelElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CascadeSelectLabelProps = $props();
let cascadeSelect = getCascadeSelectContext();
let mergedProps = $derived(mergeProps(cascadeSelect().getLabelProps(), props));
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<label bind:this={ref} {...mergedProps}>{@render children?.()}</label>
{/if}
