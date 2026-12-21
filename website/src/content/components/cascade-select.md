---
id: cascade-select
title: Cascade Select
beta: true
description: Choose a path through nested options, one column at a time.
---

<demo>

## Usage

Each column represents a parent in the tree. Pass its zero-based `indexPath` to `List` and append the child index for each `Item`. Use the arrow keys to navigate, Enter to choose a leaf, and Escape to close. `onValueChange` returns paths such as `[["Japan", "Tokyo"]]`.

```svelte
<script lang="ts">
  import {CascadeSelect, createTreeCollection} from 'ui-ingredients';
  const collection = createTreeCollection({
    rootNode: {value: 'World', children: [
      {value: 'Japan', children: [{value: 'Tokyo'}, {value: 'Osaka'}]},
      {value: 'France', children: [{value: 'Paris'}]},
    ]},
    nodeToString: node => node.value,
  });
</script>

<CascadeSelect.Root {collection} name="city" lazyMount keepMounted={false}>
  {#snippet children(api)}
    <CascadeSelect.Label>Destination</CascadeSelect.Label>
    <CascadeSelect.Control>
      <CascadeSelect.Trigger>
        <CascadeSelect.ValueText placeholder="Choose a city" />
        <CascadeSelect.Indicator>▾</CascadeSelect.Indicator>
      </CascadeSelect.Trigger>
      <CascadeSelect.ClearTrigger>Clear</CascadeSelect.ClearTrigger>
    </CascadeSelect.Control>
    <CascadeSelect.HiddenInput />
    <CascadeSelect.Positioner>
      <CascadeSelect.Content>
        {#each [collection.rootNode, ...api().highlightedItems] as parent, depth}
          {@const path = collection.getIndexPath(api().highlightedValue.slice(0, depth))}
          {#if collection.isBranchNode(parent)}
            <CascadeSelect.List indexPath={path}>
              {#each collection.getNodeChildren(parent) as child, index}
                <CascadeSelect.Item indexPath={[...path, index]}>
                  <CascadeSelect.ItemText>{child.value}</CascadeSelect.ItemText>
                  <CascadeSelect.ItemIndicator>✓</CascadeSelect.ItemIndicator>
                </CascadeSelect.Item>
              {/each}
            </CascadeSelect.List>
          {/if}
        {/each}
      </CascadeSelect.Content>
    </CascadeSelect.Positioner>
  {/snippet}
</CascadeSelect.Root>
```

## API Reference

<api>
