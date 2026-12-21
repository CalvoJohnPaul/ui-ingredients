<!--
@component
Counts elapsed or remaining time. Durations are in milliseconds.

```svelte
<script lang="ts">
  import {Timer} from 'ui-ingredients';
</script>

<Timer.Root countdown startMs={30000} targetMs={0}>
  <Timer.Area>
    <Timer.Item type="seconds"><Timer.ItemValue /></Timer.Item>
  </Timer.Area>
  <Timer.Control>
    <Timer.ActionTrigger action="start">Start</Timer.ActionTrigger>
    <Timer.ActionTrigger action="reset">Reset</Timer.ActionTrigger>
  </Timer.Control>
</Timer.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateTimerProps,
	type CreateTimerReturn,
	createTimer,
} from './createTimer.svelte.js';
import {setTimerContext} from './TimerContext.svelte.js';

export interface TimerProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateTimerReturn>,
		SetOptional<CreateTimerProps, 'id'>
	> {}
</script>

<script lang="ts">
let {ref = $bindable(null), asChild, children, ...props}: TimerProps = $props();

let createTimerPropKeys = defineKeyset<CreateTimerProps>()([
	'ids',
	'countdown',
	'startMs',
	'targetMs',
	'autoStart',
	'interval',
	'onTick',
	'onComplete',
	'id',
	'translations',
]);

let [createTimerProps, localProps] = $derived(
	splitProps(props, createTimerPropKeys),
);

let id = $props.id();
let timer = createTimer(() => ({id, ...createTimerProps}));
let mergedProps = $derived(mergeProps(timer().getRootProps(), localProps));

setTimerContext(timer);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, timer)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(timer)}</div>
{/if}
