<script lang="ts">
import {createFilter, createListCollection} from '@lib';
import {Combobox} from '@lib/Combobox/index.js';

const items = [
	{label: 'Pear', value: 'pear'},
	{label: 'Apple', value: 'apple'},
	{label: 'Lime', value: 'lime', disabled: true},
];
let query = $state('');
const filter = createFilter();
const collection = createListCollection(() => ({
	items: items.filter((item) => filter.contains(item.label, query)),
}));
let selected = $state<string[]>([]);
</script>

<Combobox.Root
	{collection}
	lazyMount
	keepMounted={false}
	onValueChange={(d) => (selected = d.value)}
	onInputValueChange={(d) => (query = d.inputValue)}
>
	<Combobox.Label>Choose fruit</Combobox.Label>
	<Combobox.Control>
		<Combobox.Input />
		<Combobox.Trigger aria-label="Fruit options" data-testid="toggle"
			>Fruit</Combobox.Trigger
		>
	</Combobox.Control>
	<Combobox.Positioner>
		<Combobox.Content data-testid="panel">
			{#each collection.items as item}
				<Combobox.Item {item}>
					<Combobox.ItemText>{item.label}</Combobox.ItemText>
				</Combobox.Item>
			{/each}
		</Combobox.Content>
	</Combobox.Positioner>
</Combobox.Root>
<output>{selected.join(',')}</output>
