<script lang="ts">
import {Steps} from '@lib/Steps/index.js';
</script>

<Steps.Root count={2} lazyMount keepMounted={false}>
	<Steps.List>
		{#each ['Profile', 'Review'] as name, index}
			<Steps.Item {index}><Steps.Trigger>{name}</Steps.Trigger></Steps.Item>
		{/each}
	</Steps.List>
	<Steps.Content index={0}>Enter name</Steps.Content>
	<Steps.Content index={1} data-testid="panel">Confirm name</Steps.Content>
	<Steps.CompletedContent>Finished</Steps.CompletedContent>
	<Steps.PrevTrigger>Back</Steps.PrevTrigger>
	<Steps.NextTrigger>Next</Steps.NextTrigger>
</Steps.Root>
