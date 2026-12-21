<!--
@component
Move and resize a crop selection, zoom the image, and rotate it before export.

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
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {
	type CreateImageCropperProps,
	type CreateImageCropperReturn,
	createImageCropper,
} from './createImageCropper.svelte.js';
import {setImageCropperContext} from './ImageCropperContext.svelte.js';

export interface ImageCropperProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateImageCropperReturn>,
		SetOptional<CreateImageCropperProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: ImageCropperProps = $props();

let createImageCropperPropKeys = defineKeyset<CreateImageCropperProps>()([
	'id',
	'ids',
	'initialCrop',
	'minWidth',
	'minHeight',
	'maxWidth',
	'maxHeight',
	'aspectRatio',
	'cropShape',
	'zoom',
	'rotation',
	'flip',
	'defaultZoom',
	'defaultRotation',
	'defaultFlip',
	'zoomStep',
	'zoomSensitivity',
	'minZoom',
	'maxZoom',
	'onZoomChange',
	'onRotationChange',
	'onFlipChange',
	'onCropChange',
	'fixedCropArea',
	'nudgeStep',
	'nudgeStepShift',
	'nudgeStepCtrl',
	'translations',
]);

let [createImageCropperProps, localProps] = $derived(
	splitProps(props, createImageCropperPropKeys),
);

let id = $props.id();
let imageCropper = createImageCropper(() => ({id, ...createImageCropperProps}));
let mergedProps = $derived(
	mergeProps(imageCropper().getRootProps(), localProps),
);

setImageCropperContext(imageCropper);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, imageCropper)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(imageCropper)}</div>
{/if}
