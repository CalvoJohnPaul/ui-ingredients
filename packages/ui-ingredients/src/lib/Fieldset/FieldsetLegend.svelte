<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import {createAttachmentKey} from 'svelte/attachments';
import type {HtmlIngredientProps} from '../types.js';
import {
	getFieldsetContext,
	getLegendDisabledContext,
	setFieldsetContext,
} from './FieldsetContext.svelte.js';

export interface FieldsetLegendProps
	extends HtmlIngredientProps<'legend', HTMLLegendElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: FieldsetLegendProps = $props();

let fieldset = getFieldsetContext();
const legendDisabled = getLegendDisabledContext();
let legend = $state<Element | null>(null);
const attachment = createAttachmentKey();
function attachLegend(node: Element) {
	legend = node;
	return () => {
		legend = null;
	};
}
if (fieldset && legendDisabled) {
	setFieldsetContext(() => ({
		...fieldset(),
		disabled: legendDisabled(legend),
	}));
}
let mergedProps = $derived(
	mergeProps(fieldset?.().getLegendProps() ?? {}, props, {
		[attachment]: attachLegend,
	}),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<legend bind:this={ref} {...mergedProps}>{@render children?.()}</legend>
{/if}
