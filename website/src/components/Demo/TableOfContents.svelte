<script lang="ts">
import {ScrollArea, TableOfContents} from 'ui-ingredients';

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

<div class="mx-auto grid max-w-xl gap-6 sm:grid-cols-[9rem_1fr]">
	<TableOfContents.Root
		{items}
		scrollEl={() => viewport}
		multiple={false}
		rootMargin="0px 0px -60% 0px"
	>
		<TableOfContents.Nav>
			<TableOfContents.Title class="mb-3 font-lexend text-sm font-semibold"
				>On this page</TableOfContents.Title
			>
			<TableOfContents.List
				class="border-l border-neutral-200 dark:border-neutral-800"
			>
				{#each items as item}
					<TableOfContents.Item {item}>
						<TableOfContents.Link
							class="-ml-px block border-l border-transparent py-1 text-sm text-neutral-500 hover:text-neutral-800 data-active:border-indigo-600 data-active:font-medium data-active:text-indigo-600 dark:text-neutral-400 dark:hover:text-neutral-200 dark:data-active:border-indigo-400 dark:data-active:text-indigo-400"
							style="padding-inline-start: {(item.depth - 1) * 12}px"
							>{item.title}</TableOfContents.Link
						>
					</TableOfContents.Item>
				{/each}
			</TableOfContents.List>
		</TableOfContents.Nav>
	</TableOfContents.Root>
	<ScrollArea.Root
		class="relative h-48 overflow-hidden rounded border border-neutral-200 bg-white dark:border-neutral-800 dark:bg-neutral-900"
	>
		<ScrollArea.Viewport
			bind:ref={viewport}
			class="size-full [&::-webkit-scrollbar]:hidden"
		>
			<ScrollArea.Content>
				{#each items as item}
					<section class="min-h-48 px-5 py-4">
						<svelte:element
							this={`h${item.depth}`}
							id={item.value}
							class="mb-2 font-lexend font-semibold"
							>{item.title}</svelte:element
						>
						<p class="text-sm leading-6 text-neutral-600 dark:text-neutral-400">
							{item.text}
						</p>
					</section>
				{/each}
			</ScrollArea.Content>
		</ScrollArea.Viewport>
		<ScrollArea.Scrollbar class="flex w-1.5"
			><ScrollArea.Thumb
				class="w-full rounded-full bg-neutral-300 dark:bg-neutral-600"
			/></ScrollArea.Scrollbar
		>
	</ScrollArea.Root>
</div>
