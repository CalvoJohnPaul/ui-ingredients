<script lang="ts">
import {ImageCropper} from '@lib';

let result = $state('');
const src = `data:image/svg+xml,${encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="400" height="240"><rect width="400" height="240" fill="green"/></svg>')}`;
</script>

<ImageCropper.Root aspectRatio={1}>
	{#snippet children(api)}
		<ImageCropper.Viewport style="width:400px;height:240px">
			<ImageCropper.Image {src} style="display:block;width:100%" />
			<ImageCropper.Selection style="outline:2px solid white">
				{#each ImageCropper.handles as position}
					<ImageCropper.Handle {position} />
				{/each}
			</ImageCropper.Selection>
		</ImageCropper.Viewport>
		<button type="button" onclick={() => api().zoomBy(0.25)}>Zoom in</button>
		<button type="button" onclick={() => api().rotateBy(90)}>Rotate</button>
		<button type="button" onclick={() => api().reset()}>Reset</button>
		<button
			type="button"
			onclick={async () => {
				const image = await api().getCroppedImage({output: 'dataUrl'});
				if (typeof image === 'string') result = image;
			}}
		>
			Export
		</button>
		<output>{api().zoom}:{api().rotation}</output>
		{#if result}
			<img src={result} alt="Crop result">
		{/if}
	{/snippet}
</ImageCropper.Root>
