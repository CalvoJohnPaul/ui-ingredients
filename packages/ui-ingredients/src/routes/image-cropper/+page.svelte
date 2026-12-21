<script lang="ts">
import {ImageCropper} from '@lib';

// Photo: https://images.unsplash.com/photo-1552053831-71594a27632d
import photo from '../../../../../assets/image-cropper.jpg';

let preview = $state('');
</script>

<ImageCropper.Root aspectRatio={1}>
	{#snippet children(api)}
		<ImageCropper.Viewport>
			<ImageCropper.Image src={photo} width={500} height={280} />
			<ImageCropper.Selection>
				{#each ImageCropper.handles as position}
					<ImageCropper.Handle {position}>
						<span></span>
					</ImageCropper.Handle>
				{/each}
			</ImageCropper.Selection>
		</ImageCropper.Viewport>
		<button
			type="button"
			disabled={!api().naturalSize.width}
			onclick={async () => {
				const result = await api().getCroppedImage({
					output: 'dataUrl',
					maxSize: {width: 500, height: 500},
				});
				if (typeof result === 'string') preview = result;
			}}
		>
			Show Preview
		</button>
		{#if preview}
			<figure aria-live="polite">
				<figcaption>Cropped image</figcaption>
				<img src={preview} alt="Cropped preview" width="160" height="160">
			</figure>
		{/if}
	{/snippet}
</ImageCropper.Root>
