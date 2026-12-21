<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import {createPresence} from '../Presence/createPresence.svelte.js';
import type {HtmlIngredientProps} from '../types.js';
import {getFieldsetContext} from './FieldsetContext.svelte.js';

export interface FieldsetErrorTextProps
	extends HtmlIngredientProps<'span', HTMLSpanElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: FieldsetErrorTextProps = $props();

let fieldset = getFieldsetContext();
let presence = createPresence(() => ({
	present: fieldset?.().invalid ?? true,
	lazyMount: true,
	keepMounted: false,
}));

let mergedProps = $derived(
	mergeProps(
		fieldset?.().getErrorTextProps() ?? {},
		presence().getPresenceProps(),
		props,
	),
);
</script>

{#if presence().mounted}
	{#if asChild}
		{@render asChild(() => mergedProps)}
	{:else}
		<span bind:this={ref} {...mergedProps}>{@render children?.()}</span>
	{/if}
{/if}
