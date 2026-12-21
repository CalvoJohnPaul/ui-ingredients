---
id: create-async-list
title: createAsyncList
description: Load, filter, sort and paginate remote data in a Svelte component.
---

## Usage

Use `createAsyncList` when a server supplies your items. It tracks the current request, results, errors and pagination. For a list already in memory, use [createListCollection](/utilities/create-list-collection) with [createFilter](/utilities/create-filter).

`createAsyncList` returns an accessor. Read `list().items` inside a template or a reactive expression. Set `autoReload` to fetch the first page on mount, or call `list().reload()` when you need the data.

The example below expects `/api/customers` to return `{items: Customer[], cursor?: string}`. The first type argument describes an item and the second describes the cursor.

```svelte
<script lang="ts">
  import {createAsyncList} from 'ui-ingredients';

  type Customer = {id: string; name: string};
  const list = createAsyncList<Customer, string>({
    autoReload: true,
    async load({filterText, cursor, signal}) {
      const params = new URLSearchParams({q: filterText});
      if (cursor != null) params.set('cursor', cursor);
      const response = await fetch(`/api/customers?${params}`, {signal});
      if (!response.ok) throw new Error('Could not load customers');
      return response.json();
    },
  });

</script>

<input aria-label="Find a customer" oninput={(event) => list().setFilterText(event.currentTarget.value)} />
{#each list().items as customer (customer.id)}
  <p>{customer.name}</p>
{/each}
{#if list().loading}
  <p role="status">Loading customers…</p>
{:else if list().error}
  <button type="button" onclick={list().reload}>Retry</button>
{:else if list().hasMore}
  <button type="button" onclick={list().loadMore}>Load more</button>
{:else if list().empty}
  <p>No matching customers.</p>
{/if}
```

## Filtering and pagination

`setFilterText` starts a new request and resets pagination. Forward `signal` to `fetch` to cancel superseded requests. `clearFilter()` restores the empty search and `abort()` stops the current request.

Return a `cursor` with the result when more pages are available. `loadMore()` appends the next page. Omit the cursor on the final page.

### Using a Combobox

To show the same results in a [Combobox](/components/combobox), add these imports and the collection to the script above. The accessor updates the collection whenever a response arrives.

```ts
import {Combobox, createListCollection} from 'ui-ingredients';

const collection = createListCollection(() => ({
  items: list().items,
  itemToValue: (customer) => customer.id,
  itemToString: (customer) => customer.name,
}));
```

Replace the search input and results with the following markup. Keep the loading, retry and pagination controls after the Combobox.

```svelte
<Combobox.Root
  {collection}
  onInputValueChange={({inputValue}) => list().setFilterText(inputValue)}
>
  <Combobox.Label>Customer</Combobox.Label>
  <Combobox.Control>
    <Combobox.Input />
  </Combobox.Control>
  <Combobox.Positioner>
    <Combobox.Content>
      {#each collection.items as item (item.id)}
        <Combobox.Item {item}>
          <Combobox.ItemText>{item.name}</Combobox.ItemText>
        </Combobox.Item>
      {/each}
    </Combobox.Content>
  </Combobox.Positioner>
</Combobox.Root>
```

## Sorting

Call `list().sort({column: 'name', direction: 'ascending'})` to pass a `sortDescriptor` to `load`. To sort locally, supply a `sort` callback that returns `{items}`.

## Reactive options

Pass an accessor when the request depends on reactive state. Include the values that should trigger a new request in `dependencies`. For example, changing `accountId` reloads the customers for that account.

```svelte
<script lang="ts">
  import {createAsyncList} from 'ui-ingredients';

  let {accountId}: {accountId: string} = $props();
  const customers = createAsyncList<{id: string; name: string}>(() => ({
    dependencies: [accountId],
    autoReload: true,
    async load({signal}) {
      const response = await fetch(`/api/accounts/${encodeURIComponent(accountId)}/customers`, {signal});
      if (!response.ok) throw new Error('Could not load customers');
      return response.json();
    },
  }));
</script>

{#each customers().items as customer (customer.id)}
  <p>{customer.name}</p>
{/each}
```
