<!--
@component
Opens a list of actions and reports the selected item value.

```svelte
<script lang="ts">
  import {Menu} from 'ui-ingredients';
  let choice = $state('');
</script>

<Menu.Root onSelect={(d) => (choice = d.value)}>
  <Menu.Trigger>Actions</Menu.Trigger>
  <Menu.Positioner>
    <Menu.Content>
      <Menu.Item value="delete">Delete</Menu.Item>
      <Menu.Item value="save">Save</Menu.Item>
    </Menu.Content>
  </Menu.Positioner>
</Menu.Root>
<output>{choice}</output>
```
-->
<script lang="ts" module>
import {type Snippet} from 'svelte';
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
	type CreateMenuProps,
	type CreateMenuReturn,
	createMenu,
} from './createMenu.svelte.js';
import {
	getMenuContext,
	setMenuContext,
	setMenuTriggerItemContext,
} from './MenuContext.svelte.js';

export interface MenuRootProps
	extends SetOptional<CreateMenuProps, 'id'>,
		PresenceStrategyProps {
	children?: Snippet<[Accessor<CreateMenuReturn>]>;
}
</script>

<script lang="ts">
let {children, ...props}: MenuRootProps = $props();

let presenceStrategyPropKeys = defineKeyset<PresenceStrategyProps>()([
	'lazyMount',
	'keepMounted',
	'animateOnMount',
	'onExitComplete',
]);

let [presenceStrategyProps, createMenuProps] = $derived(
	splitProps(props, presenceStrategyPropKeys),
);

let parentMenu = getMenuContext();
let id = $props.id();
let menu = createMenu(() => ({id, ...createMenuProps}));
let presence = createPresence(() => ({
	...presenceStrategyProps,
	present: menu().open,
}));

setMenuContext(menu);
setPresenceContext(presence);
setMenuTriggerItemContext(
	() => parentMenu?.().getTriggerItemProps(menu()) ?? {},
);

if (parentMenu?.()) {
	parentMenu().setChild(menu().service);
	menu().setParent(parentMenu().service);
}
</script>

{@render children?.(menu)}
