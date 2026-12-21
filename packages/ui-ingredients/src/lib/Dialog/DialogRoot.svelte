<!--
@component
Opens a modal and restores focus to the trigger when closed.

```svelte
<script lang="ts">
  import {Dialog, Portal} from 'ui-ingredients';
</script>

<Dialog.Root>
  <Dialog.Trigger>View receipt</Dialog.Trigger>
  <Portal>
    <Dialog.Backdrop />
    <Dialog.Positioner>
      <Dialog.Content>
        <Dialog.Title>Order receipt</Dialog.Title>
        <Dialog.Description>Your payment was received.</Dialog.Description>
        <Dialog.CloseTrigger>Done</Dialog.CloseTrigger>
      </Dialog.Content>
    </Dialog.Positioner>
  </Portal>
</Dialog.Root>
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
	CreateDialogProps,
	CreateDialogReturn,
} from './createDialog.svelte.js';
import {createDialog} from './createDialog.svelte.js';
import {setDialogContext} from './DialogContext.svelte.js';

export interface DialogProps
	extends SetOptional<CreateDialogProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateDialogReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: DialogProps = $props();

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
let dialog = createDialog(() => ({id, ...createDialogProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: dialog().open,
}));

setDialogContext(dialog);
setPresenceContext(presence);
setPresenceStrategyPropsContext(() => presenceStrategyProps);
</script>

{@render children?.(dialog)}
