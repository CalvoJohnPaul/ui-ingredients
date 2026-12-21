<!--
@component
Navigates a set of slides. Keep `slideCount` in sync with the items.

```svelte
<script lang="ts">
  import {Carousel} from 'ui-ingredients';
  const slides = ['Overview', 'Features', 'Pricing'];
</script>

<Carousel.Root slideCount={slides.length}>
  <Carousel.ItemGroup>
    {#each slides as slide, index}
      <Carousel.Item {index}>{slide}</Carousel.Item>
    {/each}
  </Carousel.ItemGroup>
  <Carousel.Control>
    <Carousel.PrevTrigger>Previous</Carousel.PrevTrigger>
    <Carousel.NextTrigger>Next</Carousel.NextTrigger>
  </Carousel.Control>
</Carousel.Root>
```
-->
<script lang="ts" module>
import {mergeProps} from '@zag-js/svelte';
import type {Merge, SetOptional} from 'type-fest';
import {defineKeyset} from '../defineKeySet.js';
import {splitProps} from '../splitProps.js';
import type {HtmlIngredientProps} from '../types.js';
import {setCarouselContext} from './CarouselContext.svelte.js';
import {
	type CreateCarouselProps,
	type CreateCarouselReturn,
	createCarousel,
} from './createCarousel.svelte.js';

export interface CarouselProps
	extends Merge<
		HtmlIngredientProps<'div', HTMLDivElement, CreateCarouselReturn>,
		SetOptional<CreateCarouselProps, 'id'>
	> {}
</script>

<script lang="ts">
let {
	ref = $bindable(null),
	asChild,
	children,
	...props
}: CarouselProps = $props();

let createCarouselPropKeys = defineKeyset<CreateCarouselProps>()([
	'ids',
	'translations',
	'slidesPerPage',
	'autoSize',
	'slidesPerMove',
	'autoplay',
	'allowMouseDrag',
	'loop',
	'page',
	'defaultPage',
	'spacing',
	'padding',
	'onPageChange',
	'inViewThreshold',
	'snapType',
	'slideCount',
	'onDragStatusChange',
	'onAutoplayStatusChange',
	'id',
	'orientation',
]);

let [createCarouselProps, localProps] = $derived(
	splitProps(props, createCarouselPropKeys),
);

let id = $props.id();
let carousel = createCarousel(() => ({id, ...createCarouselProps}));
let mergedProps = $derived(mergeProps(carousel().getRootProps(), localProps));

setCarouselContext(carousel);
</script>

{#if asChild}
	{@render asChild(() => mergedProps, carousel)}
{:else}
	<div bind:this={ref} {...mergedProps}>{@render children?.(carousel)}</div>
{/if}
