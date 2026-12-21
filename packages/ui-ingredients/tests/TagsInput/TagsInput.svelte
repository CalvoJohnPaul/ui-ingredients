<script lang="ts">
import {TagsInput} from '@lib/TagsInput/index.js';
</script>

<TagsInput.Root allowDuplicates={false}>
	{#snippet children(api)}
		<TagsInput.Label>Tags</TagsInput.Label>
		<TagsInput.Control>
			<TagsInput.Input placeholder="Add tag" />
			{#each api().value as value, index}
				<TagsInput.Item {value} {index}>
					<TagsInput.ItemPreview>
						<TagsInput.ItemText>{value}</TagsInput.ItemText>
						<TagsInput.ItemDeleteTrigger aria-label={`Remove ${value}`}
							>Remove</TagsInput.ItemDeleteTrigger
						>
					</TagsInput.ItemPreview>
					<TagsInput.ItemInput />
				</TagsInput.Item>
			{/each}
		</TagsInput.Control>
		<TagsInput.HiddenInput />
	{/snippet}
</TagsInput.Root>
