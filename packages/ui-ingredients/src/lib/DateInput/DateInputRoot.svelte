<!--
@component
Edit the month, day, and year separately in the order used by the selected locale.

```svelte
<script lang="ts">
  import {DateInput} from 'ui-ingredients';
</script>

<DateInput.Root name="arrival" locale="en-US" defaultValue={DateInput.parse(['2026-05-12'])}>
  {#snippet children(api)}
    <DateInput.Label>Enter date</DateInput.Label>
    <DateInput.Control>
      <DateInput.SegmentGroup>
        {#each api().getSegments() as segment}
          <DateInput.Segment {segment} />
        {/each}
      </DateInput.SegmentGroup>
    </DateInput.Control>
    <DateInput.HiddenInput />
  {/snippet}
</DateInput.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateDateInputProps,
	type CreateDateInputReturn,
	createDateInput,
} from './createDateInput.svelte.js';
import {setDateInputContext} from './DateInputContext.svelte.js';

export interface DateInputProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateDateInputReturn>,
		SetOptional<CreateDateInputProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: DateInputProps = $props();

let createDateInputPropKeys = defineKeyset<CreateDateInputProps>()([
	'createCalendar',
	'disabled',
	'format',
	'id',
	'ids',
	'invalid',
	'isDateUnavailable',
	'locale',
	'max',
	'min',
	'name',
	'form',
	'onFocusChange',
	'onPlaceholderChange',
	'onValueChange',
	'readOnly',
	'required',
	'selectionMode',
	'timeZone',
	'translations',
	'value',
	'defaultValue',
	'hourCycle',
	'hideTimeZone',
	'granularity',
	'shouldForceLeadingZeros',
	'allSegments',
	'formatter',
	'placeholderValue',
	'defaultPlaceholderValue',
]);

let [createDateInputProps, localProps] = $derived(
	splitProps(props, createDateInputPropKeys),
);

let id = $props.id();
let dateInput = createDateInput(() => ({id, ...createDateInputProps}));
let mergedProps = $derived(mergeProps(dateInput().getRootProps(), localProps));

setDateInputContext(dateInput);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, dateInput)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(dateInput)}</div>
{/if}
