<script lang="ts">
import {Pagination} from '@lib/Pagination/index.js';
let current = $state(1);
</script>

<Pagination.Root
	count={23}
	pageSize={10}
	onPageChange={(d) => (current = d.page)}
>
	{#snippet children(api)}
		<Pagination.PrevTrigger>Previous</Pagination.PrevTrigger>
		{#each api().pages as item}
			{#if item.type === 'page'}
				<Pagination.Item value={item.value}>{item.value}</Pagination.Item>
			{/if}
		{/each}
		<Pagination.NextTrigger>Next</Pagination.NextTrigger>
	{/snippet}
</Pagination.Root>
<output>Page {current}</output>
