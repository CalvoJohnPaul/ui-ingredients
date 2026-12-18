<script lang="ts">
import {Listbox} from '@lib/Listbox/index.js';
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

<Listbox.Root {collection} onValueChange={(d) => (selected = d.value)}>
	{#each collection.items as item}
		<Listbox.Item {item}>
			<Listbox.ItemText>{item.label}</Listbox.ItemText>
		</Listbox.Item>
	{/each}
</Listbox.Root>
<output>{selected.join(',')}</output>
