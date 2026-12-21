<!--
@component
Switches between a text preview and an inline editor.

```svelte
<script lang="ts">
  import {Editable} from 'ui-ingredients';
</script>

<Editable.Root defaultValue="Draft">
  <Editable.Label>Title</Editable.Label>
  <Editable.Area>
    <Editable.Input />
    <Editable.Preview />
  </Editable.Area>
  <Editable.Control>
    <Editable.EditTrigger>Edit</Editable.EditTrigger>
    <Editable.SubmitTrigger aria-label="Save">Save</Editable.SubmitTrigger>
    <Editable.CancelTrigger>Cancel</Editable.CancelTrigger>
  </Editable.Control>
</Editable.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateEditableProps,
	type CreateEditableReturn,
	createEditable,
} from './createEditable.svelte.js';
import {setEditableContext} from './EditableContext.svelte.js';

export interface EditableProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateEditableReturn>,
		SetOptional<CreateEditableProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: EditableProps = $props();

let createEditablePropKeys = defineKeyset<CreateEditableProps>()([
	'ids',
	'invalid',
	'name',
	'form',
	'autoResize',
	'activationMode',
	'submitMode',
	'selectOnFocus',
	'edit',
	'defaultEdit',
	'onEditChange',
	'maxLength',
	'disabled',
	'readOnly',
	'required',
	'placeholder',
	'translations',
	'finalFocusEl',
	'value',
	'defaultValue',
	'onValueChange',
	'onValueRevert',
	'onValueCommit',
	'id',
	'onPointerDownOutside',
	'onFocusOutside',
	'onInteractOutside',
]);

let [createEditableProps, localProps] = $derived(
	splitProps(props, createEditablePropKeys),
);

let id = $props.id();
let editable = createEditable(() => ({id, ...createEditableProps}));
let mergedProps = $derived(mergeProps(editable().getRootProps(), localProps));

setEditableContext(editable);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, editable)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(editable)}</div>
{/if}
