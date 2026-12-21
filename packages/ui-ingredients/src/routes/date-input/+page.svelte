<script lang="ts">
import {DateInput} from '@lib';
</script>

<DateInput.Root name="arrival">
	{#snippet children(api)}
		<DateInput.Label>Enter date</DateInput.Label>
		<DateInput.Control>
			<DateInput.SegmentGroup>
				{#each api().getSegments() as segment}
					<DateInput.Segment {segment} />
				{/each}
			</DateInput.SegmentGroup>
		</DateInput.Control>
		<DateInput.HiddenInput />
	{/snippet}
</DateInput.Root>
