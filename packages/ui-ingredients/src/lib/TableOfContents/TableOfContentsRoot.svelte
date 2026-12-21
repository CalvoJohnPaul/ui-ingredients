<!--
@component
Link to headings and track the active section as the reader scrolls.

```svelte
<script lang="ts">
  import {TableOfContents} from 'ui-ingredients';
  const items = [
    {value: 'setup', depth: 2, title: 'Setup'},
    {value: 'options', depth: 3, title: 'Options'},
    {value: 'examples', depth: 2, title: 'Examples'},
  ];
  let article = $state<HTMLElement | null>(null);
</script>

<TableOfContents.Root {items} scrollEl={() => article} scrollBehavior="instant">
  <TableOfContents.Nav>
    <TableOfContents.Title>On this page</TableOfContents.Title>
    <TableOfContents.List>
      {#each items as item}
        <TableOfContents.Item {item}>
          <TableOfContents.Link>{item.title}</TableOfContents.Link>
        </TableOfContents.Item>
      {/each}
    </TableOfContents.List>
  </TableOfContents.Nav>
</TableOfContents.Root>
<article bind:this={article} style="height: 10rem; overflow: auto" aria-label="Guide">
  {#each items as item}
    <section style="min-height: 12rem">
      <svelte:element this={`h${item.depth}`} id={item.value}>{item.title}</svelte:element>
    </section>
  {/each}
</article>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateTableOfContentsProps,
	type CreateTableOfContentsReturn,
	createTableOfContents,
} from './createTableOfContents.svelte.js';
import {setTableOfContentsContext} from './TableOfContentsContext.svelte.js';

export interface TableOfContentsProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateTableOfContentsReturn>,
		SetOptional<CreateTableOfContentsProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: TableOfContentsProps = $props();

let createTableOfContentsPropKeys = defineKeyset<CreateTableOfContentsProps>()([
	'activeIds',
	'autoScroll',
	'defaultActiveIds',
	'id',
	'ids',
	'items',
	'multiple',
	'onActiveChange',
	'rootMargin',
	'scrollBehavior',
	'scrollEl',
	'threshold',
]);

let [createTableOfContentsProps, localProps] = $derived(
	splitProps(props, createTableOfContentsPropKeys),
);

let id = $props.id();
let tableOfContents = createTableOfContents(() => ({
	id,
	...createTableOfContentsProps,
}));
let mergedProps = $derived(
	mergeProps(tableOfContents().getRootProps(), localProps),
);

setTableOfContentsContext(tableOfContents);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, tableOfContents)}
{:else}
	<div bind:this={ref} {...mergedProps}>
		{@render children?.(tableOfContents)}
	</div>
{/if}
