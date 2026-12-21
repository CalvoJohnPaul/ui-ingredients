<script lang="ts">
import Button from '@components/ui/Button.svelte';
import IconButton from '@components/ui/IconButton.svelte';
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
	positioning={{sameWidth: true}}
	class="mx-auto max-w-[20rem]"
>
	{#snippet children(api)}
		<CascadeSelect.Label>
			{#snippet asChild(props)}
				<Label {...props()}>Destination</Label>
			{/snippet}
		</CascadeSelect.Label>
		<CascadeSelect.Control class="flex gap-2">
			<CascadeSelect.Trigger
				class="grow text-left font-normal ui-placeholder-shown:text-neutral-400"
			>
				{#snippet asChild(props)}
					<Button variant="outline" {...props()}>
						<CascadeSelect.ValueText placeholder="Choose a city" class="grow" />
						<CascadeSelect.Indicator class="group"
							><ChevronDownIcon
								class="transition-transform duration-150 ui-group-open:rotate-180"
							/></CascadeSelect.Indicator
						>
					</Button>
				{/snippet}
			</CascadeSelect.Trigger>
			<CascadeSelect.ClearTrigger>
				{#snippet asChild(props)}
					<IconButton {...props()}><XCloseIcon class="shrink-0" /></IconButton>
				{/snippet}
			</CascadeSelect.ClearTrigger>
		</CascadeSelect.Control>
		<CascadeSelect.HiddenInput />
		<Portal>
			<CascadeSelect.Positioner>
				<CascadeSelect.Content
					class="flex divide-x divide-neutral-200 rounded border border-neutral-200 bg-white dark:divide-neutral-800 dark:border-neutral-800 dark:bg-neutral-900"
				>
					{#each [
						collection.rootNode,
						...api().highlightedItems,
					] as parent, depth}
						{@const path = collection.getIndexPath(
							api().highlightedValue.slice(0, depth),
						)}
						{#if collection.isBranchNode(parent)}
							<CascadeSelect.List class="flex-1 p-2" indexPath={path}>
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
