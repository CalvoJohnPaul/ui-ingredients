<script lang="ts">
import Button from '@components/ui/Button.svelte';
import {ImageCropper} from 'ui-ingredients';
// Photo: https://images.unsplash.com/photo-1552053831-71594a27632d
import photo from '../../../../assets/image-cropper.jpg';

let preview = $state('');
</script>

<ImageCropper.Root
	aspectRatio={1}
	class="mx-auto flex max-w-[31.25rem] flex-col items-start gap-4"
>
	{#snippet children(api)}
		<ImageCropper.Viewport class="w-full rounded">
			<ImageCropper.Image
				src={photo}
				width={500}
				height={280}
				class="block h-auto w-full"
			/>
			<ImageCropper.Selection
				class="cursor-move border border-white/90 shadow-[0_0_0_100vmax_#0007] focus-visible:outline-2 focus-visible:outline-indigo-500"
			>
				{#each ImageCropper.handles as position}
					<ImageCropper.Handle
						{position}
						class="grid size-7 touch-none place-items-center"
					>
						<span class="size-2.5 bg-white shadow-sm"></span>
					</ImageCropper.Handle>
				{/each}
			</ImageCropper.Selection>
		</ImageCropper.Viewport>
		<Button
			type="button"
			disabled={!api().naturalSize.width}
			onclick={async () => {
				const result = await api().getCroppedImage({
					output: 'dataUrl',
					maxSize: {width: 500, height: 500},
				});
				if (typeof result === 'string') preview = result;
			}}
			>Show Preview</Button
		>
		{#if preview}
			<figure aria-live="polite">
				<figcaption class="mb-2 text-sm font-medium">Cropped image</figcaption>
				<img
					src={preview}
					alt="Cropped preview"
					width="160"
					height="160"
					class="rounded"
				>
			</figure>
		{/if}
	{/snippet}
</ImageCropper.Root>
