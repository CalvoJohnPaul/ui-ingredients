<!--
@component
Asks for confirmation before a consequential action.

```svelte
<script lang="ts">
  import {AlertDialog, Portal} from 'ui-ingredients';
  let draft = $state('Unsaved changes');
</script>

<textarea aria-label="Draft" bind:value={draft}></textarea>
<AlertDialog.Root>
  {#snippet children(api)}
    <AlertDialog.Trigger>Discard draft</AlertDialog.Trigger>
    <Portal>
      <AlertDialog.Backdrop />
      <AlertDialog.Positioner>
        <AlertDialog.Content>
          <AlertDialog.Title>Discard this draft?</AlertDialog.Title>
          <AlertDialog.Description>Unsaved changes will be lost.</AlertDialog.Description>
          <AlertDialog.CloseTrigger>Cancel</AlertDialog.CloseTrigger>
          <button type="button" onclick={() => { draft = ''; api().setOpen(false); }}>Discard</button>
        </AlertDialog.Content>
      </AlertDialog.Positioner>
    </Portal>
  {/snippet}
</AlertDialog.Root>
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
import {setAlertDialogContext} from './AlertDialogContext.svelte.js';
import type {
	CreateAlertDialogProps,
	CreateAlertDialogReturn,
} from './createAlertDialog.svelte.js';
import {createAlertDialog} from './createAlertDialog.svelte.js';

export interface AlertDialogProps
	extends SetOptional<CreateAlertDialogProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateAlertDialogReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: AlertDialogProps = $props();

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
let alertDialog = createAlertDialog(() => ({id, ...createDialogProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: alertDialog().open,
}));

setAlertDialogContext(alertDialog);
setPresenceContext(presence);
setPresenceStrategyPropsContext(() => presenceStrategyProps);
</script>

{@render children?.(alertDialog)}
