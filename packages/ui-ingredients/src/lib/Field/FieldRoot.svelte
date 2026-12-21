<!--
@component
Connects a form control to its label, help text, and validation error.

```svelte
<script lang="ts">
  import {Field} from 'ui-ingredients';
  let invalid = $state(false);
</script>

<Field.Root required {invalid}>
  <Field.Label>Email <Field.RequiredIndicator /></Field.Label>
  <Field.Input type="email" name="email" onblur={(e) => invalid = !e.currentTarget.validity.valid} />
  <Field.HelperText>Use your work address.</Field.HelperText>
  <Field.ErrorText>Enter a valid email address.</Field.ErrorText>
</Field.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import type {
	CreateFieldProps,
	CreateFieldReturn,
} from './createField.svelte.js';
import {createField} from './createField.svelte.js';
import {setFieldContext} from './FieldContext.svelte.js';

export interface FieldProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateFieldReturn>,
		SetOptional<CreateFieldProps, 'id'>
	> {}
</script>

<script lang="ts">
let {ref = $bindable(null), asChild, children, ...props}: FieldProps = $props();

let createFieldPropKeys = defineKeyset<CreateFieldProps>()([
	'id',
	'ids',
	'invalid',
	'required',
	'disabled',
	'readOnly',
]);

let [createFieldProps, localProps] = $derived(
	splitProps(props, createFieldPropKeys),
);

let id = $props.id();
let field = createField(() => ({id, ...createFieldProps}));
let mergedProps = $derived(mergeProps(field().getRootProps(), localProps));

setFieldContext(field);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, field)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(field)}</div>
{/if}
