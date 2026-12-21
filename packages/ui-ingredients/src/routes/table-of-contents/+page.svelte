<script lang="ts">
import {ScrollArea, TableOfContents} from '@lib';

const items = [
	{
		value: 'guide-delivery',
		depth: 2,
		title: 'Delivery',
		text: 'Orders ship within two business days. We’ll email you a tracking link when your parcel leaves the warehouse.',
	},
	{
		value: 'guide-tracking',
		depth: 3,
		title: 'Tracking',
		text: 'Open the link in your dispatch email to see the latest delivery estimate and carrier updates.',
	},
	{
		value: 'guide-returns',
		depth: 2,
		title: 'Returns',
		text: 'Return unused items within 30 days. Start a return from your order history to get a prepaid shipping label.',
	},
];
let viewport = $state<HTMLDivElement | null>(null);
</script>

<div class="contents-demo">
	<TableOfContents.Root
		{items}
		scrollEl={() => viewport}
		multiple={false}
		rootMargin="0px 0px -60% 0px"
	>
		<TableOfContents.Nav>
			<TableOfContents.Title>On this page</TableOfContents.Title>
			<TableOfContents.List>
				{#each items as item}
					<TableOfContents.Item {item}>
						<TableOfContents.Link
							style="padding-inline-start: {(item.depth - 1) * 12}px"
							>{item.title}</TableOfContents.Link
						>
					</TableOfContents.Item>
				{/each}
			</TableOfContents.List>
		</TableOfContents.Nav>
	</TableOfContents.Root>
	<ScrollArea.Root>
		<ScrollArea.Viewport bind:ref={viewport}>
			<ScrollArea.Content>
				{#each items as item}
					<section>
						<svelte:element this={`h${item.depth}`} id={item.value}
							>{item.title}</svelte:element
						>
						<p>{item.text}</p>
					</section>
				{/each}
			</ScrollArea.Content>
		</ScrollArea.Viewport>
		<ScrollArea.Scrollbar><ScrollArea.Thumb /></ScrollArea.Scrollbar>
	</ScrollArea.Root>
</div>
