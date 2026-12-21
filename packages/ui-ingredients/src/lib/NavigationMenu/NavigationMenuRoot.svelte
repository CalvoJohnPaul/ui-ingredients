<!--
@component
Groups site links into keyboard-accessible dropdowns.

```svelte
<script lang="ts">
  import {NavigationMenu} from 'ui-ingredients';
</script>

<NavigationMenu.Root aria-label="Main">
  <NavigationMenu.List>
    <NavigationMenu.Item value="products">
      <NavigationMenu.Trigger>Products</NavigationMenu.Trigger>
      <NavigationMenu.Content>
        <NavigationMenu.Link href="/analytics">Analytics</NavigationMenu.Link>
        <NavigationMenu.Link href="/reports">Reports</NavigationMenu.Link>
      </NavigationMenu.Content>
    </NavigationMenu.Item>
    <NavigationMenu.Item value="pricing">
      <NavigationMenu.Link href="/pricing">Pricing</NavigationMenu.Link>
    </NavigationMenu.Item>
  </NavigationMenu.List>
</NavigationMenu.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateNavigationMenuProps,
	type CreateNavigationMenuReturn,
	createNavigationMenu,
} from './createNavigationMenu.svelte.js';
import {setNavigationMenuContext} from './NavigationMenuContext.svelte.js';

export interface NavigationMenuProps
	extends Merge<
		HtmlIngredientProps<'nav', HTMLElement, CreateNavigationMenuReturn>,
		SetOptional<CreateNavigationMenuProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: NavigationMenuProps = $props();
const keys = defineKeyset<CreateNavigationMenuProps>()([
	'id',
	'ids',
	'translations',
	'value',
	'defaultValue',
	'onValueChange',
	'orientation',
	'openDelay',
	'closeDelay',
	'disableClickTrigger',
	'disableHoverTrigger',
	'disablePointerLeaveClose',
]);
let [options, localProps] = $derived(splitProps(props, keys));
const id = $props.id();
const menu = createNavigationMenu(() => ({id, ...options}));
setNavigationMenuContext(menu);
let mergedProps = $derived(mergeProps(menu().getRootProps(), localProps));
</script>

{#if asChild}
	{@render asChild(() => mergedProps, menu)}
{:else}
	<nav bind:this={ref} {...mergedProps}>{@render children?.(menu)}</nav>
{/if}
