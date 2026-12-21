<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getImageCropperContext} from './ImageCropperContext.svelte.js';
export interface ImageCropperImageProps
	extends HtmlIngredientProps<'img', HTMLImageElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	...props
}: ImageCropperImageProps = $props();
let imageCropper = getImageCropperContext();
let mergedProps = $derived(mergeProps(imageCropper().getImageProps(), props));
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<img alt="" bind:this={ref} {...mergedProps}>
{/if}
