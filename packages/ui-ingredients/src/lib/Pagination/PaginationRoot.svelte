<!--
@component
Splits a total item count into pages and reports page changes.

```svelte
<script lang="ts">
  import {Pagination} from 'ui-ingredients';
  let page = $state(1);
</script>

<Pagination.Root count={50} pageSize={10} onPageChange={(event) => page = event.page}>
  <Pagination.PrevTrigger>Previous</Pagination.PrevTrigger>
  <span>Page {page}</span>
  <Pagination.NextTrigger>Next</Pagination.NextTrigger>
</Pagination.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreatePaginationProps,
	type CreatePaginationReturn,
	createPagination,
} from './createPagination.svelte.js';
import {setPaginationContext} from './PaginationContext.svelte.js';

export interface PaginationProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreatePaginationReturn>,
		SetOptional<CreatePaginationProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: PaginationProps = $props();

let createPaginationPropKeys = defineKeyset<CreatePaginationProps>()([
	'ids',
	'translations',
	'count',
	'pageSize',
	'defaultPageSize',
	'siblingCount',
	'boundaryCount',
	'page',
	'defaultPage',
	'onPageChange',
	'onPageSizeChange',
	'type',
	'getPageUrl',
	'id',
]);

let [createPaginationProps, localProps] = $derived(
	splitProps(props, createPaginationPropKeys),
);

let id = $props.id();
let pagination = createPagination(() => ({id, ...createPaginationProps}));
let mergedProps = $derived(mergeProps(pagination().getRootProps(), localProps));

setPaginationContext(pagination);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, pagination)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(pagination)}</div>
{/if}
