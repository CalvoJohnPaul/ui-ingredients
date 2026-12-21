<script lang="ts">
import {CascadeSelect, createTreeCollection, Portal} from '@lib';
import CheckIcon from '../@icons/CheckIcon.svelte';
import ChevronDownIcon from '../@icons/ChevronDownIcon.svelte';
import ChevronRightIcon from '../@icons/ChevronRightIcon.svelte';
import XIcon from '../@icons/XIcon.svelte';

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

<CascadeSelect.Root {collection} name="city" lazyMount keepMounted={false}>
	{#snippet children(api)}
		<CascadeSelect.Label>Destination</CascadeSelect.Label>
		<CascadeSelect.Control>
			<CascadeSelect.Trigger>
				<CascadeSelect.ValueText placeholder="Choose a city" />
				<CascadeSelect.Indicator
					><ChevronDownIcon
						style="width:20px;height:20px;"
					/></CascadeSelect.Indicator
				>
			</CascadeSelect.Trigger>
			<CascadeSelect.ClearTrigger
				><XIcon style="width:20px;height:20px;" /></CascadeSelect.ClearTrigger
			>
		</CascadeSelect.Control>
		<CascadeSelect.HiddenInput />
		<Portal>
			<CascadeSelect.Positioner>
				<CascadeSelect.Content>
					{#each [
						collection.rootNode,
						...api().highlightedItems,
					] as parent, depth}
						{@const path = collection.getIndexPath(
							api().highlightedValue.slice(0, depth),
						)}
						{#if collection.isBranchNode(parent)}
							<CascadeSelect.List indexPath={path}>
								{#each collection.getNodeChildren(parent) as child, index}
									<CascadeSelect.Item indexPath={[...path, index]}>
										<CascadeSelect.ItemText
											>{child.value}</CascadeSelect.ItemText
										>
										{#if collection.isBranchNode(child)}
											<ChevronRightIcon style="width:16px;height:16px;" />
										{/if}
										<CascadeSelect.ItemIndicator
											><CheckIcon
												style="width:16px;height:16px;"
											/></CascadeSelect.ItemIndicator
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
