<script lang="ts">
import {DateInput} from '@lib';

const range = location.search.includes('range');
</script>

<form>
	<DateInput.Root
		name="arrival"
		locale="en-US"
		selectionMode={range ? 'range' : 'single'}
		defaultValue={DateInput.parse(
			range ? ['2026-05-12', '2026-05-18'] : ['2026-05-12'],
		)}
		format={(date) => date.toString()}
	>
		{#snippet children(api)}
			<DateInput.Control>
				{#each range ? [0, 1] : [0] as index}
					<DateInput.Label {index}
						>{index ? 'Departure' : 'Arrival'}</DateInput.Label
					>

					<DateInput.SegmentGroup {index}>
						{#each api().getSegments({index}) as segment}
							<DateInput.Segment {index} {segment} />
						{/each}
					</DateInput.SegmentGroup>

					<DateInput.HiddenInput {index} />
				{/each}
			</DateInput.Control>
		{/snippet}
	</DateInput.Root>
</form>
