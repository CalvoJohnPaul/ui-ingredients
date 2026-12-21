---
id: table-of-contents
title: Table of Contents
description: Link to headings and track the active section as the reader scrolls.
---

<demo>

## Anatomy

<anatomy>

## Usage

Match each `value` to a heading ID and set `depth` to the heading level. Omit `scrollEl` for page scrolling. The current link has `aria-current="location"`. Use `[data-active]` on links or items for active styles.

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

## API Reference

<api>
