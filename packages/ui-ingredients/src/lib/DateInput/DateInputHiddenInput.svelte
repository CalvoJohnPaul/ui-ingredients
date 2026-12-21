<script lang="ts" module>
import type {HiddenInputProps} from '@zag-js/date-input';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getDateInputContext} from './DateInputContext.svelte.js';
export interface DateInputHiddenInputProps
	extends Merge<
		HtmlIngredientProps<'input', HTMLInputElement>,
		HiddenInputProps
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	index,
	name,
	...props
}: DateInputHiddenInputProps = $props();
let dateInput = getDateInputContext();
let mergedProps = $derived(
	mergeProps(dateInput().getHiddenInputProps({index, name}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<input bind:this={ref} {...mergedProps}>
{/if}
