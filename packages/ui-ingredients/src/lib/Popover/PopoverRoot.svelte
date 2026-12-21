<!--
@component
Shows contextual information anchored to a trigger.

```svelte
<script lang="ts">
  import {Popover, Portal} from 'ui-ingredients';
</script>

<Popover.Root>
  <Popover.Trigger>Shipping details</Popover.Trigger>
  <Portal>
    <Popover.Positioner>
      <Popover.Content>
        <Popover.Title>Standard delivery</Popover.Title>
        <Popover.Description>Allow three business days.</Popover.Description>
        <Popover.CloseTrigger>Close</Popover.CloseTrigger>
      </Popover.Content>
    </Popover.Positioner>
  </Portal>
</Popover.Root>
```
-->
<script lang="ts" module>
import type {Snippet} from 'svelte';
import type {SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {
	createPresence,
	type PresenceStrategyProps,
} from '../Presence/createPresence.svelte.js';
import {setPresenceContext} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {Accessor} from '../types.js';
import {
	type CreatePopoverProps,
	type CreatePopoverReturn,
	createPopover,
} from './createPopover.svelte.js';
import {setPopoverContext} from './PopoverContext.svelte.js';

export interface PopoverProps
	extends SetOptional<CreatePopoverProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreatePopoverReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: PopoverProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'animateOnMount',
	'keepMounted',
	'lazyMount',
	'onExitComplete',
]);

let [presenceStrategyProps, createPopoverProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let id = $props.id();
let popover = createPopover(() => ({id, ...createPopoverProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: popover().open,
}));

setPopoverContext(popover);
setPresenceContext(presence);
</script>

{@render children?.(popover)}
