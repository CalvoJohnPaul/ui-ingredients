<!--
@component
Lets users enter a hex color or select one from a color area.

```svelte
<script lang="ts">
  import {ColorPicker} from 'ui-ingredients';
</script>

<ColorPicker.Root>
  <ColorPicker.Label>Accent color</ColorPicker.Label>
  <ColorPicker.Control>
    <ColorPicker.ChannelInput channel="hex" />
    <ColorPicker.Trigger>Select color</ColorPicker.Trigger>
  </ColorPicker.Control>
  <ColorPicker.Positioner>
    <ColorPicker.Content>
      <ColorPicker.Area style="width: 16rem; height: 10rem">
        <ColorPicker.AreaBackground />
        <ColorPicker.AreaThumb />
      </ColorPicker.Area>
    </ColorPicker.Content>
  </ColorPicker.Positioner>
</ColorPicker.Root>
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
import {setColorPickerContext} from './ColorPickerContext.svelte.js';
import {
	type CreateColorPickerProps,
	type CreateColorPickerReturn,
	createColorPicker,
} from './createColorPicker.svelte.js';

export interface ColorPickerProps
	extends Merge<
			HtmlIngredientProps<'div', HTMLDivElement, CreateColorPickerReturn>,
			SetOptional<CreateColorPickerProps, 'id'>
		>,
		PresenceStrategyProps {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: ColorPickerProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, colorPickerProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let createColorPickerPropKeys = defineKeyset<CreateColorPickerProps>()([
	'ids',
	'value',
	'defaultValue',
	'disabled',
	'readOnly',
	'required',
	'invalid',
	'onValueChange',
	'onValueChangeEnd',
	'onOpenChange',
	'name',
	'positioning',
	'initialFocusEl',
	'open',
	'defaultOpen',
	'format',
	'defaultFormat',
	'onFormatChange',
	'closeOnSelect',
	'openAutoFocus',
	'inline',
	'id',
	'onPointerDownOutside',
	'onFocusOutside',
	'onInteractOutside',
]);

let [createColorPickerProps, localProps] = $derived(
	splitProps(colorPickerProps, createColorPickerPropKeys),
);

let id = $props.id();
let colorPicker = createColorPicker(() => ({id, ...createColorPickerProps}));

let presence = createPresence(() => ({
	present: colorPicker().open,
	...presenceStrategyProps,
}));

let mergedProps = $derived(
	mergeProps(colorPicker().getRootProps(), localProps),
);

setColorPickerContext(colorPicker);
setPresenceContext(presence);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, colorPicker)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(colorPicker)}</div>
{/if}
