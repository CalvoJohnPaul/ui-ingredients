<script lang="ts" module>
import type {LabelProps} from '@zag-js/date-input';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getDateInputContext} from './DateInputContext.svelte.js';
export interface DateInputLabelProps
	extends Merge<HtmlIngredientProps<'label', HTMLLabelElement>, LabelProps> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	index,
	...props
}: DateInputLabelProps = $props();
let dateInput = getDateInputContext();
let mergedProps = $derived(
	mergeProps(dateInput().getLabelProps({index}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<label bind:this={ref} {...mergedProps}>{@render children?.()}</label>
{/if}
