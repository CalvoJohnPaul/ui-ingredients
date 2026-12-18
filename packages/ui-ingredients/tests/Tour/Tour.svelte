<script lang="ts">
import {Tour, type TourStepDetails} from '@lib/Tour/index.js';
const steps: TourStepDetails[] = [
	{
		type: 'dialog',
		title: 'Welcome',
		description: 'First step',
		actions: [{label: 'Next', action: 'next'}],
	},
	{type: 'dialog', title: 'Finish', description: 'Last step'},
];
</script>

<Tour.Root {steps} lazyMount keepMounted={false}>
	{#snippet children(api)}
		<Tour.Trigger data-testid="toggle">Start</Tour.Trigger>
		<Tour.Positioner>
			<Tour.Content data-testid="panel">
				<Tour.Title />
				<Tour.Description />
				{#each api().step?.actions ?? [] as action}
					<Tour.ActionTrigger {action}>{action.label}</Tour.ActionTrigger>
				{/each}
				<Tour.CloseTrigger data-testid="close">Close</Tour.CloseTrigger>
			</Tour.Content>
		</Tour.Positioner>
	{/snippet}
</Tour.Root>
