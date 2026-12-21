<!--
@component
Copies a value to the clipboard and shows feedback after copying.

```svelte
<script lang="ts">
  import {Clipboard} from 'ui-ingredients';
</script>

<Clipboard.Root value="https://example.com/invite">
  <Clipboard.Label>Invite link</Clipboard.Label>
  <Clipboard.Control>
    <Clipboard.Input />
    <Clipboard.Trigger>
      <Clipboard.Indicator>
        {#snippet children(state)}
          {state().copied ? 'Copied' : 'Copy'}
        {/snippet}
      </Clipboard.Indicator>
    </Clipboard.Trigger>
  </Clipboard.Control>
</Clipboard.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {setClipboardContext} from './ClipboardContext.svelte.js';
import type {
	CreateClipboardProps,
	CreateClipboardReturn,
} from './createClipboard.svelte.js';
import {createClipboard} from './createClipboard.svelte.js';

export interface ClipboardProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateClipboardReturn>,
		SetOptional<CreateClipboardProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: ClipboardProps = $props();

let createClipboardPropKeys = defineKeyset<CreateClipboardProps>()([
	'id',
	'disabled',
	'ids',
	'value',
	'defaultValue',
	'onValueChange',
	'onStatusChange',
	'timeout',
	'translations',
]);

let [createClipboardProps, localProps] = $derived(
	splitProps(props, createClipboardPropKeys),
);

let id = $props.id();
let clipboard = createClipboard(() => ({id, ...createClipboardProps}));
let mergedProps = $derived(mergeProps(clipboard().getRootProps(), localProps));

setClipboardContext(clipboard);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, clipboard)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(clipboard)}</div>
{/if}
