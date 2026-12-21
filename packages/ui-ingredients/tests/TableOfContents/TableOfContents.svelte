<script lang="ts">
import {ScrollArea, TableOfContents} from '@lib';

const items = [
	{value: 'setup', depth: 2, title: 'Setup'},
	{value: 'options', depth: 3, title: 'Options'},
	{value: 'examples', depth: 2, title: 'Examples'},
];
let article = $state<HTMLDivElement | null>(null);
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
<ScrollArea.Root
	><ScrollArea.Viewport
		bind:ref={article}
		style="height: 10rem; overflow: auto"
	>
		<ScrollArea.Content>
			<article aria-label="Guide">
				{#each items as item}
					<section style="min-height: 12rem;">
						<svelte:element this={`h${item.depth}`} id={item.value}
							>{item.title}</svelte:element
						>
					</section>
				{/each}
			</article>
		</ScrollArea.Content>
	</ScrollArea.Viewport></ScrollArea.Root
>
