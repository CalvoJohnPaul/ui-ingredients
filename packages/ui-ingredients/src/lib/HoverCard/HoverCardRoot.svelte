<!--
@component
Previews linked content when the trigger is hovered.

```svelte
<script lang="ts">
  import {HoverCard} from 'ui-ingredients';
</script>

<HoverCard.Root>
  <HoverCard.Trigger href="/ada">
    Ada
  </HoverCard.Trigger>
  <HoverCard.Positioner>
    <HoverCard.Content>Ada Lovelace</HoverCard.Content>
  </HoverCard.Positioner>
</HoverCard.Root>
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
	CreateHoverCardProps,
	CreateHoverCardReturn,
} from './createHoverCard.svelte.js';
import {createHoverCard} from './createHoverCard.svelte.js';
import {setHoverCardContext} from './HoverCardContext.svelte.js';

export interface HoverCardProps
	extends SetOptional<CreateHoverCardProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateHoverCardReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: HoverCardProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, createHoverCardProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let id = $props.id();
let hoverCard = createHoverCard(() => ({id, ...createHoverCardProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: hoverCard().open,
}));

setHoverCardContext(hoverCard);
setPresenceContext(presence);
</script>

{@render children?.(hoverCard)}
