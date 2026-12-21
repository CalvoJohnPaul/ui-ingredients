---
id: image-cropper
title: Image Cropper
description: Move and resize a crop selection, zoom the image, and rotate it before export.
---

<demo>

## Usage

Use an image from the same origin or one served with CORS headers. Size the viewport to match the image. Focus the selection and press the arrow keys to move it. Call `await api().getCroppedImage({output: 'blob'})` to export, or `api().getCropData()` for source coordinates.

```svelte
<script lang="ts">
  import {ImageCropper} from 'ui-ingredients';
</script>

<ImageCropper.Root aspectRatio={1}>
  {#snippet children(api)}
    <ImageCropper.Viewport>
      <ImageCropper.Image src="/social-preview.png" style="display:block;width:100%" />
      <ImageCropper.Selection style="outline:2px solid white">
        {#each ImageCropper.handles as position}
          <ImageCropper.Handle {position} />
        {/each}
      </ImageCropper.Selection>
    </ImageCropper.Viewport>
    <button type="button" onclick={() => api().zoomBy(0.25)}>Zoom in</button>
    <button type="button" onclick={() => api().rotateBy(90)}>Rotate</button>
    <button type="button" onclick={() => api().reset()}>Reset</button>
  {/snippet}
</ImageCropper.Root>
```

## API Reference

<api>
