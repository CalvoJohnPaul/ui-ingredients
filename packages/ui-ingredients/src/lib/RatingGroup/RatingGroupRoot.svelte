<!--
@component
Collects a rating from a set of selectable items.

```svelte
<script lang="ts">
  import {RatingGroup} from 'ui-ingredients';
</script>

<RatingGroup.Root count={5} name="rating">
  {#snippet children(api)}
    <RatingGroup.Label>Rate your visit</RatingGroup.Label>
    <RatingGroup.Control>
      {#each api().items as index}
        <RatingGroup.Item {index}>★</RatingGroup.Item>
      {/each}
    </RatingGroup.Control>
    <RatingGroup.HiddenInput />
  {/snippet}
</RatingGroup.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateRatingGroupProps,
	type CreateRatingGroupReturn,
	createRatingGroup,
} from './createRatingGroup.svelte.js';
import {setRatingGroupContext} from './RatingGroupContext.svelte.js';

export interface RatingGroupProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateRatingGroupReturn>,
		SetOptional<CreateRatingGroupProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: RatingGroupProps = $props();

let createRatingGroupPropKeys = defineKeyset<CreateRatingGroupProps>()([
	'ids',
	'translations',
	'count',
	'name',
	'form',
	'value',
	'defaultValue',
	'readOnly',
	'disabled',
	'invalid',
	'required',
	'allowHalf',
	'autoFocus',
	'onValueChange',
	'onHoverChange',
	'id',
]);

let [createRatingGroupProps, localProps] = $derived(
	splitProps(props, createRatingGroupPropKeys),
);

let id = $props.id();
let ratingGroup = createRatingGroup(() => ({id, ...createRatingGroupProps}));
let mergedProps = $derived(
	mergeProps(ratingGroup().getRootProps(), localProps),
);

setRatingGroupContext(ratingGroup);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, ratingGroup)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(ratingGroup)}</div>
{/if}
