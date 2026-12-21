<!--
@component
Opens a side panel over the current page.

```svelte
<script lang="ts">
  import {Drawer, Portal} from 'ui-ingredients';
</script>

<Drawer.Root>
  <Drawer.Trigger>View cart</Drawer.Trigger>
  <Portal>
    <Drawer.Backdrop />
    <Drawer.Positioner>
      <Drawer.Content>
        <Drawer.Title>Your cart</Drawer.Title>
        <Drawer.Description>Your cart is empty.</Drawer.Description>
        <Drawer.CloseTrigger>Continue shopping</Drawer.CloseTrigger>
      </Drawer.Content>
    </Drawer.Positioner>
  </Portal>
</Drawer.Root>
```
-->
<script lang="ts" module>
import type {Snippet} from 'svelte';
import type {SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import type {PresenceStrategyProps} from '../Presence/createPresence.svelte.js';
import {createPresence} from '../Presence/createPresence.svelte.js';
import {
	setPresenceContext,
	setPresenceStrategyPropsContext,
} from '../Presence/PresenceContext.svelte.js';
import {splitProps} from '../splitProps.js';
import type {Accessor} from '../types.js';
import type {
	CreateDrawerProps,
	CreateDrawerReturn,
} from './createDrawer.svelte.js';
import {createDrawer} from './createDrawer.svelte.js';
import {setDrawerContext} from './DrawerContext.svelte.js';

export interface DrawerProps
	extends SetOptional<CreateDrawerProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateDrawerReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: DrawerProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, createDialogProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let id = $props.id();
let drawer = createDrawer(() => ({id, ...createDialogProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: drawer().open,
}));

setDrawerContext(drawer);
setPresenceContext(presence);
setPresenceStrategyPropsContext(() => presenceStrategyProps);
</script>

{@render children?.(drawer)}
