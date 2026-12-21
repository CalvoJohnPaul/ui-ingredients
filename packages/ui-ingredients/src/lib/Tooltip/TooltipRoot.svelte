<!--
@component
Shows a short description when the trigger receives focus or is hovered.

```svelte
<script lang="ts">
  import {Tooltip} from 'ui-ingredients';
</script>

<Tooltip.Root>
  <Tooltip.Trigger>Save</Tooltip.Trigger>
  <Tooltip.Positioner>
    <Tooltip.Content>Save your changes (Ctrl+S)</Tooltip.Content>
  </Tooltip.Positioner>
</Tooltip.Root>
```
-->
<script lang="ts" module>
import type {Snippet} from 'svelte';
import type {SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import type {PresenceStrategyProps} from '../Presence/createPresence.svelte.js';
import {createPresence} from '../Presence/createPresence.svelte.js';
import {setPresenceContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {Accessor} from '../types.js';
import {
	type CreateTooltipProps,
	type CreateTooltipReturn,
	createTooltip,
} from './createTooltip.svelte.js';
import {setTooltipContext} from './TooltipContext.svelte.js';

export interface TooltipProps
	extends SetOptional<CreateTooltipProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateTooltipReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: TooltipProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, createTooltipProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let id = $props.id();
let tooltip = createTooltip(() => ({id, ...createTooltipProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: tooltip().open,
}));

setTooltipContext(tooltip);
setPresenceContext(presence);
</script>

{@render children?.(tooltip)}
