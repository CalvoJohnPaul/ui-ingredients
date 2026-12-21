<script lang="ts" module>
import type {GridProps} from '@zag-js/image-cropper';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getImageCropperContext} from './ImageCropperContext.svelte.js';
export interface ImageCropperGridProps
	extends Merge<HtmlIngredientProps<'div', HTMLDivElement>, GridProps> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	axis,
	...props
}: ImageCropperGridProps = $props();
let imageCropper = getImageCropperContext();
let mergedProps = $derived(
	mergeProps(imageCropper().getGridProps({axis}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
