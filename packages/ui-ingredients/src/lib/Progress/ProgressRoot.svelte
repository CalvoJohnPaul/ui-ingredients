<!--
@component
Shows progress toward a maximum. Pass `null` for indeterminate progress.

```svelte
<script lang="ts">
  import {Progress} from 'ui-ingredients';
</script>

<Progress.Root value={65} max={100}>
  <Progress.Label>Uploading</Progress.Label>
  <Progress.Track><Progress.Range /></Progress.Track>
  <Progress.ValueText />
</Progress.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateProgressProps,
	type CreateProgressReturn,
	createProgress,
} from './createProgress.svelte.js';
import {setProgressContext} from './ProgressContext.svelte.js';

export interface ProgressProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateProgressReturn>,
		SetOptional<CreateProgressProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: ProgressProps = $props();

let createProgressPropKeys = defineKeyset<CreateProgressProps>()([
	'ids',
	'value',
	'defaultValue',
	'min',
	'max',
	'translations',
	'onValueChange',
	'formatOptions',
	'locale',
	'id',
	'orientation',
]);

let [createProgressProps, localProps] = $derived(
	splitProps(props, createProgressPropKeys),
);

let id = $props.id();
let progress = createProgress(() => ({id, ...createProgressProps}));
let mergedProps = $derived(mergeProps(progress().getRootProps(), localProps));

setProgressContext(progress);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, progress)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(progress)}</div>
{/if}
