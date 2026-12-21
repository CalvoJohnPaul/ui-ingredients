<!--
@component
Opens a movable panel that keeps the underlying page available.

```svelte
<script lang="ts">
  import {FloatingPanel} from 'ui-ingredients';
</script>

<FloatingPanel.Root>
  <FloatingPanel.Trigger>Open notes</FloatingPanel.Trigger>
  <FloatingPanel.Positioner>
    <FloatingPanel.Content>
      <FloatingPanel.Header>
        <FloatingPanel.Title>Notes</FloatingPanel.Title>
        <FloatingPanel.CloseTrigger>Close</FloatingPanel.CloseTrigger>
      </FloatingPanel.Header>
      <FloatingPanel.Body><textarea aria-label="Notes"></textarea></FloatingPanel.Body>
    </FloatingPanel.Content>
  </FloatingPanel.Positioner>
</FloatingPanel.Root>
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
import type {
	CreateFloatingPanelProps,
	CreateFloatingPanelReturn,
} from './createFloatingPanel.svelte.js';
import {createFloatingPanel} from './createFloatingPanel.svelte.js';
import {setFloatingPanelContext} from './FloatingPanelContext.svelte.js';

export interface FloatingPanelProps
	extends SetOptional<CreateFloatingPanelProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateFloatingPanelReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: FloatingPanelProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, createFloatingPanelProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let id = $props.id();
let floatingPanel = createFloatingPanel(() => ({
	id,
	...createFloatingPanelProps,
}));

let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: floatingPanel().open,
}));

setFloatingPanelContext(floatingPanel);
setPresenceContext(presence);
</script>

{@render children?.(floatingPanel)}
