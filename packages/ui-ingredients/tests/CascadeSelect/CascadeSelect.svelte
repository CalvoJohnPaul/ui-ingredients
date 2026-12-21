<script lang="ts">
import {CascadeSelect, createTreeCollection} from '@lib';

const collection = createTreeCollection({
	rootNode: {
		value: 'World',
		children: [
			{
				value: 'Japan',
				children: [{value: 'Tokyo'}, {value: 'Osaka', disabled: true}],
			},
			{value: 'France', children: [{value: 'Paris'}]},
		],
	},
	nodeToString: (node) => node.value,
});
</script>

<form>
	<CascadeSelect.Root
		{collection}
		name="city"
		lazyMount
		keepMounted={false}
		defaultValue={location.search.includes('preset')
			? [['France', 'Paris']]
			: []}
	>
		{#snippet children(api)}
			<CascadeSelect.Label>Destination</CascadeSelect.Label>
			<CascadeSelect.Control>
				<CascadeSelect.Trigger data-testid="toggle">
					<CascadeSelect.ValueText placeholder="Choose a city" />
					<CascadeSelect.Indicator>▾</CascadeSelect.Indicator>
				</CascadeSelect.Trigger>
				<CascadeSelect.ClearTrigger>Clear</CascadeSelect.ClearTrigger>
			</CascadeSelect.Control>
			<CascadeSelect.HiddenInput />
			<CascadeSelect.Positioner>
				<CascadeSelect.Content data-testid="panel">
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
										<CascadeSelect.ItemIndicator>✓</CascadeSelect.ItemIndicator>
									</CascadeSelect.Item>
								{/each}
							</CascadeSelect.List>
						{/if}
					{/each}
				</CascadeSelect.Content>
			</CascadeSelect.Positioner>
		{/snippet}
	</CascadeSelect.Root>
</form>
