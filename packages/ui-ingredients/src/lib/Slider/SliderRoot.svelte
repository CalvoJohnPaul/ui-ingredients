<!--
@component
Selects a numeric value by dragging a thumb or pressing the arrow keys.

```svelte
<script lang="ts">
  import {Slider} from 'ui-ingredients';
</script>

<Slider.Root name="level" defaultValue={[30]} step={5}>
  <Slider.Label>Level</Slider.Label>
  <Slider.Control>
    <Slider.Track><Slider.Range /></Slider.Track>
    <Slider.Thumb index={0}><Slider.HiddenInput /></Slider.Thumb>
  </Slider.Control>
</Slider.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateSliderProps,
	type CreateSliderReturn,
	createSlider,
} from './createSlider.svelte.js';
import {setSliderContext} from './SliderContext.svelte.js';

export interface SliderProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateSliderReturn>,
		SetOptional<CreateSliderProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: SliderProps = $props();

let createSliderPropKeys = defineKeyset<CreateSliderProps>()([
	'ids',
	'aria-label',
	'aria-labelledby',
	'name',
	'form',
	'value',
	'defaultValue',
	'disabled',
	'readOnly',
	'invalid',
	'onValueChange',
	'onValueChangeEnd',
	'onFocusChange',
	'getAriaValueText',
	'min',
	'max',
	'step',
	'largeStep',
	'minStepsBetweenThumbs',
	'orientation',
	'origin',
	'thumbAlignment',
	'thumbSize',
	'thumbCollisionBehavior',
	'id',
]);

let [createSliderProps, localProps] = $derived(
	splitProps(props, createSliderPropKeys),
);

let id = $props.id();
let slider = createSlider(() => ({id, ...createSliderProps}));
let mergedProps = $derived(mergeProps(slider().getRootProps(), localProps));

setSliderContext(slider);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, slider)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(slider)}</div>
{/if}
