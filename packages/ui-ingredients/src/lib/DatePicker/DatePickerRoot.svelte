<!--
@component
Accepts a typed date or a day chosen from the calendar. Read `api().weeks` to render the current month.

```svelte
<script lang="ts">
  import {DatePicker} from 'ui-ingredients';
</script>

<DatePicker.Root name="arrival">
  {#snippet children(api)}
    <DatePicker.Label>Arrival</DatePicker.Label>
    <DatePicker.Control>
      <DatePicker.Input />
      <DatePicker.Trigger>Choose date</DatePicker.Trigger>
    </DatePicker.Control>
    <DatePicker.Positioner>
      <DatePicker.Content>
        <DatePicker.View view="day">
          <DatePicker.PrevTrigger>Previous</DatePicker.PrevTrigger>
          <DatePicker.RangeText />
          <DatePicker.NextTrigger>Next</DatePicker.NextTrigger>
          <DatePicker.Table>
            <DatePicker.TableBody>
              {#each api().weeks as week}
                <DatePicker.TableRow>
                  {#each week as day}
                    <DatePicker.DayTableCell value={day}>
                      <DatePicker.DayTableCellTrigger>{day.day}</DatePicker.DayTableCellTrigger>
                    </DatePicker.DayTableCell>
                  {/each}
                </DatePicker.TableRow>
              {/each}
            </DatePicker.TableBody>
          </DatePicker.Table>
        </DatePicker.View>
      </DatePicker.Content>
    </DatePicker.Positioner>
  {/snippet}
</DatePicker.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {
	createPresence,
	type PresenceStrategyProps,
} from '../Presence/createPresence.svelte.js';
import {setPresenceContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateDatePickerProps,
	type CreateDatePickerReturn,
	createDatePicker,
} from './createDatePicker.svelte.js';
import {setDatePickerContext} from './DatePickerContext.svelte.js';

export interface DatePickerProps
	extends Merge<
			HtmlIngredientProps<'div', HTMLDivElement, CreateDatePickerReturn>,
			SetOptional<CreateDatePickerProps, 'id'>
		>,
		PresenceStrategyProps {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: DatePickerProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, datePickerProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let createDatePickerPropKeys = defineKeyset<CreateDatePickerProps>()([
	'id',
	'ids',
	'inline',
	'invalid',
	'isDateUnavailable',
	'locale',
	'max',
	'maxSelectedDates',
	'maxView',
	'min',
	'minView',
	'name',
	'numOfMonths',
	'onFocusChange',
	'onOpenChange',
	'onValueChange',
	'onViewChange',
	'onVisibleRangeChange',
	'open',
	'openOnClick',
	'outsideDaySelectable',
	'parse',
	'placeholder',
	'positioning',
	'readOnly',
	'required',
	'selectionMode',
	'showWeekNumbers',
	'startOfWeek',
	'timeZone',
	'translations',
	'value',
	'view',
	'closeOnSelect',
	'createCalendar',
	'defaultFocusedValue',
	'defaultOpen',
	'defaultValue',
	'defaultView',
	'disabled',
	'fixedWeeks',
	'focusedValue',
	'format',
]);

let [createDatePickerProps, localProps] = $derived(
	splitProps(datePickerProps, createDatePickerPropKeys),
);

let id = $props.id();
let datePicker = createDatePicker(() => ({id, ...createDatePickerProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: datePicker().open,
}));

let mergedProps = $derived(mergeProps(datePicker().getRootProps(), localProps));

setDatePickerContext(datePicker);
setPresenceContext(presence);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, datePicker)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(datePicker)}</div>
{/if}
