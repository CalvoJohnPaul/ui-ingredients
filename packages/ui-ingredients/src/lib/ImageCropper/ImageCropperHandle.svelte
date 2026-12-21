<script lang="ts" module>
import type {HandleProps} from '@zag-js/image-cropper';
import {mergeProps} from '@zag-js/svelte';
import type {Merge} from 'type-fest';
import type {HtmlIngredientProps} from '../types.js';
import {getImageCropperContext} from './ImageCropperContext.svelte.js';
export interface ImageCropperHandleProps
	extends Merge<HtmlIngredientProps<'div', HTMLDivElement>, HandleProps> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	position,
	...props
}: ImageCropperHandleProps = $props();
let imageCropper = getImageCropperContext();
let mergedProps = $derived(
	mergeProps(imageCropper().getHandleProps({position}), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
