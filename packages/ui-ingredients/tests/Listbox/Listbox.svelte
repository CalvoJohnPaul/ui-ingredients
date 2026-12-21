<script lang="ts">
import {createListCollection} from '@lib';
import {Listbox} from '@lib/Listbox/index.js';

const collection = createListCollection({
	items: [
		{label: 'Pear', value: 'pear'},
		{label: 'Apple', value: 'apple'},
		{label: 'Lime', value: 'lime', disabled: true},
	],
});
let selected = $state<string[]>([]);
</script>

<Listbox.Root {collection} onValueChange={(d) => (selected = d.value)}>
	<Listbox.Label>Available fruit</Listbox.Label>
	<Listbox.Content>
		<Listbox.ItemGroup>
			<Listbox.ItemGroupLabel>Fruit</Listbox.ItemGroupLabel>
			{#each collection.items as item}
				<Listbox.Item {item}>
					<Listbox.ItemText>{item.label}</Listbox.ItemText>
					<Listbox.ItemIndicator>✓</Listbox.ItemIndicator>
				</Listbox.Item>
			{/each}
		</Listbox.ItemGroup>
	</Listbox.Content>
</Listbox.Root>
<output>{selected.join(',')}</output>
