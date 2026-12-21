<script lang="ts">
import Button from '@components/ui/Button.svelte';
import Label from '@components/ui/Label.svelte';
import {
	CheckIcon,
	ChevronDownIcon,
	ChevronRightIcon,
	XCloseIcon,
} from '@untitled-theme/icons-svelte';
import {CascadeSelect, createTreeCollection, Portal} from 'ui-ingredients';

const collection = createTreeCollection({
	rootNode: {
		value: 'World',
		children: [
			{value: 'Japan', children: [{value: 'Tokyo'}, {value: 'Osaka'}]},
			{value: 'France', children: [{value: 'Paris'}]},
		],
	},
	nodeToString: (node) => node.value,
});
</script>

<CascadeSelect.Root
	{collection}
	name="city"
	lazyMount
	keepMounted={false}
	class="mx-auto max-w-[20rem]"
>
	{#snippet children(api)}
		<CascadeSelect.Label>
			{#snippet asChild(props)}
				<Label {...props()}>Destination</Label>
			{/snippet}
		</CascadeSelect.Label>
		<CascadeSelect.Control class="relative">
			<CascadeSelect.Trigger
				class="w-full text-left font-normal ui-placeholder-shown:text-neutral-400"
			>
				{#snippet asChild(props)}
					<Button variant="outline" {...props()}>
						<CascadeSelect.ValueText
							placeholder="Choose a city"
							class="grow truncate pe-8"
						/>
						<CascadeSelect.Indicator class="group"
							><ChevronDownIcon
								class="transition-transform duration-150 ui-group-open:rotate-180"
							/></CascadeSelect.Indicator
						>
					</Button>
				{/snippet}
			</CascadeSelect.Trigger>
			<CascadeSelect.ClearTrigger
				class="absolute end-11 top-2 grid size-8 place-items-center rounded text-neutral-500 hover:bg-neutral-100 dark:hover:bg-neutral-800"
			>
				<XCloseIcon class="size-4" />
			</CascadeSelect.ClearTrigger>
		</CascadeSelect.Control>
		<CascadeSelect.HiddenInput />
		<Portal>
			<CascadeSelect.Positioner>
				<CascadeSelect.Content
					class="flex max-w-[calc(100dvw-2rem)] divide-x divide-neutral-200 overflow-x-auto rounded border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900"
				>
					{#each [
						collection.rootNode,
						...api().highlightedItems,
					] as parent, depth}
						{@const path = collection.getIndexPath(
							api().highlightedValue.slice(0, depth),
						)}
						{#if collection.isBranchNode(parent)}
							<CascadeSelect.List
								{@attach (node) => {
									if (!depth) return;
									const observer = new ResizeObserver(() => {
										node.parentElement?.scrollTo({left: node.offsetLeft});
									});
									observer.observe(node);
									return () => observer.disconnect();
								}}
								class="w-[calc(var(--reference-width)-2px)] shrink-0 p-2"
								indexPath={path}
							>
								{#each collection.getNodeChildren(parent) as child, index}
									<CascadeSelect.Item
										class="flex cursor-default items-center gap-1 rounded px-2.5 py-1 ui-highlighted:bg-neutral-100 dark:ui-highlighted:bg-neutral-800"
										indexPath={[...path, index]}
									>
										<CascadeSelect.ItemText class="grow"
											>{child.value}</CascadeSelect.ItemText
										>
										{#if collection.isBranchNode(child)}
											<ChevronRightIcon class="size-4" />
										{/if}
										<CascadeSelect.ItemIndicator
											><CheckIcon class="size-4" /></CascadeSelect.ItemIndicator
										>
									</CascadeSelect.Item>
								{/each}
							</CascadeSelect.List>
						{/if}
					{/each}
				</CascadeSelect.Content>
			</CascadeSelect.Positioner>
		</Portal>
	{/snippet}
</CascadeSelect.Root>
