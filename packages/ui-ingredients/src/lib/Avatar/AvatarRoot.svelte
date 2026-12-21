<!--
@component
Displays a profile image with a fallback while it loads or if it fails.

```svelte
<script lang="ts">
  import {Avatar} from 'ui-ingredients';
</script>

<Avatar.Root>
  <Avatar.Image src="/ada.jpg" alt="Ada Lovelace" />
  <Avatar.Fallback>{Avatar.initials('Ada Lovelace')}</Avatar.Fallback>
</Avatar.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {setAvatarContext} from './AvatarContext.svelte.js';
import {
	type CreateAvatarProps,
	type CreateAvatarReturn,
	createAvatar,
} from './createAvatar.svelte.js';

export interface AvatarProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateAvatarReturn>,
		SetOptional<CreateAvatarProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: AvatarProps = $props();

let createAvatarPropKeys = defineKeyset<CreateAvatarProps>()([
	'id',
	'onStatusChange',
	'ids',
]);

let [createAvatarProps, localProps] = $derived(
	splitProps(props, createAvatarPropKeys),
);

let id = $props.id();
let avatar = createAvatar(() => ({id, ...createAvatarProps}));
let mergedProps = $derived(mergeProps(avatar().getRootProps(), localProps));

setAvatarContext(avatar);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, avatar)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(avatar)}</div>
{/if}
