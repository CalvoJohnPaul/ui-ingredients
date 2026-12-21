<script lang="ts">
import {TableOfContents} from 'ui-ingredients';
import {page} from '$app/state';

type Heading = TableOfContents.ItemData & {title: string};

function flatten(entries: App.TocEntry[], depth = 2): Heading[] {
	return entries.flatMap(({url, title, items}) => [
		{value: url.slice(1), title, depth},
		...flatten(items, depth + 1),
	]);
}

let items = $derived(flatten(page.data.toc));
</script>

<div
	class="hidden w-[20rem] shrink-0 xl:block"
	aria-hidden="true"
	data-placeholder
></div>

{#if items.length}
	<aside
		class="fixed right-(--scrollbar-width,0) top-16 mt-20 hidden w-[20rem] shrink-0 border-l border-neutral-200 bg-white py-2 xl:block dark:border-neutral-800 dark:bg-neutral-950"
	>
		{#key page.url.pathname}
			<TableOfContents.Root
				{items}
				multiple={false}
				rootMargin="-64px 0px -40% 0px"
			>
				<TableOfContents.Nav>
					<TableOfContents.Title class="font-lexend mb-2 px-5 font-semibold">
						On this page
					</TableOfContents.Title>
					<div class="relative">
						<TableOfContents.List>
							{#each items as item}
								<TableOfContents.Item {item}>
									<TableOfContents.Link
										class="block px-5 py-0.5 text-neutral-500 transition-colors duration-150 hover:text-neutral-600 data-active:text-neutral-800 dark:text-neutral-400 dark:hover:text-neutral-300 dark:data-active:text-neutral-200"
										style="padding-inline-start: calc(1.25rem + {(item.depth -
											2) *
											12}px)"
									>
										{item.title}
									</TableOfContents.Link>
								</TableOfContents.Item>
							{/each}
						</TableOfContents.List>
						<TableOfContents.Indicator
							class="-left-px top-(--top) mt-1 h-5 w-0.5 bg-indigo-600 motion-safe:transition-[top] dark:bg-indigo-500"
						/>
					</div>
				</TableOfContents.Nav>
			</TableOfContents.Root>
		{/key}
	</aside>
{/if}
