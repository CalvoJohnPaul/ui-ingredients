<script lang="ts">
import {Select} from '@lib/Select/index.js';
import {createListCollection} from '@lib';
const collection = createListCollection({
	items: [
		{label: 'Pear', value: 'pear'},
		{label: 'Apple', value: 'apple'},
		{label: 'Lime', value: 'lime', disabled: true},
	],
});
let selected = $state<string[]>([]);
</script>

<form>
	<Select.Root
		{collection}
		name="fruit"
		lazyMount
		keepMounted={false}
		onValueChange={(d) => (selected = d.value)}
	>
		<Select.Label>Fruit</Select.Label>
		<Select.Control>
			<Select.Trigger data-testid="toggle">
				<Select.ValueText placeholder="Choose a fruit" />
			</Select.Trigger>
			<Select.ClearTrigger>Clear</Select.ClearTrigger>
		</Select.Control>
		<Select.HiddenSelect>
			<option value="">Choose a fruit</option>
			{#each collection.items as item}
				<option value={item.value}>{item.label}</option>
			{/each}
		</Select.HiddenSelect>
		<Select.Positioner>
			<Select.Content data-testid="panel">
				{#each collection.items as item}
					<Select.Item {item}>
						<Select.ItemText>{item.label}</Select.ItemText>
					</Select.Item>
				{/each}
			</Select.Content>
		</Select.Positioner>
	</Select.Root>
</form>
<output>{selected.join(',')}</output>
