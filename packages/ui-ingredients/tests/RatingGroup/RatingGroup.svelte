<script lang="ts">
import {RatingGroup} from '@lib/RatingGroup/index.js';
let score = $state(2);
</script>

<RatingGroup.Root
	count={5}
	defaultValue={2}
	onValueChange={(d) => (score = d.value)}
>
	{#snippet children(api)}
		<RatingGroup.Label>Score</RatingGroup.Label>
		<RatingGroup.Control>
			{#each api().items as index}
				<RatingGroup.Item {index}>{index}</RatingGroup.Item>
			{/each}
		</RatingGroup.Control>
	{/snippet}
</RatingGroup.Root>
<output>{score}</output>
