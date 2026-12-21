<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {HtmlIngredientProps} from '../types.js';
import {getImageCropperContext} from './ImageCropperContext.svelte.js';
export interface ImageCropperViewportProps
	extends HtmlIngredientProps<'div', HTMLDivElement> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: ImageCropperViewportProps = $props();
let imageCropper = getImageCropperContext();
let mergedProps = $derived(
	mergeProps(imageCropper().getViewportProps(), props),
);
</script>

{#if asChild}
	{@render asChild(() => mergedProps)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.()}</div>
{/if}
