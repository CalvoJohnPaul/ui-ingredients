<script lang="ts">
import {inputRecipe} from '@components/ui/Input.recipe';
import Label from '@components/ui/Label.svelte';
import {DateInput} from 'ui-ingredients';
</script>

<DateInput.Root name="arrival" class="mx-auto max-w-[20rem]">
	{#snippet children(api)}
		<DateInput.Label>
			{#snippet asChild(props)}
				<Label {...props()}>Enter date</Label>
			{/snippet}
		</DateInput.Label>
		<DateInput.Control>
			<DateInput.SegmentGroup
				class={[
					inputRecipe(),
					'flex min-w-0 items-center tabular-nums focus-within:ring-2 focus-within:ring-indigo-500',
				]}
			>
				{#each api().getSegments() as segment}
					<DateInput.Segment
						{segment}
						class="rounded-sm text-center data-[type=literal]:select-none data-[type=literal]:text-neutral-400 data-[placeholder-shown]:text-neutral-500 dark:data-[placeholder-shown]:text-neutral-400 [&[role=spinbutton]]:min-w-6 [&[role=spinbutton]]:px-0.5 [&[role=spinbutton]]:leading-6 focus:bg-indigo-600 focus:text-white! focus:outline-none"
					/>
				{/each}
			</DateInput.SegmentGroup>
		</DateInput.Control>
		<DateInput.HiddenInput />
	{/snippet}
</DateInput.Root>
