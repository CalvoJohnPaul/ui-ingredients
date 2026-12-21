<script lang="ts">
import {createAsyncList, createListCollection} from '@lib';

type City = {name: string};
let region = $state('all');
let aborted = $state(0);
let pending = $state<Array<() => void>>([]);
const list = createAsyncList<City, number>(() => ({
	autoReload: true,
	dependencies: [region],
	async load({filterText, signal, cursor}) {
		const source =
			region === 'all'
				? ['Tokyo', 'Paris', 'Osaka', 'Rome']
				: ['Paris', 'Rome'];
		const matches = source.filter((city) => city.includes(filterText));
		const start = cursor ?? 0;
		if (filterText === 'error') throw new Error('Request failed');
		if (filterText === 'slow') {
			// Resolve even after cancellation to exercise stale-response handling.
			signal?.addEventListener('abort', () => aborted++);
			await new Promise<void>((resolve) => pending.push(resolve));
		}
		return {
			items: matches.slice(start, start + 2).map((name) => ({name})),
			cursor: start + 2 < matches.length ? start + 2 : undefined,
		};
	},
	sort: ({items, descriptor}) => ({
		items: items.toSorted((a, b) =>
			a[descriptor.column].localeCompare(b[descriptor.column]),
		),
	}),
}));
const collection = createListCollection(() => ({
	items: list().items,
	itemToString: (city) => city.name,
	itemToValue: (city) => city.name,
}));
</script>

<input
	aria-label="Search"
	oninput={(e) => list().setFilterText(e.currentTarget.value)}
>
<button type="button" onclick={list().loadMore} disabled={!list().hasMore}>
	More
</button>
<button type="button" onclick={() => (region = 'europe')}>Europe</button>
<button
	type="button"
	onclick={() => list().sort({column: 'name', direction: 'ascending'})}
>
	Sort
</button>
<button type="button" onclick={list().abort}>Abort</button>
<button type="button" onclick={() => pending.shift()?.()}>Resolve</button>
<button type="button" onclick={list().clearFilter}>Clear</button>
<button type="button" onclick={list().reload}>Reload</button>
<output>Aborted: {aborted}</output>
{#if list().error}
	<p role="alert">{list().error.message}</p>
{:else if list().loading}
	<p>Loading</p>
{:else if list().empty}
	<p>No results</p>
{/if}
<ul>
	{#each collection.items as city}
		<li>{city.name}</li>
	{/each}
</ul>
