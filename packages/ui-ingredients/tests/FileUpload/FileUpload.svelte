<script lang="ts">
import {FileUpload} from '@lib/FileUpload/index.js';
</script>

<FileUpload.Root accept="text/plain" maxFiles={2}>
	{#snippet children(api)}
		<FileUpload.HiddenInput />
		<FileUpload.Trigger>Browse</FileUpload.Trigger>
		<FileUpload.ItemGroup>
			{#each api().acceptedFiles as file}
				<FileUpload.Item {file}>
					<FileUpload.ItemName />
					<FileUpload.ItemDeleteTrigger>Remove</FileUpload.ItemDeleteTrigger>
				</FileUpload.Item>
			{/each}
		</FileUpload.ItemGroup>
		<output>{api().rejectedFiles.length}</output>
	{/snippet}
</FileUpload.Root>
