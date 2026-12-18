<script lang="ts">
import {SegmentGroup} from '@lib/SegmentGroup/index.js';
</script>

<SegmentGroup.Root name="size" defaultValue="Small" orientation="horizontal">
	{#each ['Small', 'Medium', 'Large'] as value}
		<SegmentGroup.Item {value} disabled={value === 'Medium'}>
			<SegmentGroup.ItemHiddenInput />
			<SegmentGroup.ItemControl />
			<SegmentGroup.ItemText>{value}</SegmentGroup.ItemText>
		</SegmentGroup.Item>
	{/each}
</SegmentGroup.Root>
