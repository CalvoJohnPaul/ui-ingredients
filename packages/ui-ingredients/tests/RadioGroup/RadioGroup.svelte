<script lang="ts">
import {RadioGroup} from '@lib/RadioGroup/index.js';
</script>

<RadioGroup.Root name="size" defaultValue="Small" orientation="horizontal">
	{#each ['Small', 'Medium', 'Large'] as value}
		<RadioGroup.Item {value} disabled={value === 'Medium'}>
			<RadioGroup.ItemHiddenInput />
			<RadioGroup.ItemControl />
			<RadioGroup.ItemText>{value}</RadioGroup.ItemText>
		</RadioGroup.Item>
	{/each}
</RadioGroup.Root>
