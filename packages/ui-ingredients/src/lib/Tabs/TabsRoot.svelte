<!--
@component
Switches between panels. Match each trigger value to its content value.

```svelte
<script lang="ts">
  import {Tabs} from 'ui-ingredients';
</script>

<Tabs.Root defaultValue="profile">
  <Tabs.List>
    <Tabs.Trigger value="profile">Profile</Tabs.Trigger>
    <Tabs.Trigger value="security">Security</Tabs.Trigger>
  </Tabs.List>
  <Tabs.Content value="profile">Edit your profile</Tabs.Content>
  <Tabs.Content value="security">Change your password</Tabs.Content>
</Tabs.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateTabsProps,
	type CreateTabsReturn,
	createTabs,
} from './createTabs.svelte.js';
import {setTabsContext} from './TabsContext.svelte.js';

export interface TabsProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateTabsReturn>,
		SetOptional<CreateTabsProps, 'id'>
	> {}
</script>

<script lang="ts">
let {ref = $bindable(null), asChild, children, ...props}: TabsProps = $props();

let createTabsPropKeys = defineKeyset<CreateTabsProps>()([
	'id',
	'ids',
	'translations',
	'loopFocus',
	'value',
	'defaultValue',
	'orientation',
	'activationMode',
	'onValueChange',
	'onFocusChange',
	'composite',
	'deselectable',
	'navigate',
]);

let [createTabsProps, localProps] = $derived(
	splitProps(props, createTabsPropKeys),
);

let id = $props.id();
let tabs = createTabs(() => ({id, ...createTabsProps}));
let mergedProps = $derived(mergeProps(tabs().getRootProps(), localProps));

setTabsContext(tabs);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, tabs)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(tabs)}</div>
{/if}
